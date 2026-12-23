import { subtractSums } from '../../helpers/compare.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { phrasing } from '../../helpers/markdown.ts'
import type { Block } from '../../helpers/section.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type {
  FormattingProfileToMdOptions,
  FunctionEntry,
} from '../../options.ts'
import { compareDiffs, mapDiff } from '../diff.ts'
import type { Diff, FunctionIdMatcher } from '../diff.ts'
import type { NamedFunction } from '../format.ts'
import {
  breakdownLimit,
  breakdownSentence,
  compareNamed,
  formatBreakdown,
  selectLargest,
  selectLargestChanges,
} from '../ranking.ts'
import type { Table } from '../table.ts'
import { showsEntity } from '../view.ts'
import type { View } from '../view.ts'
import type { DiffMeasure, Measure, MeasureColumns } from './measure.ts'
import { formatFunctionName } from './table.ts'
import type { MeasureRow } from './table.ts'

export type Neighbors<Func> = {
  entity: `Caller` | `Callee`

  /** Ends the sentence on how far to trust the section's values. */
  caveat: string

  /**
   * Names the neighbors and what ranks them, where that is not their
   * contribution to the function's value.
   */
  sentenceOf?: (view: View) => Phrase

  /** A function's neighbors as rows for one measure, keyed by their IDs. */
  rowsOf: (
    func: Func,
    measure: Measure,
  ) => Iterable<readonly [id: number, row: NeighborRow<Func>]>
}

export type NeighborRow<Func> = MeasureRow & {
  func: Func

  /** Whether the neighbor's calls have no cost, so only their count is known. */
  lacksCost?: boolean

  /**
   * Whether the calls' cost, or the total it is a share of, may count a call
   * nested in another again.
   */
  mayOvercount?: boolean
}

type NeighborRowOf<Func, Pair> = (
  func: Func,
  pair: Pair,
  measure: Measure,
) => Omit<NeighborRow<Func>, `func`>

/** A function's callers, each with the row {@link rowOf} gives its pair. */
export const callers = <
  Func extends { callerIdToMetrics: ReadonlyMap<number, Pair> },
  Pair extends { caller: Func },
>(
  rowOf: NeighborRowOf<Func, Pair>,
): Pick<Neighbors<Func>, `entity` | `rowsOf`> => ({
  entity: `Caller`,
  rowsOf: (func, measure) =>
    func.callerIdToMetrics
      .entries()
      .map(([id, pair]) => [
        id,
        { func: pair.caller, ...rowOf(func, pair, measure) },
      ]),
})

/** Like {@link callers}, for a function's callees. */
export const callees = <
  Func extends { calleeIdToMetrics: ReadonlyMap<number, Pair> },
  Pair extends { callee: Func },
>(
  rowOf: NeighborRowOf<Func, Pair>,
): Pick<Neighbors<Func>, `entity` | `rowsOf`> => ({
  entity: `Callee`,
  rowsOf: (func, measure) =>
    func.calleeIdToMetrics
      .entries()
      .map(([id, pair]) => [
        id,
        { func: pair.callee, ...rowOf(func, pair, measure) },
      ]),
})

export type NeighborColumnsOf<Func> = (
  measure: MeasureColumns,
  entity: Neighbors<Func>[`entity`],
  options: FormattingProfileToMdOptions,
) => Table<NeighborRow<Func>>

export const formatNeighbors = <
  Func extends NamedFunction & DeepReadonly<FunctionEntry>,
>(
  view: View,
  {
    neighbors: { entity, caveat, sentenceOf, rowsOf },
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
    sentence: phrasing`${sentenceOf?.(view) ?? breakdownSentence(view, `${entity}s`, whole)} Inlining can make ${entity.toLowerCase()} attribution imprecise${caveat}.`,
    entities: functions,
    nameOf: func => formatFunctionName(func, view.options),
    rowsOf: ({ base, current }) =>
      selectLargestNeighbors(
        view,
        matchShownFunctions(view, matchFunctionIds, {
          base: base && rowsOf(base, measure.base),
          current: current && rowsOf(current, measure.current),
        }),
        breakdownLimit(view.options),
      ),
    columns: columnsOf(measure, entity, view.options),
  })

/**
 * Pairs the sides' rows, keyed by function ID, and drops each the entry filter
 * hides.
 */
export const matchShownFunctions = <
  Row extends { func: DeepReadonly<FunctionEntry> },
>(
  view: View,
  matchFunctionIds: FunctionIdMatcher,
  { base, current }: Diff<Iterable<readonly [id: number, row: Row]>>,
): Diff<Row>[] =>
  matchFunctionIds(base, current).filter(row =>
    showsEntity(
      view,
      mapDiff(row, ({ func }) => func),
    ),
  )

export const compareRowFunctions = compareDiffs<{
  func: DeepReadonly<FunctionEntry>
}>((left, right) => compareNamed(left.func, right.func))

/**
 * A neighbor that lacks a cost on a side has none to compare, so it ranks after
 * every one that has a cost, by its call count.
 */
const selectLargestNeighbors = <Func extends DeepReadonly<FunctionEntry>>(
  view: View,
  rows: Diff<NeighborRow<Func>>[],
  limit: number,
): Diff<NeighborRow<Func>>[] => {
  const lacksCost = ({ base, current }: Diff<NeighborRow<Func>>) =>
    (base?.lacksCost ?? false) || (current?.lacksCost ?? false)
  const costs = selectLargestChanges(
    rows.filter(row => !lacksCost(row)),
    limit,
    ({ base, current }) => subtractSums(current?.value ?? 0, base?.value ?? 0),
    compareRowFunctions,
  )
  const uncosted = selectLargest(
    view,
    rows.filter(lacksCost),
    limit - costs.length,
    ({ base, current }) => (current?.count ?? 0) - (base?.count ?? 0),
    compareRowFunctions,
  )
  return [...costs, ...uncosted]
}
