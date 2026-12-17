import { formatMilliseconds } from '../../helpers/format.ts'
import type { SourceLocation } from '../../location.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { formatCategory } from '../category.ts'
import { functionNameColumns } from '../function/index.ts'
import { formatValue, metricCell } from '../measure.ts'
import { MILLISECONDS_METRIC } from '../metrics.ts'
import {
  codeCell,
  countCell,
  emptyCell,
  locationCell,
  numberCell,
  shareCell,
  textCell,
} from '../table.ts'
import type { Cell, Column, Table } from '../table.ts'
import type {
  AggregatedTraceAmount,
  AggregatedTraceBreakdownStats,
  AggregatedTraceFunction,
  AggregatedTraceGauge,
  AggregatedTraceGaugeTiming,
  AggregatedTraceStats,
} from './aggregate.ts'
import type { TraceEventCategory } from './type.ts'

const timeCell = (milliseconds: number): Cell =>
  metricCell(milliseconds, MILLISECONDS_METRIC)

type StatsRow<
  Stats extends AggregatedTraceStats | AggregatedTraceBreakdownStats =
    AggregatedTraceStats,
> = {
  stats: Stats

  /**
   * What the row's `%` is a share of: milliseconds where the table has a
   * `Time` column, and a count otherwise.
   */
  total: number | undefined
}

export type StatsColumnOptions = { hasTime: boolean; hasPercent: boolean }

/**
 * Instants have no time, so their tables omit `Time`. A table omits `%` where
 * no row has a total to be a share of.
 */
const statsColumns = <Row extends StatsRow>({
  hasTime,
  hasPercent,
}: StatsColumnOptions): Table<Row> =>
  shareColumns({
    hasPercent,
    valueHeader: hasTime ? `Time` : undefined,
    valueOf: ({ stats }) => stats.time,
    countOf: ({ stats }) => stats.count,
    totalOf: ({ total }) => total,
  })

/**
 * A diff's change is of the time, or of the count where {@link valueHeader} is
 * `undefined` and the time column is omitted. The `%` is then the count's
 * share.
 */
const shareColumns = <Row>({
  hasPercent,
  hasChange = true,
  valueHeader,
  valueOf,
  countOf,
  totalOf,
}: {
  hasPercent: boolean

  /** Whether a diff's change is of these columns, or of one beside them. */
  hasChange?: boolean
  valueHeader: string | undefined

  /** `undefined` where the row has no value, which leaves its cells empty. */
  valueOf: (row: Row) => number | undefined
  countOf: (row: Row) => number

  /** What the row's `%` is a share of. */
  totalOf: (row: Row) => number | undefined
}): Table<Row> => {
  const hasValue = valueHeader !== undefined
  return [
    ...(hasPercent
      ? [
          {
            header: { content: `%`, align: `right` },
            changeDeltaBefore: hasChange,
            cellOf: row => {
              const value = hasValue ? valueOf(row) : countOf(row)
              return value === undefined
                ? emptyCell
                : shareCell(value, totalOf(row) ?? 0)
            },
          } satisfies Column<Row>,
        ]
      : []),
    ...(hasValue
      ? [
          {
            header: { content: valueHeader, align: `right` },
            primary: hasChange,
            changeDeltaBefore: hasChange && !hasPercent,
            cellOf: row => {
              const value = valueOf(row)
              return value === undefined ? emptyCell : timeCell(value)
            },
          } satisfies Column<Row>,
        ]
      : []),
    {
      header: { content: `Count`, align: `right` },
      primary: hasChange && !hasValue,
      changeDeltaBefore: hasChange && !hasValue && !hasPercent,
      cellOf: row => countCell(countOf(row)),
    },
  ]
}

type BreakdownStatsRow = StatsRow<AggregatedTraceBreakdownStats>

const breakdownStatsColumns = <Row extends BreakdownStatsRow>(
  hasTime: boolean,
): Table<Row> => [
  ...statsColumns<Row>({ hasTime, hasPercent: true }),
  ...(hasTime
    ? meanAndMaxColumns<Row>(
        ({ stats }) => meanOf(stats.time, stats.count),
        ({ stats }) => stats.max,
      )
    : []),
]

const meanAndMaxColumns = <Row>(
  meanTimeOf: (row: Row) => number,
  maxTimeOf: (row: Row) => number,
): Table<Row> => [
  {
    header: { content: `Mean`, align: `right` },
    cellOf: row => timeCell(meanTimeOf(row)),
  },
  {
    header: { content: `Max`, align: `right` },
    cellOf: row => timeCell(maxTimeOf(row)),
  },
]

export const meanOf = (sum: number, count: number): number =>
  count === 0 ? 0 : sum / count

type CategoryRow = StatsRow & { category: TraceEventCategory }

export const categoryColumns = (
  options: StatsColumnOptions,
): Table<CategoryRow> => [
  {
    header: `Category`,
    cellOf: ({ category }) => textCell(formatCategory(category)),
  },
  ...statsColumns<CategoryRow>(options),
]

type ThreadRow = StatsRow & { name: string }

export const threadColumns = (
  options: StatsColumnOptions,
): Table<ThreadRow> => [
  ...statsColumns<ThreadRow>(options),
  { header: `Thread`, cellOf: ({ name }) => codeCell(name) },
]

type NamedBreakdownRow = BreakdownStatsRow & { name: string }

export const namedBreakdownColumns = (
  entity: string,
  options: { hasTime: boolean },
): Table<NamedBreakdownRow> => [
  ...breakdownStatsColumns<NamedBreakdownRow>(options.hasTime),
  { header: entity, cellOf: ({ name }) => codeCell(name) },
]

export type FunctionBreakdownRow = BreakdownStatsRow & {
  func: AggregatedTraceFunction
}

export const functionBreakdownColumns = (
  { hasTime }: { hasTime: boolean },
  options: FormattingProfileToMdOptions,
): Table<FunctionBreakdownRow> => [
  ...breakdownStatsColumns<FunctionBreakdownRow>(hasTime),
  ...functionNameColumns(`Function`, options),
]

export type AttributeValueRow = BreakdownStatsRow & {
  key: string
  value: string

  /** Set when the value is a location. */
  location?: SourceLocation
}

export const attributeValueColumns = (
  { hasTime }: { hasTime: boolean },
  options: FormattingProfileToMdOptions,
): Table<AttributeValueRow> => [
  ...breakdownStatsColumns<AttributeValueRow>(hasTime),
  { header: `Attribute`, cellOf: ({ key }) => codeCell(key) },
  {
    header: `Value`,
    cellOf: ({ value, location }) => {
      if (location) {
        return locationCell(location, options)
      }
      return value ? codeCell(value) : textCell(``)
    },
  },
]

export type AmountRow = {
  key: string
  amount: AggregatedTraceAmount

  /** @see {@link StatsRow.total} */
  total: number | undefined
}

export const amountColumns = ({
  hasTime,
}: {
  hasTime: boolean
}): Table<AmountRow> => [
  ...shareColumns<AmountRow>({
    hasPercent: true,
    hasChange: false,
    valueHeader: hasTime ? `Time` : undefined,
    valueOf: ({ amount }) => amount.time,
    countOf: ({ amount }) => amount.count,
    totalOf: ({ total }) => total,
  }),
  { header: `Attribute`, cellOf: ({ key }) => codeCell(key) },
  {
    header: { content: `Total`, align: `right` },
    primary: true,
    changeDeltaBefore: true,
    cellOf: ({ amount }) => metricCell(amount.total, amount.metric),
  },
  {
    header: { content: `Mean`, align: `right` },
    cellOf: ({ amount }) =>
      metricCell(meanOf(amount.total, amount.count), amount.metric),
  },
  {
    header: { content: `Max`, align: `right` },
    cellOf: ({ amount }) => metricCell(amount.max, amount.metric),
  },
]

export type EventRow = {
  name: string
  value: number

  /** What the row's `%` is a share of, or `undefined` where it has none. */
  total: number | undefined
  count: number

  /** The mean and the highest of the value across a span's instances. */
  mean: number
  max: number
}

/** Ranks by the count where {@link timeHeader} is `undefined`. */
export const eventColumns = ({
  entity,
  timeHeader,
  hasPercent,
}: {
  entity: `Span` | `Instant`
  timeHeader: string | undefined
  hasPercent: boolean
}): Table<EventRow> => [
  ...shareColumns<EventRow>({
    hasPercent,
    valueHeader: timeHeader,
    valueOf: ({ value }) => value,
    countOf: ({ count }) => count,
    totalOf: ({ total }) => total,
  }),
  ...(timeHeader === undefined
    ? []
    : meanAndMaxColumns<EventRow>(
        ({ mean }) => mean,
        ({ max }) => max,
      )),
  { header: entity, cellOf: ({ name }) => codeCell(name) },
]

type InstanceRow = {
  start: number | undefined
  time: number
  cpuTime: number | undefined

  /** The time of every instance of the span, which the `%` is a share of. */
  total: number
  thread: string | undefined
  attributes: string
}

export const instanceColumns = ({
  hasCpuTime,
  hasStart,
  hasThread,
  hasAttributes,
}: {
  hasCpuTime: boolean
  hasStart: boolean
  hasThread: boolean
  hasAttributes: boolean
}): Table<InstanceRow> => [
  {
    header: { content: `%`, align: `right` },
    cellOf: ({ time, total }) => shareCell(time, total),
  },
  {
    header: { content: `Time`, align: `right` },
    cellOf: ({ time }) => timeCell(time),
  },
  ...(hasCpuTime
    ? [
        {
          header: { content: `CPU time`, align: `right` },
          cellOf: ({ cpuTime }) =>
            cpuTime === undefined ? textCell(``) : timeCell(cpuTime),
        } satisfies Column<InstanceRow>,
      ]
    : []),
  ...(hasStart
    ? [
        {
          header: { content: `Start`, align: `right` },
          cellOf: ({ start }) =>
            start === undefined ? textCell(``) : timeCell(start),
        } satisfies Column<InstanceRow>,
      ]
    : []),
  ...(hasThread
    ? [
        {
          header: `Thread`,
          cellOf: ({ thread }) =>
            thread === undefined ? textCell(``) : codeCell(thread),
        } satisfies Column<InstanceRow>,
      ]
    : []),
  ...(hasAttributes
    ? [
        {
          header: `Attributes`,
          cellOf: ({ attributes }) =>
            attributes ? codeCell(attributes) : textCell(``),
        } satisfies Column<InstanceRow>,
      ]
    : []),
]

type GaugeRow = {
  /** The gauge's name as the table shows it. */
  name: string
  gauge: AggregatedTraceGauge

  /** The gauge's trend as the table shows it. */
  trend: string
}

export const gaugeColumns = ({
  hasMean,
}: {
  hasMean: boolean
}): Table<GaugeRow> => {
  const valueColumn = (
    header: string,
    valueOf: (gauge: AggregatedTraceGauge) => number,
    primary = false,
  ): Column<GaugeRow> => ({
    header: { content: header, align: `right` },
    primary,
    cellOf: ({ gauge }) => metricCell(valueOf(gauge), gauge.metric),
  })
  const extremeColumn = (
    header: string,
    valueOf: (gauge: AggregatedTraceGauge) => number,
    timeOf: (timing: AggregatedTraceGaugeTiming) => number,
  ): Column<GaugeRow> => ({
    header: { content: header, align: `right` },
    cellOf: ({ gauge }) =>
      numberCell(valueOf(gauge), value =>
        gauge.timing
          ? `${formatValue(value, gauge.metric)} at ${formatMilliseconds(timeOf(gauge.timing))}`
          : formatValue(value, gauge.metric),
      ),
  })
  return [
    { header: `Gauge`, cellOf: ({ name }) => codeCell(name) },
    {
      header: { content: `Readings`, align: `right` },
      changeDeltaBefore: true,
      cellOf: ({ gauge }) => countCell(gauge.count),
    },
    extremeColumn(
      `Min`,
      ({ min }) => min,
      ({ minTime }) => minTime,
    ),
    ...(hasMean
      ? [
          {
            header: { content: `Mean`, align: `right` },
            // An untimed gauge has no mean among gauges that do.
            cellOf: ({ gauge: { timing, metric } }) =>
              timing ? metricCell(timing.mean, metric) : emptyCell,
          } satisfies Column<GaugeRow>,
        ]
      : []),
    extremeColumn(
      `Max`,
      ({ max }) => max,
      ({ maxTime }) => maxTime,
    ),
    valueColumn(`First`, ({ first }) => first),
    valueColumn(`Last`, ({ last }) => last, true),
    { header: `Trend`, cellOf: ({ trend }) => codeCell(trend) },
  ]
}
