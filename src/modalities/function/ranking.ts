import { capitalizeFirst } from '../../helpers/format.ts'
import { phrasing } from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type { SourceLocation } from '../../location.ts'
import type { FunctionCategory } from '../category-sets.ts'
import { subsectionCategories } from '../category.ts'
import { functionIdMatcher, lineMatcher, mapDiff } from '../diff.ts'
import type {
  Diff,
  DiffedLine,
  DiffSides,
  FunctionIdMatcher,
  LineMatcher,
} from '../diff.ts'
import {
  breakdownLimit,
  FUNCTION_NOUN,
  selectLargestChanges,
} from '../format.ts'
import type { NamedFunction } from '../format.ts'
import { phraseOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import {
  breakdownSentence,
  formatBreakdown,
  formatRanking,
} from '../ranking.ts'
import type { AggregatedProfileEntry } from '../registry.ts'
import { formatRows, showsEntity } from '../view.ts'
import type { View } from '../view.ts'
import { selfValueOf, totalValueOf } from './measure.ts'
import type { DiffMeasure, FunctionMetrics, Measure } from './measure.ts'
import { formatNeighbors } from './neighbors.ts'
import type { NeighborColumnsOf, Neighbors } from './neighbors.ts'
import { formatFunctionName, functionColumns, lineColumns } from './table.ts'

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

/** A function matched across a view's sides. */
type RankedFunctionDiff<Func> = NamedFunction & {
  category: FunctionCategory
} & Diff<Func>

type FunctionSection<Func> = {
  ranking: FunctionRanking<Func>
  functions: readonly RankedFunctionDiff<Func>[]
  matchers: FunctionMatchers
  measure: DiffMeasure
  neighborColumnsOf: NeighborColumnsOf<Func>
}

/** Pairs what breaks functions down across a view's sides. */
type FunctionMatchers = {
  matchLines: LineMatcher<FunctionMetrics>
  matchFunctionIds: FunctionIdMatcher
}

export const functionMatchers = (
  type: View[`type`],
  diff: Parameters<typeof lineMatcher<FunctionMetrics>>[0] &
    Parameters<typeof functionIdMatcher>[0],
): FunctionMatchers => ({
  matchLines: type === `single` ? currentLines : lineMatcher(diff),
  matchFunctionIds: functionIdMatcher(diff),
})

/** The lines of a single input's function, in the order it recorded them. */
const currentLines: LineMatcher<FunctionMetrics> = ({ current }) =>
  (current ? [current, ...(current.inlinedLines ?? [])] : []).flatMap(
    ({ location, lineToMetrics }) =>
      Array.from(lineToMetrics, ([line, metrics]) => ({
        current: { location, line, metrics },
      })),
  )

/**
 * The `Hottest functions` section: a ranking by self value, then one by total
 * value, each followed by its breakdowns. The self ranking's breakdowns open
 * with `Lines`, followed by its neighbors.
 */
export const formatHottestFunctions = <Func extends RankedFunction>(
  view: View,
  functionSection: FunctionSection<Func>,
): Block => {
  const { ranking, measure } = functionSection
  const functions = functionSection.functions.filter(func =>
    showsEntity(view, func),
  )
  // Resolved once for both rankings: a category earns a subsection by its
  // share of the shown functions' self value, which the ranking it appears
  // under doesn't change.
  const categories = subsectionCategories(
    functions,
    view.options.minCategoryShare,
    ({ base }) => (base ? selfValueOf(measure.base, base) : 0),
    ({ current }) => (current ? selfValueOf(measure.current, current) : 0),
  )
  return section({
    title: `Hottest functions`,
    children: directionsOf(ranking).map(direction =>
      formatDirectionFunctions(
        view,
        { ...functionSection, functions },
        direction,
        categories,
      ),
    ),
  })
}

/** What differs between the rankings by self and by total value. */
type FunctionDirection<Func> = {
  type: `self` | `total`
  descriptionOf: (metric: Metric) => Phrase
  neighbors: readonly Neighbors<Func>[]
  valueOf: (measure: Measure, func: RankedFunction) => number
  countOf: (func: RankedFunction) => number
}

const directionsOf = <Func>({
  selfNeighbors,
  totalNeighbors,
  totalDescriptionOf,
}: FunctionRanking<Func>): FunctionDirection<Func>[] => [
  {
    type: `self`,
    descriptionOf: selfDescriptionOf,
    neighbors: selfNeighbors,
    valueOf: selfValueOf,
    countOf: ({ selfCount = 0 }) => selfCount,
  },
  {
    type: `total`,
    descriptionOf: totalDescriptionOf,
    neighbors: totalNeighbors,
    valueOf: totalValueOf,
    countOf: ({ totalCount = 0 }) => totalCount,
  },
]

const formatDirectionFunctions = <Func extends RankedFunction>(
  view: View,
  { functions, matchers, measure, neighborColumnsOf }: FunctionSection<Func>,
  { type, descriptionOf, neighbors, valueOf, countOf }: FunctionDirection<Func>,
  categories: FunctionCategory[],
): Block => {
  const { metric } = measure
  const columns = functionColumns(measure, `Function`, view.options)
  const rowOf = (func: Func, side: keyof DiffSides) => ({
    func,
    value: valueOf(measure[side], func),
    count: countOf(func),
    total: measure[side].total,
  })
  const whole = phrasing`each function's ${type} ${phraseOf(metric, `proseNoun`)}`
  return formatRanking(view, {
    title: phrasing`${capitalizeFirst(type)} ${phraseOf(metric, `columnNoun`)}`,
    nouns: FUNCTION_NOUN,
    description: descriptionOf(metric),
    improvement: metric.improvement,
    entities: functions,
    valueOf: (func: Func, side) => valueOf(measure[side], func),
    categories,
    selfValueNoun: phrasing`self ${phraseOf(metric, `proseNoun`)}`,
    formatEntities: ranked =>
      formatRows(
        view,
        columns,
        ranked.map(func => mapDiff(func, rowOf)),
      ),
    formatBreakdowns: ranked => [
      type === `self`
        ? formatLines(view, { functions: ranked, matchers, measure, whole })
        : [],
      neighbors.map(neighbors =>
        formatNeighbors(view, {
          neighbors,
          whole,
          functions: ranked,
          matchFunctionIds: matchers.matchFunctionIds,
          measure,
          columnsOf: neighborColumnsOf,
        }),
      ),
    ],
  })
}

/** The lines with the largest part of each function's self value. */
const formatLines = <Func extends RankedFunction>(
  view: View,
  {
    functions,
    matchers: { matchLines },
    measure,
    whole,
  }: Pick<FunctionSection<Func>, `functions` | `matchers` | `measure`> & {
    whole: Phrase
  },
): Block => {
  const valueOf = (
    line: DiffedLine<FunctionMetrics> | undefined,
    side: keyof DiffSides,
  ) =>
    line
      ? measure[side].valueOf(line.metrics.values, line.metrics.count ?? 0)
      : 0
  return formatBreakdown(view, {
    title: `Lines`,
    sentence: breakdownSentence(view, `Lines`, whole),
    entities: functions,
    nameOf: func => formatFunctionName(func, view.options),
    rowsOf: func =>
      selectLargestChanges(
        matchLines(func),
        breakdownLimit(view.options),
        ({ base, current }) =>
          valueOf(current, `current`) - valueOf(base, `base`),
      ).map(line =>
        mapDiff(line, (line, side) => ({
          location: line.location,
          line: line.line,
          value: valueOf(line, side),
          count: line.metrics.count ?? 0,
          // A side with a line has its function.
          total: selfValueOf(measure[side], func[side]!),
        })),
      ),
    columns: lineColumns(measure, view.options),
  })
}

/** What a self value of {@link metric} measures. */
const selfDescriptionOf = (metric: Metric): Phrase =>
  phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function body, excluding callees`
