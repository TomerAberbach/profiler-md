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
import type { EntryCategory } from './registry.ts'

/**
 * The categories {@link entries} break down into, ordered by descending share
 * of the total.
 *
 * A category qualifies by accounting for at least {@link minCategoryShare}
 * of the summed self value across {@link entries}. Self values are used because
 * they are disjoint, so each category's share is its part of that sum: a total
 * value includes a function's callees, so summing totals counts a call in both
 * the caller's total and the callee's, and the shares add up to more than 1.
 *
 * A single qualifying category still breaks the ranking down, since its
 * subsection ranks that category's own entries rather than the whole ranking's.
 *
 * A diff passes a function per side in {@link selfValueOfs}, and a category's
 * share is the larger of its two shares. Taking the larger admits a category
 * large enough on either side, so a category the current side replaced or
 * introduced qualifies by the side it exists on. Summing the entries of each
 * side rather than each entry's larger share keeps {@link minCategoryShare}
 * meaning the same as for a single input: a category small on both sides, whose
 * value moved from one of its entries to another, would otherwise add up to a
 * share neither side has.
 */
export const subsectionCategories = <Entry extends { category: EntryCategory }>(
  entries: readonly Entry[],
  minCategoryShare: number,
  ...selfValueOfs: ((entry: Entry) => number)[]
): Entry[`category`][] => {
  const categoryToShare = new Map<Entry[`category`], number>()
  for (const selfValueOf of selfValueOfs) {
    const categoryToValue = new Map<Entry[`category`], number>()
    let total = 0
    for (const entry of entries) {
      const value = Math.abs(selfValueOf(entry))
      if (value !== 0) {
        total += value
        categoryToValue.set(
          entry.category,
          (categoryToValue.get(entry.category) ?? 0) + value,
        )
      }
    }
    for (const [category, value] of categoryToValue) {
      categoryToShare.set(
        category,
        Math.max(categoryToShare.get(category) ?? 0, value / total),
      )
    }
  }
  return [...categoryToShare]
    .filter(([, share]) => share >= minCategoryShare)
    .sort(([, share1], [, share2]) => share2 - share1)
    .map(([category]) => category)
}

/** The entities a ranking displays, overall and within each category. */
export type EntityRanking<Entity> = {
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
export const rankEntities = <Entity extends { category?: EntryCategory }>({
  entities,
  categories,
  valueOf,
  topN,
}: {
  entities: Entity[]
  categories: readonly EntryCategory[]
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
 */
export const formatRankingTables = <Entity>({
  ranking,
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
  ...formatOverallTable(ranking, formatEntityTable),
  ...formatSectionGroup(
    [
      heading(headingLevel, `Categories`),
      paragraph(
        phrasing`Categories accounting for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun}.`,
      ),
    ],
    formatCategoryTables(ranking, formatEntityTable, headingLevel + 1),
  ),
]

/** The table of a ranking's entities, unless {@link repeatsRanking}. */
export const formatOverallTable = <Entity>(
  ranking: EntityRanking<Entity>,
  formatEntityTable: (entities: Entity[]) => RootContent,
): RootContent[] =>
  repeatsRanking(ranking) ? [] : [formatEntityTable(ranking.rankedEntities)]

/** Whether a category's ranking shows exactly the overall ranking's entities. */
export const repeatsRanking = <Entity>({
  rankedEntities,
  categoryRankings,
}: EntityRanking<Entity>): boolean =>
  categoryRankings.some(
    ({ entities }) =>
      entities.length === rankedEntities.length &&
      entities.every((entity, index) => entity === rankedEntities[index]),
  )

export const formatCategoryTables = <Entity>(
  { categoryRankings }: EntityRanking<Entity>,
  formatEntityTable: (entities: Entity[]) => RootContent,
  headingLevel: number,
): RootContent[] =>
  categoryRankings.flatMap(({ category, entities }) =>
    entities.length === 0
      ? []
      : [
          heading(headingLevel, formatCategory(category)),
          formatEntityTable(entities),
        ],
  )

/** A measure that orders a diff's categories, and each side's total of it. */
type DiffCategoryMeasure<Stats> = {
  valueOf: (stats: Stats, side: keyof Diff<Stats>) => number
  baseTotal: number
  currentTotal: number
}

/**
 * Sorts a diff's categories by the larger of the two parts of its side's total
 * each accounts for, as {@link subsectionCategories} qualifies categories,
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

/**
 * The name displayed for {@link category}, from any modality's set of
 * categories.
 *
 * A category's value is an identifier, so its displayed name capitalizes it and
 * spells out the abbreviations and run-together words a reader would otherwise
 * expand. Categories both modalities define share a name.
 */
export const formatCategory = (category: EntryCategory): string =>
  CATEGORY_NAMES[category]

const CATEGORY_NAMES: Record<EntryCategory, string> = {
  ours: `Ours`,
  'third-party': `Third-party`,
  stdlib: `Standard library`,
  native: `Native`,
  unknown: `Unknown`,
  'garbage-collector': `Garbage collector`,
  compiler: `Compiler`,
  jit: `JIT`,
  kernel: `Kernel`,
  idle: `Idle`,
  object: `Object`,
  array: `Array`,
  string: `String`,
  'concatenated-string': `Concatenated string`,
  'sliced-string': `Sliced string`,
  function: `Function`,
  code: `Code`,
  regexp: `Regular expression`,
  number: `Number`,
  'big-number': `Big number`,
  symbol: `Symbol`,
  'object-shape': `Object shape`,
  internal: `Internal`,
  synthetic: `Synthetic`,
  script: `Script`,
  parsing: `Parsing`,
  compilation: `Compilation`,
  'garbage-collection-pause': `Garbage collection pause`,
  'garbage-collection': `Garbage collection`,
  style: `Style`,
  layout: `Layout`,
  paint: `Paint`,
  io: `I/O`,
  other: `Other`,
}
