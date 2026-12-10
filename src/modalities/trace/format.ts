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
import {
  formatSectionGroup,
  heading,
  inlineCode,
  paragraph,
  phraseText,
} from '../../helpers/markdown.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import {
  formatRankingTables,
  rankEntities,
  sortDiffCategories,
  subsectionCategories,
} from '../category.ts'
import { formatChange } from '../change.ts'
import { mapDiff, matchDiffedMaps } from '../diff.ts'
import type { Diff, DiffSides } from '../diff.ts'
import {
  breakdownLimit,
  formatDiffMeasureSections,
  rankingSentence,
  resolveEntryFilter,
  selectDiffEntities,
  selectLargestChanges,
  showDiffEntity,
} from '../format.ts'
import type { EntityNoun } from '../format.ts'
import { formatProseValue } from '../measure.ts'
import { metricsEqual } from '../metric.ts'
import { formatDiffTable, formatTable } from '../table.ts'
import type { Table } from '../table.ts'
import type {
  AggregatedTrace,
  AggregatedTraceBreakdownStats,
  AggregatedTraceEntity,
  AggregatedTraceGauge,
  AggregatedTraceInstant,
  AggregatedTraceSpan,
  AggregatedTraceStats,
} from './aggregate.ts'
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
): RootContent[] => {
  const headingLevel = 1
  const events = [...trace.spans, ...trace.instants]
  const sectionOptions = resolveEntryFilter({
    options,
    formatsAnyEntry: events.length > 0,
    showsAnyEntry: showEntry =>
      events.some(event => showEntry(event, trace.context)),
    entities: `event`,
  })
  const index = indexTrace(trace)
  const formatEvents = <Event extends AggregatedTraceEntity>(
    population: EventPopulation<Event>,
  ) =>
    formatPopulation(population, trace, index, sectionOptions, headingLevel + 1)
  return [
    heading(headingLevel, `Trace`),
    paragraph(formatSummaryLine(trace)),
    ...formatCategoryTable(trace),
    ...formatThreads(trace, sectionOptions, headingLevel + 1),
    ...formatEvents(THREAD_SPANS),
    ...formatEvents(ASYNC_SPANS),
    ...formatEvents(INSTANTS),
    ...formatGauges(trace, sectionOptions, headingLevel + 1),
  ]
}

const formatSummaryLine = ({ eventCount, duration }: AggregatedTrace): string =>
  `Recorded ${formatCount(eventCount, `event`)}${
    duration === undefined ? `` : ` over ${formatMilliseconds(duration)}`
  }.`

const formatCategoryTable = (trace: AggregatedTrace): RootContent[] => {
  const categories = [...trace.categoryToStats].sort(([, stats1], [, stats2]) =>
    compareStats(stats1, stats2),
  )
  if (categories.length === 0) {
    return []
  }
  return [
    formatTable(
      categoryColumns(summaryColumnOptions(trace)),
      categories.map(([category, stats]) => ({
        category,
        stats,
        total: trace.duration,
      })),
    ),
    ...formatConcurrencyNote(trace),
  ]
}

/** The note explaining percentages that sum to more than 100%. */
const formatConcurrencyNote = (...traces: AggregatedTrace[]): RootContent[] =>
  traces.some(
    trace =>
      trace.duration !== undefined &&
      categoriesTime(trace) > trace.duration * (1 + PERCENT_RESOLUTION),
  )
    ? [
        paragraph(
          `Threads run concurrently, so percentages can sum to more than 100%.`,
        ),
      ]
    : []

const categoriesTime = ({ categoryToStats }: AggregatedTrace): number =>
  categoryToStats.values().reduce((sum, { time }) => sum + time, 0)

const formatThreads = (
  trace: AggregatedTrace,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  if (trace.threads.length === 0) {
    return []
  }

  const columnOptions = summaryColumnOptions(trace)
  return [
    heading(headingLevel, `Threads`),
    paragraph(threadsSentence(`the most`, columnOptions)),
    formatTable(
      threadColumns(columnOptions),
      selectTopN(trace.threads, options.topN, thread =>
        statsValue(thread, columnOptions.hasTime),
      ).map(thread => ({
        name: thread.name,
        stats: thread,
        total: trace.duration,
      })),
    ),
  ]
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

const compareStats = (
  stats1: AggregatedTraceStats,
  stats2: AggregatedTraceStats,
): number => stats2.time - stats1.time || stats2.count - stats1.count

/** The events a section ranks, by each of its measures. */
type EventPopulation<Event extends AggregatedTraceEntity> = {
  title: string

  /** What the events are, and what a reader needs to read their times. */
  definition?: string
  noun: EntityNoun
  entity: `Span` | `Instant`
  eventsOf: (trace: AggregatedTrace) => Event[]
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

  /** The breakdowns by thread, parent, or child that follow the ranking. */
  breakdowns: readonly NamedBreakdown<Event>[]

  /** Whether the event's attributes and instances follow the ranking. */
  hasDetail: boolean
}

/** A breakdown of an event by the threads or spans an ID identifies. */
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
  eventsOf: ({ spans }) => spans.filter(({ async }) => !async),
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
  eventsOf: ({ spans }) => spans.filter(({ async }) => async),
  diffsOf: ({ spans }) => spans.filter(({ async }) => async),
  hasThreadTime: false,
  measuresOf: () => [ELAPSED_TIME, COUNT],
}

const INSTANTS: EventPopulation<AggregatedTraceInstant> = {
  title: `Most frequent instants`,
  noun: { singular: `instant`, plural: `Instants` },
  entity: `Instant`,
  eventsOf: ({ instants }) => instants,
  diffsOf: ({ instants }) => instants,
  selfValueOf: ({ count }) => count,
  selfValueNoun: `instants`,
  hasThreadTime: false,
  measuresOf: () => [{ ...COUNT, breakdowns: [THREADS], hasDetail: true }],
}

const populationHeader = (
  { title, definition }: { title: string; definition?: string },
  headingLevel: number,
): RootContent[] => [
  heading(headingLevel, title),
  ...(definition === undefined ? [] : [paragraph(definition)]),
]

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

/**
 * What an event's `%` under a measure is a share of: the trace's recorded
 * duration for a time, and its number of events for the count.
 */
const measureTotalOf = <Event extends AggregatedTraceEntity>(
  { eventsOf }: EventPopulation<Event>,
  { time }: EventMeasure<Event>,
  trace: AggregatedTrace,
): number | undefined =>
  time === undefined ? totalCount(eventsOf(trace)) : trace.duration

const formatPopulation = <Event extends AggregatedTraceEntity>(
  population: EventPopulation<Event>,
  trace: AggregatedTrace,
  index: TraceIndex,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  const shown = population
    .eventsOf(trace)
    .filter(event => options.showEntry(event, trace.context))
  // Resolved once for every ranking, since a category's share comes from the
  // shown events' self values whichever measure ranks them.
  const categories = subsectionCategories(
    shown,
    options.minCategoryShare,
    population.selfValueOf,
  )
  return formatSectionGroup(
    populationHeader(population, headingLevel),
    population.measuresOf(trace).flatMap(measure =>
      formatEventMeasure({
        population,
        measure,
        events: shown,
        categories,
        trace,
        index,
        options,
        headingLevel: headingLevel + 1,
      }),
    ),
  )
}

/** The ranking of {@link events} by one measure, then their breakdowns. */
const formatEventMeasure = <Event extends AggregatedTraceEntity>({
  population,
  measure,
  events,
  categories,
  trace,
  index,
  options,
  headingLevel,
}: {
  population: EventPopulation<Event>
  measure: EventMeasure<Event>
  events: Event[]
  categories: TraceEventCategory[]
  trace: AggregatedTrace
  index: TraceIndex
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] => {
  const ranking = rankEntities({
    entities: events.filter(event => measure.valueOf(event) > 0),
    categories,
    valueOf: measure.valueOf,
    topN: options.topN,
  })
  if (ranking.rankedEntities.length === 0) {
    return []
  }

  const total = measureTotalOf(population, measure, trace)
  return [
    heading(headingLevel, measure.title),
    paragraph(rankingSentence(population.noun.plural, measure.description)),
    ...formatRankingTables({
      ranking,
      formatEntityTable: ranked =>
        formatTable(
          measureColumns(population, measure, trace),
          ranked.map(event => eventRowOf(event, measure, total)),
        ),
      headingLevel: headingLevel + 1,
      selfValueNoun: population.selfValueNoun,
      minCategoryShare: options.minCategoryShare,
    }),
    ...formatBreakdowns({
      events: ranking.displayedEntities,
      population,
      measure,
      trace,
      index,
      options,
      headingLevel: headingLevel + 1,
    }),
  ]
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

const formatBreakdowns = <Event extends AggregatedTraceEntity>({
  events,
  population,
  measure,
  trace,
  index,
  options,
  headingLevel,
}: {
  events: Event[]
  population: EventPopulation<Event>
  measure: EventMeasure<Event>
  trace: AggregatedTrace
  index: TraceIndex
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] => {
  const hasTime = measure.time !== undefined
  const limit = breakdownLimit(options)
  const sentence = (rows: string) =>
    shareSentence(`${rows} with the largest`, population, measure)
  return [
    ...(measure.hasDetail
      ? [
          ...formatBreakdown({
            title: `Attribute values`,
            sentence: sentence(`Attribute values`),
            events,
            rowsOf: event =>
              attributeValueRows(event, measure.valueOf(event), hasTime, limit),
            formatRows: rows =>
              formatTable(attributeValueColumns({ hasTime }), rows),
            headingLevel,
          }),
          ...formatBreakdown({
            title: `Attribute amounts`,
            sentence: sentence(`Attribute amounts`),
            events,
            rowsOf: event =>
              selectTopN([...event.attributeToAmount], limit, ([, amount]) =>
                statsValue(amount, hasTime),
              ).map(([key, amount]) => ({
                key,
                amount,
                total: measure.valueOf(event),
              })),
            formatRows: rows => formatTable(amountColumns({ hasTime }), rows),
            headingLevel,
          }),
        ]
      : []),
    ...measure.breakdowns.flatMap(({ title, rows, entity, names, statsOf }) =>
      formatBreakdown({
        title,
        sentence: sentence(rows),
        events,
        rowsOf: event =>
          selectTopN([...statsOf(event)], limit, ([, stats]) =>
            statsValue(stats, hasTime),
          ).map(([id, stats]) => ({
            name: index[names].get(id)!,
            stats,
            total: measure.valueOf(event),
          })),
        formatRows: rows =>
          formatTable(namedBreakdownColumns(entity, { hasTime }), rows),
        headingLevel,
      }),
    ),
    ...(measure.hasDetail
      ? formatBreakdown({
          title: `Longest instances`,
          sentence: `Instances of each span with the most time.`,
          events,
          rowsOf: event => instanceRowsOf(event, trace, index, limit),
          formatRows: rows => formatTable(instanceColumnsOf(rows), rows),
          headingLevel,
        })
      : []),
  ]
}

const shareSentence = <Event extends AggregatedTraceEntity>(
  rows: string,
  { entity }: EventPopulation<Event>,
  { title }: EventMeasure<Event>,
): string =>
  `${rows} contribution to each ${entity.toLowerCase()}'s ${uncapitalizeFirst(title)}.`

/** A section with a table of rows for each of {@link events} that has any. */
const formatBreakdown = <Event extends { name: string }, Row>({
  title,
  sentence,
  events,
  rowsOf,
  formatRows,
  headingLevel,
}: {
  title: string
  sentence: string
  events: Event[]
  rowsOf: (event: Event) => Row[]
  formatRows: (rows: Row[]) => RootContent
  headingLevel: number
}): RootContent[] =>
  formatSectionGroup(
    [heading(headingLevel, title), paragraph(sentence)],
    events.flatMap(event => {
      const rows = rowsOf(event)
      return rows.length === 0
        ? []
        : [
            heading(headingLevel + 1, [inlineCode(event.name)]),
            formatRows(rows),
          ]
    }),
  )

const statsValue = (stats: AggregatedTraceStats, hasTime: boolean): number =>
  hasTime ? stats.time : stats.count

/**
 * Each of the event's attributes' values with the largest share, for the
 * attributes whose top value has the largest share.
 */
const attributeValueRows = (
  event: AggregatedTraceEntity,
  total: number,
  hasTime: boolean,
  limit: number,
): AttributeValueRow[] =>
  selectTopN(
    [...event.attributeToValues].map(([key, values]) =>
      selectTopN([...values], limit, ([, stats]) =>
        statsValue(stats, hasTime),
      ).map(([value, stats]) => ({ key, value, stats, total })),
    ),
    limit,
    ([row]) => statsValue(row!.stats, hasTime),
  ).flat()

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

const totalCount = (events: readonly { count: number }[]): number =>
  events.reduce((sum, { count }) => sum + count, 0)

const formatGauges = (
  trace: AggregatedTrace,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  if (trace.gauges.length === 0) {
    return []
  }
  const gauges = selectTopN(trace.gauges, options.topN, ({ count }) => count)
  const hasTiming = gauges.some(({ timing }) => timing !== undefined)
  const nameOf = gaugeNamer(trace.gauges)
  return [
    heading(headingLevel, `Gauges`),
    paragraph(gaugeSentence(`Gauges with the most readings.`, hasTiming)),
    formatTable(
      gaugeColumns({ hasMean: hasTiming }),
      gauges.map(gauge => ({
        name: nameOf(gauge),
        gauge,
        trend: formatTrend(gauge.trend, gauge.min, gauge.max),
      })),
    ),
  ]
}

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

export const formatTraceDiff = (
  diff: AggregatedTraceDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const headingLevel = 1
  const events: Diff<AggregatedTraceEntity>[] = [
    ...diff.spans,
    ...diff.instants,
  ]
  const sectionOptions = resolveEntryFilter({
    options,
    formatsAnyEntry: events.length > 0,
    showsAnyEntry: showEntry =>
      events.some(event => showDiffEntity(event, diff, showEntry)),
    entities: `event`,
  })
  const indexes = {
    base: indexTrace(diff.base),
    current: indexTrace(diff.current),
  }
  const formatEvents = <Event extends AggregatedTraceEntity>(
    population: EventPopulation<Event>,
  ) =>
    formatDiffPopulation(
      population,
      diff,
      indexes,
      sectionOptions,
      headingLevel + 1,
    )
  return [
    heading(headingLevel, `Trace diff`),
    paragraph(formatDiffSummaryLine(diff)),
    ...formatDiffCategoryTable(diff),
    ...formatDiffThreads(diff, sectionOptions, headingLevel + 1),
    ...formatEvents(THREAD_SPANS),
    ...formatEvents(ASYNC_SPANS),
    ...formatEvents(INSTANTS),
    ...formatDiffGauges(diff, sectionOptions, headingLevel + 1),
  ]
}

const formatDiffSummaryLine = ({
  base,
  current,
}: AggregatedTraceDiff): string => {
  const events = `${formatCountArrow(
    base.eventCount,
    current.eventCount,
    `event`,
  )}${formatChange(base.eventCount, current.eventCount, formatCount)}`
  if (base.duration === undefined || current.duration === undefined) {
    return `Recorded ${events}.`
  }
  return `Recorded ${events} over ${formatArrow(
    formatMilliseconds(base.duration),
    formatMilliseconds(current.duration),
  )}${formatChange(base.duration, current.duration, formatMillisecondsDelta)}.`
}

const formatDiffCategoryTable = (diff: AggregatedTraceDiff): RootContent[] => {
  const { base, current, categoryToStats } = diff
  if (categoryToStats.size === 0) {
    return []
  }
  return [
    formatDiffTable(
      categoryColumns(summaryColumnOptions(base, current)),
      sortDiffCategories(categoryToStats, [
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
      ]).map(([category, stats]) =>
        mapDiff(stats, (stats, side) => ({
          category,
          stats,
          total: diff[side].duration,
        })),
      ),
    ),
    ...formatConcurrencyNote(base, current),
  ]
}

/**
 * The time a category's share of a trace's time is of: the recorded duration,
 * which the `%` column divides by, or the categories' summed time when the
 * trace times no event's start.
 */
const timeTotal = (trace: AggregatedTrace): number =>
  trace.duration ?? categoriesTime(trace)

const EMPTY_STATS: AggregatedTraceStats = { time: 0, count: 0 }

const formatDiffThreads = (
  diff: AggregatedTraceDiff,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  const columnOptions = summaryColumnOptions(diff.base, diff.current)
  const changed = selectLargestChanges(diff.threads, options.topN, thread =>
    statsChange(thread, columnOptions.hasTime),
  )
  return changed.length === 0
    ? []
    : [
        heading(headingLevel, `Threads`),
        paragraph(threadsSentence(`the largest change in`, columnOptions)),
        formatDiffTable(
          threadColumns(columnOptions),
          changed.map(thread =>
            mapDiff(thread, (stats, side) => ({
              name: stats.name,
              stats,
              total: diff[side].duration,
            })),
          ),
        ),
      ]
}

const formatDiffPopulation = <Event extends AggregatedTraceEntity>(
  population: EventPopulation<Event>,
  diff: AggregatedTraceDiff,
  indexes: DiffIndexes,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  const events = population.diffsOf(diff)
  // Resolved once for every ranking, over the events the diff shows.
  const categories = subsectionCategories(
    events.filter(event => showDiffEntity(event, diff, options.showEntry)),
    options.minCategoryShare,
    ({ base }) => (base ? population.selfValueOf(base) : 0),
    ({ current }) => (current ? population.selfValueOf(current) : 0),
  )
  return formatSectionGroup(
    populationHeader(population, headingLevel),
    population.measuresOf(diff.base, diff.current).flatMap(measure => {
      const totals = {
        base: measureTotalOf(population, measure, diff.base),
        current: measureTotalOf(population, measure, diff.current),
      }
      return formatDiffMeasureSections({
        headingLevel: headingLevel + 1,
        entities: population.noun,
        title: measure.title,
        description: measure.description,
        improvement: `decrease`,
        columns: measureColumns(population, measure, diff.base, diff.current),
        ranking: selectDiffEntities(
          events,
          measure.valueOf,
          diff,
          options,
          categories,
        ),
        selfValueNoun: population.selfValueNoun,
        rowOf: event =>
          mapDiff(event, (event: Event, side) =>
            eventRowOf(event, measure, totals[side]),
          ),
        formatDetailSections: shown =>
          formatDiffBreakdowns({
            events: shown,
            population,
            measure,
            indexes,
            options,
            headingLevel: headingLevel + 2,
          }),
      })
    }),
  )
}

type DiffIndexes = { base: TraceIndex; current: TraceIndex }

const formatDiffBreakdowns = <Event extends AggregatedTraceEntity>({
  events,
  population,
  measure,
  indexes,
  options,
  headingLevel,
}: {
  events: AggregatedTraceEventDiff<Event>[]
  population: EventPopulation<Event>
  measure: EventMeasure<Event>
  indexes: DiffIndexes
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] => {
  const hasTime = measure.time !== undefined
  const sentence = (rows: string) =>
    shareSentence(`${rows} with the largest change in`, population, measure)
  const totalsOf = ({ base, current }: Diff<Event>) => ({
    base: base ? measure.valueOf(base) : 0,
    current: current ? measure.valueOf(current) : 0,
  })
  return [
    ...(measure.hasDetail
      ? [
          ...formatBreakdown({
            title: `Attribute values`,
            sentence: sentence(`Attribute values`),
            events,
            rowsOf: event =>
              diffAttributeValueRows(event, totalsOf(event), hasTime, options),
            formatRows: rows =>
              formatDiffTable(attributeValueColumns({ hasTime }), rows),
            headingLevel,
          }),
          ...formatBreakdown({
            title: `Attribute amounts`,
            sentence: `Attribute amounts of each ${population.entity.toLowerCase()} with the largest relative change.`,
            events,
            rowsOf: event => diffAmountRows(event, totalsOf(event), options),
            formatRows: rows =>
              formatDiffTable(amountColumns({ hasTime }), rows),
            headingLevel,
          }),
        ]
      : []),
    ...measure.breakdowns.flatMap(({ title, rows, entity, names, statsOf }) =>
      formatBreakdown({
        title,
        sentence: sentence(rows),
        events,
        rowsOf: event => {
          const totals = totalsOf(event)
          const { base, current } = mapDiff(event, (event: Event, side) =>
            Iterator.from(statsOf(event)).map(
              ([id, stats]) => [indexes[side][names].get(id)!, stats] as const,
            ),
          )
          return largestStatsChanges(
            matchDiffedMaps(base ?? [], current ?? []),
            hasTime,
            options,
          ).map(([name, stats]) =>
            mapDiff(stats, (stats, side) => ({
              name,
              stats,
              total: totals[side],
            })),
          )
        },
        formatRows: rows =>
          formatDiffTable(namedBreakdownColumns(entity, { hasTime }), rows),
        headingLevel,
      }),
    ),
  ]
}

const largestStatsChanges = <Stats extends AggregatedTraceStats>(
  keyToStats: Map<string, Diff<Stats>>,
  hasTime: boolean,
  options: FormattingProfileToMdOptions,
): [key: string, stats: Diff<Stats>][] =>
  selectLargestChanges([...keyToStats], breakdownLimit(options), ([, stats]) =>
    statsChange(stats, hasTime),
  )

const statsChange = (
  { base, current }: Diff<AggregatedTraceStats>,
  hasTime: boolean,
): number =>
  statsValue(current ?? EMPTY_STATS, hasTime) -
  statsValue(base ?? EMPTY_STATS, hasTime)

/**
 * Each of the event's attributes' values whose share changed the most, for
 * the attributes whose top value's share changed the most.
 */
const diffAttributeValueRows = (
  { base, current }: Diff<AggregatedTraceEntity>,
  totals: Record<keyof DiffSides, number>,
  hasTime: boolean,
  options: FormattingProfileToMdOptions,
): Diff<AttributeValueRow>[] =>
  selectLargestChanges(
    [
      ...matchDiffedMaps(
        base?.attributeToValues ?? [],
        current?.attributeToValues ?? [],
      ),
    ]
      .map(([key, values]) =>
        largestStatsChanges(
          matchDiffedMaps(values.base ?? [], values.current ?? []),
          hasTime,
          options,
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
    breakdownLimit(options),
    ([row]) =>
      statsChange(
        mapDiff(row!, ({ stats }) => stats),
        hasTime,
      ),
  ).flat()

/**
 * The event's amounts whose total changed the most relative to its base,
 * paired by key, where both sides measure the same.
 */
const diffAmountRows = (
  { base, current }: Diff<AggregatedTraceEntity>,
  totals: Record<keyof DiffSides, number>,
  options: FormattingProfileToMdOptions,
): Diff<AmountRow>[] =>
  selectTopN(
    [
      ...matchDiffedMaps(
        base?.attributeToAmount ?? [],
        current?.attributeToAmount ?? [],
      ),
    ].filter(
      ([, { base, current }]) =>
        !base || !current || metricsEqual(base.metric, current.metric),
    ),
    breakdownLimit(options),
    ([, { base, current }]) => relativeChange(base?.total, current?.total),
  ).map(([key, amounts]) =>
    mapDiff(amounts, (amount, side) => ({ key, amount, total: totals[side] })),
  )

const formatDiffGauges = (
  diff: AggregatedTraceDiff,
  options: FormattingProfileToMdOptions,
  headingLevel: number,
): RootContent[] => {
  if (diff.gauges.length === 0) {
    return []
  }
  // A gauge one side lacks has no level to change from or to, so it ranks
  // above every change in level.
  const gauges = selectTopN(diff.gauges, options.topN, ({ base, current }) =>
    base && current
      ? relativeChange(base.last, current.last)
      : Number.MAX_VALUE,
  )
  const hasMean = gauges.some(
    ({ base, current }) =>
      base?.timing !== undefined || current?.timing !== undefined,
  )
  const nameOf = gaugeNamer(diff.base.gauges, diff.current.gauges)
  return [
    heading(headingLevel, `Gauges`),
    paragraph(
      gaugeSentence(
        `Gauges with the largest relative change in their last reading.`,
        hasMean,
      ),
    ),
    formatDiffTable(
      gaugeColumns({ hasMean }),
      gauges.map(diff => {
        const name = nameOf((diff.current ?? diff.base)!)
        const trend = formatDiffTrend(diff)
        return mapDiff(diff, gauge => ({ name, gauge, trend }))
      }),
      { missingSide: `empty` },
    ),
  ]
}

/**
 * Draws each side's trend on one scale, so a level is the same height on
 * both.
 */
const formatDiffTrend = ({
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
