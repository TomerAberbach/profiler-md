import type { Heading, PhrasingContent, RootContent } from 'mdast'
import { formatConjunction, formatPercent } from '../helpers/format.ts'
import { selectTopN } from '../helpers/heap.ts'
import {
  capitalizePhrase,
  conjunctionPhrase,
  formatSectionGroup,
  heading,
  inlineCode,
  nameLocationPhrasing,
  paragraph,
  phrasing,
} from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { absoluteURLPath, formatSourceLocation } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import { defaultShowEntry } from '../options.ts'
import type {
  AggregatedProfileEntry,
  FormattingProfileToMdOptions,
} from '../options.ts'
import {
  formatCategoryTables,
  formatOverallTable,
  rankEntities,
} from './category.ts'
import type { EntityRanking } from './category.ts'
import type { Diff, DiffSides } from './diff.ts'
import { phraseOf } from './measure.ts'
import type { Metric, MetricImprovement } from './metric.ts'
import type { EntryCategory } from './registry.ts'
import { formatDiffTable } from './table.ts'
import type { Table } from './table.ts'

/** The document title for an input with the given metrics. */
export const formatTitle = (metrics: Metric[]): Phrase =>
  capitalizePhrase(
    metrics.length > 0
      ? phrasing`${conjunctionPhrase(
          metrics.map(metric => phraseOf(metric, `titleNoun`)),
        )} profile`
      : `profile`,
  )

/** {@link formatTitle} within a sentence, for text that is not Markdown. */
export const formatProfileName = (metrics: Metric[]): string =>
  metrics.length > 0
    ? `${formatConjunction(metrics.map(metric => metric.phrases.titleNoun))} profile`
    : `profile`

/**
 * A paragraph stating the base URL, so a reader can resolve a path shown
 * relative to it. A diff whose sides have their own base URLs states each.
 *
 * A relative path the profiler wrote is shown as written, and keeps a leading
 * `../`, so the note misstates its base. No committed input contains one.
 */
export const formatBaseURLNote = ({
  baseURL,
  baseSideBaseURL,
}: FormattingProfileToMdOptions): RootContent[] => {
  if (!baseURL) {
    return []
  }

  const baseURLs = baseSideBaseURL
    ? phrasing`${formatBaseURL(baseSideBaseURL)} on the base side and to ${formatBaseURL(baseURL)} on the current side`
    : [formatBaseURL(baseURL)]
  return [
    paragraph(
      phrasing`Paths starting with ${inlineCode(`./`)} or ${inlineCode(`../`)} are relative to ${baseURLs}.`,
    ),
  ]
}

const formatBaseURL = (baseURL: URL): PhrasingContent =>
  inlineCode(absoluteURLPath(baseURL))

/**
 * Wraps each measure's sections in a heading naming its metric when there are
 * several measures.
 */
export const formatMeasureSections = <M extends { metric: Metric }>(
  measures: M[],
  headingLevel: number,
  formatSections: (measure: M, headingLevel: number) => RootContent[],
): RootContent[] =>
  measures.flatMap(measure =>
    measures.length === 1
      ? formatSections(measure, headingLevel)
      : formatSectionGroup(
          [
            heading(
              headingLevel,
              capitalizePhrase(phraseOf(measure.metric, `titleNoun`)),
            ),
          ],
          formatSections(measure, headingLevel + 1),
        ),
  )

/** The most rows a breakdown shows, a quarter of the top N. */
export const breakdownLimit = ({
  topN,
}: Pick<FormattingProfileToMdOptions, `topN`>): number => Math.ceil(topN / 4)

/**
 * The note shown in place of a measure's sections when the input recorded no
 * value for it, e.g. a heap profile dumped when nothing was retained.
 * {@link scope} qualifies where nothing was recorded (a call stack profile's
 * ` in any sample`) and may be empty.
 */
export const formatZeroTotalNote = (
  metric: Metric,
  scope: Phrase,
): RootContent =>
  paragraph(
    phrasing`No ${phraseOf(metric, `pastParticipleVerbPhrase`)}${scope}.`,
  )

export type NamedFunction = {
  name: string
  location?: SourceLocation
}

export const formatFunctionHeading = (
  headingLevel: number,
  func: NamedFunction,
  options: FormattingProfileToMdOptions,
): Heading =>
  heading(
    headingLevel,
    nameLocationPhrasing(
      func.name,
      inlineCode(formatSourceLocation(func.location, options)),
    ),
  )

type ShowEntry = FormattingProfileToMdOptions[`showEntry`]

/**
 * The options a modality's sections format with. When `showEntry` would hide
 * every entry the sections can show ({@link showsAnyEntry} is false), it is
 * ignored so the body is shown rather than vanishes. When `defaultShowEntry`
 * would show an entry, the caller's filter hid them, which logs a warning.
 * Otherwise the default filter hid them, which logs an info line.
 */
export const resolveEntryFilter = ({
  options,
  formatsAnyEntry,
  showsAnyEntry,
  entities,
}: {
  options: FormattingProfileToMdOptions

  /** Whether the sections would show an entry if `showEntry` showed every one. */
  formatsAnyEntry: boolean

  /** Whether {@link ShowEntry} shows an entry the sections can show. */
  showsAnyEntry: (showEntry: ShowEntry) => boolean
  entities: string
}): FormattingProfileToMdOptions => {
  if (!formatsAnyEntry || showsAnyEntry(options.showEntry)) {
    return options
  }

  const message = `entry filter ignored because it hides every ${entities}, so all ${entities}s are shown`
  if (showsAnyEntry(defaultShowEntry)) {
    options.logger.warn?.(message)
  } else {
    options.logger.info?.(`default ${message}`)
  }
  return { ...options, showEntry: () => true }
}

/**
 * A diff's ranking of entities by one measure: the entities whose value
 * increased and decreased the most, overall and within each category.
 */
type DiffEntityRanking<Entity> = Record<
  DiffChange,
  EntityRanking<ActiveDiffEntity<Entity>>
> & {
  /** The least share a category accounts for to get its own ranking. */
  minCategoryShare: number

  /**
   * Whether any ranked entity has a value on either side, changed or not.
   * Only entities the entry filter shows are ranked.
   */
  hasActive: boolean
}

/** A diffed entity paired with its base and current values for one measure. */
export type ActiveDiffEntity<Entity> = {
  entity: Entity
  category?: EntryCategory
  baseValue: number
  currentValue: number
}

/**
 * Selects the entities whose {@link valueOf} increased and decreased the most,
 * keeping only those active on at least one side and shown by {@link options},
 * as {@link rankDiffEntities} does.
 */
export const selectDiffEntities = <
  Entry extends DeepReadonly<AggregatedProfileEntry>,
  Entity extends { category?: EntryCategory },
>(
  entities: readonly (Entity & Diff<Entry>)[],
  valueOf: (entry: Entry, side: keyof DiffSides) => number,
  sides: DiffSides,
  options: FormattingProfileToMdOptions,
  categories: readonly EntryCategory[] = [],
): DiffEntityRanking<Entity & Diff<Entry>> =>
  rankDiffEntities(
    entities
      .map(entity => ({
        entity,
        category: entity.category,
        baseValue: entity.base ? valueOf(entity.base, `base`) : 0,
        currentValue: entity.current ? valueOf(entity.current, `current`) : 0,
      }))
      .filter(
        ({ entity, baseValue, currentValue }) =>
          (baseValue !== 0 || currentValue !== 0) &&
          showDiffEntity(entity, sides, options.showEntry),
      ),
    options,
    categories,
  )

/** Whether {@link showEntry} shows a diffed entity's entry on either side. */
export const showDiffEntity = <
  Entry extends DeepReadonly<AggregatedProfileEntry>,
>(
  { base, current }: Diff<Entry>,
  sides: DiffSides,
  showEntry: ShowEntry,
): boolean =>
  (base !== undefined && showEntry(base, sides.base.context)) ||
  (current !== undefined && showEntry(current, sides.current.context))

/**
 * Selects the top N entities whose measure increased and decreased the most
 * from {@link entities}, which have a value on either side.
 * {@link diffRankings} states which of the two a metric counts as a
 * regression.
 *
 * {@link categories} additionally selects the top of each category, ranked the
 * same way among that category's own entities.
 */
export const rankDiffEntities = <Entity>(
  entities: ActiveDiffEntity<Entity>[],
  {
    topN,
    minCategoryShare,
  }: Pick<FormattingProfileToMdOptions, `topN` | `minCategoryShare`>,
  categories: readonly EntryCategory[] = [],
): DiffEntityRanking<Entity> => {
  const deltaOf = ({ baseValue, currentValue }: ActiveDiffEntity<Entity>) =>
    currentValue - baseValue
  const rank = (changed: ActiveDiffEntity<Entity>[]) =>
    rankEntities({ entities: changed, categories, valueOf: deltaOf, topN })
  return {
    increase: rank(entities.filter(entity => deltaOf(entity) > 0)),
    decrease: rank(entities.filter(entity => deltaOf(entity) < 0)),
    minCategoryShare,
    hasActive: entities.length > 0,
  }
}

/**
 * Selects at most {@link limit} of {@link items}, ranked by the size of their
 * change either way. An item whose value did not change is left out.
 */
export const selectLargestChanges = <Item>(
  items: Item[],
  limit: number,
  changeOf: (item: Item) => number,
): Item[] =>
  selectTopN(
    items.filter(item => changeOf(item) !== 0),
    limit,
    item => Math.abs(changeOf(item)),
  )

/**
 * The increase and decrease subsections of {@link ranking}, each a table and
 * its category subsections, as {@link formatDiffPartitionSections} lays them
 * out.
 */
export const formatDiffMeasureSections = <Entity, Row>({
  headingLevel,
  title,
  description,
  improvement,
  columns,
  ranking,
  selfValueNoun,
  rowOf,
  formatDetailSections,
  entities,
}: DiffMeasureSectionsArgs<Entity, Row>): RootContent[] =>
  formatDiffPartitionSections({
    headingLevel,
    title,
    improvement,
    hasActive: ranking.hasActive,
    unchangedSentence: unchangedDiffSentence(entities.singular, description),
    detailSections:
      formatDetailSections?.(shownDiffEntities(improvement, ranking)) ?? [],
    formatPartition: ({ change, title: subtitle }) =>
      formatDiffRankingSections({
        headingLevel: headingLevel + 1,
        subtitle,
        sentence: diffRankingSentence(entities.plural, change, description),
        ranking: ranking[change],
        selfValueNoun,
        minCategoryShare: ranking.minCategoryShare,
        formatEntityTable: ranked =>
          formatDiffTable(
            columns,
            ranked.map(({ entity }) => rowOf(entity)),
          ),
      }),
  })

export type DiffMeasureSectionsArgs<Entity, Row> = {
  headingLevel: number
  title: Phrase
  description: Phrase
  improvement: MetricImprovement
  columns: Table<Row>
  ranking: DiffEntityRanking<Entity>

  /** The self value a category's share is of, e.g. "self samples". */
  selfValueNoun: Phrase
  rowOf: (entity: Entity) => Diff<Row>

  /** The sections breaking down the distinct entities the rankings show. */
  formatDetailSections?: (shownEntities: Entity[]) => RootContent[]

  /** The noun for the ranked entities. */
  entities: EntityNoun
}

/**
 * The partitions {@link formatPartition} formats for each of a measure's
 * {@link diffRankings}, under a {@link title} heading, followed by
 * {@link detailSections}.
 *
 * When no partition has rows but {@link hasActive} entities exist on either
 * side, the section stays, with {@link unchangedSentence}. When no entities are
 * active (the section a non-diff input would have omitted), it is omitted.
 */
export const formatDiffPartitionSections = ({
  headingLevel,
  title,
  improvement,
  hasActive,
  unchangedSentence,
  detailSections = [],
  formatPartition,
}: {
  headingLevel: number
  title: Phrase
  improvement: MetricImprovement
  hasActive: boolean
  unchangedSentence: Phrase
  detailSections?: RootContent[]
  formatPartition: (ranking: DiffRanking) => RootContent[]
}): RootContent[] => {
  const sections = diffRankings(improvement).flatMap(formatPartition)
  if (sections.length === 0) {
    if (!hasActive) {
      return []
    }
    sections.push(paragraph(unchangedSentence))
  }

  return formatSectionGroup(
    [heading(headingLevel, title)],
    [...sections, ...detailSections],
  )
}

/** The noun for a kind of entity, as a sentence about a ranking states it. */
export type EntityNoun = { singular: string; plural: string }

export const FUNCTION_NOUN: EntityNoun = {
  singular: `function`,
  plural: `Functions`,
}

const formatDiffRankingSections = <Entity>({
  headingLevel,
  subtitle,
  sentence,
  ranking,
  selfValueNoun,
  minCategoryShare,
  formatEntityTable,
}: {
  headingLevel: number
  subtitle: string
  sentence: Phrase
  ranking: EntityRanking<Entity>

  /** The self value a category's share is of, e.g. "self samples". */
  selfValueNoun: Phrase
  minCategoryShare: number
  formatEntityTable: (entities: Entity[]) => RootContent
}): RootContent[] => {
  if (ranking.rankedEntities.length === 0) {
    return []
  }

  const categoryTables = formatCategoryTables(
    ranking,
    formatEntityTable,
    headingLevel + 1,
  )
  return [
    heading(headingLevel, subtitle),
    paragraph(
      categoryTables.length > 0
        ? phrasing`${sentence} ${formatDiffCategoryShareSentence(minCategoryShare, selfValueNoun)}`
        : sentence,
    ),
    ...formatOverallTable(ranking, formatEntityTable),
    ...categoryTables,
  ]
}

/**
 * The sentence stating the share a category of a diff ranking accounts for, on
 * whichever side it is larger.
 */
const formatDiffCategoryShareSentence = (
  minCategoryShare: number,
  selfValueNoun: Phrase,
): Phrase =>
  phrasing`Categories account for at least ${formatPercent(minCategoryShare)} of ${selfValueNoun} on the base or the current side.`

/**
 * The distinct entities a diff's rankings show, in the order they first
 * appear.
 */
export const shownDiffEntities = <Entity>(
  improvement: MetricImprovement,
  ranking: DiffEntityRanking<Entity>,
): Entity[] =>
  Array.from(
    new Set(
      diffRankings(improvement).flatMap(({ change }) => [
        ...ranking[change].rankedEntities,
        ...ranking[change].categoryRankings.flatMap(({ entities }) => entities),
      ]),
    ),
    ({ entity }) => entity,
  )

/** One of a diff's two rankings: the change it ranks, and its heading. */
type DiffRanking = {
  change: DiffChange
  title: string
}

/** A direction of change between a diff's two sides. */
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

/** The sentence opening a ranking of {@link plural} by {@link description}. */
export const rankingSentence = (plural: string, description: Phrase): Phrase =>
  phrasing`${plural} with the most ${description}.`

/** The sentence opening a ranking of {@link plural} by their {@link change} in {@link description}. */
export const diffRankingSentence = (
  plural: string,
  change: DiffChange,
  description: Phrase,
): Phrase => phrasing`${plural} with the largest ${change} in ${description}.`

/** The sentence standing in for a diff ranking where nothing changed. */
export const unchangedDiffSentence = (
  singular: string,
  description: Phrase,
): Phrase => phrasing`No ${singular} differed in ${description}.`
