import type { RootContent } from 'mdast'
import { capitalizeFirst } from '../../helpers/format.ts'
import { selectTopN } from '../../helpers/heap.ts'
import {
  formatSectionGroup,
  heading,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type { SourceLocation } from '../../location.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import type { FunctionCategory } from '../category-sets.ts'
import {
  formatRankingTables,
  rankEntities,
  subsectionCategories,
  subsectionDiffCategories,
} from '../category.ts'
import type {
  Diff,
  DiffedLine,
  DiffSides,
  FunctionIdMatcher,
  LineMatcher,
} from '../diff.ts'
import {
  breakdownLimit,
  formatDiffMeasureSections,
  formatFunctionHeading,
  FUNCTION_NOUN,
  rankingSentence,
  selectDiffEntities,
  selectLargestChanges,
} from '../format.ts'
import type { NamedFunction } from '../format.ts'
import { phraseOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import type { AggregatedProfileEntry } from '../registry.ts'
import { formatDiffTable, formatTable } from '../table.ts'
import { selfValueOf, totalValueOf } from './measure.ts'
import type { DiffMeasure, FunctionMetrics, Measure } from './measure.ts'
import { formatDiffNeighbors, formatHottestNeighbors } from './neighbors.ts'
import type { NeighborColumnsOf, Neighbors } from './neighbors.ts'
import { functionColumns, lineColumns } from './table.ts'

/** What a modality's rankings of functions by self and total value show. */
export type FunctionRanking<Func> = {
  /** The neighbors each function's self value is attributed to. */
  selfNeighbors: readonly Neighbors<Func>[]

  /** The neighbors each function's total value is attributed to. */
  totalNeighbors: readonly Neighbors<Func>[]

  /** What a total value of {@link metric} measures. */
  totalDescriptionOf: (metric: Metric) => Phrase
}

/** A function a {@link FunctionRanking} ranks. */
type RankedFunction = DeepReadonly<AggregatedProfileEntry> &
  NamedFunction & {
    category: FunctionCategory
    selfValues: Float64Array
    selfCount?: number
    totalValues: Float64Array
    totalCount?: number
    lineToMetrics: ReadonlyMap<number, FunctionMetrics>

    /** The lines of the code inlined into the function from each other file. */
    inlinedLines?: readonly {
      location: SourceLocation
      lineToMetrics: ReadonlyMap<number, FunctionMetrics>
    }[]
  }

/** A function matched across a diff's sides. */
type RankedFunctionDiff<Func> = NamedFunction & {
  category: FunctionCategory
} & Diff<Func>

/**
 * The `Hottest functions` section: a ranking by self value, then one by total
 * value, each followed by its breakdowns. The self ranking's breakdowns open
 * with `Lines`, followed by its neighbors.
 */
export const formatHottestFunctions = <Func extends RankedFunction>({
  ranking,
  functions,
  context,
  measure,
  options,
  headingLevel,
  neighborColumnsOf,
}: {
  ranking: FunctionRanking<Func>
  functions: readonly Func[]
  context: ProfileToMdContext
  measure: Measure
  options: FormattingProfileToMdOptions
  headingLevel: number

  neighborColumnsOf: NeighborColumnsOf<Func>
}): RootContent[] => {
  // Resolved once for both rankings: a category earns a subsection by its
  // share of the shown functions' self value, which the ranking it appears
  // under doesn't change.
  const categories = subsectionCategories({
    entries: functions.filter(func => options.showEntry(func, context)),
    selfValueOf: func => selfValueOf(measure, func),
    categoryOf: func => func.category,
    minCategoryShare: options.minCategoryShare,
  })

  return formatSectionGroup(
    [heading(headingLevel, `Hottest functions`)],
    directionsOf(ranking).flatMap(direction =>
      formatDirectionFunctions({
        direction,
        functions,
        context,
        measure,
        categories,
        options,
        headingLevel: headingLevel + 1,
        neighborColumnsOf,
      }),
    ),
  )
}

/** The phrasing and breakdowns of a self or total function ranking. */
type FunctionDirection<Func> = {
  type: `self` | `total`
  descriptionOf: (metric: Metric) => Phrase
  neighbors: readonly Neighbors<Func>[]
}

const directionsOf = <Func>({
  selfNeighbors,
  totalNeighbors,
  totalDescriptionOf,
}: FunctionRanking<Func>): FunctionDirection<Func>[] => [
  { type: `self`, descriptionOf: selfDescriptionOf, neighbors: selfNeighbors },
  {
    type: `total`,
    descriptionOf: totalDescriptionOf,
    neighbors: totalNeighbors,
  },
]

const formatDirectionFunctions = <Func extends RankedFunction>({
  direction,
  functions,
  context,
  measure,
  categories,
  options,
  headingLevel,
  neighborColumnsOf,
}: {
  direction: FunctionDirection<Func>
  functions: readonly Func[]
  context: ProfileToMdContext
  measure: Measure
  categories: FunctionCategory[]
  options: FormattingProfileToMdOptions
  headingLevel: number
  neighborColumnsOf: NeighborColumnsOf<Func>
}): RootContent[] => {
  const valueOf = (func: Func) => directionValueOf(direction, measure, func)
  const entityRanking = rankEntities({
    entities: rankedFunctions(valueOf, functions, context, options),
    categories,
    valueOf,
    topN: options.topN,
  })
  if (entityRanking.rankedEntities.length === 0) {
    return []
  }

  const { metric } = measure
  const { displayedEntities } = entityRanking
  return [
    heading(headingLevel, directionTitle(direction.type, metric)),
    paragraph(rankingSentence(`Functions`, direction.descriptionOf(metric))),
    ...formatRankingTables({
      ranking: entityRanking,
      formatEntityTable: funcs =>
        formatTable(
          functionColumns(measure, `Function`, options),
          funcs.map(func => ({
            func,
            value: valueOf(func),
            count: directionCountOf(direction, func),
            total: measure.total,
          })),
        ),
      headingLevel: headingLevel + 1,
      selfValueNoun: phrasing`self ${phraseOf(metric, `proseNoun`)}`,
      minCategoryShare: options.minCategoryShare,
    }),
    ...(direction.type === `self`
      ? formatHottestLines({
          funcs: displayedEntities,
          measure,
          options,
          headingLevel: headingLevel + 1,
        })
      : []),
    ...formatHottestNeighbors({
      direction: direction.type,
      neighbors: direction.neighbors,
      columnsOf: neighborColumnsOf,
      funcs: displayedEntities,
      measure,
      context,
      options,
      headingLevel: headingLevel + 1,
    }),
  ]
}

const directionValueOf = (
  { type }: Pick<FunctionDirection<never>, `type`>,
  measure: Measure,
  func: RankedFunction | undefined,
): number =>
  func === undefined
    ? 0
    : (type === `self` ? selfValueOf : totalValueOf)(measure, func)

const directionCountOf = (
  { type }: Pick<FunctionDirection<never>, `type`>,
  { selfCount = 0, totalCount = 0 }: RankedFunction,
): number => (type === `self` ? selfCount : totalCount)

/**
 * The functions a direction's ranking ranks: those the entry filter shows that
 * have a value in the direction.
 */
export const rankedFunctions = <
  Func extends DeepReadonly<AggregatedProfileEntry>,
>(
  valueOf: (func: Func) => number,
  functions: readonly Func[],
  context: ProfileToMdContext,
  { showEntry }: FormattingProfileToMdOptions,
): Func[] =>
  functions.filter(func => valueOf(func) !== 0 && showEntry(func, context))

const formatHottestLines = ({
  funcs,
  measure,
  options,
  headingLevel,
}: {
  funcs: RankedFunction[]
  measure: Measure
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] => {
  const columns = lineColumns(measure, options)
  return formatSectionGroup(
    [
      heading(headingLevel, `Lines`),
      paragraph(
        phrasing`Lines with the largest contribution to each function's self ${phraseOf(measure.metric, `proseNoun`)}.`,
      ),
    ],
    funcs.flatMap(func => {
      const hottestLines = selectHottestLines(func, measure, options)
      if (hottestLines.length === 0) {
        return []
      }

      const selfValue = selfValueOf(measure, func)
      return [
        formatFunctionHeading(headingLevel + 1, func, options),
        formatTable(
          columns,
          hottestLines.map(line => ({ ...line, total: selfValue })),
        ),
      ]
    }),
  )
}

/**
 * The lines with the largest values among {@link func}'s, at most a quarter of
 * the top N.
 */
const selectHottestLines = (
  func: RankedFunction,
  measure: Measure,
  options: FormattingProfileToMdOptions,
): HottestLine[] => {
  const lines: HottestLine[] = []
  for (const { location, lineToMetrics } of [
    func,
    ...(func.inlinedLines ?? []),
  ]) {
    for (const [line, metrics] of lineToMetrics) {
      const count = metrics.count ?? 0
      const value = measure.valueOf(metrics.values, count)
      if (value !== 0) {
        lines.push({ location, line, value, count })
      }
    }
  }
  return selectTopN(lines, breakdownLimit(options), ({ value }) =>
    Math.abs(value),
  )
}

type HottestLine = {
  /** The location of the function, or of the file the line was inlined from. */
  location: SourceLocation | undefined
  line: number
  value: number
  count: number
}

/** The diffing counterpart to {@link formatHottestFunctions}. */
export const formatDiffFunctions = <Func extends RankedFunction>({
  ranking,
  diff,
  shownFunctions,
  matchLines,
  measure,
  options,
  headingLevel,
  matchFunctionIds,
  neighborColumnsOf,
}: {
  ranking: FunctionRanking<Func>
  diff: DiffSides & { functions: readonly RankedFunctionDiff<Func>[] }

  /** The diff's functions the entry filter shows. */
  shownFunctions: readonly RankedFunctionDiff<Func>[]
  matchLines: LineMatcher<FunctionMetrics>
  measure: DiffMeasure
  options: FormattingProfileToMdOptions
  headingLevel: number

  matchFunctionIds: FunctionIdMatcher
  neighborColumnsOf: NeighborColumnsOf<Func>
}): RootContent[] => {
  // Resolved once for both rankings, as in `formatHottestFunctions`.
  const categories = subsectionDiffCategories({
    entries: shownFunctions,
    baseSelfValueOf: func =>
      directionValueOf({ type: `self` }, measure.base, func.base),
    currentSelfValueOf: func =>
      directionValueOf({ type: `self` }, measure.current, func.current),
    categoryOf: func => func.category,
    minCategoryShare: options.minCategoryShare,
  })

  return formatSectionGroup(
    [heading(headingLevel, `Hottest functions`)],
    directionsOf(ranking).flatMap(direction =>
      formatDiffDirectionFunctions({
        direction,
        diff,
        matchLines,
        measure,
        categories,
        options,
        headingLevel: headingLevel + 1,
        matchFunctionIds,
        neighborColumnsOf,
      }),
    ),
  )
}

const formatDiffDirectionFunctions = <Func extends RankedFunction>({
  direction,
  diff,
  matchLines,
  measure,
  categories,
  options,
  headingLevel,
  matchFunctionIds,
  neighborColumnsOf,
}: {
  direction: FunctionDirection<Func>
  diff: DiffSides & { functions: readonly RankedFunctionDiff<Func>[] }
  matchLines: LineMatcher<FunctionMetrics>
  measure: DiffMeasure
  categories: FunctionCategory[]
  options: FormattingProfileToMdOptions
  headingLevel: number
  matchFunctionIds: FunctionIdMatcher
  neighborColumnsOf: NeighborColumnsOf<Func>
}): RootContent[] => {
  const { metric } = measure

  const sideRowOf = (side: Measure, func: Func | undefined) =>
    func && {
      func,
      value: directionValueOf(direction, side, func),
      count: directionCountOf(direction, func),
      total: side.total,
    }
  return formatDiffMeasureSections({
    headingLevel,
    entities: FUNCTION_NOUN,
    title: directionTitle(direction.type, metric),
    description: direction.descriptionOf(metric),
    improvement: metric.improvement,
    columns: functionColumns(measure, `Function`, options),
    ranking: selectDiffEntities(
      diff.functions.map(func => ({
        entity: func,
        baseValue: directionValueOf(direction, measure.base, func.base),
        currentValue: directionValueOf(
          direction,
          measure.current,
          func.current,
        ),
      })),
      diff,
      options,
      { categories, categoryOf: func => func.category },
    ),
    selfValueNoun: phrasing`self ${phraseOf(metric, `proseNoun`)}`,
    rowOf: ({ base, current }) => ({
      base: sideRowOf(measure.base, base),
      current: sideRowOf(measure.current, current),
    }),
    formatDetailSections: funcs => [
      ...(direction.type === `self`
        ? formatDiffLines({
            funcs,
            matchLines,
            measure,
            options,
            headingLevel: headingLevel + 1,
          })
        : []),
      ...formatDiffNeighbors({
        direction: direction.type,
        neighbors: direction.neighbors,
        columnsOf: neighborColumnsOf,
        matchFunctionIds,
        sides: diff,
        funcs,
        measure,
        options,
        headingLevel: headingLevel + 1,
      }),
    ],
  })
}

const formatDiffLines = <Func extends RankedFunction>({
  funcs,
  matchLines,
  measure,
  options,
  headingLevel,
}: {
  funcs: RankedFunctionDiff<Func>[]
  matchLines: LineMatcher<FunctionMetrics>
  measure: DiffMeasure
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] => {
  const columns = lineColumns(measure, options)
  const lineValueOf = (side: Measure, line: DiffedLine<FunctionMetrics>) =>
    side.valueOf(line.metrics.values, line.metrics.count ?? 0)
  const sideRowOf = (
    side: Measure,
    func: Func | undefined,
    line: DiffedLine<FunctionMetrics> | undefined,
  ) =>
    func &&
    line && {
      location: line.location,
      line: line.line,
      value: lineValueOf(side, line),
      count: line.metrics.count ?? 0,
      total: selfValueOf(side, func),
    }
  return formatSectionGroup(
    [
      heading(headingLevel, `Lines`),
      paragraph(
        phrasing`Lines with the largest change in contribution to each function's self ${phraseOf(measure.metric, `proseNoun`)}.`,
      ),
    ],
    funcs.flatMap(func => {
      const changedLines = selectChangedLines(
        matchLines(func),
        lineValueOf,
        measure,
        options,
      )
      if (changedLines.length === 0) {
        return []
      }

      return [
        formatFunctionHeading(headingLevel + 1, func, options),
        formatDiffTable(
          columns,
          changedLines.map(({ base, current }) => ({
            base: sideRowOf(measure.base, func.base, base),
            current: sideRowOf(measure.current, func.current, current),
          })),
        ),
      ]
    }),
  )
}

/**
 * The paired lines whose values changed the most either way, at most a quarter
 * of the top N.
 */
const selectChangedLines = (
  lines: Diff<DiffedLine<FunctionMetrics>>[],
  lineValueOf: (side: Measure, line: DiffedLine<FunctionMetrics>) => number,
  measure: DiffMeasure,
  options: FormattingProfileToMdOptions,
): Diff<DiffedLine<FunctionMetrics>>[] =>
  selectLargestChanges(
    lines.map(line => ({
      ...line,
      change:
        (line.current ? lineValueOf(measure.current, line.current) : 0) -
        (line.base ? lineValueOf(measure.base, line.base) : 0),
    })),
    breakdownLimit(options),
    ({ change }) => change,
  )

/** What a self value of {@link metric} measures. */
const selfDescriptionOf = (metric: Metric): Phrase =>
  phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function body, excluding callees`

const directionTitle = (type: `self` | `total`, metric: Metric): Phrase =>
  phrasing`${capitalizeFirst(type)} ${phraseOf(metric, `columnNoun`)}`
