import type { FormattingProfileToMdOptions } from '../../options.ts'
import { functionNameColumns, measureColumns } from '../function/index.ts'
import type { FunctionMeasureRow, MeasureColumns } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import { emptyCell } from '../table.ts'
import type { Table } from '../table.ts'

/** An arc's row, whose `count` is the arc's call count. */
export type ArcRow = FunctionMeasureRow & {
  /** Whether every call is within a recursion cycle, so none has a cost. */
  isRecursive: boolean
}

/** The columns of a Callers or Callees table. */
export const arcColumns = (
  measure: MeasureColumns,
  entity: `Caller` | `Callee`,
  callCountMetric: Metric | null,
  options: FormattingProfileToMdOptions,
): Table<ArcRow> => [
  // The cost columns, which an arc within a recursion cycle leaves empty.
  ...measureColumns({ ...measure, countMetric: null }).map(column => ({
    ...column,
    cellOf: (row: ArcRow) => (row.isRecursive ? emptyCell : column.cellOf(row)),
  })),
  ...callCountColumns(callCountMetric),
  ...functionNameColumns(entity, options),
]

const callCountColumns = (callCountMetric: Metric | null): Table<ArcRow> =>
  callCountMetric
    ? measureColumns({
        type: `count`,
        metric: callCountMetric,
        countMetric: callCountMetric,
      })
        .filter(({ primary }) => primary)
        .map(column => ({ ...column, primary: false }))
    : []
