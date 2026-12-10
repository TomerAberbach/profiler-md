import type { RootContent } from 'mdast'
import { selectTopN } from '../../helpers/heap.ts'
import {
  capitalizePhrase,
  conjunctionPhrase,
  formatSectionGroup,
  heading,
  inlineCode,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import { sortDiffCategories } from '../category.ts'
import { functionIdMatcher, lineMatcher } from '../diff.ts'
import type { Diff, FunctionIdMatcher } from '../diff.ts'
import {
  breakdownLimit,
  formatBaseURLNote,
  formatFunctionHeading,
  formatMeasureSections,
  formatTitle,
  formatZeroTotalNote,
  resolveEntryFilter,
  selectLargestChanges,
  showDiffEntity,
} from '../format.ts'
import {
  categoryColumns,
  formatDiffFunctions,
  formatHottestFunctions,
  isZeroDiffTotal,
  isZeroTotal,
  metricDiffMeasure,
  metricMeasure,
  selfDescriptionOf,
} from '../function/index.ts'
import type {
  DiffMeasure,
  FunctionDirection,
  FunctionRanking,
  Measure,
} from '../function/index.ts'
import {
  formatProseChange,
  formatProseValue,
  formatProseValueArrow,
  phraseOf,
} from '../measure.ts'
import type { Metric } from '../metric.ts'
import { EMPTY, formatDiffTable, formatTable } from '../table.ts'
import type {
  AggregatedCallGraph,
  AggregatedCallGraphFunction,
} from './aggregate.ts'
import type {
  AggregatedCallGraphDiff,
  AggregatedCallGraphFunctionDiff,
} from './diff.ts'
import { arcColumns } from './table.ts'
import type { ArcRow } from './table.ts'

export const formatCallGraph = (
  graph: AggregatedCallGraph,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const headingLevel = 1
  const measures = measuresOf(graph)
  const sectionOptions = resolveEntryFilter({
    options,
    formatsAnyEntry: graph.functions.length > 0 && !measures.every(isZeroTotal),
    showsAnyEntry: showEntry =>
      graph.functions.some(func => showEntry(func, graph.context)),
    entities: `function`,
  })
  const notation: ArcNotation = { showsRecursive: false }
  const sections = formatMeasureSections(
    measures,
    headingLevel + 1,
    (measure, sectionHeadingLevel) => {
      if (isZeroTotal(measure)) {
        return [formatZeroTotalNote(measure.metric, ``)]
      }

      return formatHottestFunctions({
        ranking: FUNCTION_RANKING,
        functions: graph.functions,
        context: graph.context,
        measure,
        options: sectionOptions,
        headingLevel: sectionHeadingLevel,
        formatBreakdowns: breakdown =>
          formatHottestArcSections({
            ...breakdown,
            callCountMetric: graph.callCountMetric,
            notation,
          }),
      })
    },
  )
  return [
    heading(headingLevel, formatTitle(graph.metrics)),
    paragraph(formatSummaryLine(graph)),
    ...formatCategoryTable(graph),
    ...formatBaseURLNote(options),
    ...formatRecursionNote(notation),
    ...sections,
  ]
}

/**
 * A measure per metric. A call graph has at least one metric, so unlike a call
 * stack profile's measures, these need no count fallback.
 */
const measuresOf = (graph: AggregatedCallGraph): Measure[] =>
  graph.metrics.map((metric, index) => metricMeasure(metric, index, graph))

/** A call graph function's self value, since a call graph counts nothing. */
const selfValueOf = (
  measure: Measure,
  func: AggregatedCallGraphFunction,
): number => measure.valueOf(func.selfValues, 0)

const totalValueOf = (
  measure: Measure,
  func: AggregatedCallGraphFunction,
): number => measure.valueOf(func.totalValues, 0)

const formatSummaryLine = ({
  metrics,
  totalValues,
}: AggregatedCallGraph): Phrase =>
  phrasing`${capitalizePhrase(
    conjunctionPhrase(
      metrics.map(
        (metric, index) =>
          phrasing`${metric.phrases.pastTenseVerb} ${formatProseValue(
            totalValues[index]!,
            metric,
          )}`,
      ),
    ),
  )}.`

const formatCategoryTable = (graph: AggregatedCallGraph): RootContent[] => {
  const { metrics, categoryToMetrics, absoluteTotalValues } = graph
  // The first metric determines sorting and %.
  const hottestCategories = [...categoryToMetrics].sort(
    ([, metrics1], [, metrics2]) =>
      Math.abs(metrics2.values[0]!) - Math.abs(metrics1.values[0]!),
  )
  if (hottestCategories.length === 0) {
    return []
  }

  const metricIndices = metrics.map((_, index) => index)
  const firstTotal = absoluteTotalValues[0]!
  return [
    formatTable(
      categoryColumns(metrics, null),
      hottestCategories.map(([category, { values }]) => ({
        category,
        stats: { values, count: 0 },
        indices: metricIndices,
        total: firstTotal,
      })),
    ),
  ]
}

/** The Callers and Callees sections of a ranking whose direction has arcs. */
const formatHottestArcSections = ({
  measure,
  direction,
  funcs,
  callCountMetric,
  context,
  options,
  notation,
  headingLevel,
}: {
  measure: Measure
  direction: CallGraphDirection
  funcs: AggregatedCallGraphFunction[]
  callCountMetric: Metric | null
  notation: ArcNotation
  context: ProfileToMdContext
  options: FormattingProfileToMdOptions
  headingLevel: number
}): RootContent[] =>
  direction.arcs.flatMap(arcs =>
    formatSectionGroup(
      [
        heading(headingLevel, `${arcs.entity}s`),
        paragraph(
          arcSectionDescription(
            arcs.entity,
            measure.metric,
            `with the largest`,
          ),
        ),
      ],
      funcs.flatMap(func =>
        formatHottestArcs({
          measure,
          func,
          arcs,
          callCountMetric,
          context,
          options,
          notation,
          headingLevel: headingLevel + 1,
        }),
      ),
    ),
  )

/** The notation the Callers and Callees tables use. */
type ArcNotation = { showsRecursive: boolean }

const formatRecursionNote = ({ showsRecursive }: ArcNotation): RootContent[] =>
  showsRecursive
    ? [
        paragraph(
          phrasing`${inlineCode(EMPTY)} stands for a recursive call's cost, which may be overcounted.`,
        ),
      ]
    : []

/**
 * The Callers or Callees subsection for one function: its incoming or outgoing
 * arcs ranked by the arcs' recorded total values.
 */
const formatHottestArcs = ({
  measure,
  func,
  arcs,
  callCountMetric,
  context,
  options,
  notation,
  headingLevel,
}: {
  measure: Measure
  func: AggregatedCallGraphFunction
  arcs: Arcs
  callCountMetric: Metric | null
  context: ProfileToMdContext
  options: FormattingProfileToMdOptions
  notation: ArcNotation
  headingLevel: number
}): RootContent[] => {
  const hottestArcs = selectHottestArcs(
    arcs
      .rowsOf(func, measure)
      .map(([, row]) => row)
      .filter(row => options.showEntry(row.func, context))
      .toArray(),
    breakdownLimit(options),
  )
  if (hottestArcs.length === 0) {
    return []
  }
  notation.showsRecursive ||= hottestArcs.some(({ isRecursive }) => isRecursive)

  return [
    formatFunctionHeading(headingLevel, func, options),
    formatTable(
      arcColumns(measure, arcs.entity, callCountMetric, options),
      hottestArcs,
    ),
  ]
}

/**
 * An arc within a recursion cycle has no cost to rank by, so it ranks after every
 * arc that has one, by its call count.
 */
const selectHottestArcs = (
  rows: CallGraphArcRow[],
  limit: number,
): CallGraphArcRow[] => {
  const costliest = selectTopN(
    rows.filter(({ value }) => value !== 0),
    limit,
    ({ value }) => Math.abs(value),
  )
  const recursive = selectTopN(
    rows.filter(({ isRecursive }) => isRecursive),
    limit - costliest.length,
    ({ count }) => count,
  )
  return [...costliest, ...recursive]
}

export const formatCallGraphDiff = (
  diff: AggregatedCallGraphDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const headingLevel = 1
  const measures = diffMeasuresOf(diff)
  const matchLines = lineMatcher(diff)
  const matchFunctionIds = functionIdMatcher(diff)
  const sectionOptions = resolveEntryFilter({
    options,
    formatsAnyEntry:
      diff.functions.length > 0 && !measures.every(isZeroDiffTotal),
    showsAnyEntry: showEntry =>
      diff.functions.some(func => showDiffEntity(func, diff, showEntry)),
    entities: `function`,
  })
  const shownFunctions = diff.functions.filter(func =>
    showDiffEntity(func, diff, sectionOptions.showEntry),
  )
  const notation: ArcNotation = { showsRecursive: false }
  const sections = formatMeasureSections(
    measures,
    headingLevel + 1,
    (measure, sectionHeadingLevel) => {
      if (isZeroDiffTotal(measure)) {
        return [formatZeroTotalNote(measure.metric, ``)]
      }

      return formatDiffFunctions({
        ranking: FUNCTION_RANKING,
        diff,
        shownFunctions,
        matchLines,
        measure,
        options: sectionOptions,
        headingLevel: sectionHeadingLevel,
        formatDiffBreakdowns: breakdown =>
          formatDiffArcSections({
            ...breakdown,
            diff,
            matchFunctionIds,
            notation,
          }),
      })
    },
  )
  return [
    heading(
      headingLevel,
      phrasing`${formatTitle(measures.map(({ metric }) => metric))} diff`,
    ),
    paragraph(formatDiffSummaryLine(diff)),
    ...formatDiffCategoryTable(diff),
    ...formatBaseURLNote(options),
    ...formatRecursionNote(notation),
    ...sections,
  ]
}

/** The diffing counterpart to {@link measuresOf}. */
const diffMeasuresOf = ({
  base,
  current,
  metrics,
}: AggregatedCallGraphDiff): DiffMeasure[] =>
  metrics.map(metric => metricDiffMeasure(metric, base, current, null))

const formatDiffSummaryLine = (diff: AggregatedCallGraphDiff): Phrase =>
  phrasing`${capitalizePhrase(
    conjunctionPhrase(
      diff.metrics.map(({ metric, baseIndex, currentIndex }) => {
        const baseValue = diff.base.totalValues[baseIndex]!
        const currentValue = diff.current.totalValues[currentIndex]!
        return phrasing`${metric.phrases.pastTenseVerb} ${formatProseValueArrow(
          baseValue,
          currentValue,
          metric,
        )}${formatProseChange(baseValue, currentValue, metric)}`
      }),
    ),
  )}.`

const formatDiffCategoryTable = (
  diff: AggregatedCallGraphDiff,
): RootContent[] => {
  if (diff.categoryToMetrics.size === 0) {
    return []
  }

  const metrics = diff.metrics.map(({ metric }) => metric)
  // The first metric determines sorting and %.
  const { baseIndex, currentIndex } = diff.metrics[0]!
  const baseIndices = diff.metrics.map(metric => metric.baseIndex)
  const currentIndices = diff.metrics.map(metric => metric.currentIndex)
  const baseTotal = diff.base.absoluteTotalValues[baseIndex]!
  const currentTotal = diff.current.absoluteTotalValues[currentIndex]!
  const categories = sortDiffCategories(diff.categoryToMetrics, [
    {
      valueOf: ({ values }, side) =>
        values[side === `base` ? baseIndex : currentIndex]!,
      baseTotal,
      currentTotal,
    },
  ])
  return [
    formatDiffTable(
      categoryColumns(metrics, null),
      categories.map(([category, { base, current }]) => ({
        base: base && {
          category,
          stats: { values: base.values, count: 0 },
          indices: baseIndices,
          total: baseTotal,
        },
        current: current && {
          category,
          stats: { values: current.values, count: 0 },
          indices: currentIndices,
          total: currentTotal,
        },
      })),
    ),
  ]
}

type DiffDetailArgs = {
  diff: AggregatedCallGraphDiff
  matchFunctionIds: FunctionIdMatcher
  measure: DiffMeasure
  direction: CallGraphDirection
  funcs: AggregatedCallGraphFunctionDiff[]
  options: FormattingProfileToMdOptions
  notation: ArcNotation
  headingLevel: number
}

/** The diffing counterpart to {@link formatHottestArcSections}. */
const formatDiffArcSections = (args: DiffDetailArgs): RootContent[] =>
  args.direction.arcs.flatMap(arcs =>
    formatSectionGroup(
      [
        heading(args.headingLevel, `${arcs.entity}s`),
        paragraph(
          arcSectionDescription(
            arcs.entity,
            args.measure.metric,
            `with the largest change in`,
          ),
        ),
      ],
      args.funcs.flatMap(func =>
        formatDiffFunctionArcs({
          ...args,
          func,
          arcs,
          headingLevel: args.headingLevel + 1,
        }),
      ),
    ),
  )

/**
 * The Callers or Callees subsection for one function: its arcs whose recorded
 * total values changed the most either way.
 */
const formatDiffFunctionArcs = ({
  diff,
  matchFunctionIds,
  measure,
  func,
  arcs,
  options,
  notation,
  headingLevel,
}: DiffDetailArgs & {
  func: AggregatedCallGraphFunctionDiff
  arcs: Arcs
}): RootContent[] => {
  const changedArcs = selectChangedArcs(
    matchFunctionIds(
      func.base && arcs.rowsOf(func.base, measure.base),
      func.current && arcs.rowsOf(func.current, measure.current),
    ).filter(({ base, current }) =>
      showDiffEntity(
        { base: base?.func, current: current?.func },
        diff,
        options.showEntry,
      ),
    ),
    breakdownLimit(options),
  )
  if (changedArcs.length === 0) {
    return []
  }
  notation.showsRecursive ||= changedArcs.some(isRecursiveOnASide)

  return [
    formatFunctionHeading(headingLevel, func, options),
    formatDiffTable(
      arcColumns(measure, arcs.entity, diff.callCountMetric, options),
      changedArcs,
    ),
  ]
}

/**
 * An arc within a recursion cycle on a side has no cost to compare, so it ranks
 * after every arc whose cost changed, by the change in its call count.
 */
const selectChangedArcs = (
  arcs: Diff<CallGraphArcRow>[],
  limit: number,
): Diff<CallGraphArcRow>[] => {
  const costs = selectLargestChanges(
    arcs.filter(arc => !isRecursiveOnASide(arc)),
    limit,
    ({ base, current }) => (current?.value ?? 0) - (base?.value ?? 0),
  )
  const recursive = selectLargestChanges(
    arcs.filter(isRecursiveOnASide),
    limit - costs.length,
    ({ base, current }) => (current?.count ?? 0) - (base?.count ?? 0),
  )
  return [...costs, ...recursive]
}

const isRecursiveOnASide = ({
  base,
  current,
}: Diff<CallGraphArcRow>): boolean =>
  [base, current].some(row => row?.isRecursive)

type Arcs = {
  entity: `Caller` | `Callee`

  /** A function's arcs as rows for one measure, keyed by the other end's ID. */
  rowsOf: (
    func: AggregatedCallGraphFunction,
    measure: Measure,
  ) => IteratorObject<readonly [id: number, row: CallGraphArcRow]>
}

/**
 * An arc's row, whose `func` is the arc's other endpoint and whose `count` is
 * the arc's call count.
 */
type CallGraphArcRow = ArcRow & {
  func: AggregatedCallGraphFunction
}

const CALLER_ARCS: Arcs = {
  entity: `Caller`,
  rowsOf: (func, measure) =>
    func.callerIdToMetrics
      .entries()
      .map(([id, { caller, callCount, isRecursive, totalValues }]) => [
        id,
        {
          func: caller,
          value: measure.valueOf(totalValues, 0),
          count: callCount,
          isRecursive,
          total: totalValueOf(measure, func),
        },
      ]),
}

const CALLEE_ARCS: Arcs = {
  entity: `Callee`,
  rowsOf: (func, measure) =>
    func.calleeIdToMetrics
      .entries()
      .map(([id, { callee, callCount, isRecursive, totalValues }]) => [
        id,
        {
          func: callee,
          value: measure.valueOf(totalValues, 0),
          count: callCount,
          isRecursive,
          total: totalValueOf(measure, func),
        },
      ]),
}

/** A function ranking direction, with the arcs it breaks values down by. */
type CallGraphDirection = FunctionDirection<AggregatedCallGraphFunction> & {
  /** The arcs each function's value is attributed to. */
  arcs: readonly Arcs[]
}

const FUNCTION_RANKING: FunctionRanking<
  AggregatedCallGraphFunction,
  Float64Array,
  CallGraphDirection
> = {
  self: {
    type: `self`,
    valueOf: selfValueOf,
    countOf: () => 0,
    descriptionOf: selfDescriptionOf,
    arcs: [],
  },
  total: {
    type: `total`,
    valueOf: totalValueOf,
    countOf: () => 0,
    descriptionOf: metric =>
      phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function and its callees, excluding recursive calls`,
    arcs: [CALLER_ARCS, CALLEE_ARCS],
  },
  lineValuesOf: values => values,
  lineCountOf: () => 0,
}

/** The paragraph opening a Callers or Callees section. */
const arcSectionDescription = (
  entity: Arcs[`entity`],
  metric: Metric,
  ranking: `with the largest` | `with the largest change in`,
): Phrase =>
  phrasing`${entity}s ${ranking} contribution to each function's total ${phraseOf(metric, `proseNoun`)}. Inlining can make ${entity.toLowerCase()} attribution imprecise.`
