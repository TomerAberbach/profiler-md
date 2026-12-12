import { formatPercent } from '../helpers/format.ts'
import { selectTopN } from '../helpers/heap.ts'
import { paragraph, phrasing } from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { section } from '../helpers/section.ts'
import type { Block } from '../helpers/section.ts'
import { formatCategory, rankEntities, repeatsRanking } from './category.ts'
import type { EntityRanking } from './category.ts'
import type { Diff, DiffSides } from './diff.ts'
import {
  diffRankings,
  diffRankingSentence,
  rankingSentence,
  selectLargestChanges,
  unchangedDiffSentence,
} from './format.ts'
import type { EntityNoun } from './format.ts'
import type { MetricImprovement } from './metric.ts'
import type { EntryCategory } from './registry.ts'
import type { Table } from './table.ts'
import { formatRows } from './view.ts'
import type { View } from './view.ts'

/** An entity a view ranks, which the entry filter shows. */
type RankedEntity<Entry> = Diff<Entry> & { category?: EntryCategory }

/** What a section ranks entities by, and how its rows format. */
type Ranking<Entry, Entity extends RankedEntity<Entry>> = {
  title: Phrase
  nouns: EntityNoun

  /** What ranks the entities, completing a sentence about the ranking. */
  description: Phrase

  /** {@link description} for a single entity, where the two differ. */
  singularDescription?: Phrase
  improvement: MetricImprovement
  entities: readonly Entity[]
  valueOf: (entry: Entry, side: keyof DiffSides) => number

  /** The categories with a ranking of their own. */
  categories?: readonly EntryCategory[]

  /** The self value a category's share is of, e.g. "self samples". */
  selfValueNoun?: Phrase
  formatEntities: (entities: Entity[]) => Block

  /** The sections breaking down the distinct entities the rankings show. */
  formatBreakdowns?: (entities: Entity[]) => Block
}

/**
 * The entities with the largest values, or in a diff the largest change in each
 * direction, overall and within each category. An entity with no value on
 * either side is left out.
 */
export const formatRanking = <Entry, Entity extends RankedEntity<Entry>>(
  view: View,
  ranking: Ranking<Entry, Entity>,
): Block => {
  const { valueOf, formatEntities } = ranking
  const valued = ranking.entities
    .map((entity): ValuedEntity<Entity> => ({
      entity,
      category: entity.category,
      baseValue: entity.base ? valueOf(entity.base, `base`) : 0,
      currentValue: entity.current ? valueOf(entity.current, `current`) : 0,
    }))
    .filter(
      ({ baseValue, currentValue }) => baseValue !== 0 || currentValue !== 0,
    )
  if (valued.length === 0) {
    return []
  }

  const contents: RankingContents<Entity> = {
    ...ranking,
    valued,
    formatValued: valued => formatEntities(valued.map(({ entity }) => entity)),
  }
  return view.type === `single`
    ? formatLargestValues(view, contents)
    : formatLargestChanges(view, contents)
}

type ValuedEntity<Entity> = {
  entity: Entity
  category: EntryCategory | undefined
  baseValue: number
  currentValue: number
}

const changeOf = ({ baseValue, currentValue }: ValuedEntity<unknown>): number =>
  currentValue - baseValue

type RankingContents<Entity> = Pick<
  Ranking<never, Entity & RankedEntity<never>>,
  | `title`
  | `nouns`
  | `description`
  | `singularDescription`
  | `improvement`
  | `categories`
  | `selfValueNoun`
> & {
  valued: ValuedEntity<Entity>[]
  formatValued: (valued: ValuedEntity<Entity>[]) => Block
  formatBreakdowns?: (entities: Entity[]) => Block
}

const formatLargestValues = <Entity>(
  { options: { topN, minCategoryShare } }: View,
  {
    title,
    nouns,
    description,
    valued,
    categories = [],
    selfValueNoun = ``,
    formatValued,
    formatBreakdowns = () => [],
  }: RankingContents<Entity>,
): Block => {
  const ranking = rankEntities({
    entities: valued,
    categories,
    valueOf: changeOf,
    topN,
  })
  return section({
    title,
    intro: paragraph(rankingSentence(nouns.plural, description)),
    children: [
      formatOverall(ranking, formatValued),
      section({
        title: `Categories`,
        intro: paragraph(
          phrasing`Categories accounting for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun}.`,
        ),
        children: formatCategories(ranking, formatValued),
      }),
      formatBreakdowns(ranking.displayedEntities.map(({ entity }) => entity)),
    ],
  })
}

/**
 * A partition per direction of change, which the metric's improvement direction
 * names. When nothing changed, a sentence states so in their place.
 */
const formatLargestChanges = <Entity>(
  { options: { topN, minCategoryShare } }: View,
  {
    title,
    nouns,
    description,
    singularDescription = description,
    improvement,
    valued,
    categories = [],
    selfValueNoun = ``,
    formatValued,
    formatBreakdowns = () => [],
  }: RankingContents<Entity>,
): Block => {
  const partitions = diffRankings(improvement)
    .map(({ change, title }) => ({
      change,
      title,
      ranking: rankEntities({
        entities: valued.filter(entity =>
          change === `increase` ? changeOf(entity) > 0 : changeOf(entity) < 0,
        ),
        categories,
        valueOf: changeOf,
        topN,
      }),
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

  const shownEntities = new Set(
    partitions.flatMap(({ ranking }) => [
      ...ranking.rankedEntities,
      ...ranking.categoryRankings.flatMap(({ entities }) => entities),
    ]),
  )
  return section({
    title,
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
            formatOverall(ranking, formatValued),
            formatCategories(ranking, formatValued),
          ],
        })
      }),
      formatBreakdowns(Array.from(shownEntities, ({ entity }) => entity)),
    ],
  })
}

/**
 * A ranking's entities. A category subsection ranking exactly those entities
 * repeats them, so they then show once, under the heading naming that category.
 */
const formatOverall = <Entity>(
  ranking: EntityRanking<Entity>,
  formatEntities: (entities: Entity[]) => Block,
): Block =>
  repeatsRanking(ranking) ? [] : formatEntities(ranking.rankedEntities)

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

/** A section with a table under each of {@link entities} that has rows. */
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
 * What ranks a breakdown's rows: their part of the entity's value that
 * {@link whole} names, e.g. "each function's self time", or in a diff the
 * change in it.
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
): Row[] =>
  type === `single`
    ? selectTopN(rows, limit, changeOf)
    : selectLargestChanges(rows, limit, changeOf)
