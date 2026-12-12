import type { RootContent } from 'mdast'
import { selectTopN } from '../../helpers/heap.ts'
import {
  formatSectionGroup,
  heading,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import type { Diff, DiffSides, FunctionIdMatcher } from '../diff.ts'
import {
  breakdownLimit,
  formatFunctionHeading,
  selectLargestChanges,
  showDiffEntity,
} from '../format.ts'
import type { NamedFunction } from '../format.ts'
import { phraseOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import type { AggregatedProfileEntry } from '../registry.ts'
import { formatDiffTable, formatTable } from '../table.ts'
import type { Table } from '../table.ts'
import type { DiffMeasure, Measure, MeasureColumns } from './measure.ts'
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

type NeighborFunction = NamedFunction & DeepReadonly<AggregatedProfileEntry>

export const formatHottestNeighbors = <Func extends NeighborFunction>({
  direction,
  neighbors,
  columnsOf,
  funcs,
  measure,
  context,
  options,
  headingLevel,
}: {
  /** Which of a function's values its neighbors' values are shares of. */
  direction: `self` | `total`
  neighbors: readonly Neighbors<Func>[]
  columnsOf: NeighborColumnsOf<Func>
  funcs: readonly Func[]
  measure: Measure
  context: ProfileToMdContext
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] =>
  neighbors.flatMap(({ entity, caveat, rowsOf }) =>
    formatNeighborSection({
      direction,
      entity,
      caveat,
      metric: measure.metric,
      ranking: `the largest`,
      funcs,
      rowsOf: func =>
        selectHottestRows(
          Iterator.from(rowsOf(func, measure))
            .map(([, row]) => row)
            .filter(row => options.showEntry(row.func, context))
            .toArray(),
          breakdownLimit(options),
        ),
      formatRows: rows =>
        formatTable(columnsOf(measure, entity, options), rows),
      options,
      headingLevel,
    }),
  )

/** The diffing counterpart to {@link formatHottestNeighbors}. */
export const formatDiffNeighbors = <Func extends NeighborFunction>({
  direction,
  neighbors,
  columnsOf,
  funcs,
  matchFunctionIds,
  sides,
  measure,
  options,
  headingLevel,
}: {
  /** Which of a function's values its neighbors' values are shares of. */
  direction: `self` | `total`
  neighbors: readonly Neighbors<Func>[]
  columnsOf: NeighborColumnsOf<Func>
  funcs: readonly (NamedFunction & Diff<Func>)[]
  matchFunctionIds: FunctionIdMatcher
  sides: DiffSides
  measure: DiffMeasure
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] =>
  neighbors.flatMap(({ entity, caveat, rowsOf }) =>
    formatNeighborSection({
      direction,
      entity,
      caveat,
      metric: measure.metric,
      ranking: `the largest change in`,
      funcs,
      rowsOf: ({ base, current }) =>
        selectChangedRows(
          matchFunctionIds(
            base && rowsOf(base, measure.base),
            current && rowsOf(current, measure.current),
          ).filter(({ base, current }) =>
            showDiffEntity(
              { base: base?.func, current: current?.func },
              sides,
              options.showEntry,
            ),
          ),
          breakdownLimit(options),
        ),
      formatRows: rows =>
        formatDiffTable(columnsOf(measure, entity, options), rows),
      options,
      headingLevel,
    }),
  )

const formatNeighborSection = <Func extends NamedFunction, Row>({
  direction,
  entity,
  caveat,
  metric,
  ranking,
  funcs,
  rowsOf,
  formatRows,
  options,
  headingLevel,
}: {
  direction: `self` | `total`
  entity: Neighbors<never>[`entity`]
  caveat: string
  metric: Metric
  ranking: `the largest` | `the largest change in`
  funcs: readonly Func[]
  rowsOf: (func: Func) => Row[]
  formatRows: (rows: Row[]) => RootContent
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] =>
  formatSectionGroup(
    [
      heading(headingLevel, `${entity}s`),
      paragraph(
        phrasing`${entity}s with ${ranking} contribution to each function's ${direction} ${phraseOf(metric, `proseNoun`)}. Inlining can make ${entity.toLowerCase()} attribution imprecise${caveat}.`,
      ),
    ],
    funcs.flatMap(func => {
      const rows = rowsOf(func)
      return rows.length === 0
        ? []
        : [
            formatFunctionHeading(headingLevel + 1, func, options),
            formatRows(rows),
          ]
    }),
  )

/**
 * A neighbor within a recursion cycle has no cost to rank by, so it ranks after
 * every one that has a cost, by its call count.
 */
const selectHottestRows = <Func>(
  rows: NeighborRow<Func>[],
  limit: number,
): NeighborRow<Func>[] => {
  const costliest = selectTopN(
    rows.filter(({ value }) => value !== 0),
    limit,
    ({ value }) => Math.abs(value),
  )
  const recursive = selectTopN(
    rows.filter(({ isRecursive }) => isRecursive),
    limit - costliest.length,
    ({ count }) => count,
  )
  return [...costliest, ...recursive]
}

/**
 * A neighbor within a recursion cycle on a side has no cost to compare, so it
 * ranks after every one whose cost changed, by the change in its call count.
 */
const selectChangedRows = <Func>(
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
  const recursive = selectLargestChanges(
    rows.filter(isRecursive),
    limit - costs.length,
    ({ base, current }) => (current?.count ?? 0) - (base?.count ?? 0),
  )
  return [...costs, ...recursive]
}
