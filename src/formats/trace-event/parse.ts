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
import { parseV8CpuProfile } from '../v8/cpu-profile/parse.ts'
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

  /**
   * Identifies an async event's tree, or a counter among those of its name. The
   * specification gives a duration event no ID, though webpack writes one.
   */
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
  const { trace, calls, cpuProfiles, processName } = new TraceEventParser(
    recordTally,
  ).parse(events)
  const hasCalls = calls.length > 0
  const originHint =
    // First, because the process's name is the traced program's where the writer
    // is a library inside that program.
    documentOrigin(file) ??
    // VizTracer writes its own keys last, so an input cut short lacks them.
    (hasCalls ? `viztracer` : undefined) ??
    // The process's name is the writer's own, so it is a hint only where an
    // origin accepts it.
    processName?.toLowerCase() ??
    (!recordTally.isCutShort && isFromV8Writer(events) ? `d8` : undefined)
  return [
    ...(hasCalls ? [{ ...functionCallStackProfile(calls), originHint }] : []),
    ...(hasCalls && trace.events.length === 0
      ? []
      : [{ ...trace, originHint }]),
    ...cpuProfiles,
  ]
}

/** The ID of the origin whose own keys the document has beside its events. */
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

/**
 * Returns whether the events are from V8's own trace writer, which spells an
 * event's fields in a fixed order.
 *
 * Both V8's shell, d8, and Node.js use the writer. d8 names no process. Node.js
 * names its process in one of the last events, which an input cut short lacks.
 *
 * @see https://github.com/v8/v8/blob/14.8.180/src/libplatform/tracing/trace-writer.cc
 * @see https://github.com/nodejs/node/blob/v22.18.0/src/tracing/node_trace_writer.cc
 */
const isFromV8Writer = ([event]: readonly unknown[]): boolean =>
  isRecord(event) && Object.keys(event).join(`,`).startsWith(V8_WRITER_FIELDS)

const V8_WRITER_FIELDS = `pid,tid,ts,tts,ph,cat,name,dur,tdur,`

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

  readonly #cpuProfiles: CallStackProfile[] = []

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
    cpuProfiles: CallStackProfile[]

    /** The name of the first process that has one. */
    processName: string | undefined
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
      nestSpans(
        thread.spans.filter(span => !span.async),
        traceEvents,
      )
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
        millisecondsPerTimeUnit: 0.001,
        threads,
        events: traceEvents,
      },
      calls,
      cpuProfiles: this.#cpuProfiles,
      processName,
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
        beginSpan(thread, span, record)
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
      case `R`:
        this.#readInstant(record)
        break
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

  #readInstant(record: TraceEventRecord): void {
    const data = isRecord(record.args) ? record.args.data : undefined
    if (record.name === `CpuProfile` && isRecord(data)) {
      this.#readCpuProfile(data.cpuProfile)
      return
    }
    const thread = this.#threadOf(record)
    thread.instants.push(this.#instantOf(record, thread.index))
  }

  /**
   * Reads the V8 CPU profile a `CpuProfile` event holds, as speedscope does.
   *
   * @see https://github.com/jlfwong/speedscope/blob/main/src/import/chrome.ts
   */
  #readCpuProfile(cpuProfile: unknown): void {
    try {
      this.#cpuProfiles.push(
        ...parseV8CpuProfile(cpuProfile, this.#recordTally),
      )
    } catch (error: unknown) {
      if (!(error instanceof FormatParseError)) {
        throw error
      }
      this.#recordTally.skipped(`CPU profile`, `of another shape`)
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
        openSync: [],
        idToOpen: new Map(),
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
   * Ends the span begun with the end event's ID, or else the innermost span, as
   * the specification's nesting of duration events requires. An end event whose
   * ID no open span has ends no span that has another ID. The end event's
   * arguments add to the begin event's, and replace one of the same key.
   */
  #endSpan(record: TraceEventRecord): void {
    const thread = this.#threadOf(record)
    const begun = takeBegunSpan(thread, record.id)
    if (!begun) {
      this.#unbegunEndCount++
      return
    }
    this.#makePendingSpansAsync(thread, begun)
    const { span, threadClock } = begun
    closeSpan(span, record)
    if (threadClock !== undefined && isNumber(record.tts)) {
      span.cpuDuration = record.tts - threadClock
    }
  }

  /**
   * Makes the spans begun after the one that ends async, and stops counting it
   * and them among the thread's synchronous spans.
   *
   * A synchronous call ends after the calls it made, so a span still open when
   * one begun before it ends was pending. The span that ends can have been
   * pending too, which the trace doesn't record.
   */
  #makePendingSpansAsync(thread: ParsedThread, ending: BegunSpan): void {
    const { openSync } = thread
    while (openSync.length > 0 && openSync.at(-1)!.order > ending.order) {
      const { span } = openSync.pop()!
      span.async = true
      span.thread = undefined
      span.beginThread = thread.index
      this.#threadless.push(span)
    }
    if (openSync.at(-1) === ending) {
      openSync.pop()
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
   * The duration events begun, outermost first. One that ended before a later
   * one stays until it is last.
   */
  open: BegunSpan[]

  /** The spans of {@link open} that are not ended and not async. */
  openSync: BegunSpan[]

  /** Per ID, the spans of {@link open} that are not ended, outermost first. */
  idToOpen: Map<TraceEventId, BegunSpan[]>

  /**
   * The thread's spans in the order their events begin them, so a span follows
   * the span it is nested in where the two begin and end at the same times.
   * Includes the spans that turned out to be async.
   */
  spans: TraceSpan[]

  /** The function calls, which {@link spans} excludes. */
  calls: TraceSpan[]
  instants: TraceInstant[]
}

type BegunSpan = {
  span: TraceSpan
  id: TraceEventId | undefined

  /** The begin event's reading of the thread's clock. */
  threadClock: number | undefined

  /** The span's position among the thread's, in the order they began. */
  order: number
  ended: boolean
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

const beginSpan = (
  thread: ParsedThread,
  span: TraceSpan,
  { id, tts }: TraceEventRecord,
): void => {
  const begun: BegunSpan = {
    span,
    id: isTraceEventId(id) ? id : undefined,
    threadClock: tts ?? undefined,
    order: thread.spans.push(span),
    ended: false,
  }
  thread.open.push(begun)
  thread.openSync.push(begun)
  if (begun.id !== undefined) {
    const sharing = thread.idToOpen.get(begun.id)
    if (sharing) {
      sharing.push(begun)
    } else {
      thread.idToOpen.set(begun.id, [begun])
    }
  }
}

/**
 * Removes the span an end event of the given ID ends from the thread's open
 * spans, or returns `undefined` where it ends none.
 */
const takeBegunSpan = (
  { open, idToOpen }: ParsedThread,
  id: unknown,
): BegunSpan | undefined => {
  const matching = isTraceEventId(id) ? idToOpen.get(id) : undefined
  const begun = matching?.at(-1) ?? open.at(-1)
  if (!begun || (!matching && isTraceEventId(id) && begun.id !== undefined)) {
    return undefined
  }

  begun.ended = true
  if (begun.id !== undefined) {
    const sharing = idToOpen.get(begun.id)!
    sharing.pop()
    if (sharing.length === 0) {
      idToOpen.delete(begun.id)
    }
  }
  while (open.at(-1)?.ended) {
    open.pop()
  }
  return begun
}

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
