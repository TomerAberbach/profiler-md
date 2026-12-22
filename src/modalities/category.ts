import { compareLargestFirst, compareStrings } from '../helpers/compare.ts'
import { capitalizeFirst } from '../helpers/format.ts'
import type { Diff, DiffSides } from './diff.ts'
import type { EntryCategory } from './registry.ts'

/**
 * The categories accounting for at least {@link minCategoryShare} of the summed
 * self value of {@link entities}, ordered by descending share.
 *
 * Shares are of self values because those are disjoint. A total value includes
 * a function's callees, so shares of totals would add up to more than 1.
 *
 * A single qualifying category still breaks the ranking down, because its
 * subsection ranks that category's own entities rather than the whole
 * ranking's.
 *
 * In a diff, a category's share is the larger of its two sides' shares, so a
 * category the current side replaced or introduced qualifies by the side it
 * exists on. Summing each entity's larger share instead would admit a category
 * small on both sides whose value moved from one of its entities to another.
 */
export const subsectionCategories = <Entry, Category extends EntryCategory>(
  entities: readonly (Diff<Entry> & { category: Category })[],
  minCategoryShare: number,
  selfValueOf: (entry: Entry, side: keyof DiffSides) => number,
): Category[] => {
  const categoryToShare = new Map<Category, number>()
  for (const side of [`base`, `current`] as const) {
    const categoryToValue = new Map<Category, number>()
    let total = 0
    for (const entity of entities) {
      const entry = entity[side]
      const value = entry ? Math.abs(selfValueOf(entry, side)) : 0
      if (value !== 0) {
        total += value
        categoryToValue.set(
          entity.category,
          (categoryToValue.get(entity.category) ?? 0) + value,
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
    .sort(
      ([category1, share1], [category2, share2]) =>
        compareLargestFirst(share1, share2) ||
        compareStrings(category1, category2),
    )
    .map(([category]) => category)
}

/** A measure that orders a diff's categories, and each side's total of it. */
type DiffCategoryMeasure<Stats> = {
  valueOf: (stats: Stats, side: keyof Diff<Stats>) => number
  baseTotal: number
  currentTotal: number
}

/**
 * Sorts by the larger of a category's two side shares, as
 * {@link subsectionCategories} qualifies categories, so a category that shrank
 * or vanished sorts by its base side. Each measure after the first breaks ties
 * of the ones before it, and the category's name breaks the rest.
 */
export const sortDiffCategories = <Category extends EntryCategory, Stats>(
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
    .sort(
      (left, right) =>
        compareSharesDescending(left.shares, right.shares) ||
        compareStrings(left.entry[0], right.entry[0]),
    )
    .map(({ entry }) => entry)

const compareSharesDescending = (
  left: readonly number[],
  right: readonly number[],
): number => {
  for (let index = 0; index < left.length; index++) {
    const order = compareLargestFirst(left[index]!, right[index]!)
    if (order !== 0) {
      return order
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

// A side where every entry's value is zero has no shares, so the comparison
// leaves it out.
const shareOf = (value: number, total: number): number =>
  total > 0 ? Math.abs(value) / total : 0

/**
 * The category's name as a reader sees it: its ID in words, or the name in
 * {@link CATEGORY_NAMES} where the ID abbreviates it or needs its hyphen.
 */
export const formatCategory = (category: EntryCategory): string =>
  CATEGORY_NAMES[category] ?? capitalizeFirst(category.replaceAll(`-`, ` `))

const CATEGORY_NAMES: Partial<Record<EntryCategory, string>> = {
  'third-party': `Third-party`,
  stdlib: `Standard library`,
  jit: `JIT`,
  regexp: `Regular expression`,
  io: `I/O`,
}
