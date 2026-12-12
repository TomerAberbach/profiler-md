import { functionNameColumns, measureColumns } from '../function/index.ts'
import type { NeighborColumnsOf, NeighborRow } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import { emptyCell } from '../table.ts'
import type { AggregatedCallGraphFunction } from './aggregate.ts'

export type ArcNotation = { showsRecursive: boolean }

export const arcColumnsOf =
  (
    callCountMetric: Metric | null,
    notation: ArcNotation,
  ): NeighborColumnsOf<AggregatedCallGraphFunction> =>
  (measure, entity, options) => {
    const [share, value, ...callCount] = measureColumns({
      ...measure,
      countMetric: callCountMetric,
    })
    return [
      // An arc within a recursion cycle has no cost.
      ...[share!, value!].map(column => ({
        ...column,
        cellOf: (row: NeighborRow<AggregatedCallGraphFunction>) => {
          notation.showsRecursive ||= row.isRecursive ?? false
          return row.isRecursive ? emptyCell : column.cellOf(row)
        },
      })),
      ...callCount,
      ...functionNameColumns(entity, options),
    ]
  }
