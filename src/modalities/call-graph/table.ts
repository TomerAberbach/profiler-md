import type { FormattingProfileToMdOptions } from '../../options.ts'
import {
  functionNameColumns,
  measureColumns,
  metricHeader,
} from '../function/index.ts'
import type {
  MeasureColumns,
  MeasureRow,
  NeighborColumnsOf,
  NeighborRow,
} from '../function/index.ts'
import { metricCell } from '../measure.ts'
import type { Metric } from '../metric.ts'
import { emptyCell } from '../table.ts'
import type { Table } from '../table.ts'
import type { AggregatedCallGraphFunction } from './aggregate.ts'

export type CallGraphNotation = {
  showsMissingCost: boolean
  showsMissingCallCount: boolean
  showsOvercount: boolean
}

type CalledFunctionRow = MeasureRow & { func: AggregatedCallGraphFunction }

/**
 * {@link callCountMetric} is `null` for a graph that does not count each
 * function's calls.
 */
export const calledFunctionColumnsOf =
  (callCountMetric: Metric | null, notation: CallGraphNotation) =>
  (
    measure: MeasureColumns,
    entity: string,
    options: FormattingProfileToMdOptions,
  ): Table<CalledFunctionRow> => [
    ...measureColumns(measure),
    ...(callCountMetric
      ? callColumns(measure.metric, callCountMetric, notation)
      : []),
    ...functionNameColumns(entity, options),
  ]

const callColumns = (
  metric: Metric,
  callCountMetric: Metric,
  notation: CallGraphNotation,
): Table<CalledFunctionRow> => [
  {
    header: metricHeader(callCountMetric),
    cellOf: ({ func: { callCount } }) => {
      notation.showsMissingCallCount ||= callCount === 0
      return callCount === 0
        ? emptyCell
        : metricCell(callCount, callCountMetric)
    },
  },
  {
    header: { content: `Mean`, align: `right` },
    cellOf: ({ value, func: { callCount } }) =>
      callCount === 0 ? emptyCell : metricCell(value / callCount, metric),
  },
]

export const arcColumnsOf =
  (
    callCountMetric: Metric | null,
    showsCosts: boolean,
    notation: CallGraphNotation,
  ): NeighborColumnsOf<AggregatedCallGraphFunction> =>
  (measure, entity, options) => {
    const [share, value, ...callCount] = measureColumns({
      ...measure,
      countMetric: callCountMetric,
    })
    return [
      ...(showsCosts
        ? [share!, value!].map(column => ({
            ...column,
            cellOf: (row: NeighborRow<AggregatedCallGraphFunction>) => {
              // Only a recursion cycle leaves an arc of a graph with costs
              // without one.
              notation.showsMissingCost ||= row.lacksCost ?? false
              notation.showsOvercount ||= row.mayOvercount ?? false
              return row.lacksCost ? emptyCell : column.cellOf(row)
            },
          }))
        : []),
      ...callCount.map(column => ({ ...column, primary: !showsCosts })),
      ...functionNameColumns(entity, options),
    ]
  }
