import type {
  SourcePosition,
  UnresolvedSourceReference,
} from '../../location.ts'
import type { CategorySet } from '../category-sets.ts'
import type { Metric } from '../metric.ts'
import type { StackFrame } from '../stack-frame.ts'

export type Trace = {
  type: `trace`

  /** @see {@link CallStackProfile.originHint} */
  originHint?: string

  /**
   * How many milliseconds one unit of every start, end, time, duration, and
   * CPU duration below takes up.
   */
  millisecondsPerTimeUnit: number

  /**
   * When the recording began and ended, where the input states it. Without
   * them, the recording spans its first event to its last.
   */
  recordingStart?: number
  recordingEnd?: number

  /** The threads the events reference by index. */
  threads: TraceThread[]

  /** The frame records the events reference by index, where they have any. */
  frames?: StackFrame[]

  /**
   * The events and readings as a lazily consumed iterable. A span follows the
   * span it is nested in, at the position its {@link TraceSpan.parent} states,
   * and precedes every later span outside that one.
   *
   * Origin detection reads the events before aggregation does where an origin
   * of the format marks events, so each iteration must then start over.
   */
  events: Iterable<TraceEvent | TraceReading>
}

/**
 * A thread events were recorded on, named as the Markdown shows it. The name
 * includes the thread's process where the trace records several processes.
 */
export type TraceThread = { name: string }

export type TraceEvent = TraceSpan | TraceInstant

type TraceEventFields = {
  name: string

  /**
   * The event's category, when the parser or a shared event constructor
   * determines it. The origin categorizes an event that has none.
   */
  category?: TraceEventCategory

  /**
   * The category names the format records for the event, which the origin
   * maps to a category.
   */
  declaredCategories?: readonly string[]

  /** The index in {@link Trace.threads} of the thread the event was on. */
  thread?: number

  /**
   * The index in {@link Trace.frames} of the function the event is about: the
   * one a compiler compiled, or the one whose code recorded the event.
   */
  frame?: number

  /** The attributes the parser or the origin determines. */
  attributes?: readonly TraceAttribute[]

  /**
   * The event's arguments as the format records them. The origin's
   * `normalizeTraceEvent` turns an argument into an attribute or a reading and
   * removes it. Each one left that holds a string is an attribute.
   */
  arguments?: Readonly<Record<string, unknown>>
}

export type TraceSpan = TraceEventFields & {
  type: `span`

  /** Absent when the input orders its events without timing them. */
  start?: number

  /** Absent for a span the input never ends. */
  duration?: number

  cpuDuration?: number

  /**
   * Whether the span is an operation that stays pending while threads do
   * other work, overlapping others of its kind. Its duration is the time that
   * elapsed, which no thread spent on it alone, so it has no self time and adds
   * to no category's time unless it is its thread's own work
   * (`OriginSpec.isThreadWork`).
   */
  async?: boolean

  /**
   * The index in {@link Trace.threads} of the thread an async span began on,
   * which need not be the thread its operation ran on.
   */
  beginThread?: number

  /**
   * The position in {@link Trace.events} of the span this one is nested in.
   * Set only from nesting the input states, or from containment within one
   * thread where the format's spans nest by construction.
   */
  parent?: number
}

export type TraceInstant = TraceEventFields & {
  type: `instant`

  /** Absent when the input orders its events without timing them. */
  time?: number
}

export type TraceReading = {
  type: `reading`

  /**
   * Readings sharing a name, and a {@link thread} where they state one, are
   * one gauge.
   */
  gauge: string

  /** What the gauge measures, the same for every reading of one gauge. */
  metric: Metric

  /**
   * The index in {@link Trace.threads} of the thread the gauge is a quantity
   * of, where each thread has its own (e.g. a heap). Readings sharing a name
   * on two threads are two gauges.
   */
  thread?: number

  /** Absent when the input orders its readings without timing them. */
  time?: number

  value: number
}

export type TraceEventWithReadings = {
  event: TraceEvent
  readings: readonly TraceReading[]
}

/**
 * A key and a value on an event: a string, a location, or an amount of
 * something the event consumed or produced, which sums across events. A span's
 * amount includes the amounts of the spans nested in it.
 *
 * A level, which does not sum, is a gauge's {@link TraceReading} instead.
 */
export type TraceAttribute = {
  key: string
  value: string | TraceLocation | TraceAmount
}

/** A location, which a diff pairs across an edit that moved it. */
export type TraceLocation = {
  source: UnresolvedSourceReference
  position: SourcePosition
}

type TraceAmount = { amount: number; metric: Metric }

/**
 * The activity a trace event records.
 *
 * A closed set, so a category means the same activity whichever origin wrote
 * the input and formatting can partition by it.
 *
 * `garbage-collection-pause` is a span during which the collector stopped the
 * program, and `garbage-collection` is collector work that ran beside it, so
 * the first one's share of a trace is the share of the run spent paused.
 */
export type TraceEventCategory = (typeof TRACE_EVENT_CATEGORIES)[number]

const TRACE_EVENT_CATEGORIES = [
  `script`,
  `parsing`,
  `compilation`,
  `garbage-collection-pause`,
  `garbage-collection`,
  `style`,
  `layout`,
  `paint`,
  `io`,
  `other`,
] as const

export const TRACE_EVENT_CATEGORY_SET = {
  title: `Trace event categories`,
  noun: `trace event`,
  categories: TRACE_EVENT_CATEGORIES,
} as const satisfies CategorySet

/**
 * The categories whose spans stop every other activity of their thread, so the
 * time of a span nested in one is that category's whatever that span's own
 * category.
 */
export const EXCLUSIVE_TRACE_EVENT_CATEGORIES: ReadonlySet<TraceEventCategory> =
  new Set([`garbage-collection-pause`])
