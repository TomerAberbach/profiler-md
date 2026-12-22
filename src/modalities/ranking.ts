import {
  compareLargestFirst,
  compareStrings,
  subtractSums,
} from '../helpers/compare.ts'
import { formatPercent } from '../helpers/format.ts'
import { selectTopN } from '../helpers/heap.ts'
import { paragraph, phrasing } from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { section } from '../helpers/section.ts'
import type { Block } from '../helpers/section.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { compareSourceLocations } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import type { FormattingProfileToMdOptions } from '../options.ts'
import { formatCategory } from './category.ts'
import type { Diff, DiffSides } from './diff.ts'
import type { MetricImprovement } from './metric.ts'
import type { EntryCategory } from './registry.ts'
import type { Table } from './table.ts'
import { formatRows } from './view.ts'
import type { View } from './view.ts'

/** An entity a view ranks, which the entry filter shows. */
type RankedEntity<Entry> = Diff<Entry> & { category?: EntryCategory }

type Ranking<Entry, Entity> = RankingSection<Entity> & {
  entities: readonly Entity[]
  valueOf: (entry: Entry, side: keyof DiffSides) => number

  /** Whether a single input ranks an entity whose recorded value is 0. */
  ranksZeros?: boolean
}

/** The noun for a kind of entity, as a sentence about a ranking states it. */
export type EntityNoun = { singular: string; plural: string }

export const FUNCTION_NOUN: EntityNoun = {
  singular: `function`,
  plural: `Functions`,
}

type RankingSection<Entity> = {
  title: Phrase
  nouns: EntityNoun

  /** What ranks the entities, completing a sentence about the ranking. */
  description: Phrase

  /** {@link description} for a single entity, where the two differ. */
  singularDescription?: Phrase

  /**
   * A sentence about every value the section shows, including in its
   * breakdowns.
   */
  valuesSentence?: Phrase
  improvement: MetricImprovement

  /** The categories with a ranking of their own. */
  categories?: readonly EntryCategory[]

  /** The self value a category's share is of, e.g. "self samples". */
  selfValueNoun?: Phrase

  /** Orders the entities whose values tie, by what identifies an entity. */
  compareTied: (left: Entity, right: Entity) => number

  /** Formats some of {@link shownEntities}, all that the rankings show. */
  formatEntities: (entities: Entity[], shownEntities: Entity[]) => Block

  /** The sections breaking down the distinct entities the rankings show. */
  formatBreakdowns?: (shownEntities: Entity[]) => Block
}

/**
 * The entities with the largest values, or in a diff the largest change in each
 * direction, overall and within each category. An entity with no value on
 * either side is left out, unless {@link Ranking.ranksZeros}.
 */
export const formatRanking = <Entry, Entity extends RankedEntity<Entry>>(
  view: View,
  ranking: Ranking<Entry, Entity>,
): Block => {
  const keepsZeros = view.type === `single` && ranking.ranksZeros === true
  const valued = ranking.entities.flatMap((entity): ChangedEntity<Entity>[] => {
    const base = entity.base ? ranking.valueOf(entity.base, `base`) : 0
    const current = entity.current
      ? ranking.valueOf(entity.current, `current`)
      : 0
    return keepsZeros || base !== 0 || current !== 0
      ? [
          {
            entity,
            category: entity.category,
            change: subtractSums(current, base),
          },
        ]
      : []
  })
  if (valued.length === 0) {
    return []
  }
  return (view.type === `single` ? formatLargestValues : formatLargestChanges)(
    view,
    valued,
    ranking,
  )
}

type ChangedEntity<Entity> = {
  entity: Entity
  category: EntryCategory | undefined
  change: number
}

const formatLargestValues = <Entity>(
  { options: { topN, minCategoryShare } }: View,
  valued: ChangedEntity<Entity>[],
  {
    title,
    nouns,
    description,
    valuesSentence,
    categories = [],
    selfValueNoun = ``,
    compareTied,
    formatEntities,
    formatBreakdowns = () => [],
  }: RankingSection<Entity>,
): Block => {
  const ranking = rankEntities(valued, categories, topN, compareTied)
  const shownEntities = entitiesOf(
    [...distinctEntities([ranking])].sort((left, right) =>
      compareLargestFirst(Math.abs(left.change), Math.abs(right.change)),
    ),
  )
  const formatRanked = (ranked: ChangedEntity<Entity>[]) =>
    formatEntities(entitiesOf(ranked), shownEntities)
  const sentence = rankingSentence(nouns.plural, description)
  return section({
    title,
    intro: paragraph(
      valuesSentence ? phrasing`${sentence} ${valuesSentence}` : sentence,
    ),
    children: [
      formatOverall(ranking, formatRanked),
      section({
        title: `Categories`,
        intro: paragraph(
          phrasing`Categories accounting for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun}.`,
        ),
        children: formatCategories(ranking, formatRanked),
      }),
      formatBreakdowns(shownEntities),
    ],
  })
}

/**
 * A partition per direction of change, which the metric's improvement direction
 * names. When nothing changed, a sentence states so in their place.
 */
const formatLargestChanges = <Entity>(
  { options: { topN, minCategoryShare } }: View,
  valued: ChangedEntity<Entity>[],
  {
    title,
    nouns,
    description,
    singularDescription = description,
    valuesSentence,
    improvement,
    categories = [],
    selfValueNoun = ``,
    compareTied,
    formatEntities,
    formatBreakdowns = () => [],
  }: RankingSection<Entity>,
): Block => {
  const partitions = diffRankings(improvement)
    .map(({ change, title }) => ({
      change,
      title,
      ranking: rankEntities(
        valued.filter(entity =>
          change === `increase` ? entity.change > 0 : entity.change < 0,
        ),
        categories,
        topN,
        compareTied,
      ),
    }))
    .filter(({ ranking }) => ranking.rankedEntities.length > 0)
  if (partitions.length === 0) {
    return section({
      title,
      children: paragraph(
        unchangedDiffSentence(nouns.singular, singularDescription),
      ),
    })
  }

  const shownEntities = entitiesOf(
    distinctEntities(partitions.map(({ ranking }) => ranking)),
  )
  const formatRanked = (ranked: ChangedEntity<Entity>[]) =>
    formatEntities(entitiesOf(ranked), shownEntities)
  return section({
    title,
    // Above the partitions, because the breakdowns are their siblings.
    intro: valuesSentence ? paragraph(valuesSentence) : [],
    children: [
      partitions.map(({ change, title, ranking }) => {
        const sentence = diffRankingSentence(nouns.plural, change, description)
        const hasCategories = ranking.categoryRankings.some(
          ({ entities }) => entities.length > 0,
        )
        return section({
          title,
          intro: paragraph(
            hasCategories
              ? phrasing`${sentence} Categories account for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun} on the base or the current side.`
              : sentence,
          ),
          children: [
            formatOverall(ranking, formatRanked),
            formatCategories(ranking, formatRanked),
          ],
        })
      }),
      formatBreakdowns(shownEntities),
    ],
  })
}

const entitiesOf = <Entity>(
  valued: Iterable<ChangedEntity<Entity>>,
): Entity[] => Array.from(valued, ({ entity }) => entity)

type DiffRanking = {
  change: DiffChange
  title: string
}

type DiffChange = `increase` | `decrease`

/**
 * The two rankings a diff shows for a measure in {@link improvement}'s metric,
 * in the order they are shown: what the metric's improvement direction calls
 * worse first, or the increases first where that direction is unknown.
 *
 * A heading names the change itself wherever that direction is unknown, so
 * the output never calls a change an improvement it cannot measure as one.
 */
const diffRankings = (
  improvement: MetricImprovement,
): [DiffRanking, DiffRanking] => {
  switch (improvement) {
    case `decrease`:
      return [
        { change: `increase`, title: `Regressions` },
        { change: `decrease`, title: `Improvements` },
      ]
    case `increase`:
      return [
        { change: `decrease`, title: `Regressions` },
        { change: `increase`, title: `Improvements` },
      ]
    case `unknown`:
      return [
        { change: `increase`, title: `Increases` },
        { change: `decrease`, title: `Decreases` },
      ]
  }
}

const rankingSentence = (plural: string, description: Phrase): Phrase =>
  phrasing`${plural} with the most ${description}.`

const diffRankingSentence = (
  plural: string,
  change: DiffChange,
  description: Phrase,
): Phrase => phrasing`${plural} with the largest ${change} in ${description}.`

/** The sentence standing in for a diff ranking where nothing changed. */
export const unchangedDiffSentence = (
  singular: string,
  description: Phrase,
): Phrase => phrasing`No ${singular} differed in ${description}.`

type EntityRanking<Entity> = {
  rankedEntities: Entity[]
  categoryRankings: { category: EntryCategory; entities: Entity[] }[]
}

const rankEntities = <Entity>(
  entities: ChangedEntity<Entity>[],
  categories: readonly EntryCategory[],
  topN: number,
  compareTied: (left: Entity, right: Entity) => number,
): EntityRanking<ChangedEntity<Entity>> => {
  const sizeOf = (entity: ChangedEntity<Entity>) => Math.abs(entity.change)
  const compareTiedEntities = (
    left: ChangedEntity<Entity>,
    right: ChangedEntity<Entity>,
  ) => compareTied(left.entity, right.entity)
  const rankedEntities = selectTopN(entities, topN, sizeOf, compareTiedEntities)
  const categoryRankings = categories.map(category => ({
    category,
    entities: selectTopN(
      entities.filter(entity => entity.category === category),
      topN,
      sizeOf,
      compareTiedEntities,
    ),
  }))
  return { rankedEntities, categoryRankings }
}

const distinctEntities = <Entity>(
  rankings: readonly EntityRanking<Entity>[],
): Set<Entity> =>
  new Set(
    rankings.flatMap(({ rankedEntities, categoryRankings }) => [
      ...rankedEntities,
      ...categoryRankings.flatMap(({ entities }) => entities),
    ]),
  )

/**
 * A ranking's entities. A category subsection ranking exactly those entities
 * repeats them, so they then show once, under the heading naming that category.
 */
const formatOverall = <Entity>(
  ranking: EntityRanking<Entity>,
  formatEntities: (entities: Entity[]) => Block,
): Block =>
  repeatsRanking(ranking) ? [] : formatEntities(ranking.rankedEntities)

const repeatsRanking = <Entity>({
  rankedEntities,
  categoryRankings,
}: EntityRanking<Entity>): boolean =>
  categoryRankings.some(
    ({ entities }) =>
      entities.length === rankedEntities.length &&
      entities.every((entity, index) => entity === rankedEntities[index]),
  )

const formatCategories = <Entity>(
  { categoryRankings }: EntityRanking<Entity>,
  formatEntities: (entities: Entity[]) => Block,
): Block =>
  categoryRankings
    .filter(({ entities }) => entities.length > 0)
    .map(({ category, entities }) =>
      section({
        title: formatCategory(category),
        children: formatEntities(entities),
      }),
    )

export const formatBreakdown = <Entity, Row>(
  view: View,
  {
    title,
    sentence,
    entities,
    nameOf,
    rowsOf,
    columns,
  }: {
    title: string
    sentence: Phrase | (() => Phrase)
    entities: readonly Entity[]
    nameOf: (entity: Entity) => Phrase
    rowsOf: (entity: Entity) => Diff<Row>[]
    columns: Table<Row>
  },
): Block =>
  section({
    title,
    intro: () =>
      paragraph(typeof sentence === `function` ? sentence() : sentence),
    children: entities
      .map(entity => ({ entity, rows: rowsOf(entity) }))
      .filter(({ rows }) => rows.length > 0)
      .map(({ entity, rows }) =>
        section({
          title: nameOf(entity),
          children: formatRows(view, columns, rows),
        }),
      ),
  })

/**
 * The sentence stating what ranks a breakdown's rows: their part of the
 * entity's value that {@link whole} names, e.g. "each function's self time".
 */
export const breakdownSentence = (
  { type }: View,
  rows: string,
  whole: Phrase,
): Phrase =>
  phrasing`${rows} with the largest ${type === `single` ? `` : `change in `}contribution to ${whole}.`

/**
 * The rows whose value, or change in a diff, is largest. A single input keeps a
 * row of 0, which is a value it recorded, where a diff drops an unchanged row.
 */
export const selectLargest = <Row>(
  { type }: View,
  rows: Row[],
  limit: number,
  changeOf: (row: Row) => number,
  compareTied: (left: Row, right: Row) => number,
): Row[] =>
  type === `single`
    ? selectTopN(rows, limit, changeOf, compareTied)
    : selectLargestChanges(rows, limit, changeOf, compareTied)

/**
 * Ranks {@link items} by the size of their change in either direction, and
 * leaves out an item whose value did not change.
 */
export const selectLargestChanges = <Item>(
  items: Item[],
  limit: number,
  changeOf: (item: Item) => number,
  compareTied: (left: Item, right: Item) => number,
): Item[] =>
  selectTopN(
    items.filter(item => changeOf(item) !== 0),
    limit,
    item => Math.abs(changeOf(item)),
    compareTied,
  )

/** Compares by name, then location, then display name. */
export const compareNamed = (
  left: DeepReadonly<Named>,
  right: DeepReadonly<Named>,
): number =>
  compareStrings(left.name ?? ``, right.name ?? ``) ||
  compareSourceLocations(left.location, right.location) ||
  compareStrings(left.displayName ?? ``, right.displayName ?? ``)

type Named = {
  name?: string
  displayName?: string
  location?: SourceLocation
}

export const breakdownLimit = ({
  topN,
}: Pick<FormattingProfileToMdOptions, `topN`>): number => Math.ceil(topN / 4)
