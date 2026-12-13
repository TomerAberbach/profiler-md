import type { Metric } from '../metric.ts'
import type { StackFrame } from '../stack-frame.ts'

/** Several profiles of one input can share one {@link frames} array. */
export type CallStackProfile = {
  type: `call-stack-profile`

  /**
   * The name the format's own metadata gives the writer (e.g. a recorder's
   * event-type definitions or a writer's self-identification field). It is an
   * origin's ID or a name the origin's {@link OriginSpec.isOriginHint} accepts.
   *
   * Detection resolves to the origin it names over any marker entry, because
   * the metadata is the writer identifying itself. A specified origin ignores
   * it.
   */
  originHint?: string

  /** The distinct frame records {@link Observation.frameIndices} index. */
  frames: StackFrame[]

  metrics: Metric[]

  /**
   * @see {@link AggregatedCallStackProfile.countMetric}
   *
   * Every parser states this, including `SAMPLES` for a profiler that samples
   * the call stack periodically, so no format inherits an answer it was never
   * checked against. An origin overrides it with `OriginSpec.countMetric`,
   * where the format's emitters disagree.
   */
  countMetric: Metric | null

  /**
   * How many milliseconds elapsed while the profiler recorded, where the format
   * records it. Profiles of one input share it. The Markdown leaves out a
   * duration that is 0 or not finite.
   */
  duration?: number

  /** Consumed lazily. */
  observations: Iterable<Observation>

  /**
   * Per-line metrics added after the observations, for a format that records
   * a function's lines apart from its call stacks.
   */
  lineMetrics?: Iterable<ObservationLineMetrics>
}

export type Observation = {
  /**
   * Identifies the observation's call stack, if the format does (e.g. by a
   * constant-pool index).
   *
   * Observations with one ID must have one call stack, because the aggregator
   * resolves the call stack once per ID.
   */
  id?: number

  /** Indexed like {@link CallStackProfile.metrics}. */
  values: number[]

  /**
   * The call stack in callee to caller order, as indices into
   * {@link CallStackProfile.frames}.
   */
  frameIndices: number[]

  /**
   * The 1-based line number the leaf frame was at, if known. Overrides the
   * leaf frame's {@link StackFrame.executing} line.
   */
  executingLine?: number

  /**
   * Whether the profiler dropped the call stack's outermost frames, so its
   * last frame is not where the program's execution started. Set only where
   * the format records it, defaulting to `false`. A root frame the
   * origin recognizes as a truncation marker also sets it.
   */
  truncated?: boolean

  /**
   * How many occurrences this observation stands for, defaulting to `1`.
   *
   * {@link CallStackProfile.countMetric} states what one of them is.
   */
  count?: number
}

export type ObservationLineMetrics = {
  /** The frame's index into {@link CallStackProfile.frames}. */
  frame: number

  lines: {
    line: number
    count: number
    values: number[]
  }[]
}
