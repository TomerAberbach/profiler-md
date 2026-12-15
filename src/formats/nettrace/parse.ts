import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { countMetricOf } from '../../modalities/metric.ts'
import type { Metric } from '../../modalities/metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  OFF_CPU_TIME_METRIC,
  SAMPLES,
  WALL_TIME_METRIC,
} from '../../modalities/metrics.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import { TraceCode } from './code.ts'
import { NO_STACK, readNettraceEvents } from './stream.ts'
import type { NettraceEvent, NettraceHeader, NettraceThread } from './stream.ts'

/**
 * Parses a nettrace file into a profile per kind of event that it records call
 * stacks of:
 *
 * - The samples that the runtime takes of every managed thread, as wall-clock
 *   time
 * - The samples of the threads on a CPU and the context switches that
 *   `dotnet-trace collect-linux` records
 * - The allocation ticks that the runtime records as a program allocates
 *
 * The other events only measure the runtime's activity or name what the trace
 * records elsewhere, so they are ignored.
 */
export const parseNettrace = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const trace = new Trace(bytes, recordTally)
  const isComplete = readNettraceEvents(bytes, recordTally, (event, header) =>
    trace.add(event, header),
  )
  if (!isComplete) {
    recordTally.endsBefore(`the end-of-stream marker`)
  }
  const profiles = trace.toProfiles()
  if (!trace.hasStackEvents && isComplete) {
    throw new FormatParseError(
      `no thread samples, CPU samples, context switches, or allocation ticks`,
    )
  }
  return profiles
}

/** One switch of a thread off a CPU. */
const CONTEXT_SWITCHES = countMetricOf(`context switch`, {
  improvement: `decrease`,
})

/** An event recorded with the call stack of the thread it happened on. */
type StackEvent = {
  /** What the event measures, in a unit its type determines. */
  value: number

  /** {@link NettraceEvent.stack} */
  stack: number

  time: number
  process: number

  /** Whether the thread was running code outside the managed call stack. */
  isUnmanaged: boolean
}

class Trace {
  readonly #cursor: ByteCursor
  readonly #recordTally: RecordTally
  readonly #code: TraceCode
  #header: NettraceHeader | undefined

  readonly #threadSamples: StackEvent[] = []
  readonly #lastThreadSamples = new Map<NettraceThread, StackEvent>()
  readonly #cpuSamples: StackEvent[] = []
  readonly #contextSwitches: StackEvent[] = []
  readonly #allocationTicks: StackEvent[] = []
  #hasStackEvents = false

  public constructor(bytes: Uint8Array, recordTally: RecordTally) {
    this.#cursor = new ByteCursor(bytes)
    this.#recordTally = recordTally
    this.#code = new TraceCode(bytes, recordTally)
  }

  /**
   * Whether the trace records an event with a call stack, including one that was
   * skipped.
   */
  public get hasStackEvents(): boolean {
    return this.#hasStackEvents
  }

  public add(event: NettraceEvent, header: NettraceHeader): void {
    this.#header = header
    this.#cursor.seek(event.payload, event.payloadEnd)
    try {
      this.#add(event)
    } catch (error: unknown) {
      if (!(error instanceof ByteCursorEndError)) {
        throw error
      }
      this.#recordTally.skipped(event.type, `with missing fields`)
    }
  }

  #add(event: NettraceEvent): void {
    const cursor = this.#cursor
    const { type, stack, time, thread } = event
    if (
      type === `method` ||
      type === `module` ||
      type === `mapping` ||
      type === `symbol`
    ) {
      this.#code.add(type, cursor, event)
      return
    }

    this.#hasStackEvents = true
    if (stack === undefined) {
      this.#recordTally.skipped(type, `referencing a missing call stack`)
      return
    }
    const stackEvent = {
      value: 0,
      stack,
      time,
      process: thread.process,
      isUnmanaged: false,
    }
    switch (type) {
      case `thread sample`:
        stackEvent.isUnmanaged = cursor.int32() !== MANAGED_SAMPLE
        this.#addThreadSample(stackEvent, thread)
        break
      case `CPU sample`:
        stackEvent.value = cursor.varInt64()
        this.#cpuSamples.push(stackEvent)
        break
      case `context switch`:
        stackEvent.value = cursor.varInt64()
        this.#contextSwitches.push(stackEvent)
        break
      case `allocation tick`:
        stackEvent.value = readAllocatedBytes(cursor)
        this.#allocationTicks.push(stackEvent)
        break
    }
  }

  /**
   * Values a sample at the time until its thread's next sample, as TraceEvent
   * does for the Speedscope files `dotnet-trace` writes. A thread's last sample
   * has no time.
   *
   * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/TraceEvent/Computers/SampleProfilerThreadTimeComputer.cs
   */
  #addThreadSample(sample: StackEvent, thread: NettraceThread): void {
    const last = this.#lastThreadSamples.get(thread)
    if (last) {
      last.value = sample.time - last.time
    }
    this.#lastThreadSamples.set(thread, sample)
    this.#threadSamples.push(sample)
  }

  /** Call once every event is added. */
  public toProfiles(): CallStackProfile[] {
    if (!this.#header) {
      return []
    }
    const { ticksPerSecond, pointerSize } = this.#header
    const microsecondsOf = (ticks: number): number =>
      (ticks * 1e6) / ticksPerSecond
    const code = this.#code
    const cursor = this.#cursor

    const profiles: CallStackProfile[] = []
    const addProfile = (
      events: readonly StackEvent[],
      metrics: Metric[],
      countMetric: Metric,
      measure: (value: number) => Pick<Observation, `values` | `count`>,
    ): void => {
      if (events.length === 0) {
        return
      }
      // Every call stack must resolve before the aggregator reads the frames.
      const callStacks = resolveCallStacks(events, cursor, pointerSize, code)
      profiles.push({
        type: `call-stack-profile`,
        frames: code.frames,
        metrics,
        countMetric,
        observations: observationsOf(events, callStacks, measure),
      })
    }

    addProfile(this.#threadSamples, [WALL_TIME_METRIC], SAMPLES, ticks => ({
      values: [microsecondsOf(ticks)],
    }))
    // A CPU sample's value is how many samples it stands for.
    addProfile(this.#cpuSamples, [], SAMPLES, count => ({ values: [], count }))
    addProfile(
      this.#contextSwitches,
      [OFF_CPU_TIME_METRIC],
      CONTEXT_SWITCHES,
      ticks => ({ values: [microsecondsOf(ticks)] }),
    )
    // The runtime records a tick each time allocations add up to about 100 KB,
    // so a tick samples the allocation that reached the threshold.
    addProfile(
      this.#allocationTicks,
      [ALLOCATED_HEAP_METRIC],
      SAMPLES,
      allocatedBytes => ({ values: [allocatedBytes] }),
    )
    return profiles
  }
}

/** The type of a sample taken while its thread was running managed code. */
const MANAGED_SAMPLE = 2

/**
 * Reads how many bytes the program allocated since the last tick. Event
 * version 2 added the amount as 64 bits, after the kind of heap, the runtime's
 * ID, and the amount as 32 bits.
 */
const readAllocatedBytes = (cursor: ByteCursor): number => {
  const bytes = cursor.uint32()
  if (cursor.remaining < 4 + 2 + 8) {
    return bytes
  }
  cursor.skip(4 + 2)
  return cursor.int64()
}

type CallStack = Pick<Observation, `frameIndices`> & { id: number }

/**
 * Returns each event's call stack, one object per distinct stack the trace
 * stores and process that an event references it from, whose addresses resolve
 * as of the first of those events.
 */
const resolveCallStacks = (
  events: readonly StackEvent[],
  cursor: ByteCursor,
  pointerSize: number,
  code: TraceCode,
): CallStack[] => {
  const managed = new Map<number, Map<number, CallStack>>()
  const unmanaged = new Map<number, Map<number, CallStack>>()
  let callStackCount = 0
  return events.map(({ stack, isUnmanaged, process, time }) => {
    const processes = isUnmanaged ? unmanaged : managed
    let callStacks = processes.get(process)
    if (!callStacks) {
      callStacks = new Map()
      processes.set(process, callStacks)
    }
    let callStack = callStacks.get(stack)
    if (!callStack) {
      const frameIndices = isUnmanaged ? [code.unmanagedFrame] : []
      for (const address of readAddresses(cursor, stack, pointerSize)) {
        frameIndices.push(code.process(process).frameAt(address, time))
      }
      callStack = { id: callStackCount++, frameIndices }
      callStacks.set(stack, callStack)
    }
    return callStack
  })
}

/** Yields a call stack's addresses, callee first. */
function* readAddresses(
  cursor: ByteCursor,
  stack: number,
  pointerSize: number,
): Iterable<number> {
  if (stack === NO_STACK) {
    return
  }
  cursor.seek(stack, cursor.bytes.length)
  const size = cursor.uint32()
  cursor.seek(cursor.offset, cursor.offset + size)
  while (cursor.remaining >= pointerSize) {
    yield pointerSize === 8 ? cursor.int64() : cursor.uint32()
  }
}

function* observationsOf(
  events: readonly StackEvent[],
  callStacks: readonly CallStack[],
  measure: (value: number) => Pick<Observation, `values` | `count`>,
): Iterable<Observation> {
  for (let index = 0; index < events.length; index++) {
    yield { ...callStacks[index]!, ...measure(events[index]!.value) }
  }
}
