import {
  either,
  isArray,
  isNumber,
  isRecord,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded, Decoder } from '../../helpers/decode.ts'
import type { CallStackProfile } from '../../modalities/call-stack-profile/index.ts'
import { parseMetric } from '../../modalities/metrics.ts'
import { nameOrUnnamed } from '../../modalities/name.ts'
import type {
  Trace,
  TraceEvent,
  TraceInstant,
  TraceReading,
  TraceSpan,
  TraceThread,
} from '../../modalities/trace/index.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import {
  functionCallStackProfile,
  isFunctionCallCategory,
} from './function-calls.ts'

/** A process, thread, or event ID. */
const isTraceEventId = either(isNumber, isString)

type TraceEventId = Decoded<typeof isTraceEventId>

/**
 * A field that neither times an event nor selects its thread is decoded where it
 * is read, because skipping a begin event makes its end event end another span.
 *
 * @see https://docs.google.com/document/d/1CvAClvFfyA5R-PhYUmn5OOQtYMH4h6I0nSsKchNAySU/preview
 */
const isTraceEvent = object({
  name: isUnknown,

  /** A comma-separated list of categories. */
  cat: isUnknown,

  /** The phase, which selects what the event records. */
  ph: optional(isString),

  /** Microseconds on the tracing clock. */
  ts: optional(isNumber),

  /** Microseconds on the thread's clock, which runs only while it does. */
  tts: optional(isNumber),
  pid: optional(isTraceEventId),
  tid: optional(isTraceEventId),

  /** A complete event's duration in microseconds. */
  dur: optional(isNumber),

  /** A complete event's duration on the thread's clock. */
  tdur: optional(isNumber),
  args: isUnknown,

  /** Identifies an async event's tree, or a counter among those of its name. */
  id: isUnknown,

  /** An ID that is `local` to its process, or `global`. */
  id2: isUnknown,
  scope: isUnknown,
})

type TraceEventRecord = Decoded<typeof isTraceEvent>

export const isTraceEventFile = object({ traceEvents: isArray })

export const parseTraceEvent = (
  file: unknown,
  recordTally: RecordTally,
): (Trace | CallStackProfile)[] => {
  const events = isTraceEventFile(file) ? file.traceEvents : file
  if (!isArray(events)) {
    throw new FormatParseError(`traceEvents must be an array`)
  }
  const { trace, calls } = new TraceEventParser(recordTally).parse(events)
  const hasCalls = calls.length > 0
  const originHint =
    documentOrigin(file) ??
    // VizTracer writes its own keys last, so an input cut short lacks them.
    (hasCalls ? `viztracer` : trace.originHint)
  return [
    ...(hasCalls ? [{ ...functionCallStackProfile(calls), originHint }] : []),
    ...(hasCalls && trace.events.length === 0
      ? []
      : [{ ...trace, originHint }]),
  ]
}

/**
 * The ID of the origin whose own keys the document has beside its events.
 *
 * Takes precedence over the process's name, which is the traced program's
 * where the writer is a library inside that program.
 */
const documentOrigin = (file: unknown): string | undefined =>
  DOCUMENT_ORIGINS.find(([isWrittenBy]) => isWrittenBy(file))?.[1]

const DOCUMENT_ORIGINS: readonly (readonly [Decoder<unknown>, string])[] = [
  // https://github.com/gaogaotiantian/viztracer/blob/1.1.1/src/viztracer/modules/snaptrace.c#L1625
  [object({ viztracer_metadata: isRecord }), `viztracer`],
  // https://github.com/pytorch/pytorch/blob/v2.15.0/third_party/kineto/libkineto/src/output_json.cpp#L473
  [object({ schemaVersion: isNumber, deviceProperties: isArray }), `pytorch`],
  // Bazel writes its version too, but only since 7.0.0.
  // https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/profiler/JsonTraceFileWriter.java#L290-L294
  [
    object({
      otherData: object({ build_id: isString, output_base: isString }),
    }),
    `bazel`,
  ],
]

class TraceEventParser {
  readonly #recordTally: RecordTally

  readonly #pidToName = new Map<TraceEventId, string>()
  readonly #threads = new Map<string, ParsedThread>()

  /**
   * Per process and counter, each of the counter's series' readings. The
   * specification scopes a counter to its process.
   */
  readonly #counters = new Map<string, Counter>()

  /** A trace repeats few category lists, so each is split once. */
  readonly #catToDeclaredCategories = new Map<string, readonly string[]>()

  /** Per category, scope, and ID, the async begin and end events. */
  readonly #asyncTrees = new Map<string, TraceEventRecord[]>()

  /**
   * The events on no thread, in file order. They open the parsed events, so an
   * event's index here is its position there.
   */
  readonly #threadless: (TraceEvent | TraceReading)[] = []

  #lastThread: ParsedThread | undefined
  #unreadPhaseCount = 0
  #unbegunEndCount = 0
  #undecodedEventCount = 0

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public parse(events: readonly unknown[]): {
    trace: Trace & { events: (TraceEvent | TraceReading)[] }

    /** The function calls, which {@link trace} excludes. */
    calls: TraceSpan[]
  } {
    for (const event of events) {
      if (isTraceEvent(event)) {
        this.#read(event)
      } else {
        this.#undecodedEventCount++
      }
    }
    this.#readAsyncTrees()
    this.#tallySkippedRecords()

    const parsedThreads = [...this.#threads.values()]
    const threads = this.#nameThreadsAndGauges(parsedThreads)
    const traceEvents = this.#threadless
    const calls: TraceSpan[] = []
    for (const thread of parsedThreads) {
      nestSpans(thread.spans, traceEvents)
      for (const instant of thread.instants) {
        traceEvents.push(instant)
      }
      // VizTracer writes a call when it returns, so of two calls with one start
      // and end, the caller is the later.
      nestSpans(thread.calls.reverse(), calls)
    }

    const [processName] = this.#pidToName.values()
    return {
      trace: {
        type: `trace`,
        // The process's name is the writer's own, so it is a hint only where an
        // origin accepts it.
        originHint: processName?.toLowerCase(),
        millisecondsPerTimeUnit: 0.001,
        threads,
        events: traceEvents,
      },
      calls,
    }
  }

  #tallySkippedRecords(): void {
    this.#recordTally.skipped(
      `event`,
      `in a phase this format's parser leaves unread`,
      this.#unreadPhaseCount,
    )
    this.#recordTally.skipped(
      `end event`,
      `ending nothing begun`,
      this.#unbegunEndCount,
    )
    this.#recordTally.skipped(
      `event`,
      `of another shape`,
      this.#undecodedEventCount,
    )
  }

  /**
   * Names each thread and each counter series' gauge, and prefixes every name
   * with its process's where the trace records several processes.
   */
  #nameThreadsAndGauges(parsedThreads: ParsedThread[]): TraceThread[] {
    const hasSeveralProcesses =
      new Set([
        ...parsedThreads.map(({ pid }) => pid),
        ...[...this.#counters.values()].map(({ pid }) => pid),
      ]).size > 1
    this.#nameCounterGauges(hasSeveralProcesses)
    return parsedThreads.map(thread => ({
      name: hasSeveralProcesses
        ? `${nameOrUnnamed(this.#pidToName.get(thread.pid))} / ${nameOrUnnamed(thread.name)}`
        : nameOrUnnamed(thread.name),
    }))
  }

  #nameCounterGauges(hasSeveralProcesses: boolean): void {
    for (const { name, pid, seriesToReadings } of this.#counters.values()) {
      for (const [series, readings] of seriesToReadings) {
        // A lone series' name adds nothing to its counter's.
        const counterGauge =
          seriesToReadings.size === 1 ? name : `${name} ${series}`
        const gauge = hasSeveralProcesses
          ? `${nameOrUnnamed(this.#pidToName.get(pid))} / ${counterGauge}`
          : counterGauge
        for (const reading of readings) {
          reading.gauge = gauge
        }
      }
    }
  }

  #read(record: TraceEventRecord): void {
    switch (record.ph ?? ``) {
      case `M`:
        this.#readMetadata(record)
        break
      case `B`: {
        const thread = this.#threadOf(record)
        const span = this.#spanOf(record, thread.index)
        thread.spans.push(span)
        thread.open.push({ span, threadClock: record.tts ?? undefined })
        break
      }
      case `E`:
        this.#endSpan(record)
        break
      case `X`: {
        const thread = this.#threadOf(record)
        const span = this.#spanOf(record, thread.index)
        span.duration = record.dur ?? undefined
        span.cpuDuration = record.tdur ?? undefined
        const spans = isFunctionCallCategory(record.cat)
          ? thread.calls
          : thread.spans
        spans.push(span)
        break
      }
      case `i`:
      case `I`:
      case `R`: {
        const thread = this.#threadOf(record)
        thread.instants.push(this.#instantOf(record, thread.index))
        break
      }
      case `C`:
        this.#readCounter(record)
        break
      case `b`:
      case `S`:
      case `e`:
      case `F`:
        this.#addToAsyncTree(record)
        break
      case `n`:
        this.#threadless.push(this.#instantOf(record, undefined))
        break
      default:
        this.#unreadPhaseCount++
    }
  }

  #addToAsyncTree(record: TraceEventRecord): void {
    const key = asyncKey(record)
    let tree = this.#asyncTrees.get(key)
    if (!tree) {
      tree = []
      this.#asyncTrees.set(key, tree)
    }
    tree.push(record)
  }

  #readMetadata({ name, pid, tid, args }: TraceEventRecord): void {
    // Clang names its only thread with an empty string.
    const value = isRecord(args) ? args.name : undefined
    if (typeof value !== `string` || value === ``) {
      return
    }
    if (name === `process_name`) {
      this.#pidToName.set(pid ?? 0, value)
    } else if (name === `thread_name`) {
      this.#threadOf({ pid, tid }).name = value
    }
  }

  #threadOf(record: Pick<TraceEventRecord, `pid` | `tid`>): ParsedThread {
    const { pid, tid } = threadIdsOf(record)
    // Consecutive events are mostly one thread's.
    const last = this.#lastThread
    if (last?.pid === pid && last.tid === tid) {
      return last
    }

    const key = threadKey(record)
    let thread = this.#threads.get(key)
    if (!thread) {
      thread = {
        index: this.#threads.size,
        pid,
        tid,
        name: undefined,
        open: [],
        spans: [],
        calls: [],
        instants: [],
      }
      this.#threads.set(key, thread)
    }
    this.#lastThread = thread
    return thread
  }

  /**
   * Ends the innermost span begun on the thread, as the specification's
   * nesting of duration events requires. The end event's arguments add to the
   * begin event's, and replace one of the same key.
   */
  #endSpan(record: TraceEventRecord): void {
    const thread = this.#threadOf(record)
    const begun = thread.open.pop()
    if (!begun) {
      this.#unbegunEndCount++
      return
    }
    const { span, threadClock } = begun
    closeSpan(span, record)
    if (threadClock !== undefined && isNumber(record.tts)) {
      span.cpuDuration = record.tts - threadClock
    }
  }

  /**
   * Pairs each tree's async begin and end events and nests the spans by the
   * order they begin and end in. The specification orders a tree's events by
   * timestamp, and Clang writes both of a span's events when the span ends.
   */
  #readAsyncTrees(): void {
    for (const tree of this.#asyncTrees.values()) {
      type BegunAsyncSpan = {
        span: TraceSpan
        position: number
        ended: boolean
      }
      /** The spans begun, outermost first, of which the last is not ended. */
      const begun: BegunAsyncSpan[] = []
      /** Per name, the spans begun and not yet ended, outermost first. */
      const nameToOpen = new Map<string, BegunAsyncSpan[]>()
      for (const record of tree.sort(
        (record1, record2) => (record1.ts ?? 0) - (record2.ts ?? 0),
      )) {
        if (record.ph === `b` || record.ph === `S`) {
          while (begun.at(-1)?.ended) {
            begun.pop()
          }
          const span = this.#spanOf(record, undefined)
          span.async = true
          span.beginThread = this.#threads.get(threadKey(record))?.index
          span.parent = begun.at(-1)?.position
          const entry = {
            span,
            position: this.#threadless.push(span) - 1,
            ended: false,
          }
          begun.push(entry)
          let open = nameToOpen.get(span.name)
          if (!open) {
            open = []
            nameToOpen.set(span.name, open)
          }
          open.push(entry)
          continue
        }

        // An end event ends the innermost span sharing its name.
        const entry = nameToOpen.get(stringOrEmpty(record.name))?.pop()
        if (entry) {
          entry.ended = true
          closeSpan(entry.span, record)
        } else {
          // The Dart VM never begins its `LoadScript` event, see
          // https://github.com/dart-lang/sdk/issues/65274.
          this.#unbegunEndCount++
        }
      }
    }
  }

  /**
   * A counter event states one or more series, each of which is a gauge. The
   * specification leaves a series' unit unstated.
   */
  #readCounter({ id, ts, args, ...record }: TraceEventRecord): void {
    const name = stringOrEmpty(record.name)
    const pid = record.pid ?? 0
    const counterName = isTraceEventId(id) ? `${name}[${id}]` : name
    const counter = this.#counterOf(pid, counterName)
    for (const [seriesName, arg] of Object.entries(
      isRecord(args) ? args : {},
    )) {
      const value = counterValue(arg)
      if (value === undefined) {
        continue
      }
      const reading: TraceReading = {
        type: `reading`,
        gauge: counterName,
        metric: COUNTER_METRIC,
        time: ts ?? undefined,
        value,
      }
      let readings = counter.seriesToReadings.get(seriesName)
      if (!readings) {
        readings = []
        counter.seriesToReadings.set(seriesName, readings)
      }
      readings.push(reading)
      this.#threadless.push(reading)
    }
  }

  #counterOf(pid: TraceEventId, name: string): Counter {
    const key = `${pid}\0${name}`
    let counter = this.#counters.get(key)
    if (!counter) {
      counter = { name, pid, seriesToReadings: new Map() }
      this.#counters.set(key, counter)
    }
    return counter
  }

  #spanOf(
    { name, cat, ts, args }: TraceEventRecord,
    thread: number | undefined,
  ): TraceSpan {
    return {
      type: `span`,
      name: stringOrEmpty(name),
      declaredCategories: this.#declaredCategoriesOf(cat),
      thread,
      start: ts ?? undefined,
      arguments: isRecord(args) ? args : undefined,
    }
  }

  #instantOf(
    { name, cat, ts, args }: TraceEventRecord,
    thread: number | undefined,
  ): TraceInstant {
    return {
      type: `instant`,
      name: stringOrEmpty(name),
      declaredCategories: this.#declaredCategoriesOf(cat),
      thread,
      time: ts ?? undefined,
      arguments: isRecord(args) ? args : undefined,
    }
  }

  #declaredCategoriesOf(cat: unknown): readonly string[] | undefined {
    if (!isString(cat) || cat === ``) {
      return undefined
    }
    let categories = this.#catToDeclaredCategories.get(cat)
    if (!categories) {
      categories = cat.split(`,`)
      this.#catToDeclaredCategories.set(cat, categories)
    }
    return categories
  }
}

type Counter = {
  name: string
  pid: TraceEventId
  seriesToReadings: Map<string, TraceReading[]>
}

type ParsedThread = {
  /** The thread's index in {@link Trace.threads}. */
  index: number
  pid: TraceEventId
  tid: TraceEventId
  name: string | undefined

  /**
   * The duration events begun and not yet ended, outermost first, each with
   * its begin event's reading of the thread's clock.
   */
  open: { span: TraceSpan; threadClock: number | undefined }[]

  /**
   * The thread's spans in the order their events begin them, so a span follows
   * the span it is nested in where the two begin and end at the same times.
   */
  spans: TraceSpan[]

  /** The function calls, which {@link spans} excludes. */
  calls: TraceSpan[]
  instants: TraceInstant[]
}

const COUNTER_METRIC = parseMetric({ name: `value`, unit: `none` })

/**
 * The Dart VM writes a counter's value as a string:
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/heap.cc.
 */
const counterValue = (value: unknown): number | undefined => {
  if (isNumber(value)) {
    return value
  }
  return isString(value) && INTEGER.test(value) ? Number(value) : undefined
}

const INTEGER = /^-?\d{1,19}$/u

const closeSpan = (span: TraceSpan, { ts, args }: TraceEventRecord): void => {
  if (span.start !== undefined && isNumber(ts)) {
    span.duration = ts - span.start
  }
  if (isRecord(args)) {
    span.arguments = span.arguments ? { ...span.arguments, ...args } : args
  }
}

const threadKey = (record: Pick<TraceEventRecord, `pid` | `tid`>): string => {
  const { pid, tid } = threadIdsOf(record)
  return `${pid}\0${tid}`
}

const threadIdsOf = ({
  pid,
  tid,
}: Pick<TraceEventRecord, `pid` | `tid`>): {
  pid: TraceEventId
  tid: TraceEventId
} => ({ pid: pid ?? 0, tid: tid ?? pid ?? 0 })

const asyncKey = ({ cat, scope, id, id2, pid }: TraceEventRecord): string => {
  // A local ID is unique within its process only.
  const { local, global } = isRecord(id2) ? id2 : {}
  const treeId = isTraceEventId(local)
    ? `${pid ?? ``}:${local}`
    : ([global, id].find(isTraceEventId) ?? ``)
  return `${stringOrEmpty(cat)}\0${stringOrEmpty(scope)}\0${treeId}`
}

const stringOrEmpty = (value: unknown): string => (isString(value) ? value : ``)

/**
 * Appends a thread's spans to {@link events}, each after the span it is nested
 * in, and sets each span's parent to the innermost span containing it.
 *
 * The specification nests a thread's duration events and lets complete events
 * appear in any order, so nesting is by containment over the thread's spans
 * sorted by start. A span that overlaps another without being contained is
 * nested in the innermost span that does contain it, and the span it overlaps
 * contains no later span.
 *
 * A span contains one that ends up to {@link TIME_ROUNDING} after it.
 */
const nestSpans = (
  spans: TraceSpan[],
  events: (TraceEvent | TraceReading)[],
): void => {
  const endOf = ({ start = 0, duration = 0 }: TraceSpan) => start + duration
  spans.sort(
    (span1, span2) =>
      (span1.start ?? 0) - (span2.start ?? 0) || endOf(span2) - endOf(span1),
  )

  /** The spans the current one may be nested in, outermost first. */
  const containing: { position: number; start: number; end: number }[] = []
  for (const span of spans) {
    const start = span.start ?? 0
    const end = endOf(span)
    // A span that outlasts the innermost candidate overlaps it without being
    // nested in it, so that candidate contains nothing later either.
    while (
      containing.length > 0 &&
      (isBefore(containing.at(-1)!, start, end) ||
        containing.at(-1)!.end + TIME_ROUNDING < end)
    ) {
      containing.pop()
    }
    span.parent = containing.at(-1)?.position
    containing.push({ position: events.push(span) - 1, start, end })
  }
}

/**
 * The microseconds by which the computed ends of two spans that ended at once
 * can differ. VizTracer rounds a start to the nanosecond and writes a duration
 * unrounded, and a coarse clock reads one time for a function's end and its
 * caller's. See
 * https://github.com/gaogaotiantian/viztracer/blob/1.1.1/src/viztracer/modules/quicktime.h.
 */
const TIME_ROUNDING = 0.001

/**
 * Whether {@link candidate} ended before a span from {@link start} to
 * {@link end} began. A span of no duration at the candidate's end is inside
 * it, unless the candidate has no duration either.
 */
const isBefore = (
  candidate: { start: number; end: number },
  start: number,
  end: number,
): boolean =>
  candidate.end < start ||
  (candidate.end === start && (end > start || candidate.start === start))
