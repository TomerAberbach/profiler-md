import type { RootContent } from 'mdast'
import { inlineCode, paragraph, phrasing } from '../../helpers/markdown.ts'
import { formatBlock, section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import {
  formatBaseURLNote,
  formatTitle,
  formatZeroTotalNote,
} from '../format.ts'
import {
  formatCategoryTable,
  formatHottestFunctions,
  formatMetricTotals,
  functionMatchers,
  isZeroTotal,
  metricDiffMeasure,
  totalValueOf,
} from '../function/index.ts'
import type { FunctionRanking, Measure, Neighbors } from '../function/index.ts'
import { phraseOf } from '../measure.ts'
import { EMPTY } from '../table.ts'
import { formatMeasures, formatViewTitle, resolveViewFilter } from '../view.ts'
import type { View } from '../view.ts'
import type {
  AggregatedCallGraph,
  AggregatedCallGraphArcMetrics,
  AggregatedCallGraphFunction,
} from './aggregate.ts'
import { currentCallGraph } from './diff.ts'
import type { AggregatedCallGraphDiff } from './diff.ts'
import { arcColumnsOf } from './table.ts'
import type { ArcNotation } from './table.ts'

export const formatCallGraph = (
  graph: AggregatedCallGraph,
  options: FormattingProfileToMdOptions,
): RootContent[] => formatView(`single`, currentCallGraph(graph), options)

export const formatCallGraphDiff = (
  diff: AggregatedCallGraphDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => formatView(`diff`, diff, options)

const formatView = (
  type: View[`type`],
  diff: AggregatedCallGraphDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const { base, current, metrics, functions } = diff
  const measures = metrics.map(metric =>
    metricDiffMeasure(metric, base, current, null),
  )
  const view = resolveViewFilter(
    { type, sides: diff, options },
    {
      entities: functions,
      formatsAnyEntity: functions.length > 0 && !measures.every(isZeroTotal),
      noun: `function`,
    },
  )
  const matchers = functionMatchers(type, diff)
  const notation: ArcNotation = { showsRecursive: false }
  return formatBlock(
    section({
      title: formatViewTitle(
        view,
        formatTitle(metrics.map(({ metric }) => metric)),
      ),
      children: [
        paragraph(phrasing`${formatMetricTotals(view, diff)}.`),
        formatCategoryTable(view, diff, measures),
        formatBaseURLNote(options),
        () => formatRecursionNote(notation),
        formatMeasures(measures, measure =>
          isZeroTotal(measure)
            ? formatZeroTotalNote(measure.metric, ``)
            : formatHottestFunctions(view, {
                ranking: FUNCTION_RANKING,
                functions,
                matchers,
                measure,
                neighborColumnsOf: arcColumnsOf(diff.callCountMetric, notation),
              }),
        ),
      ],
    }),
    1,
  )
}

const formatRecursionNote = ({ showsRecursive }: ArcNotation): Block =>
  showsRecursive
    ? paragraph(
        phrasing`${inlineCode(EMPTY)} stands for a recursive call's cost, which may be overcounted.`,
      )
    : []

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
