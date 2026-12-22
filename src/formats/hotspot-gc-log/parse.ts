import { BYTES_METRIC, CPU_TIME_METRIC } from '../../modalities/metrics.ts'
import { gcEvents } from '../../modalities/trace/gc.ts'
import type {
  Trace,
  TraceAttribute,
  TraceEvent,
  TraceInstant,
  TraceReading,
} from '../../modalities/trace/type.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import { isOpeningMessage, parseDecoratedLine } from './line.ts'
import type { LogLine } from './line.ts'
import { MARK_ABORT, parseMessage } from './message.ts'
import type { GcMessage, SafepointMessage, SpanMessage } from './message.ts'

/** Builds a trace from the lines of a unified GC log. */
export class HotspotGcLogBuilder {
  readonly #recordTally: RecordTally

  readonly #threads: { name: string }[] = []
  readonly #nameToThread = new Map<string, number>()

  readonly #spans: GcSpan[] = []
  readonly #others: (TraceInstant | TraceReading)[] = []

  /** The state of each collection, by its GC ID. */
  readonly #collections = new Map<number | undefined, Collection>()

  /** The pauses that ended since the last safepoint did. */
  #pauses: GcSpan[] = []

  /** The operation of the safepoint under way, in a log from before JDK 13. */
  #safepointOperation: string | undefined

  /** The span the latest line started, if it started one. */
  #startedByLastLine: GcSpan | undefined

  #isDecorated = false
  #recognizedCount = 0

  /** The first line's time, from which every other time counts. */
  #recordingStart: bigint | undefined
  #recordingEnd: number | undefined

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public addLine(text: string): void {
    this.#startedByLastLine = undefined
    if (text.trim() === `` || MESSAGE_CONTINUATION.test(text)) {
      return
    }

    const line = parseDecoratedLine(text)
    if (line) {
      this.#isDecorated = true
      this.#recognizedCount++
      this.#addLogLine(line)
    } else if (this.#isDecorated) {
      this.#recordTally.skipped(`line`, `without the log's decorators`)
    } else {
      if (isOpeningMessage(text)) {
        this.#recognizedCount++
      }
      this.#addLogLine({
        time: undefined,
        level: undefined,
        tags: [],
        message: text,
      })
    }
  }

  public build(): Trace[] {
    if (this.#recognizedCount === 0) {
      throw new FormatParseError(
        `no line has the layout of the JVM's unified logging`,
      )
    }
    this.#dropCutLine()
    return [
      {
        type: `trace`,
        millisecondsPerTimeUnit: 1e-6,
        recordingStart: this.#recordingEnd === undefined ? undefined : 0,
        recordingEnd: this.#recordingEnd,
        threads: this.#threads,
        // Origin detection reads the events before aggregation does.
        events: { [Symbol.iterator]: () => this.#events() },
      },
    ]
  }

  /**
   * Drops the span a last line without a line ending starts. HotSpot ends every
   * line, so the line is cut short, and the start of an end line reads as a
   * start. {@link addLine} receives an empty line after a line ending.
   */
  #dropCutLine(): void {
    if (this.#startedByLastLine) {
      this.#spans.pop()
      this.#recordTally.endsBefore(`the end of its last line`)
    }
  }

  #addLogLine({ time: clockTime, level, tags, message }: LogLine): void {
    this.#recordingStart ??= clockTime
    const time =
      clockTime === undefined
        ? undefined
        : Number(clockTime - this.#recordingStart!)
    this.#recordingEnd = time ?? this.#recordingEnd
    // A debug line details an info line, down to each worker's share of it.
    if (level === `debug` || level === `trace`) {
      return
    }

    const parsed = parseMessage(message, tags)
    switch (parsed?.type) {
      case `span-start`:
        this.#startSpan(parsed, time)
        break
      case `span-end`:
        this.#endSpan(parsed, time)
        break
      case `summary-phase`:
        this.#addSummaryPhase(parsed)
        break
      case `cpu-time`:
        this.#addCpuTime(parsed)
        break
      case `metaspace`:
        this.#others.push({
          type: `reading`,
          gauge: `Metaspace used after collection`,
          metric: BYTES_METRIC,
          time,
          value: parsed.used,
        })
        break
      case `instant`:
        this.#others.push({
          type: `instant`,
          name: parsed.name,
          category: `garbage-collection`,
          time,
        })
        if (parsed.name === MARK_ABORT) {
          this.#abortMark(parsed.id, time)
        }
        break
      case `stall`:
        this.#spans.push({
          name: parsed.name,
          start: startOf(time, parsed.duration),
          duration: parsed.duration,
          thread: this.#threadOf(parsed.thread),
          role: `stall`,
        })
        break
      case `safepoint-operation`:
        this.#safepointOperation = parsed.operation
        break
      case `safepoint`:
        this.#addSafepoint(parsed, time)
        break
      case undefined:
        break
    }
  }

  #threadOf(name: string): number {
    let thread = this.#nameToThread.get(name)
    if (thread === undefined) {
      thread = this.#threads.push({ name }) - 1
      this.#nameToThread.set(name, thread)
    }
    return thread
  }

  #collectionOf(id: number | undefined): Collection {
    let collection = this.#collections.get(id)
    if (!collection) {
      collection = {
        open: [],
        phases: [],
        roots: [],
        lastEnded: undefined,
      }
      this.#collections.set(id, collection)
    }
    return collection
  }

  #startSpan(message: SpanMessage, time: number | undefined): void {
    const { open } = this.#collectionOf(message.id)
    const span = spanOf(message, open.at(-1))
    span.start = time
    this.#spans.push(span)
    open.push(span)
    this.#startedByLastLine = span
  }

  #endSpan(message: SpanMessage, time: number | undefined): void {
    const collection = this.#collectionOf(message.id)
    const { open } = collection
    const index = open.findLastIndex(({ name }) => name === message.name)
    let span
    if (index === -1) {
      span = spanOf(message, open.at(-1))
      this.#spans.push(span)
      claimNested(span, collection)
    } else {
      span = open[index]!
      // A span encloses every one its collection started since, so the log has
      // no end of one still open.
      open.splice(index)
      Object.assign(span, spanOf(message, span.parent), { start: span.start })
    }

    if (message.duration === undefined) {
      span.duration = elapsed(span.start, time)
    } else {
      // The end and the duration place the start more finely than the start
      // line, which is written before the collector reads the clock.
      span.start = startOf(time, message.duration)
      span.duration = message.duration
    }
    collection.lastEnded = span
    if (span.role === `pause`) {
      this.#pauses.push(span)
    }
  }

  #abortMark(id: number, time: number | undefined): void {
    const { open } = this.#collectionOf(id)
    const index = open.findLastIndex(({ name }) => name === `Concurrent Mark`)
    if (index === -1) {
      return
    }
    const [mark] = open.splice(index)
    mark!.duration = elapsed(mark!.start, time)
    mark!.attributes = [
      ...(mark!.attributes ?? []),
      { key: `outcome`, value: `aborted` },
    ]
  }

  #addSummaryPhase({
    id,
    name,
    duration,
  }: Extract<GcMessage, { type: `summary-phase` }>): void {
    const collection = this.#collectionOf(id)
    const span: GcSpan = {
      name,
      duration,
      role: `pause-phase`,
      parent: collection.open.at(-1),
    }
    this.#spans.push(span)
    claimNested(span, collection)
  }

  #addCpuTime({
    id,
    user,
    system,
  }: Extract<GcMessage, { type: `cpu-time` }>): void {
    const span = this.#collectionOf(id).lastEnded
    if (span) {
      span.attributes = [
        ...(span.attributes ?? []),
        cpuTimeAttribute(`user CPU time`, user),
        cpuTimeAttribute(`system CPU time`, system),
      ]
    }
  }

  /**
   * Adds a safepoint with the pauses that ended in it nested in it. The VM
   * thread writes a pause's lines and then the line of the safepoint it ran in.
   *
   * A pause that ended before the safepoint started ran in one the log has no
   * line of, such as one from before `jcmd` turned the `safepoint` tag on.
   */
  #addSafepoint(
    { operation, total, parts }: SafepointMessage,
    time: number | undefined,
  ): void {
    const name = operation ?? this.#safepointOperation
    const safepoint: GcSpan = {
      name: `Safepoint`,
      start: startOf(time, total),
      duration: total,
      role: `safepoint`,
      attributes: name === undefined ? [] : [{ key: `operation`, value: name }],
    }
    this.#spans.push(safepoint)

    let { start } = safepoint
    let enclosing = safepoint
    for (const { name: partName, duration } of parts) {
      const part: GcSpan = {
        name: partName,
        start,
        duration,
        role: `safepoint`,
        parent: safepoint,
      }
      this.#spans.push(part)
      start = start === undefined ? undefined : start + duration
      if (partName === AT_SAFEPOINT) {
        enclosing = part
      }
    }

    for (const pause of this.#pauses) {
      if (!endedBefore(pause, safepoint)) {
        pause.parent = enclosing
      }
    }
    this.#pauses = []
    this.#safepointOperation = undefined
  }

  *#events(): Generator<TraceEvent | TraceReading> {
    yield* this.#others

    const parentToChildren = new Map<GcSpan | undefined, GcSpan[]>()
    for (const span of this.#spans) {
      const children = parentToChildren.get(span.parent)
      if (children) {
        children.push(span)
      } else {
        parentToChildren.set(span.parent, [span])
      }
    }

    // A recursive generator would delegate every event through each level.
    let position = this.#others.length
    const pending = (parentToChildren.get(undefined) ?? [])
      .toReversed()
      .map(span => ({ span, parent: undefined as number | undefined }))
    while (pending.length > 0) {
      const { span, parent } = pending.pop()!
      const { event, readings } = eventsOf(span, parent)
      yield event
      yield* readings
      for (const child of parentToChildren.get(span)?.toReversed() ?? []) {
        pending.push({ span: child, parent: position })
      }
      position += 1 + readings.length
    }
  }
}

/** The spans of one GC ID that are still open or may yet gain a parent. */
type Collection = {
  /** The spans without an end so far, outermost first. */
  open: GcSpan[]

  /** The steps of a pause whose own line has yet to come. */
  phases: GcSpan[]

  /** The other ended spans nested in none so far. */
  roots: GcSpan[]

  lastEnded: GcSpan | undefined
}

type GcSpan = Partial<
  Pick<
    SpanMessage,
    `cause` | `heapUsedBefore` | `heapUsedAfter` | `heapCapacityAfter`
  >
> & {
  name: string
  start?: number
  duration?: number
  thread?: number
  role: GcSpanRole
  attributes?: TraceAttribute[]
  parent?: GcSpan
}

type GcSpanRole =
  | `collection`
  | `concurrent-phase`
  | `pause`
  | `pause-phase`
  | `safepoint`
  | `stall`

/**
 * Nests in {@link span}, whose start line the log leaves out, the spans its
 * collection ended before it.
 */
const claimNested = (span: GcSpan, collection: Collection): void => {
  if (span.parent) {
    return
  }
  if (span.role === `pause-phase`) {
    collection.phases.push(span)
    return
  }
  if (span.role === `pause` || span.role === `collection`) {
    for (const phase of collection.phases) {
      phase.parent = span
    }
    collection.phases = []
  }
  if (span.role === `collection`) {
    for (const nested of collection.roots) {
      nested.parent ??= span
    }
    collection.roots = []
  }
  collection.roots.push(span)
}

/** A line of a message that spans several, whose decorators are blank. */
const MESSAGE_CONTINUATION = /^\[ +\]/u

/** The part of a safepoint its operation runs in. */
const AT_SAFEPOINT = `At safepoint`

/**
 * Whether {@link pause} ended before {@link safepoint} started, by more than the
 * millisecond a line's time is rounded down to.
 */
const endedBefore = (pause: GcSpan, safepoint: GcSpan): boolean =>
  pause.start !== undefined &&
  pause.duration !== undefined &&
  safepoint.start !== undefined &&
  pause.start + pause.duration + NANOSECONDS_PER_MILLISECOND < safepoint.start

const NANOSECONDS_PER_MILLISECOND = 1e6

const elapsed = (
  start: number | undefined,
  end: number | undefined,
): number | undefined =>
  start === undefined || end === undefined ? undefined : end - start

const startOf = (
  end: number | undefined,
  duration: number,
): number | undefined => (end === undefined ? undefined : end - duration)

const spanOf = (
  {
    name,
    cause,
    attributes,
    heapUsedBefore,
    heapUsedAfter,
    heapCapacityAfter,
  }: SpanMessage,
  parent: GcSpan | undefined,
): GcSpan => ({
  name,
  cause,
  attributes: [...attributes],
  heapUsedBefore,
  heapUsedAfter,
  heapCapacityAfter,
  parent,
  role: roleOf(name),
})

const roleOf = (name: string): GcSpanRole => {
  if (name.startsWith(`Pause `)) {
    return `pause`
  }
  if (COLLECTION.test(name)) {
    return `collection`
  }
  return CONCURRENT.test(name) ? `concurrent-phase` : `pause-phase`
}

/** A collection or one of its generations, which runs phases and pauses. */
const COLLECTION =
  /^(?:(?:Garbage|Major|Minor) Collection|(?:Old|Young) Generation|Concurrent (?:\w+ )?Cycle$)/u

/** A phase that runs beside the program. */
const CONCURRENT = /^(?:Concurrent |Coalescing and filling old regions)/u

const cpuTimeAttribute = (key: string, amount: number): TraceAttribute => ({
  key,
  value: { amount, metric: CPU_TIME_METRIC },
})

const eventsOf = (
  {
    name,
    start,
    duration,
    thread,
    role,
    attributes,
    cause,
    heapUsedBefore,
    heapUsedAfter,
    heapCapacityAfter,
    parent: parentSpan,
  }: GcSpan,
  parent: number | undefined,
): { event: TraceEvent; readings: readonly TraceReading[] } => {
  const span = {
    type: `span`,
    name,
    start,
    duration,
    thread,
    // A collection stays pending while its pauses run on another thread, so its
    // time would count them twice.
    async: role === `collection` || undefined,
    attributes,
    parent,
  } as const
  if (role === `safepoint`) {
    return { event: { ...span, category: `other` }, readings: [] }
  }
  // A collection's own line states the heap from before its first generation to
  // after its last.
  const isInCollection = parentSpan?.heapUsedBefore !== undefined
  return gcEvents({
    span,
    cause,
    concurrent: role === `collection` || role === `concurrent-phase`,
    ...(!isInCollection && {
      heapUsedBefore,
      heapUsedAfter,
      heapCapacityAfter,
    }),
  })
}
