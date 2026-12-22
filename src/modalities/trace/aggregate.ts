import {
  formatPosition,
  makeSourceLocation,
  unresolvedSourceReferenceString,
} from '../../location.ts'
import type { SourceLocation } from '../../location.ts'
import type {
  AggregationProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import { originSpecOf } from '../../origins/index.ts'
import type { OriginDetector, ResolvedOriginSpec } from '../../origins/index.ts'
import type { InputAggregator, OtherSideInput } from '../aggregator.ts'
import type { Metric } from '../metric.ts'
import { nameOrUnnamed } from '../name.ts'
import { FunctionRegistry, StackFrameTable } from '../stack-frame.ts'
import type { RegisteredFunction, StackFrame } from '../stack-frame.ts'
import { forEachAsyncWork } from './thread-work.ts'
import type { ThreadInterval } from './thread-work.ts'
import { EXCLUSIVE_TRACE_EVENT_CATEGORIES } from './type.ts'
import type {
  Trace,
  TraceAttribute,
  TraceEvent,
  TraceEventCategory,
  TraceInstant,
  TraceLocation,
  TraceReading,
  TraceSpan,
} from './type.ts'

export type AggregatedTrace = {
  type: `trace`

  /** @see {@link AggregatedCallStackProfile.context} */
  context: ProfileToMdContext

  /** The number of spans and instants recorded. */
  eventCount: number

  /**
   * The milliseconds from the earliest time the recording, an event, or a
   * reading states to the latest, or `undefined` when the input times none.
   */
  duration: number | undefined

  /**
   * Whether any thread span is nested in another, so self and total time
   * differ.
   */
  hasNesting: boolean

  hasCpuTime: boolean

  threads: AggregatedTraceThread[]

  /**
   * Category to the summed self time and count of that category's events. A
   * span nested in a span of an exclusive category counts toward that
   * category. An async span adds its time only where it is its thread's work
   * (`OriginSpec.isThreadWork`).
   */
  categoryToStats: Map<TraceEventCategory, AggregatedTraceStats>
  spans: AggregatedTraceSpan[]
  instants: AggregatedTraceInstant[]
  gauges: AggregatedTraceGauge[]

  /** The functions events are about, each at the index its ID is. */
  functions: AggregatedTraceFunction[]
}

/** A number of events and the milliseconds their threads spent in them. */
export type AggregatedTraceStats = {
  /**
   * `undefined` where no event's time is its thread's, as no instant's and no
   * untimed span's is, nor an async span's unless it is its thread's work.
   */
  time: number | undefined
  count: number
}

/**
 * The events sharing one of an entity's breakdown keys. A span's time excludes
 * the spans nested in it that share its entity and the key.
 */
export type AggregatedTraceBreakdownStats = {
  time: number
  count: number

  /** The longest event's milliseconds. */
  max: number
}

/** The events sharing one of an attribute's string or location values. */
export type AggregatedTraceAttributeValue = AggregatedTraceBreakdownStats & {
  /** Set when the value is a location. */
  location?: SourceLocation
}

export type AggregatedTraceThread = AggregatedTraceStats & {
  /** An index that uniquely identifies this thread. */
  id: number
  name: string
}

export type AggregatedTraceFunction = RegisteredFunction

/** Every span sharing a name. */
export type AggregatedTraceSpan = {
  type: `span`

  /** An index that uniquely identifies this entity among spans and instants. */
  id: number
  name: string
  location?: undefined
  category: TraceEventCategory

  /**
   * Whether the spans are async spans, whose time is the time that elapsed.
   * An async span and a thread span sharing a name are two entities.
   */
  async: boolean

  /** The number of spans, including those the input never ends. */
  count: number

  timedCount: number

  cpuTimedCount: number

  /**
   * The summed milliseconds within the spans, excluding their children. An
   * async span adds nothing, because its time is not a thread's.
   */
  selfTime: number

  /** The milliseconds of the span with the most self time. */
  maxSelfTime: number

  /**
   * The summed milliseconds within the spans, including their children. A
   * span nested in another of the same name adds nothing, because the outer
   * span's duration already includes it.
   */
  totalTime: number

  /** The longest span's milliseconds. */
  maxTime: number

  /** @see {@link selfTime}, in milliseconds of CPU time. */
  selfCpuTime: number

  /** @see {@link maxSelfTime}, in milliseconds of CPU time. */
  maxSelfCpuTime: number

  /** @see {@link maxTime}, in milliseconds of CPU time. */
  maxCpuTime: number

  /** @see {@link totalTime}, in milliseconds of CPU time. */
  totalCpuTime: number

  /** Attribute key to each of its string or location values' share of the spans. */
  attributeToValues: Map<string, Map<string, AggregatedTraceAttributeValue>>

  attributeToAmount: Map<string, AggregatedTraceAmount>

  threadIdToStats: Map<number, AggregatedTraceBreakdownStats>

  functionIdToStats: Map<number, AggregatedTraceBreakdownStats>

  /** Parent span ID to the spans nested directly in a span of that name. */
  parentIdToStats: Map<number, AggregatedTraceBreakdownStats>

  /** Like {@link parentIdToStats}, with the spans' self time. */
  parentIdToSelfStats: Map<number, AggregatedTraceBreakdownStats>

  /** Child span ID to the spans of that name nested directly in these. */
  childIdToStats: Map<number, AggregatedTraceBreakdownStats>

  instances: AggregatedTraceInstance[]
}

/** One span with a duration. */
export type AggregatedTraceInstance = {
  /** Milliseconds from the trace's start, or `undefined` for an untimed span. */
  start: number | undefined
  time: number

  /** The span's CPU time in milliseconds, when recorded. */
  cpuTime: number | undefined
  threadId: number | undefined
  attributes: readonly TraceAttribute[] | undefined
}

export type AggregatedTraceAmount = {
  metric: Metric

  /** The number of events recording an amount, and their summed time. */
  count: number
  time: number

  /**
   * The events' summed amounts. A span nested in another of the same name adds
   * nothing, because the outer span's amount already includes it.
   */
  total: number
  max: number
}

/** Every instant sharing a name. */
export type AggregatedTraceInstant = {
  type: `instant`

  /** An index that uniquely identifies this entity among spans and instants. */
  id: number
  name: string
  location?: undefined
  category: TraceEventCategory
  count: number

  /**
   * Attribute key to the number of instants with each of its string or location
   * values.
   */
  attributeToValues: Map<string, Map<string, AggregatedTraceAttributeValue>>

  attributeToAmount: Map<string, AggregatedTraceAmount>

  threadIdToStats: Map<number, AggregatedTraceBreakdownStats>

  functionIdToStats: Map<number, AggregatedTraceBreakdownStats>
}

export type AggregatedTraceEntity = AggregatedTraceSpan | AggregatedTraceInstant

export type AggregatedTraceGaugeTiming = {
  /**
   * The milliseconds from the trace's start to the earliest reading at the
   * gauge's minimum.
   */
  minTime: number

  /** @see {@link minTime}, for the earliest reading at the gauge's maximum. */
  maxTime: number

  /** The mean weighted by the time from each reading to the next. */
  mean: number
}

export type AggregatedTraceGauge = {
  /** Unique among the gauges of its {@link thread}. */
  name: string

  /** The name of the thread the gauge is a quantity of, if it is one's. */
  thread: string | undefined
  metric: Metric

  count: number
  min: number
  max: number

  /** The earliest reading's value, or the first one's when none is timed. */
  first: number

  /** The latest reading's value, or the last one's when none is timed. */
  last: number

  /** What the readings' times state, or `undefined` when they are untimed. */
  timing: AggregatedTraceGaugeTiming | undefined

  /**
   * The gauge's level across the trace: the highest reading within each equal
   * part of the recorded duration, or of the readings' order when they are
   * untimed. A part with no reading holds the level of the reading before it,
   * and is `undefined` before the first reading.
   */
  trend: (number | undefined)[]
}

export class TraceAggregator implements InputAggregator<AggregatedTrace> {
  readonly #trace: Trace
  readonly #frames: StackFrame[]

  public constructor(trace: Trace) {
    this.#trace = trace
    this.#frames = trace.frames ?? []
  }

  public detectOrigin(detector: OriginDetector): void {
    if (this.#trace.originHint !== undefined) {
      detector.hint(this.#trace.originHint)
    }
    StackFrameTable.for(this.#frames).addToDetector(detector)
    detector.addTraceEvents(this.#trace.events)
  }

  public linelessFunctionKeys(
    context: ProfileToMdContext,
  ): ReadonlySet<string> {
    return StackFrameTable.for(this.#frames)
      .resolve(context)
      .linelessFunctionKeys()
  }

  public aggregate(
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSide?: OtherSideInput,
  ): AggregatedTrace {
    return new EventsAggregator(
      this.#trace,
      new FunctionRegistry(
        StackFrameTable.for(this.#frames).resolve(context),
        func => func,
        options,
        context,
        otherSide,
      ),
      options,
      context,
    ).aggregate()
  }
}

class EventsAggregator {
  readonly #trace: Trace

  /** The functions events are about, whose frames are {@link Trace.frames}. */
  readonly #functions: FunctionRegistry<AggregatedTraceFunction>
  readonly #options: AggregationProfileToMdOptions
  readonly #context: ProfileToMdContext
  readonly #normalize: ResolvedOriginSpec[`normalizeTraceEvent`]
  readonly #categorize: ResolvedOriginSpec[`categorizeTraceEvent`]
  readonly #isThreadWork: ResolvedOriginSpec[`isThreadWork`]
  readonly #gaugeMetric: ResolvedOriginSpec[`gaugeMetric`]
  readonly #gaugeOwnerOf: ReturnType<ResolvedOriginSpec[`gaugeOwnerOf`]>
  readonly #scale: number

  /**
   * Per index in {@link Trace.threads}, its spans' intervals, collected only for
   * an origin whose async spans can be their threads' work.
   */
  readonly #threadIntervals = new Map<number, ThreadInterval[]>()

  readonly #nameToSpan = new Map<string, AggregatedTraceSpan>()
  readonly #nameToAsyncSpan = new Map<string, AggregatedTraceSpan>()
  readonly #nameToInstant = new Map<string, AggregatedTraceInstant>()

  /** Per name, and per thread for a thread's gauge, the gauge's readings. */
  readonly #keyToGauge = new Map<string, GaugeReadings>()
  readonly #threads: AggregatedTraceThread[]

  /**
   * Per index in {@link Trace.threads}, the thread it aggregates into. Threads
   * sharing a name are one thread, because a pool's threads are told apart
   * only by IDs that differ per run.
   */
  readonly #parsedThreads: AggregatedTraceThread[]
  readonly #categoryToStats = new Map<
    TraceEventCategory,
    AggregatedTraceStats
  >()

  /** The spans the next span may be nested in, outermost first. */
  readonly #open: OpenSpan[] = []

  /** Per span ID, how many of its spans are open. */
  readonly #openCounts: number[] = []

  /** The stats and amounts an open span's time counts toward. */
  readonly #openStats = new Set<CountedStats[number]>()

  /**
   * The position of each span the origin dropped, to the position of the span
   * its children are nested in.
   */
  readonly #droppedSpanToParent = new Map<number, number | undefined>()

  #start = Infinity
  #end = -Infinity
  #eventCount = 0
  #hasNesting = false
  #hasCpuTime = false

  public constructor(
    trace: Trace,
    functions: FunctionRegistry<AggregatedTraceFunction>,
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
  ) {
    this.#trace = trace
    this.#functions = functions
    this.#options = options
    this.#context = context
    const {
      normalizeTraceEvent,
      categorizeTraceEvent,
      isThreadWork,
      gaugeMetric,
      gaugeOwnerOf,
    } = originSpecOf(context.origin)
    this.#gaugeMetric = gaugeMetric
    this.#gaugeOwnerOf = gaugeOwnerOf(trace.events)
    this.#normalize = normalizeTraceEvent
    this.#categorize = categorizeTraceEvent
    this.#isThreadWork = isThreadWork
    this.#scale = trace.millisecondsPerTimeUnit
    const nameToThread = new Map<string, AggregatedTraceThread>()
    this.#parsedThreads = trace.threads.map(parsed => {
      const name = nameOrUnnamed(parsed.name)
      let thread = nameToThread.get(name)
      if (!thread) {
        thread = { id: nameToThread.size, name, time: undefined, count: 0 }
        nameToThread.set(name, thread)
      }
      return thread
    })
    this.#threads = [...nameToThread.values()]
  }

  public aggregate(): AggregatedTrace {
    this.#time(this.#trace.recordingStart)
    this.#time(this.#trace.recordingEnd)
    this.#aggregateEvents()
    this.#closeSpansOutside(undefined)
    this.#categorizeAsyncWork()

    const spans = [
      ...this.#nameToSpan.values(),
      ...this.#nameToAsyncSpan.values(),
    ]
    const timed = this.#start <= this.#end
    if (timed) {
      this.#measureStartsFromTraceStart(spans)
    }

    return {
      type: `trace`,
      context: this.#context,
      eventCount: this.#eventCount,
      duration: timed ? this.#end - this.#start : undefined,
      hasNesting: this.#hasNesting,
      hasCpuTime: this.#hasCpuTime,
      // A thread the trace declares and records nothing on shows nowhere.
      threads: this.#threads.filter(({ count }) => count > 0),
      categoryToStats: this.#categoryToStats,
      spans,
      instants: [...this.#nameToInstant.values()],
      gauges: [...this.#keyToGauge.values()].map(readings =>
        aggregateGauge(readings, this.#start, this.#end - this.#start),
      ),
      functions: this.#categorizedFunctions(),
    }
  }

  #categorizedFunctions(): AggregatedTraceFunction[] {
    const functions = this.#functions.functions()
    if (functions.length === 0) {
      return functions
    }
    const categories = this.#options.categorizeFunctions(
      functions,
      this.#context,
    )
    for (const [index, func] of functions.entries()) {
      func.category = categories[index]!
    }
    return functions
  }

  // Kept out of `aggregate`, so V8 never switches into Maglev's code for
  // `aggregate` partway through this loop. Node.js 24's V8 rebuilds the object
  // `aggregate` returns when that code bails out, sharing its floating-point
  // field across calls, so a later trace's duration overwrites an earlier one's:
  // https://github.com/nodejs/node/issues/66457
  #aggregateEvents(): void {
    let position = 0
    for (const parsed of this.#trace.events) {
      this.#aggregateParsed(parsed, position++)
    }
  }

  #measureStartsFromTraceStart(spans: AggregatedTraceSpan[]): void {
    for (const span of spans) {
      for (const instance of span.instances) {
        if (instance.start !== undefined) {
          instance.start -= this.#start
        }
      }
    }
  }

  #aggregateParsed(parsed: TraceEvent | TraceReading, position: number): void {
    if (parsed.type === `reading`) {
      this.#aggregateReading(parsed)
      return
    }

    const normalized = this.#normalize(parsed, this.#context.format)
    if (normalized === null) {
      if (parsed.type === `span`) {
        this.#droppedSpanToParent.set(
          position,
          this.#parentPosition(parsed.parent),
        )
      }
      return
    }

    let event
    if (`event` in normalized) {
      ;({ event } = normalized)
      const owner = this.#gaugeOwnerOf(parsed)
      for (const reading of normalized.readings) {
        this.#aggregateReading(
          owner === undefined
            ? reading
            : { ...reading, gauge: `${owner} / ${reading.gauge}` },
        )
      }
    } else {
      event = normalized
    }

    this.#eventCount++
    if (event.type === `span`) {
      this.#aggregateSpan(event, position)
    } else {
      this.#time(event.time)
      const instant = this.#instantOf(event)
      this.#categoryStats(instant.category).count++
      this.#countEvent(instant, event, 0, undefined)
    }
  }

  /**
   * The position of the span a span at {@link parent} nests its children in:
   * itself, or its nearest kept ancestor when the origin dropped it, so a
   * child's time still counts as that ancestor's child time.
   */
  #parentPosition(parent: number | undefined): number | undefined {
    return parent !== undefined && this.#droppedSpanToParent.has(parent)
      ? this.#droppedSpanToParent.get(parent)
      : parent
  }

  #aggregateSpan(event: TraceSpan, position: number): void {
    const span = this.#spanOf(event)
    const start = this.#time(event.start)
    const time =
      event.duration === undefined ? undefined : event.duration * this.#scale
    const cpuTime =
      event.cpuDuration === undefined ? 0 : event.cpuDuration * this.#scale
    if (event.cpuDuration !== undefined) {
      this.#hasCpuTime = true
      span.cpuTimedCount++
      span.maxCpuTime = Math.max(span.maxCpuTime, cpuTime)
    }
    if (start !== undefined && time !== undefined) {
      this.#end = Math.max(this.#end, start + time)
      this.#addThreadInterval(event, span, start, time)
    }

    const parent = this.#closeSpansOutside(this.#parentPosition(event.parent))
    const countedStats: CountedStats | undefined =
      time === undefined ? undefined : []
    const { thread, attributes } = this.#countEvent(
      span,
      event,
      time ?? 0,
      countedStats,
    )
    if (time !== undefined) {
      span.timedCount++
      span.maxTime = Math.max(span.maxTime, time)
      span.instances.push({
        start,
        time,
        cpuTime: event.cpuDuration === undefined ? undefined : cpuTime,
        threadId: thread?.id,
        attributes,
      })
    }

    this.#openSpan({
      span,
      parent,
      position,
      thread,
      countedStats,
      duration: event.duration ?? 0,
      cpuDuration: event.cpuDuration ?? 0,
    })
  }

  #addThreadInterval(
    { name, thread: spanThread, beginThread }: TraceSpan,
    { async: isAsync, category }: AggregatedTraceSpan,
    start: number,
    time: number,
  ): void {
    const thread = spanThread ?? beginThread
    if (
      !this.#isThreadWork ||
      thread === undefined ||
      (isAsync && !this.#isThreadWork({ name }))
    ) {
      return
    }
    let intervals = this.#threadIntervals.get(thread)
    if (!intervals) {
      intervals = []
      this.#threadIntervals.set(thread, intervals)
    }
    intervals.push({ start, end: start + time, category, isAsync })
    if (isAsync) {
      addTime(this.#categoryStats(category), 0)
      addTime(this.#parsedThreads[thread]!, 0)
    }
  }

  /** Counts each thread's time in its async work toward that work's category. */
  #categorizeAsyncWork(): void {
    for (const [index, intervals] of this.#threadIntervals) {
      forEachAsyncWork(intervals, (from, to, time) => {
        addTime(this.#categoryStats(to), time)
        if (from === undefined) {
          addTime(this.#parsedThreads[index]!, time)
        } else {
          const stats = this.#categoryStats(from)
          // Rounding can leave the difference just below zero.
          stats.time = Math.max((stats.time ?? 0) - time, 0)
        }
      })
    }
  }

  /**
   * Adds a span's time to its parent's nested time and to its entity's total,
   * and leaves it open for the spans nested in it.
   */
  #openSpan({
    span,
    parent,
    position,
    thread,
    countedStats,
    duration,
    cpuDuration,
  }: Pick<
    OpenSpan,
    `span` | `position` | `thread` | `countedStats` | `duration` | `cpuDuration`
  > & { parent: OpenSpan | undefined }): void {
    const time = duration * this.#scale
    if (parent) {
      if (!span.async) {
        this.#hasNesting = true
      }
      parent.childDuration += duration
      parent.childCpuDuration += cpuDuration
      this.#addStats(span.parentIdToStats, parent.span.id, time, countedStats)
      this.#addStats(parent.span.childIdToStats, span.id, time, countedStats)
    }
    // A span nested in another of its name adds nothing to their total, which
    // the outer span's time already includes.
    const openCount = this.#openCounts[span.id] ?? 0
    if (openCount === 0) {
      span.totalTime += time
      span.totalCpuTime += cpuDuration * this.#scale
    }
    // An untimed span has no time to include the spans nested in it.
    if (countedStats) {
      this.#openCounts[span.id] = openCount + 1
    }
    this.#open.push({
      span,
      parent: parent?.span,
      position,
      thread,
      countedStats,
      exclusiveCategory: EXCLUSIVE_TRACE_EVENT_CATEGORIES.has(span.category)
        ? span.category
        : parent?.exclusiveCategory,
      duration,
      cpuDuration,
      childDuration: 0,
      childCpuDuration: 0,
    })
  }

  /**
   * Closes every open span not containing the span at {@link position}, and
   * returns that span. Each span follows the span it is nested in and precedes
   * every later span outside that one, so the span at {@link position} is open.
   */
  #closeSpansOutside(position: number | undefined): OpenSpan | undefined {
    while (this.#open.length > 0 && this.#open.at(-1)!.position !== position) {
      this.#closeSpan(this.#open.pop()!)
    }
    const parent = this.#open.at(-1)
    if (position !== undefined && !parent) {
      throw new Error(
        `a trace's span must follow the span at its parent position and precede every later span outside it, got: ${position}`,
      )
    }
    return parent
  }

  /** Adds a span's self time once every span nested in it is read. */
  #closeSpan({
    span,
    parent,
    thread,
    countedStats,
    exclusiveCategory,
    duration,
    cpuDuration,
    childDuration,
    childCpuDuration,
  }: OpenSpan): void {
    if (countedStats) {
      this.#openCounts[span.id]!--
      for (const stats of countedStats) {
        this.#openStats.delete(stats)
      }
    }
    // A span partly overlapping its parent can make the nested time exceed
    // the parent's own.
    const selfTime = span.async
      ? 0
      : Math.max(duration - childDuration, 0) * this.#scale
    const selfCpuTime =
      Math.max(cpuDuration - childCpuDuration, 0) * this.#scale
    span.selfTime += selfTime
    span.maxSelfTime = Math.max(span.maxSelfTime, selfTime)
    if (parent) {
      this.#addStats(span.parentIdToSelfStats, parent.id, selfTime, undefined)
    }
    span.selfCpuTime += selfCpuTime
    span.maxSelfCpuTime = Math.max(span.maxSelfCpuTime, selfCpuTime)
    const categoryStats = this.#categoryStats(
      exclusiveCategory ?? span.category,
    )
    categoryStats.count++
    if (span.async || !countedStats) {
      return
    }
    addTime(categoryStats, selfTime)
    if (thread) {
      addTime(thread, selfTime)
    }
  }

  #categoryStats(category: TraceEventCategory): AggregatedTraceStats {
    let stats = this.#categoryToStats.get(category)
    if (!stats) {
      stats = { time: undefined, count: 0 }
      this.#categoryToStats.set(category, stats)
    }
    return stats
  }

  #countEvent(
    entity: AggregatedTraceEntity,
    event: TraceEvent,
    time: number,
    countedStats: CountedStats | undefined,
  ): {
    thread: AggregatedTraceThread | undefined
    attributes: readonly TraceAttribute[] | undefined
  } {
    entity.count++
    const thread =
      event.thread === undefined ? undefined : this.#parsedThreads[event.thread]
    if (thread) {
      thread.count++
      this.#addStats(entity.threadIdToStats, thread.id, time, countedStats)
    }
    const func =
      event.frame === undefined
        ? undefined
        : this.#functions.ofFrame(event.frame)
    if (func) {
      this.#addStats(entity.functionIdToStats, func.id, time, countedStats)
    }
    const attributes = namedAttributes(attributesOf(event))
    this.#addAttributes(entity, attributes, time, countedStats)
    return { thread, attributes }
  }

  #addAttributes(
    entity: AggregatedTraceEntity,
    attributes: readonly TraceAttribute[] | undefined,
    time: number,
    countedStats: CountedStats | undefined,
  ): void {
    if (!attributes) {
      return
    }
    for (const { key, value } of attributes) {
      if (typeof value === `string` || `source` in value) {
        let values = entity.attributeToValues.get(key)
        if (!values) {
          values = new Map()
          entity.attributeToValues.set(key, values)
        }
        if (typeof value === `string`) {
          this.#addStats(values, value, time, countedStats)
          continue
        }
        const stats: AggregatedTraceAttributeValue = this.#addStats(
          values,
          traceLocationString(value),
          time,
          countedStats,
        )
        stats.location ??= makeSourceLocation(value.source, value.position)
        continue
      }

      let amount = entity.attributeToAmount.get(key)
      if (!amount) {
        amount = {
          metric: value.metric,
          count: 0,
          time: 0,
          total: 0,
          max: value.amount,
        }
        entity.attributeToAmount.set(key, amount)
      }
      amount.count++
      amount.max = Math.max(amount.max, value.amount)
      if (this.#addTime(amount, time, countedStats)) {
        amount.total += value.amount
      }
    }
  }

  #addStats<Key>(
    keyToStats: Map<Key, AggregatedTraceBreakdownStats>,
    key: Key,
    time: number,
    countedStats: CountedStats | undefined,
  ): AggregatedTraceBreakdownStats {
    let stats = keyToStats.get(key)
    if (!stats) {
      stats = { count: 0, time: 0, max: time }
      keyToStats.set(key, stats)
    }
    stats.count++
    stats.max = Math.max(stats.max, time)
    this.#addTime(stats, time, countedStats)
    return stats
  }

  /**
   * Adds an event's time to {@link stats}, unless the event is nested in a span
   * whose time is in them already. Records {@link stats} in {@link countedStats},
   * which is `undefined` when no event's time includes another's.
   *
   * Returns whether it added the time.
   */
  #addTime(
    stats: CountedStats[number],
    time: number,
    countedStats: CountedStats | undefined,
  ): boolean {
    if (countedStats) {
      if (this.#openStats.has(stats)) {
        return false
      }
      this.#openStats.add(stats)
      countedStats.push(stats)
    }
    stats.time += time
    return true
  }

  #aggregateReading({
    gauge: recordedGauge,
    thread: threadIndex,
    metric,
    time,
    value,
  }: TraceReading): void {
    const gauge = nameOrUnnamed(recordedGauge)
    const thread =
      threadIndex === undefined ? undefined : this.#parsedThreads[threadIndex]
    const key = thread ? `${thread.id}\0${gauge}` : gauge
    let readings = this.#keyToGauge.get(key)
    if (!readings) {
      readings = {
        name: gauge,
        thread: thread?.name,
        metric: this.#gaugeMetric(gauge) ?? metric,
        times: [],
        values: [],
      }
      this.#keyToGauge.set(key, readings)
    }
    const milliseconds = this.#time(time)
    if (milliseconds !== undefined) {
      readings.times.push(milliseconds)
    }
    readings.values.push(value)
  }

  /** Converts a time to milliseconds and widens the trace's range to it. */
  #time(time: number | undefined): number | undefined {
    if (time === undefined) {
      return undefined
    }
    const milliseconds = time * this.#scale
    this.#start = Math.min(this.#start, milliseconds)
    this.#end = Math.max(this.#end, milliseconds)
    return milliseconds
  }

  #spanOf(event: TraceSpan): AggregatedTraceSpan {
    const async = event.async === true
    const nameToSpan = async ? this.#nameToAsyncSpan : this.#nameToSpan
    const name = nameOrUnnamed(event.name)
    let span = nameToSpan.get(name)
    if (!span) {
      span = {
        type: `span`,
        id: this.#nextEntityId(),
        name,
        category: this.#categoryOf(event),
        async,
        count: 0,
        timedCount: 0,
        cpuTimedCount: 0,
        selfTime: 0,
        maxSelfTime: 0,
        totalTime: 0,
        maxTime: 0,
        selfCpuTime: 0,
        maxSelfCpuTime: 0,
        maxCpuTime: 0,
        totalCpuTime: 0,
        attributeToValues: new Map(),
        attributeToAmount: new Map(),
        threadIdToStats: new Map(),
        functionIdToStats: new Map(),
        parentIdToStats: new Map(),
        parentIdToSelfStats: new Map(),
        childIdToStats: new Map(),
        instances: [],
      }
      nameToSpan.set(name, span)
    }
    return span
  }

  #instantOf(event: TraceInstant): AggregatedTraceInstant {
    const name = nameOrUnnamed(event.name)
    let instant = this.#nameToInstant.get(name)
    if (!instant) {
      instant = {
        type: `instant`,
        id: this.#nextEntityId(),
        name,
        category: this.#categoryOf(event),
        count: 0,
        attributeToValues: new Map(),
        attributeToAmount: new Map(),
        threadIdToStats: new Map(),
        functionIdToStats: new Map(),
      }
      this.#nameToInstant.set(name, instant)
    }
    return instant
  }

  #nextEntityId(): number {
    return (
      this.#nameToSpan.size +
      this.#nameToAsyncSpan.size +
      this.#nameToInstant.size
    )
  }

  #categoryOf(event: TraceEvent): TraceEventCategory {
    return event.category ?? this.#categorize(event) ?? `other`
  }
}

/** A span whose children are still being read. */
type OpenSpan = {
  span: AggregatedTraceSpan

  parent: AggregatedTraceSpan | undefined

  /** The span's position in the parsed events. */
  position: number
  thread: AggregatedTraceThread | undefined

  /** `undefined` for an untimed span, whose time includes no other span's. */
  countedStats: CountedStats | undefined

  /**
   * The exclusive category of the span, or of the nearest span it is nested
   * in that has one.
   */
  exclusiveCategory: TraceEventCategory | undefined

  /**
   * In the trace's time unit, like the other durations here. Scaling each one
   * to milliseconds before subtracting them would leave a rounding error as the
   * self time of a span whose children take all of its time.
   */
  duration: number
  cpuDuration: number

  /** The summed durations of the spans nested directly in the span. */
  childDuration: number
  childCpuDuration: number
}

/**
 * The stats and amounts a span's time counts toward, and no span it is nested in
 * counts toward.
 */
type CountedStats = (AggregatedTraceBreakdownStats | AggregatedTraceAmount)[]

const namedAttributes = (
  attributes: readonly TraceAttribute[] | undefined,
): readonly TraceAttribute[] | undefined =>
  attributes?.some(({ key }) => key === ``)
    ? attributes.map(attribute => ({
        ...attribute,
        key: nameOrUnnamed(attribute.key),
      }))
    : attributes

/**
 * An event's attributes: those its parser or origin set, then each of its
 * remaining arguments that holds a string.
 */
const attributesOf = ({
  attributes,
  arguments: args,
}: TraceEvent): readonly TraceAttribute[] | undefined => {
  if (!args) {
    return attributes
  }
  let all: TraceAttribute[] | undefined
  for (const key in args) {
    if (!Object.hasOwn(args, key)) {
      continue
    }
    const value = args[key]
    if (typeof value === `string`) {
      all ??= attributes ? [...attributes] : []
      all.push({ key, value })
    }
  }
  return all ?? attributes
}

const traceLocationString = ({ source, position }: TraceLocation): string =>
  `${unresolvedSourceReferenceString(source)}:${formatPosition(position)}`

type GaugeReadings = {
  name: string
  thread: string | undefined
  metric: Metric

  /** Each reading's milliseconds, empty when the readings are untimed. */
  times: number[]
  values: number[]
}

const aggregateGauge = (
  { name, thread, metric, times, values }: GaugeReadings,
  traceStart: number,
  traceDuration: number,
): AggregatedTraceGauge => {
  // A gauge is timed only when every reading is, since a mean over the timed
  // ones alone would leave readings out.
  const timed = times.length === values.length
  const order = values.map((_, index) => index)
  if (timed) {
    order.sort((index1, index2) => times[index1]! - times[index2]!)
  }

  const { minIndex, maxIndex } = extremeIndexes(values, order)
  return {
    name,
    thread,
    metric,
    count: values.length,
    min: values[minIndex]!,
    max: values[maxIndex]!,
    first: values[order[0]!]!,
    last: values[order.at(-1)!]!,
    timing: timed
      ? {
          minTime: times[minIndex]! - traceStart,
          maxTime: times[maxIndex]! - traceStart,
          mean: timeWeightedMean(times, values, order),
        }
      : undefined,
    trend: gaugeTrend(
      order.map(index => values[index]!),
      timed
        ? order.map(index =>
            traceDuration > 0
              ? (times[index]! - traceStart) / traceDuration
              : 0,
          )
        : undefined,
    ),
  }
}

/**
 * The index of the earliest of the lowest {@link values} and of the earliest of
 * the highest, taking them in {@link order}.
 */
const extremeIndexes = (
  values: readonly number[],
  order: readonly number[],
): { minIndex: number; maxIndex: number } => {
  let minIndex = order[0]!
  let maxIndex = minIndex
  for (const index of order) {
    if (values[index]! < values[minIndex]!) {
      minIndex = index
    }
    if (values[index]! > values[maxIndex]!) {
      maxIndex = index
    }
  }
  return { minIndex, maxIndex }
}

const timeWeightedMean = (
  times: readonly number[],
  values: readonly number[],
  order: readonly number[],
): number => {
  const span = times[order.at(-1)!]! - times[order[0]!]!
  // Readings at one moment last no time, so each counts equally.
  if (span === 0) {
    return values.reduce((sum, value) => sum + value, 0) / values.length
  }

  let weighted = 0
  for (let index = 0; index + 1 < order.length; index++) {
    weighted +=
      values[order[index]!]! *
      (times[order[index + 1]!]! - times[order[index]!]!)
  }
  return weighted / span
}

/**
 * The highest of the ordered {@link values} within each equal part of the
 * trace, by each value's position from 0 to 1 in {@link positions}, or by its
 * place in the order when the readings are untimed.
 */
const gaugeTrend = (
  values: readonly number[],
  positions: readonly number[] | undefined,
): (number | undefined)[] => {
  const length = positions
    ? GAUGE_TREND_LENGTH
    : Math.min(values.length, GAUGE_TREND_LENGTH)
  const trend = new Array<number | undefined>(length).fill(undefined)
  const lastInPart = new Array<number | undefined>(length).fill(undefined)
  for (const [index, value] of values.entries()) {
    const position = positions ? positions[index]! : index / values.length
    const part = Math.min(Math.floor(position * length), length - 1)
    trend[part] = Math.max(trend[part] ?? -Infinity, value)
    lastInPart[part] = value
  }

  // A level holds until the next reading.
  let level: number | undefined
  for (let part = 0; part < length; part++) {
    trend[part] ??= level
    level = lastInPart[part] ?? level
  }
  return trend
}

const addTime = (stats: AggregatedTraceStats, time: number): void => {
  stats.time = (stats.time ?? 0) + time
}

const GAUGE_TREND_LENGTH = 20
