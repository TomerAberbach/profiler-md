import type { RootContent } from 'mdast'
import {
  capitalizePhrase,
  conjunctionPhrase,
  heading,
  inlineCode,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { functionIdMatcher, lineMatcher } from '../diff.ts'
import {
  formatBaseURLNote,
  formatMeasureSections,
  formatTitle,
  formatZeroTotalNote,
  resolveEntryFilter,
  showDiffEntity,
} from '../format.ts'
import {
  formatCategoryTable,
  formatDiffCategoryTable,
  formatDiffFunctions,
  formatHottestFunctions,
  isZeroDiffTotal,
  isZeroTotal,
  metricDiffMeasure,
  metricMeasure,
  totalValueOf,
} from '../function/index.ts'
import type {
  DiffMeasure,
  FunctionRanking,
  Measure,
  Neighbors,
} from '../function/index.ts'
import {
  formatProseChange,
  formatProseValue,
  formatProseValueArrow,
  phraseOf,
} from '../measure.ts'
import { EMPTY } from '../table.ts'
import type {
  AggregatedCallGraph,
  AggregatedCallGraphArcMetrics,
  AggregatedCallGraphFunction,
} from './aggregate.ts'
import type { AggregatedCallGraphDiff } from './diff.ts'
import { arcColumnsOf } from './table.ts'
import type { ArcNotation } from './table.ts'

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
        neighborColumnsOf: arcColumnsOf(graph.callCountMetric, notation),
      })
    },
  )
  return [
    heading(headingLevel, formatTitle(graph.metrics)),
    paragraph(formatSummaryLine(graph)),
    ...formatCategoryTable(graph, measures),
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

const formatRecursionNote = ({ showsRecursive }: ArcNotation): RootContent[] =>
  showsRecursive
    ? [
        paragraph(
          phrasing`${inlineCode(EMPTY)} stands for a recursive call's cost, which may be overcounted.`,
        ),
      ]
    : []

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
        matchFunctionIds,
        neighborColumnsOf: arcColumnsOf(diff.callCountMetric, notation),
      })
    },
  )
  return [
    heading(
      headingLevel,
      phrasing`${formatTitle(measures.map(({ metric }) => metric))} diff`,
    ),
    paragraph(formatDiffSummaryLine(diff)),
    ...formatDiffCategoryTable(diff, measures),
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

const CALLER_ARCS: Neighbors<AggregatedCallGraphFunction> = {
  entity: `Caller`,
  caveat: ``,
  rowsOf: (func, measure) =>
    func.callerIdToMetrics
      .entries()
      .map(([id, { caller, ...metrics }]) => [
        id,
        arcRowOf(func, caller, metrics, measure),
      ]),
}

const CALLEE_ARCS: Neighbors<AggregatedCallGraphFunction> = {
  entity: `Callee`,
  caveat: ``,
  rowsOf: (func, measure) =>
    func.calleeIdToMetrics
      .entries()
      .map(([id, { callee, ...metrics }]) => [
        id,
        arcRowOf(func, callee, metrics, measure),
      ]),
}

const arcRowOf = (
  func: AggregatedCallGraphFunction,
  neighbor: AggregatedCallGraphFunction,
  { callCount, isRecursive, totalValues }: AggregatedCallGraphArcMetrics,
  measure: Measure,
) => ({
  func: neighbor,
  value: totalValueOf(measure, { totalValues }),
  count: callCount,
  isRecursive,
  total: totalValueOf(measure, func),
})

const FUNCTION_RANKING: FunctionRanking<AggregatedCallGraphFunction> = {
  selfNeighbors: [],
  totalNeighbors: [CALLER_ARCS, CALLEE_ARCS],
  totalDescriptionOf: metric =>
    phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function and its callees, excluding recursive calls`,
}
