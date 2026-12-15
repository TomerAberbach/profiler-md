import { functionNameColumns, measureColumns } from '../function/index.ts'
import type { NeighborColumnsOf, NeighborRow } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import { emptyCell } from '../table.ts'
import type { AggregatedCallGraphFunction } from './aggregate.ts'

export type ArcNotation = {
  showsMissingCost: boolean
  showsOvercount: boolean
}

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
