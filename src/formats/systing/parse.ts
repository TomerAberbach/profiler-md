import { decodeUtf8Lines, decodeUtf8LinesAsync } from '../../helpers/bytes.ts'
import {
  isArray,
  isNumber,
  isRecord,
  isString,
  isUnknown,
  literal,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import type { CountMetric, Metric } from '../../modalities/metric.ts'
import {
  CPU_CYCLES_METRIC,
  INTERRUPTIBLE_SLEEPS_METRIC,
  NANOSECONDS_METRIC,
  SAMPLES,
  UNINTERRUPTIBLE_SLEEPS_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import { parseJson } from '../parse.ts'
import type { RecordTally } from '../spec.ts'

export const parseSysting = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const builder = new SystingProfileBuilder(recordTally)
  for (const line of decodeUtf8Lines(bytes)) {
    builder.addLine(line)
  }
  return builder.build()
}

export const parseSystingAsync = async (
  stream: ReadableStream<Uint8Array>,
  recordTally: RecordTally,
): Promise<CallStackProfile[]> => {
  const builder = new SystingProfileBuilder(recordTally)
  for await (const line of decodeUtf8LinesAsync(stream)) {
    builder.addLine(line)
  }
  return builder.build()
}

/**
 * The header object on a systing profile export's first line, typed only in the
 * fields conversion reads.
 */
const isSystingHeader = object({
  /** The format version. */
  systing_profile_export: isUnknown,

  /** Perf event driving CPU sampling: `cpu-cycles` or `cpu-clock`. */
  sample_event: isUnknown,

  /**
   * Event units one CPU sample represents: cycles for `cpu-cycles`,
   * nanoseconds for `cpu-clock`.
   */
  sample_period: optional(isNumber),

  /** Legend mapping `x` record event type ids to event names. */
  event_types: optional(isRecord),

  /** Order of frame ids within `s` record stacks, always `leaf_first`. */
  stack_order: optional(isString),
})

type SystingHeader = Decoded<typeof isSystingHeader>

/**
 * Parses systing profile export lines, see docs/PROFILE_EXPORT_FORMAT.md in
 * systing.
 *
 * Produces one {@link CallStackProfile} per stack event type present, sharing
 * one frames array.
 */
class SystingProfileBuilder {
  readonly #recordTally: RecordTally
  readonly #frames: StackFrame[] = []
  /** Export frame id → index into the frames array. */
  readonly #frameIndices = new Map<number, number>()
  /**
   * Export stack id → the stack's frame indices, leaf-first, or `null` for a
   * stack referencing a frame no record defines.
   */
  readonly #stacks = new Map<number, number[] | null>()
  readonly #observations = new Map<SystingEventKind, Observation[]>()
  #header: SystingHeader | undefined
  #eventTypeKinds: ReadonlyMap<number, SystingEventKind> =
    DEFAULT_EVENT_TYPE_KINDS

  #unknownTagRecordCount = 0
  #unknownEventTypeSampleCount = 0

  /**
   * The CPU profile's metric and one CPU sample's metric values: the sample
   * period, so aggregate CPU time/cycles is period × sample count. Decided
   * together once the header is parsed so metrics and values can't disagree.
   * An export without sampling provenance (recorded by systing before 1.9)
   * has neither and ranks CPU by sample count.
   */
  #cpuMetric: Metric | undefined
  #cpuValues: number[] = NO_VALUES

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public addLine(line: string): void {
    if (line.length === 0) {
      return
    }
    if (!this.#header) {
      this.#addHeader(line)
      return
    }
    this.#addRecord(line)
  }

  #addHeader(line: string): void {
    const header = parseSystingHeader(line)
    this.#header = header
    this.#eventTypeKinds = eventTypeKinds(header)
    const period = header.sample_period
    if (isNumber(period)) {
      this.#cpuMetric = cpuMetric(header)
      if (this.#cpuMetric) {
        this.#cpuValues = [period]
      }
    }
  }

  #addRecord(line: string): void {
    let record: unknown
    try {
      record = parseJson(line)
    } catch {
      this.#recordTally.skipped(`record`, `of invalid JSON`)
      return
    }
    if (!isArray(record)) {
      this.#recordTally.skipped(`record`, `other than an array`)
      return
    }
    switch (record[0]) {
      case `f`:
        this.#addStackFrame(record[1], record[2])
        break
      case `s`:
        this.#addStack(record[1], record[2])
        break
      case `x`:
        // ["x", utid, stackId, eventType, count]; the thread id goes unused
        // like the `t` records it references.
        this.#addObservation(record[2], record[3], record[4])
        break
      // `p` (process) and `t` (thread) records go unused, because profiles
      // have no process or thread dimension to put them in. Every profile in
      // the file comes from one recording.
      case `p`:
      case `t`:
        break
      // The format's versioning rules say to skip unknown tags, which are
      // future record types.
      default:
        this.#unknownTagRecordCount++
        break
    }
  }

  #addStackFrame(id: unknown, name: unknown): void {
    if (!isNumber(id) || !isString(name)) {
      this.#recordTally.skipped(`frame`, `of another shape`)
      return
    }
    const index = this.#frames.length
    this.#frames.push({ name })
    this.#frameIndices.set(id, index)
  }

  #addStack(id: unknown, frameIds: unknown): void {
    if (!isNumber(id) || !isArray(frameIds)) {
      this.#recordTally.skipped(`stack`, `of another shape`)
      return
    }
    const frameIndices = new Array<number>(frameIds.length)
    for (let i = 0; i < frameIds.length; i++) {
      const frameId = frameIds[i]
      const index = isNumber(frameId)
        ? this.#frameIndices.get(frameId)
        : undefined
      if (index === undefined) {
        this.#stacks.set(id, null)
        return
      }
      frameIndices[i] = index
    }
    this.#stacks.set(id, frameIndices)
  }

  #addObservation(stackId: unknown, eventType: unknown, count: unknown): void {
    if (!isNumber(stackId) || !isNumber(eventType) || !isNumber(count)) {
      this.#recordTally.skipped(`sample`, `of another shape`)
      return
    }
    const kind = this.#eventTypeKinds.get(eventType)
    // An event type outside the legend's known names is a future stack event,
    // so skip its samples like unknown record tags.
    if (kind === undefined) {
      this.#unknownEventTypeSampleCount += count
      return
    }
    const frameIndices = this.#stacks.get(stackId)
    if (!frameIndices) {
      this.#recordTally.skipped(
        `sample`,
        frameIndices === null
          ? `of a stack referencing a missing frame`
          : `referencing a missing stack`,
        count,
      )
      return
    }
    let observations = this.#observations.get(kind)
    if (!observations) {
      observations = []
      this.#observations.set(kind, observations)
    }
    observations.push({
      id: stackId,
      values: kind === `cpu` ? this.#cpuValues : NO_VALUES,
      // Export stacks are leaf-first (callee to caller), the aggregator's
      // order, because parseSystingHeader rejects any other declared
      // stack_order.
      frameIndices,
      count,
    })
  }

  public build(): CallStackProfile[] {
    if (!this.#header) {
      throw new FormatParseError(`empty input`)
    }
    this.#recordTally.skipped(
      `record`,
      `with an unknown tag`,
      this.#unknownTagRecordCount,
    )
    this.#recordTally.skipped(
      `sample`,
      `of an unknown event type`,
      this.#unknownEventTypeSampleCount,
    )

    const profiles: CallStackProfile[] = []
    for (const kind of EVENT_KINDS) {
      const observations = this.#observations.get(kind)
      if (!observations) {
        continue
      }
      // The sample period weights CPU samples alone, so only the CPU profile
      // has a metric, and only its observations have values.
      const metric = kind === `cpu` ? this.#cpuMetric : undefined
      profiles.push({
        type: `call-stack-profile`,
        frames: this.#frames,
        metrics: metric ? [metric] : [],
        countMetric: SLEEP_COUNT_METRICS.get(kind) ?? SAMPLES,
        observations,
      })
    }
    return profiles
  }
}

const NO_VALUES: number[] = []

const parseSystingHeader = (line: string): SystingHeader => {
  const header = parseJson(line)
  const version = isRecord(header) ? header.systing_profile_export : undefined
  if (version !== 1) {
    throw new FormatParseError(
      `unsupported systing_profile_export, expected 1, got: ${JSON.stringify(version)}`,
    )
  }
  if (!isSystingHeader(header)) {
    throw new FormatParseError(
      `sample_period must be a number, event_types an object, and stack_order a string`,
    )
  }
  const stackOrder = header.stack_order ?? `leaf_first`
  if (stackOrder !== `leaf_first`) {
    throw new FormatParseError(
      `unsupported stack order ${stackOrder}, expected leaf_first`,
    )
  }
  return header
}

const eventTypeKinds = (
  header: SystingHeader,
): ReadonlyMap<number, SystingEventKind> => {
  const legend = header.event_types
  if (!legend) {
    return DEFAULT_EVENT_TYPE_KINDS
  }
  const kinds = new Map<number, SystingEventKind>()
  for (const [id, name] of Object.entries(legend)) {
    if (isEventKind(name)) {
      kinds.set(Number(id), name)
    }
  }
  return kinds
}

/** The event type ids systing's recorder assigns, for legend-less headers. */
const DEFAULT_EVENT_TYPE_KINDS: ReadonlyMap<number, SystingEventKind> = new Map(
  [
    [0, `uninterruptible_sleep`],
    [1, `cpu`],
    [2, `interruptible_sleep`],
  ],
)

/**
 * The stack events of `x` records: systing samples CPU execution and takes a
 * stack each time a thread enters a sleep state.
 */
const EVENT_KINDS = [
  // CPU first (the headline), then uninterruptible sleep (D-state waits on
  // disk or locks, the actionable off-CPU signal), then interruptible sleep.
  `cpu`,
  `uninterruptible_sleep`,
  `interruptible_sleep`,
] as const

type SystingEventKind = (typeof EVENT_KINDS)[number]

const isEventKind = literal(...EVENT_KINDS)

/**
 * The CPU profile's metric per the header's sampling provenance: real time
 * for `cpu-clock` (the period is nanoseconds per sample), cycles for
 * `cpu-cycles` (converting cycles to time needs clock frequencies the export
 * doesn't carry), and none when the recording predates sampling provenance.
 */
const cpuMetric = (header: SystingHeader): Metric | undefined => {
  if (header.sample_event === `cpu-clock`) {
    return NANOSECONDS_METRIC
  }
  return header.sample_event === `cpu-cycles` ? CPU_CYCLES_METRIC : undefined
}

/**
 * A sleep event is an occurrence rather than a duration, because it records a
 * thread entering the state with this stack. A sleep profile therefore has no
 * metric and counts sleeps. Each kind has its own count metric, so the profiles
 * are titled distinctly. A diff of two of them states which is which.
 */
const SLEEP_COUNT_METRICS: ReadonlyMap<SystingEventKind, CountMetric> = new Map(
  [
    [`uninterruptible_sleep`, UNINTERRUPTIBLE_SLEEPS_METRIC],
    [`interruptible_sleep`, INTERRUPTIBLE_SLEEPS_METRIC],
  ],
)
