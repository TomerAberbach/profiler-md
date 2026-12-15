import type { RootContent } from 'mdast'
import {
  formatArrow,
  formatCount,
  formatCountArrow,
  formatMilliseconds,
  formatMillisecondsDelta,
  PERCENT_RESOLUTION,
  uncapitalizeFirst,
} from '../../helpers/format.ts'
import { selectTopN } from '../../helpers/heap.ts'
import { inlineCode, paragraph, phraseText } from '../../helpers/markdown.ts'
import { formatBlock, section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { sortDiffCategories, subsectionCategories } from '../category.ts'
import { formatChange } from '../change.ts'
import { mapDiff, matchDiffedMaps } from '../diff.ts'
import type { Diff, DiffSides } from '../diff.ts'
import { formatProseValue } from '../measure.ts'
import { metricsEqual } from '../metric.ts'
import {
  breakdownLimit,
  breakdownSentence,
  formatBreakdown,
  formatRanking,
  selectLargest,
} from '../ranking.ts'
import type { EntityNoun } from '../ranking.ts'
import { formatTable } from '../table.ts'
import type { Table } from '../table.ts'
import {
  formatRows,
  formatViewTitle,
  resolveViewFilter,
  showsEntity,
} from '../view.ts'
import type { View } from '../view.ts'
import type {
  AggregatedTrace,
  AggregatedTraceBreakdownStats,
  AggregatedTraceEntity,
  AggregatedTraceGauge,
  AggregatedTraceInstant,
  AggregatedTraceSpan,
  AggregatedTraceStats,
} from './aggregate.ts'
import { currentTrace } from './diff.ts'
import type { AggregatedTraceDiff, AggregatedTraceEventDiff } from './diff.ts'
import {
  amountColumns,
  attributeValueColumns,
  categoryColumns,
  eventColumns,
  gaugeColumns,
  instanceColumns,
  meanOf,
  namedBreakdownColumns,
  threadColumns,
} from './table.ts'
import type {
  AmountRow,
  AttributeValueRow,
  EventRow,
  StatsColumnOptions,
} from './table.ts'
import type { TraceAttribute, TraceEventCategory } from './type.ts'

export const formatTrace = (
  trace: AggregatedTrace,
  options: FormattingProfileToMdOptions,
): RootContent[] => formatView(`single`, currentTrace(trace), options)

export const formatTraceDiff = (
  diff: AggregatedTraceDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => formatView(`diff`, diff, options)

type TraceView = View & {
  sides: Record<keyof DiffSides, AggregatedTrace>
  indexes: Record<keyof DiffSides, TraceIndex>
}

const formatView = (
  type: View[`type`],
  diff: AggregatedTraceDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const view = resolveViewFilter<TraceView>(
    {
      type,
      sides: diff,
      options,
      indexes: {
        base: indexTrace(diff.base),
        current: indexTrace(diff.current),
      },
    },
    { entities: [...diff.spans, ...diff.instants], noun: `event` },
  )
  return formatBlock(
    section({
      title: formatViewTitle(view, `Trace`),
      children: [
        paragraph(formatSummaryLine(view)),
        formatCategoryTable(view, diff),
        formatThreads(view, diff),
        formatPopulation(view, THREAD_SPANS, diff),
        formatPopulation(view, ASYNC_SPANS, diff),
        formatPopulation(view, INSTANTS, diff),
        formatGauges(view, diff),
      ],
    }),
    1,
  )
}

const formatSummaryLine = ({
  type,
  sides: { base, current },
}: TraceView): string => {
  const { unit, countOf } =
    [EVENT_COUNT, READING_COUNT].find(
      ({ countOf }) => countOf(base) > 0 || countOf(current) > 0,
    ) ?? EVENT_COUNT
  const baseCount = countOf(base)
  const currentCount = countOf(current)
  const recorded =
    type === `single`
      ? formatCount(currentCount, unit)
      : `${formatCountArrow(baseCount, currentCount, unit)}${formatChange(baseCount, currentCount, formatCount)}`
  if (base.duration === undefined || current.duration === undefined) {
    return `Recorded ${recorded}.`
  }
  return `Recorded ${recorded} over ${formatArrow(
    formatMilliseconds(base.duration),
    formatMilliseconds(current.duration),
  )}${formatChange(base.duration, current.duration, formatMillisecondsDelta)}.`
}

/** What a trace's summary counts. */
type SummaryCount = {
  unit: string
  countOf: (trace: AggregatedTrace) => number
}

const EVENT_COUNT: SummaryCount = {
  unit: `event`,
  countOf: ({ eventCount }) => eventCount,
}

/** What the summary counts where neither side of the view has an event. */
const READING_COUNT: SummaryCount = {
  unit: `reading`,
  countOf: ({ gauges }) => gauges.reduce((sum, { count }) => sum + count, 0),
}

const formatCategoryTable = (
  view: TraceView,
  { categoryToStats }: AggregatedTraceDiff,
): Block => {
  if (categoryToStats.size === 0) {
    return []
  }
  const { base, current } = view.sides
  return [
    formatRows(
      view,
      categoryColumns(summaryColumnOptions(base, current)),
      sortCategories(view, categoryToStats).map(([category, stats]) =>
        mapDiff(stats, (stats, side) => ({
          category,
          stats,
          total: view.sides[side].duration,
        })),
      ),
    ),
    formatConcurrencyNote(base, current),
  ]
}

/**
 * The categories by time, then by count. A diff compares each side's shares of
 * them, because its sides can differ in duration.
 */
const sortCategories = (
  { type, sides: { base, current } }: TraceView,
  categoryToStats: AggregatedTraceDiff[`categoryToStats`],
): [TraceEventCategory, Diff<AggregatedTraceStats>][] =>
  type === `single`
    ? [...categoryToStats].sort(
        ([, { current: left }], [, { current: right }]) =>
          right!.time - left!.time || right!.count - left!.count,
      )
    : sortDiffCategories(categoryToStats, [
        {
          valueOf: ({ time }) => time,
          baseTotal: timeTotal(base),
          currentTotal: timeTotal(current),
        },
        {
          valueOf: ({ count }) => count,
          baseTotal: base.eventCount,
          currentTotal: current.eventCount,
        },
      ])

/**
 * The time a category's share of a trace's time is of: the recorded duration,
 * which the `%` column divides by, or the categories' summed time when the
 * trace times no event's start.
 */
const timeTotal = (trace: AggregatedTrace): number =>
  trace.duration ?? categoriesTime(trace)

const formatConcurrencyNote = (...traces: AggregatedTrace[]): Block =>
  traces.some(
    trace =>
      trace.duration !== undefined &&
      categoriesTime(trace) > trace.duration * (1 + PERCENT_RESOLUTION),
  )
    ? paragraph(
        `Threads run concurrently, so percentages can sum to more than 100%.`,
      )
    : []

const categoriesTime = ({ categoryToStats }: AggregatedTrace): number =>
  categoryToStats.values().reduce((sum, { time }) => sum + time, 0)

const formatThreads = (
  view: TraceView,
  { threads }: AggregatedTraceDiff,
): Block => {
  const { base, current } = view.sides
  const columnOptions = summaryColumnOptions(base, current)
  const largest = selectLargest(view, threads, view.options.topN, thread =>
    statsChange(thread, columnOptions.hasTime),
  )
  return largest.length === 0
    ? []
    : section({
        title: `Threads`,
        children: [
          paragraph(
            threadsSentence(
              view.type === `single` ? `the most` : `the largest change in`,
              columnOptions,
            ),
          ),
          formatRows(
            view,
            threadColumns(columnOptions),
            largest.map(thread =>
              mapDiff(thread, (stats, side) => ({
                name: stats.name,
                stats,
                total: view.sides[side].duration,
              })),
            ),
          ),
        ],
      })
}

const threadsSentence = (
  ranking: string,
  { hasTime }: StatsColumnOptions,
): string => `Threads with ${ranking} ${hasTime ? `time in spans` : `events`}.`

const summaryColumnOptions = (
  ...traces: AggregatedTrace[]
): StatsColumnOptions => {
  const hasTime = traces.some(({ spans }) => spans.length > 0)
  return {
    hasTime,
    // A row's `%` is its time's share of the recorded duration, so a trace of
    // instants alone has none.
    hasPercent: hasTime && traces.some(({ duration }) => Boolean(duration)),
  }
}

type EventPopulation<Event extends AggregatedTraceEntity> = {
  title: string

  /** What the events are, and what a reader needs to read their times. */
  definition?: string
  noun: EntityNoun
  entity: `Span` | `Instant`
  diffsOf: (diff: AggregatedTraceDiff) => AggregatedTraceEventDiff<Event>[]

  /** The value a category's share is of, 0 for an async span. */
  selfValueOf: (event: Event) => number
  selfValueNoun: string

  /**
   * Whether the events' time is their threads', which a `%` of the recorded
   * duration is of. Async spans overlap, so their summed time is a share of
   * nothing.
   */
  hasThreadTime: boolean
  measuresOf: (...traces: AggregatedTrace[]) => EventMeasure<Event>[]
}

/**
 * What a section ranks events by. Each time is in milliseconds, and its `%` is
 * a share of the trace's recorded duration.
 */
type EventMeasure<Event> = {
  title: string

  /** What the measure measures of an event, completing a ranking sentence. */
  description: string

  /** The value that ranks an event, which its breakdowns' rows are shares of. */
  valueOf: (event: Event) => number

  /** The measure's time column, or `undefined` to rank by the count column. */
  time?: {
    header: string

    /** The mean and the highest of the time across a span's instances. */
    distributionOf: (event: Event) => { mean: number; max: number }
  }

  breakdowns: readonly NamedBreakdown<Event>[]

  /** Whether the event's attributes and instances follow the ranking. */
  hasDetail: boolean
}

type NamedBreakdown<Event> = {
  title: string
  rows: string
  entity: string
  names: keyof TraceIndex
  statsOf: (event: Event) => Map<number, AggregatedTraceBreakdownStats>
}

const THREADS: NamedBreakdown<AggregatedTraceEntity> = {
  title: `Threads`,
  rows: `Threads`,
  entity: `Thread`,
  names: `threadName`,
  statsOf: ({ threadIdToStats }) => threadIdToStats,
}

const PARENTS: NamedBreakdown<AggregatedTraceSpan> = {
  title: `Parents`,
  rows: `Parent spans`,
  entity: `Parent`,
  names: `spanName`,
  statsOf: ({ parentIdToStats }) => parentIdToStats,
}

const SELF_TIME_PARENTS: NamedBreakdown<AggregatedTraceSpan> = {
  ...PARENTS,
  statsOf: ({ parentIdToSelfStats }) => parentIdToSelfStats,
}

const CHILDREN: NamedBreakdown<AggregatedTraceSpan> = {
  title: `Children`,
  rows: `Child spans`,
  entity: `Child`,
  names: `spanName`,
  statsOf: ({ childIdToStats }) => childIdToStats,
}

const COUNT: EventMeasure<AggregatedTraceEntity> = {
  title: `Count`,
  description: `occurrences recorded`,
  valueOf: ({ count }) => count,
  breakdowns: [],
  hasDetail: false,
}

const SELF_TIME: EventMeasure<AggregatedTraceSpan> = {
  title: `Self time`,
  description: `time, excluding child spans`,
  valueOf: ({ selfTime }) => selfTime,
  time: {
    header: `Time`,
    distributionOf: span => ({
      mean: meanOf(span.selfTime, span.timedCount),
      max: span.maxSelfTime,
    }),
  },
  breakdowns: [SELF_TIME_PARENTS],
  hasDetail: false,
}

const ELAPSED_TIME: EventMeasure<AggregatedTraceSpan> = {
  title: `Elapsed time`,
  description: `time elapsed from start to end`,
  valueOf: ({ totalTime }) => totalTime,
  time: {
    header: `Time`,
    distributionOf: span => ({
      mean: meanOf(span.totalTime, span.timedCount),
      max: span.maxTime,
    }),
  },
  breakdowns: [THREADS, PARENTS, CHILDREN],
  hasDetail: true,
}

const totalTime = (hasNesting: boolean): EventMeasure<AggregatedTraceSpan> => ({
  ...ELAPSED_TIME,
  title: `Total time`,
  description: hasNesting ? `time, including child spans` : `time`,
})

const SELF_CPU_TIME: EventMeasure<AggregatedTraceSpan> = {
  title: `Self CPU time`,
  description: `time on a CPU, excluding child spans`,
  valueOf: ({ selfCpuTime }) => selfCpuTime,
  time: {
    header: `CPU time`,
    distributionOf: span => ({
      mean: meanOf(span.selfCpuTime, span.cpuTimedCount),
      max: span.maxSelfCpuTime,
    }),
  },
  breakdowns: [],
  hasDetail: false,
}

const totalCpuTime = (
  hasNesting: boolean,
): EventMeasure<AggregatedTraceSpan> => ({
  title: `Total CPU time`,
  description: hasNesting
    ? `time on a CPU, including child spans`
    : `time on a CPU`,
  valueOf: ({ totalCpuTime }) => totalCpuTime,
  time: {
    header: `CPU time`,
    distributionOf: span => ({
      mean: meanOf(span.totalCpuTime, span.cpuTimedCount),
      max: span.maxCpuTime,
    }),
  },
  breakdowns: [],
  hasDetail: false,
})

const THREAD_SPANS: EventPopulation<AggregatedTraceSpan> = {
  title: `Longest thread spans`,
  definition: `Spans recorded on one thread. A span's time includes time its thread spent waiting.`,
  noun: { singular: `thread span`, plural: `Thread spans` },
  entity: `Span`,
  diffsOf: ({ spans }) => spans.filter(({ async }) => !async),
  selfValueOf: ({ selfTime }) => selfTime,
  selfValueNoun: `self time`,
  hasThreadTime: true,
  measuresOf: (...traces) => {
    const hasNesting = traces.some(trace => trace.hasNesting)
    const hasCpuTime = traces.every(trace => trace.hasCpuTime)
    return [
      ...(hasNesting ? [SELF_TIME] : []),
      totalTime(hasNesting),
      ...(hasCpuTime && hasNesting ? [SELF_CPU_TIME] : []),
      ...(hasCpuTime ? [totalCpuTime(hasNesting)] : []),
      COUNT,
    ]
  },
}

const ASYNC_SPANS: EventPopulation<AggregatedTraceSpan> = {
  ...THREAD_SPANS,
  title: `Longest async spans`,
  definition: `Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.`,
  noun: { singular: `async span`, plural: `Async spans` },
  diffsOf: ({ spans }) => spans.filter(({ async }) => async),
  hasThreadTime: false,
  measuresOf: () => [ELAPSED_TIME, COUNT],
}

const INSTANTS: EventPopulation<AggregatedTraceInstant> = {
  title: `Most frequent instants`,
  noun: { singular: `instant`, plural: `Instants` },
  entity: `Instant`,
  diffsOf: ({ instants }) => instants,
  selfValueOf: ({ count }) => count,
  selfValueNoun: `instants`,
  hasThreadTime: false,
  measuresOf: () => [{ ...COUNT, breakdowns: [THREADS], hasDetail: true }],
}

const eventRowOf = <Event extends AggregatedTraceEntity>(
  event: Event,
  measure: EventMeasure<Event>,
  total: number | undefined,
): EventRow => ({
  name: event.name,
  value: measure.valueOf(event),
  total,
  count: event.count,
  ...(measure.time?.distributionOf(event) ?? { mean: 0, max: 0 }),
})

const measureColumns = <Event extends AggregatedTraceEntity>(
  { entity, hasThreadTime }: EventPopulation<Event>,
  { time }: EventMeasure<Event>,
  ...traces: AggregatedTrace[]
): Table<EventRow> =>
  eventColumns({
    entity,
    timeHeader: time?.header,
    hasPercent:
      time === undefined ||
      (hasThreadTime && traces.some(({ duration }) => Boolean(duration))),
  })

const formatPopulation = <Event extends AggregatedTraceEntity>(
  view: TraceView,
  population: EventPopulation<Event>,
  diff: AggregatedTraceDiff,
): Block => {
  const { title, definition, selfValueOf } = population
  const { base, current } = view.sides
  const allEvents = population.diffsOf(diff)
  const events = allEvents.filter(event => showsEntity(view, event))
  const counts = {
    base: totalCount(allEvents, `base`),
    current: totalCount(allEvents, `current`),
  }
  // Resolved once for every ranking, since a category's share comes from the
  // shown events' self values whichever measure ranks them.
  const categories = subsectionCategories(
    events,
    view.options.minCategoryShare,
    event => selfValueOf(event),
  )
  return section({
    title,
    intro: definition === undefined ? [] : paragraph(definition),
    children: population
      .measuresOf(base, current)
      .map(measure =>
        formatEventMeasure(
          view,
          population,
          measure,
          events,
          counts,
          categories,
        ),
      ),
  })
}

const formatEventMeasure = <Event extends AggregatedTraceEntity>(
  view: TraceView,
  population: EventPopulation<Event>,
  measure: EventMeasure<Event>,
  events: AggregatedTraceEventDiff<Event>[],
  counts: Record<keyof DiffSides, number>,
  categories: TraceEventCategory[],
): Block => {
  const { base, current } = view.sides
  const columns = measureColumns(population, measure, base, current)
  const totals =
    measure.time === undefined
      ? counts
      : { base: base.duration, current: current.duration }
  return formatRanking(view, {
    title: measure.title,
    nouns: population.noun,
    description: measure.description,
    improvement: `decrease`,
    // A span that ends before it starts has a negative time, which is no time
    // to rank it by. A diff still ranks the change in it.
    entities:
      view.type === `single`
        ? events.filter(({ current }) => measure.valueOf(current!) > 0)
        : events,
    valueOf: (event: Event) => measure.valueOf(event),
    categories,
    selfValueNoun: population.selfValueNoun,
    formatEntities: ranked =>
      formatRows(
        view,
        columns,
        ranked.map(event =>
          mapDiff(event, (event: Event, side) =>
            eventRowOf(event, measure, totals[side]),
          ),
        ),
      ),
    formatBreakdowns: ranked =>
      formatBreakdowns(view, population, measure, ranked),
  })
}

/** A trace's thread and span names by ID. */
type TraceIndex = {
  threadName: Map<number, string>
  spanName: Map<number, string>
}

const indexTrace = ({ threads, spans }: AggregatedTrace): TraceIndex => ({
  threadName: new Map(threads.map(({ id, name }) => [id, name])),
  spanName: new Map(spans.map(({ id, name }) => [id, name])),
})

const formatBreakdowns = <Event extends AggregatedTraceEntity>(
  view: TraceView,
  { entity }: EventPopulation<Event>,
  measure: EventMeasure<Event>,
  events: AggregatedTraceEventDiff<Event>[],
): Block => {
  const hasTime = measure.time !== undefined
  const entityNoun = entity.toLowerCase()
  const whole = `each ${entityNoun}'s ${uncapitalizeFirst(measure.title)}`
  const nameOf = ({ name }: { name: string }) => [inlineCode(name)]
  const totalsOf = ({ base, current }: Diff<Event>) => ({
    base: base ? measure.valueOf(base) : 0,
    current: current ? measure.valueOf(current) : 0,
  })
  return [
    measure.hasDetail
      ? [
          formatBreakdown(view, {
            title: `Attribute values`,
            sentence: breakdownSentence(view, `Attribute values`, whole),
            entities: events,
            nameOf,
            rowsOf: event =>
              attributeValueRows(view, event, totalsOf(event), hasTime),
            columns: attributeValueColumns({ hasTime }),
          }),
          formatBreakdown(view, {
            title: `Attribute amounts`,
            sentence:
              view.type === `single`
                ? breakdownSentence(view, `Attribute amounts`, whole)
                : `Attribute amounts of each ${entityNoun} with the largest relative change.`,
            entities: events,
            nameOf,
            rowsOf: event => amountRows(view, event, totalsOf(event), hasTime),
            columns: amountColumns({ hasTime }),
          }),
        ]
      : [],
    measure.breakdowns.map(({ title, rows, entity, names, statsOf }) =>
      formatBreakdown(view, {
        title,
        sentence: breakdownSentence(view, rows, whole),
        entities: events,
        nameOf,
        rowsOf: event => {
          const totals = totalsOf(event)
          const { base, current } = mapDiff(event, (event: Event, side) =>
            Iterator.from(statsOf(event)).map(
              ([id, stats]) =>
                [view.indexes[side][names].get(id)!, stats] as const,
            ),
          )
          return selectLargestStats(
            view,
            pairByKey(view, base, current),
            hasTime,
          ).map(([name, stats]) =>
            mapDiff(stats, (stats, side) => ({
              name,
              stats,
              total: totals[side],
            })),
          )
        },
        columns: namedBreakdownColumns(entity, { hasTime }),
      }),
    ),
    // A diff pairs no instances.
    measure.hasDetail && view.type === `single`
      ? formatInstances(
          view,
          events.map(({ current }) => current!),
        )
      : [],
  ]
}

const formatInstances = (
  { sides, indexes, options }: TraceView,
  events: AggregatedTraceEntity[],
): Block =>
  section({
    title: `Longest instances`,
    intro: paragraph(`Instances of each span with the most time.`),
    children: events.map(event => {
      const rows = instanceRowsOf(
        event,
        sides.current,
        indexes.current,
        breakdownLimit(options),
      )
      return rows.length === 0
        ? []
        : section({
            title: [inlineCode(event.name)],
            children: formatTable(instanceColumnsOf(rows), rows),
          })
    }),
  })

/**
 * Each side's values by the key they share. A single input's values stay apart
 * even where they share a key, such as two threads' name.
 */
const pairByKey = <Value>(
  { type }: View,
  base: Iterable<readonly [string, Value]> = [],
  current: Iterable<readonly [string, Value]> = [],
): [string, Diff<Value>][] =>
  type === `single`
    ? Array.from(current, ([key, current]) => [key, { current }])
    : [...matchDiffedMaps(base, current)]

const selectLargestStats = <Stats extends AggregatedTraceStats>(
  view: View,
  keyedStats: [key: string, stats: Diff<Stats>][],
  hasTime: boolean,
): [key: string, stats: Diff<Stats>][] =>
  selectLargest(view, keyedStats, breakdownLimit(view.options), ([, stats]) =>
    statsChange(stats, hasTime),
  )

const statsChange = (
  { base, current }: Diff<AggregatedTraceStats>,
  hasTime: boolean,
): number =>
  statsValue(current ?? EMPTY_STATS, hasTime) -
  statsValue(base ?? EMPTY_STATS, hasTime)

const EMPTY_STATS: AggregatedTraceStats = { time: 0, count: 0 }

const statsValue = (stats: AggregatedTraceStats, hasTime: boolean): number =>
  hasTime ? stats.time : stats.count

/**
 * Each of the event's attributes' values with the largest share, or the largest
 * change in a diff, for the attributes whose top value ranks highest.
 */
const attributeValueRows = (
  view: View,
  { base, current }: Diff<AggregatedTraceEntity>,
  totals: Record<keyof DiffSides, number>,
  hasTime: boolean,
): Diff<AttributeValueRow>[] =>
  selectLargest(
    view,
    pairByKey(view, base?.attributeToValues, current?.attributeToValues)
      .map(([key, values]) =>
        selectLargestStats(
          view,
          pairByKey(view, values.base, values.current),
          hasTime,
        ).map(([value, stats]) =>
          mapDiff(stats, (stats, side) => ({
            key,
            value,
            stats,
            total: totals[side],
          })),
        ),
      )
      .filter(rows => rows.length > 0),
    breakdownLimit(view.options),
    ([row]) =>
      statsChange(
        mapDiff(row!, ({ stats }) => stats),
        hasTime,
      ),
  ).flat()

/**
 * The event's amounts with the largest share. A diff's amounts are those whose
 * total changed the most relative to its base, paired by key, where both sides
 * measure the same.
 */
const amountRows = (
  view: View,
  { base, current }: Diff<AggregatedTraceEntity>,
  totals: Record<keyof DiffSides, number>,
  hasTime: boolean,
): Diff<AmountRow>[] =>
  selectTopN(
    pairByKey(view, base?.attributeToAmount, current?.attributeToAmount).filter(
      ([, { base, current }]) =>
        !base || !current || metricsEqual(base.metric, current.metric),
    ),
    breakdownLimit(view.options),
    ([, amounts]) =>
      view.type === `single`
        ? statsChange(amounts, hasTime)
        : relativeChange(amounts.base?.total, amounts.current?.total),
  ).map(([key, amounts]) =>
    mapDiff(amounts, (amount, side) => ({ key, amount, total: totals[side] })),
  )

const instanceRowsOf = (
  event: AggregatedTraceEntity,
  trace: AggregatedTrace,
  index: TraceIndex,
  limit: number,
) =>
  event.type === `instant` ||
  // A lone untimed instance restates its span's row.
  (event.instances.length < 2 && trace.duration === undefined)
    ? []
    : selectTopN(event.instances, limit, ({ time }) => time).map(
        ({ start, time, cpuTime, threadId, attributes }) => ({
          start,
          time,
          cpuTime,
          total: event.totalTime,
          thread:
            threadId === undefined ? undefined : index.threadName.get(threadId),
          attributes: formatAttributes(attributes),
        }),
      )

const instanceColumnsOf = (rows: ReturnType<typeof instanceRowsOf>) =>
  instanceColumns({
    hasCpuTime: rows.some(({ cpuTime }) => cpuTime !== undefined),
    hasStart: rows.some(({ start }) => start !== undefined),
    hasThread: rows.some(({ thread }) => thread !== undefined),
    hasAttributes: rows.some(({ attributes }) => attributes !== ``),
  })

const formatAttributes = (
  attributes: readonly TraceAttribute[] | undefined,
): string =>
  (attributes ?? [])
    .map(
      ({ key, value }) =>
        `${key}=${
          typeof value === `string`
            ? value
            : phraseText(formatProseValue(value.amount, value.metric))
        }`,
    )
    .join(`, `)

const totalCount = (
  events: readonly Diff<AggregatedTraceEntity>[],
  side: keyof DiffSides,
): number => events.reduce((sum, event) => sum + (event[side]?.count ?? 0), 0)

const formatGauges = (
  view: TraceView,
  { base, current, gauges }: AggregatedTraceDiff,
): Block => {
  if (gauges.length === 0) {
    return []
  }
  const isSingle = view.type === `single`
  const largest = selectTopN(
    gauges,
    view.options.topN,
    isSingle ? ({ current }) => current!.count : lastReadingChange,
  )
  const hasMean = largest.some(
    ({ base, current }) =>
      base?.timing !== undefined || current?.timing !== undefined,
  )
  const nameOf = gaugeNamer(base.gauges, current.gauges)
  return section({
    title: `Gauges`,
    children: [
      paragraph(
        gaugeSentence(
          isSingle
            ? `Gauges with the most readings.`
            : `Gauges with the largest relative change in their last reading.`,
          hasMean,
        ),
      ),
      formatRows(
        view,
        gaugeColumns({ hasMean }),
        largest.map(diff => {
          const name = nameOf((diff.current ?? diff.base)!)
          const trend = formatTrends(diff)
          return mapDiff(diff, gauge => ({ name, gauge, trend }))
        }),
        { missingSide: `empty` },
      ),
    ],
  })
}

/**
 * How far a gauge's last reading moved relative to its base. A gauge one side
 * lacks has no level to change from or to, so it ranks above every change in
 * level.
 */
const lastReadingChange = ({
  base,
  current,
}: Diff<AggregatedTraceGauge>): number =>
  base && current ? relativeChange(base.last, current.last) : Number.MAX_VALUE

/**
 * Names a gauge as a table shows it: with its thread's name where the gauges
 * of {@link sides} include another thread's of the same name.
 */
const gaugeNamer = (
  ...sides: AggregatedTraceGauge[][]
): ((gauge: AggregatedTraceGauge) => string) => {
  const shared = new Set<string>()
  for (const gauges of sides) {
    const names = new Set<string>()
    for (const { name } of gauges) {
      if (names.has(name)) {
        shared.add(name)
      }
      names.add(name)
    }
  }
  return ({ name, thread }) =>
    thread !== undefined && shared.has(name) ? `${thread} / ${name}` : name
}

const gaugeSentence = (ranking: string, hasMean: boolean): string =>
  hasMean
    ? `${ranking} Means are weighted by how long each level lasted.`
    : ranking

/**
 * Draws a gauge's trend as one bar per part, its height the part's level
 * between {@link min} and {@link max}. A part before the first reading is a
 * dot.
 */
const formatTrend = (
  trend: readonly (number | undefined)[],
  min: number,
  max: number,
): string =>
  trend
    .map(level =>
      level === undefined
        ? `·`
        : TREND_BARS[
            max === min
              ? FLAT_TREND_BAR
              : Math.round(
                  ((level - min) / (max - min)) * (TREND_BARS.length - 1),
                )
          ],
    )
    .join(``)

const TREND_BARS = `▁▂▃▄▅▆▇█`

/** The bar of a gauge whose every reading is the same. */
const FLAT_TREND_BAR = 3

/**
 * Draws each side's trend on one scale, so a level is the same height on
 * both.
 */
const formatTrends = ({
  base,
  current,
}: Diff<AggregatedTraceGauge>): string => {
  const sides = [base, current].filter(side => side !== undefined)
  const min = Math.min(...sides.map(side => side.min))
  const max = Math.max(...sides.map(side => side.max))
  const trendOf = (gauge: AggregatedTraceGauge) =>
    formatTrend(gauge.trend, min, max)
  return formatArrow(trendOf((base ?? current)!), trendOf((current ?? base)!))
}

/**
 * How far a value moved from its base as a fraction of the base, which
 * compares across units. A value with no base to be a fraction of moved the
 * farthest.
 */
const relativeChange = (base = 0, current = 0): number => {
  if (base === current) {
    return 0
  }
  return base === 0 ? Number.MAX_VALUE : Math.abs((current - base) / base)
}
