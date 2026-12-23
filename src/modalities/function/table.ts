import {
  capitalizePhrase,
  inlineCode,
  nameLocationPhrasing,
} from '../../helpers/markdown.ts'
import type { Header, Phrase } from '../../helpers/markdown.ts'
import { formatSourceLocation } from '../../location.ts'
import type { SourceLocation } from '../../location.ts'
import type {
  FormattingProfileToMdOptions,
  FunctionCategory,
} from '../../options.ts'
import { formatCategory } from '../category.ts'
import type { NamedFunction } from '../format.ts'
import { metricCell, metricColumnNouns, phraseOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import { codeCell, locationCell, shareCell, textCell } from '../table.ts'
import type { Column, Table } from '../table.ts'
import type { FunctionMetrics, MeasureColumns } from './measure.ts'

export type FunctionMeasureRow = MeasureRow & { func: NamedFunction }

export const functionColumns = (
  measure: MeasureColumns,
  entity: string,
  options: FormattingProfileToMdOptions,
): Table<FunctionMeasureRow> => [
  ...measureColumns(measure),
  ...functionNameColumns(entity, options),
]

export const functionNameColumns = (
  entity: string,
  options: FormattingProfileToMdOptions,
): Table<{ func: NamedFunction }> => [
  { header: entity, cellOf: row => codeCell(row.func.displayName) },
  {
    header: `Location`,
    cellOf: row => locationCell(row.func.location, options),
  },
]

export const formatFunctionName = (
  { displayName, location }: NamedFunction,
  options: FormattingProfileToMdOptions,
): Phrase =>
  nameLocationPhrasing(
    displayName,
    inlineCode(formatSourceLocation(location, options)),
  )

type LineRow = MeasureRow & {
  location: SourceLocation | undefined
  line: number
}

export const lineColumns = (
  measure: MeasureColumns,
  options: FormattingProfileToMdOptions,
): Table<LineRow> => [
  ...measureColumns(measure),
  {
    header: `Location`,
    cellOf: ({ location, line }) =>
      location
        ? locationCell({ ...location, line, column: undefined }, options)
        : textCell(String(line)),
  },
]

export type MeasureRow = {
  /** The row's measure value: metric value or count. */
  value: number

  /** The row's count, which a measure with no count metric never shows. */
  count: number

  /** The total the row's `%` is computed against. */
  total: number
}

/** Whether {@link measureColumns} shows a count column after the metric's. */
export const showsCountBesideMetric = ({
  type,
  countMetric,
}: MeasureColumns): boolean => type === `metric` && countMetric !== null

/**
 * The count is the primary column when the measure ranks by it, and the metric
 * value column is dropped there because the two would repeat one number.
 */
export const measureColumns = ({
  type,
  metric,
  countMetric,
}: MeasureColumns): Table<MeasureRow> => [
  {
    header: { content: `%`, align: `right` },
    changeDeltaBefore: true,
    cellOf: row => shareCell(row.value, row.total),
  },
  ...(type === `count`
    ? []
    : [
        {
          header: metricHeader(metric),
          primary: true,
          cellOf: (row: MeasureRow) => metricCell(row.value, metric),
        } satisfies Column<MeasureRow>,
      ]),
  ...(countMetric
    ? [
        {
          header: metricHeader(countMetric),
          primary: type === `count`,
          // A count of things formats as a count, and a count measuring a
          // quantity as that quantity.
          cellOf: (row: MeasureRow) => metricCell(row.count, countMetric),
        } satisfies Column<MeasureRow>,
      ]
    : []),
]

/**
 * One side's row for a category, because metric indices and totals can differ
 * between a diff's sides.
 */
export type CategoryRow = {
  category: FunctionCategory
  stats: FunctionMetrics
  /** Maps each metric column to its index in {@link stats}. */
  indices: number[]
  total: number
}

export const categoryColumns = (
  metrics: Metric[],
  countMetric: Metric | null,
): Table<CategoryRow> => {
  const columnNouns = metricColumnNouns(metrics)
  const primaryValueOf = (row: CategoryRow): number =>
    metrics.length === 0
      ? (row.stats.count ?? 0)
      : row.stats.values[row.indices[0]!]!

  return [
    {
      header: `Category`,
      cellOf: row => textCell(formatCategory(row.category)),
    },
    {
      header: { content: `%`, align: `right` },
      changeDeltaBefore: true,
      cellOf: row => shareCell(primaryValueOf(row), row.total),
    },
    ...metrics.map((metric, index): Column<CategoryRow> => ({
      header: { content: columnNouns[index]!, align: `right` },
      primary: index === 0,
      cellOf: row => metricCell(row.stats.values[row.indices[index]!]!, metric),
    })),
    ...(countMetric
      ? [
          {
            header: metricHeader(countMetric),
            primary: metrics.length === 0,
            cellOf: (row: CategoryRow) =>
              metricCell(row.stats.count ?? 0, countMetric),
          } satisfies Column<CategoryRow>,
        ]
      : []),
  ]
}

export const metricHeader = (metric: Metric): Header => ({
  content: capitalizePhrase(phraseOf(metric, `columnNoun`)),
  align: `right`,
})
