import type { Phrase } from '../../helpers/markdown.ts'
import { phrasing } from '../../helpers/markdown.ts'
import type { Block } from '../../helpers/section.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import type { Diff, FunctionIdMatcher } from '../diff.ts'
import { breakdownLimit, selectLargestChanges } from '../format.ts'
import type { NamedFunction } from '../format.ts'
import {
  breakdownSentence,
  formatBreakdown,
  selectLargest,
} from '../ranking.ts'
import type { AggregatedProfileEntry } from '../registry.ts'
import type { Table } from '../table.ts'
import { showsEntity } from '../view.ts'
import type { View } from '../view.ts'
import type { DiffMeasure, Measure, MeasureColumns } from './measure.ts'
import { formatFunctionName } from './table.ts'
import type { MeasureRow } from './table.ts'

/** A function's callers or callees. */
export type Neighbors<Func> = {
  entity: `Caller` | `Callee`

  /** Ends the sentence on how far to trust the section's values. */
  caveat: string

  /** A function's neighbors as rows for one measure, keyed by their IDs. */
  rowsOf: (
    func: Func,
    measure: Measure,
  ) => Iterable<readonly [id: number, row: NeighborRow<Func>]>
}

export type NeighborRow<Func> = MeasureRow & {
  func: Func

  /** Whether every call is within a recursion cycle, so none has a cost. */
  isRecursive?: boolean
}

/** The columns of a Callers or Callees table. */
export type NeighborColumnsOf<Func> = (
  measure: MeasureColumns,
  entity: Neighbors<Func>[`entity`],
  options: FormattingProfileToMdOptions,
) => Table<NeighborRow<Func>>

/** The neighbors with the largest part of each function's value. */
export const formatNeighbors = <
  Func extends NamedFunction & DeepReadonly<AggregatedProfileEntry>,
>(
  view: View,
  {
    neighbors: { entity, caveat, rowsOf },
    whole,
    functions,
    matchFunctionIds,
    measure,
    columnsOf,
  }: {
    neighbors: Neighbors<Func>

    /** The value of each function that its neighbors' values are parts of. */
    whole: Phrase
    functions: readonly (NamedFunction & Diff<Func>)[]
    matchFunctionIds: FunctionIdMatcher
    measure: DiffMeasure
    columnsOf: NeighborColumnsOf<Func>
  },
): Block =>
  formatBreakdown(view, {
    title: `${entity}s`,
    sentence: phrasing`${breakdownSentence(view, `${entity}s`, whole)} Inlining can make ${entity.toLowerCase()} attribution imprecise${caveat}.`,
    entities: functions,
    nameOf: func => formatFunctionName(func, view.options),
    rowsOf: ({ base, current }) =>
      selectLargestNeighbors(
        view,
        matchFunctionIds(
          base && rowsOf(base, measure.base),
          current && rowsOf(current, measure.current),
        ).filter(({ base, current }) =>
          showsEntity(view, { base: base?.func, current: current?.func }),
        ),
        breakdownLimit(view.options),
      ),
    columns: columnsOf(measure, entity, view.options),
  })

/**
 * A neighbor within a recursion cycle on a side has no cost to compare, so it
 * ranks after every one that has a cost, by its call count.
 */
const selectLargestNeighbors = <Func>(
  view: View,
  rows: Diff<NeighborRow<Func>>[],
  limit: number,
): Diff<NeighborRow<Func>>[] => {
  const isRecursive = ({ base, current }: Diff<NeighborRow<Func>>) =>
    (base?.isRecursive ?? false) || (current?.isRecursive ?? false)
  const costs = selectLargestChanges(
    rows.filter(row => !isRecursive(row)),
    limit,
    ({ base, current }) => (current?.value ?? 0) - (base?.value ?? 0),
  )
  const recursive = selectLargest(
    view,
    rows.filter(isRecursive),
    limit - costs.length,
    ({ base, current }) => (current?.count ?? 0) - (base?.count ?? 0),
  )
  return [...costs, ...recursive]
}
