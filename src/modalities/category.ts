import type { RootContent } from 'mdast'
import { formatPercent } from '../helpers/format.ts'
import { selectTopN } from '../helpers/heap.ts'
import {
  formatSectionGroup,
  heading,
  paragraph,
  phrasing,
} from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import type { Diff } from './diff.ts'
import { formatCategory, isRepeatedByCategory } from './format.ts'
import type { EntryCategory } from './registry.ts'

/**
 * The categories {@link entries} break down into, ordered by descending share
 * of the total.
 *
 * A category qualifies by accounting for at least {@link minCategoryShare}
 * of the summed {@link selfValueOf} across {@link entries}. Self values are
 * used because they are disjoint, so each category's share is its part of that
 * sum: a total value includes a function's callees, so summing totals counts a
 * call in both the caller's total and the callee's, and the shares add up to
 * more than 1.
 *
 * A single qualifying category still breaks the ranking down, since its
 * subsection ranks that category's own entries rather than the whole ranking's.
 */
export const subsectionCategories = <Entry, Category extends string>({
  entries,
  selfValueOf,
  categoryOf,
  minCategoryShare,
}: {
  entries: readonly Entry[]
  selfValueOf: (entry: Entry) => number
  categoryOf: (entry: Entry) => Category
  minCategoryShare: number
}): Category[] =>
  admittedCategories(
    categoryShares(
      sumByCategory({ entries, valueOf: selfValueOf, categoryOf }),
    ),
    minCategoryShare,
  )

/**
 * The categories the diffed {@link entries} break down into, ordered by
 * descending share.
 *
 * A category's share is the larger of its two shares, its entries' summed base
 * self values over every entry's, and the same on the current side. Taking the
 * larger admits a category large enough on either side, so a category the
 * current side replaced or introduced qualifies by the side it exists on.
 *
 * A share is of one side, as in {@link subsectionCategories}, so
 * {@link minCategoryShare} means the same for a diff as for a single input.
 * Summing the entries of each side rather than each entry's larger share keeps
 * that: a category small on both sides, whose value moved from one of its
 * entries to another, would otherwise add up to a share neither side has.
 *
 * Qualification is {@link subsectionCategories}'.
 */
export const subsectionDiffCategories = <Entry, Category extends string>({
  entries,
  baseSelfValueOf,
  currentSelfValueOf,
  categoryOf,
  minCategoryShare,
}: {
  entries: readonly Entry[]
  baseSelfValueOf: (entry: Entry) => number
  currentSelfValueOf: (entry: Entry) => number
  categoryOf: (entry: Entry) => Category
  minCategoryShare: number
}): Category[] =>
  admittedCategories(
    largerSideShares(
      sumSidesByCategory({
        entries,
        baseSelfValueOf,
        currentSelfValueOf,
        categoryOf,
      }),
    ),
    minCategoryShare,
  )

/** The entities a ranking displays, overall and within each category. */
type EntityRanking<Entity> = {
  rankedEntities: Entity[]
  categoryRankings: { category: EntryCategory; entities: Entity[] }[]
  displayedEntities: Entity[]
}

/**
 * Ranks {@link entities} by the size of {@link valueOf}, overall and within each of
 * {@link categories}, keeping the top {@link topN} of each.
 *
 * Every ranked entity has the same breakdowns below it, whichever ranking
 * displays it, so {@link EntityRanking.displayedEntities} contains each entity
 * once, sorted by {@link valueOf} like the rankings above it.
 */
export const rankEntities = <Entity extends { category: EntryCategory }>({
  entities,
  categories,
  valueOf,
  topN,
}: {
  entities: Entity[]
  categories: EntryCategory[]
  valueOf: (entity: Entity) => number
  topN: number
}): EntityRanking<Entity> => {
  const sizeOf = (entity: Entity) => Math.abs(valueOf(entity))
  const rankedEntities = selectTopN(entities, topN, sizeOf)
  const categoryRankings = categories.map(category => ({
    category,
    entities: selectTopN(
      entities.filter(entity => entity.category === category),
      topN,
      sizeOf,
    ),
  }))
  const displayedEntities = [
    ...new Set([
      ...rankedEntities,
      ...categoryRankings.flatMap(({ entities }) => entities),
    ]),
  ].sort((entity1, entity2) => sizeOf(entity2) - sizeOf(entity1))
  return { rankedEntities, categoryRankings, displayedEntities }
}

/**
 * The table ranking {@link EntityRanking.rankedEntities}, followed by the
 * per-category subsections repeating that ranking within each category.
 *
 * A category subsection ranking exactly the ranked entities repeats the overall
 * table, so the table shows once, under the heading naming that category.
 */
export const formatRankingTables = <Entity>({
  ranking: { rankedEntities, categoryRankings },
  formatEntityTable,
  headingLevel,
  selfValueNoun,
  minCategoryShare,
}: {
  ranking: EntityRanking<Entity>
  formatEntityTable: (entities: Entity[]) => RootContent
  headingLevel: number

  /** The self value a category's share is of, e.g. "self samples". */
  selfValueNoun: Phrase
  minCategoryShare: number
}): RootContent[] => [
  ...(isRepeatedByCategory(
    rankedEntities,
    categoryRankings.map(({ entities }) => entities),
  )
    ? []
    : [formatEntityTable(rankedEntities)]),
  ...formatSectionGroup(
    [
      heading(headingLevel, `Categories`),
      paragraph(
        phrasing`Categories accounting for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun}.`,
      ),
    ],
    categoryRankings.flatMap(({ category, entities }) =>
      entities.length === 0
        ? []
        : [
            heading(headingLevel + 1, formatCategory(category)),
            formatEntityTable(entities),
          ],
    ),
  ),
]

type CategorySums<Category extends string> = {
  categoryToValue: Map<Category, number>
  total: number
}

const sumByCategory = <Entry, Category extends string>({
  entries,
  valueOf,
  categoryOf,
}: {
  entries: readonly Entry[]
  valueOf: (entry: Entry) => number
  categoryOf: (entry: Entry) => Category
}): CategorySums<Category> => {
  const categoryToValue = new Map<Category, number>()
  let total = 0
  for (const entry of entries) {
    const value = Math.abs(valueOf(entry))
    if (value === 0) {
      continue
    }
    total += value
    const category = categoryOf(entry)
    categoryToValue.set(category, (categoryToValue.get(category) ?? 0) + value)
  }
  return { categoryToValue, total }
}

/** The part of {@link CategorySums.total} each category accounts for. */
const categoryShares = <Category extends string>({
  categoryToValue,
  total,
}: CategorySums<Category>): Map<Category, number> => {
  const categoryToShare = new Map<Category, number>()
  for (const [category, value] of categoryToValue) {
    categoryToShare.set(category, shareOf(value, total))
  }
  return categoryToShare
}

const admittedCategories = <Category extends string>(
  categoryToShare: Map<Category, number>,
  minCategoryShare: number,
): Category[] =>
  [...categoryToShare]
    .filter(([, share]) => share >= minCategoryShare)
    .sort(([, share1], [, share2]) => share2 - share1)
    .map(([category]) => category)

type CategorySideSums<Category extends string> = {
  categoryToValues: Map<Category, [base: number, current: number]>
  baseTotal: number
  currentTotal: number
}

const sumSidesByCategory = <Entry, Category extends string>({
  entries,
  baseSelfValueOf,
  currentSelfValueOf,
  categoryOf,
}: {
  entries: readonly Entry[]
  baseSelfValueOf: (entry: Entry) => number
  currentSelfValueOf: (entry: Entry) => number
  categoryOf: (entry: Entry) => Category
}): CategorySideSums<Category> => {
  const categoryToValues = new Map<Category, [base: number, current: number]>()
  let baseTotal = 0
  let currentTotal = 0
  for (const entry of entries) {
    const baseValue = Math.abs(baseSelfValueOf(entry))
    const currentValue = Math.abs(currentSelfValueOf(entry))
    if (baseValue === 0 && currentValue === 0) {
      continue
    }
    baseTotal += baseValue
    currentTotal += currentValue

    const category = categoryOf(entry)
    const values = categoryToValues.get(category)
    if (values) {
      values[0] += baseValue
      values[1] += currentValue
    } else {
      categoryToValues.set(category, [baseValue, currentValue])
    }
  }
  return { categoryToValues, baseTotal, currentTotal }
}

/** The larger of the two parts each category accounts for on either side. */
const largerSideShares = <Category extends string>({
  categoryToValues,
  baseTotal,
  currentTotal,
}: CategorySideSums<Category>): Map<Category, number> => {
  const categoryToShare = new Map<Category, number>()
  for (const [category, [baseValue, currentValue]] of categoryToValues) {
    categoryToShare.set(
      category,
      largerShare(baseValue, baseTotal, currentValue, currentTotal),
    )
  }
  return categoryToShare
}

/** A measure that orders a diff's categories, and each side's total of it. */
type DiffCategoryMeasure<Stats> = {
  valueOf: (stats: Stats, side: keyof Diff<Stats>) => number
  baseTotal: number
  currentTotal: number
}

/**
 * Sorts a diff's categories by the larger of the two parts of its side's total
 * each accounts for, as {@link subsectionDiffCategories} qualifies categories,
 * so a category that shrank or vanished sorts by its base side. Each measure
 * after the first breaks ties of the ones before it.
 */
export const sortDiffCategories = <Category, Stats>(
  categoryToStats: Map<Category, Diff<Stats>>,
  measures: readonly DiffCategoryMeasure<Stats>[],
): [Category, Diff<Stats>][] =>
  [...categoryToStats]
    .map(entry => ({
      entry,
      shares: measures.map(({ valueOf, baseTotal, currentTotal }) => {
        const { base, current } = entry[1]
        return largerShare(
          base === undefined ? 0 : valueOf(base, `base`),
          baseTotal,
          current === undefined ? 0 : valueOf(current, `current`),
          currentTotal,
        )
      }),
    }))
    .sort((left, right) => compareSharesDescending(left.shares, right.shares))
    .map(({ entry }) => entry)

const compareSharesDescending = (
  left: readonly number[],
  right: readonly number[],
): number => {
  for (let index = 0; index < left.length; index++) {
    const difference = right[index]! - left[index]!
    if (difference !== 0) {
      return difference
    }
  }
  return 0
}

const largerShare = (
  baseValue: number,
  baseTotal: number,
  currentValue: number,
  currentTotal: number,
): number =>
  Math.max(shareOf(baseValue, baseTotal), shareOf(currentValue, currentTotal))

// A side where every entry's value is zero has no shares, which leaves that
// side out of the comparison rather than dividing by zero.
const shareOf = (value: number, total: number): number =>
  total > 0 ? Math.abs(value) / total : 0
