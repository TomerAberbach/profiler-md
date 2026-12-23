import { subtractSums } from '../../helpers/compare.ts'
import { capitalizeFirst } from '../../helpers/format.ts'
import { phrasing } from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import { compareSourceLocations } from '../../location.ts'
import type { SourceLocation } from '../../location.ts'
import type {
  FormattingProfileToMdOptions,
  FunctionEntry,
} from '../../options.ts'
import type { FunctionCategory } from '../category-sets.ts'
import { subsectionCategories } from '../category.ts'
import {
  compareDiffs,
  functionIdMatcher,
  lineMatcher,
  mapDiff,
} from '../diff.ts'
import type {
  Diff,
  DiffedLine,
  DiffSides,
  FunctionIdMatcher,
  LineMatcher,
} from '../diff.ts'
import type { NamedFunction } from '../format.ts'
import { phraseOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import {
  breakdownLimit,
  breakdownSentence,
  compareNamed,
  formatBreakdown,
  formatRanking,
  FUNCTION_NOUN,
  selectLargestChanges,
} from '../ranking.ts'
import type { Table } from '../table.ts'
import { formatRows, showsEntity } from '../view.ts'
import type { View } from '../view.ts'
import { selfValueOf, totalValueOf } from './measure.ts'
import type {
  DiffMeasure,
  FunctionMetrics,
  Measure,
  MeasureColumns,
} from './measure.ts'
import { formatNeighbors } from './neighbors.ts'
import type { NeighborColumnsOf, Neighbors } from './neighbors.ts'
import { formatFunctionName, lineColumns } from './table.ts'
import type { MeasureRow } from './table.ts'

export type FunctionRanking<Func> = {
  /** The neighbors each function's self value is attributed to. */
  selfNeighbors: readonly Neighbors<Func>[]

  /** The neighbors each function's total value is attributed to. */
  totalNeighbors: readonly Neighbors<Func>[]

  /** What a total value of {@link metric} measures. */
  totalDescriptionOf: (metric: Metric) => Phrase

  /**
   * A sentence about the columns beside a total value, which its description
   * omits.
   */
  totalValuesSentenceOf: (measure: MeasureColumns) => Phrase | undefined
}

type RankedFunction = DeepReadonly<FunctionEntry> &
  NamedFunction & {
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

type RankedFunctionDiff<Func> = NamedFunction & {
  category: FunctionCategory
} & Diff<Func>

type FunctionSection<Func> = {
  ranking: FunctionRanking<Func>
  functions: readonly RankedFunctionDiff<Func>[]
  matchers: FunctionMatchers
  measure: DiffMeasure
  columnsOf: (
    measure: MeasureColumns,
    entity: string,
    options: FormattingProfileToMdOptions,
  ) => Table<MeasureRow & { func: Func }>
  neighborColumnsOf: NeighborColumnsOf<Func>
}

type FunctionMatchers = {
  matchLines: LineMatcher<FunctionMetrics>
  matchFunctionIds: FunctionIdMatcher
}

export const functionMatchers = (
  diff: Pick<View, `type`> &
    Parameters<typeof lineMatcher<FunctionMetrics>>[0] &
    Parameters<typeof functionIdMatcher>[0],
): FunctionMatchers => ({
  matchLines: diff.type === `single` ? currentLines : lineMatcher(diff),
  matchFunctionIds: functionIdMatcher(diff),
})

const currentLines: LineMatcher<FunctionMetrics> = ({ current }) =>
  (current ? [current, ...(current.inlinedLines ?? [])] : []).flatMap(
    ({ location, lineToMetrics }) =>
      Array.from(lineToMetrics, ([line, metrics]) => ({
        current: { location, line, metrics },
      })),
  )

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
    (fn, side) => selfValueOf(measure[side], fn),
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

type FunctionDirection<Func> = {
  type: `self` | `total`
  descriptionOf: (metric: Metric) => Phrase
  neighbors: readonly Neighbors<Func>[]
  valueOf: (measure: Measure, func: RankedFunction) => number
  countOf: (func: RankedFunction) => number
  valuesSentenceOf?: (measure: MeasureColumns) => Phrase | undefined
}

const directionsOf = <Func>({
  selfNeighbors,
  totalNeighbors,
  totalDescriptionOf,
  totalValuesSentenceOf,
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
    valuesSentenceOf: totalValuesSentenceOf,
  },
]

const formatDirectionFunctions = <Func extends RankedFunction>(
  view: View,
  {
    functions,
    matchers,
    measure,
    columnsOf,
    neighborColumnsOf,
  }: FunctionSection<Func>,
  {
    type,
    descriptionOf,
    neighbors,
    valueOf,
    countOf,
    valuesSentenceOf,
  }: FunctionDirection<Func>,
  categories: FunctionCategory[],
): Block => {
  const { metric } = measure
  const columns = columnsOf(measure, `Function`, view.options)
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
    valuesSentence: valuesSentenceOf?.(measure),
    improvement: metric.improvement,
    entities: functions,
    valueOf: (func: Func, side) => valueOf(measure[side], func),
    categories,
    selfValueNoun: phrasing`self ${phraseOf(metric, `proseNoun`)}`,
    compareTied: compareNamed,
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
          subtractSums(valueOf(current, `current`), valueOf(base, `base`)),
        compareDiffs(compareLines),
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

const compareLines = (
  left: DiffedLine<FunctionMetrics>,
  right: DiffedLine<FunctionMetrics>,
): number =>
  compareSourceLocations(left.location, right.location) ||
  left.line - right.line

const selfDescriptionOf = (metric: Metric): Phrase =>
  phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function body, excluding callees`
