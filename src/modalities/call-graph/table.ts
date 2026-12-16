import { functionNameColumns, measureColumns } from '../function/index.ts'
import type { NeighborColumnsOf, NeighborRow } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import { emptyCell } from '../table.ts'
import type { AggregatedCallGraphFunction } from './aggregate.ts'

export type ArcNotation = { showsRecursive: boolean }

export const arcColumnsOf =
  (
    callCountMetric: Metric | null,
    showsCosts: boolean,
    notation: ArcNotation,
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
              notation.showsRecursive ||= row.lacksCost ?? false
              return row.lacksCost ? emptyCell : column.cellOf(row)
            },
          }))
        : []),
      ...callCount.map(column => ({ ...column, primary: !showsCosts })),
      ...functionNameColumns(entity, options),
    ]
  }
