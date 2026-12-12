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
    .sort(([, share1], [, share2]) => share2 - share1)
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
 * of the ones before it.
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

// A side where every entry's value is zero has no shares, so the comparison
// leaves it out.
const shareOf = (value: number, total: number): number =>
  total > 0 ? Math.abs(value) / total : 0

/**
 * Spells out the abbreviations and run-together words a reader would otherwise
 * expand. Categories that several modalities define share a name.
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
