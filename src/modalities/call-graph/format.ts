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
import type {
  FunctionRanking,
  Measure,
  NeighborRow,
  Neighbors,
} from '../function/index.ts'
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
  const showsArcCosts =
    base.arcCosts !== `unrecorded` && current.arcCosts !== `unrecorded`
  const ranking = functionRanking(diff, showsArcCosts)
  const notation: ArcNotation = {
    showsMissingCost: false,
    showsOvercount: false,
  }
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
        () => formatRecursionNotes(notation),
        formatMeasures(measures, measure =>
          isZeroTotal(measure)
            ? formatZeroTotalNote(measure.metric, ``)
            : formatHottestFunctions(view, {
                ranking,
                functions,
                matchers,
                measure,
                neighborColumnsOf: arcColumnsOf(
                  diff.callCountMetric,
                  showsArcCosts,
                  notation,
                ),
              }),
        ),
      ],
    }),
    1,
  )
}

const formatRecursionNotes = ({
  showsMissingCost,
  showsOvercount,
}: ArcNotation): Block => [
  showsMissingCost
    ? paragraph(
        phrasing`${inlineCode(EMPTY)} stands for a recursive call's cost, which may be overcounted.`,
      )
    : [],
  showsOvercount
    ? paragraph(phrasing`The cost of recursive calls may be overcounted.`)
    : [],
]

const functionRanking = (
  { base, current, callCountMetric }: AggregatedCallGraphDiff,
  showsArcCosts: boolean,
): FunctionRanking<AggregatedCallGraphFunction> => ({
  selfNeighbors: [],
  totalNeighbors: showsArcCosts
    ? COST_ARCS
    : // A side can record costs alone where the other records counts alone.
      callCountMetric
      ? CALL_COUNT_ARCS
      : [],
  totalDescriptionOf: metric =>
    phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function and its callees${recursionClause([base, current])}`,
})

const recursionClause = (sides: AggregatedCallGraph[]): string => {
  if (!sides.some(side => side.hasRecordedTotals)) {
    return `, excluding recursive calls`
  }
  // Where an arc counts a recursive call again, so can a function's total.
  return sides.every(
    side => side.hasRecordedTotals && side.arcCosts !== `all-calls`,
  )
    ? `, counting recursive calls once`
    : ``
}

const callerRowsOf: Neighbors<AggregatedCallGraphFunction>[`rowsOf`] = (
  func,
  measure,
) =>
  func.callerIdToMetrics
    .entries()
    .map(([id, { caller, ...metrics }]) => [
      id,
      arcRowOf(func, caller, metrics, measure),
    ])

const calleeRowsOf: Neighbors<AggregatedCallGraphFunction>[`rowsOf`] = (
  func,
  measure,
) =>
  func.calleeIdToMetrics
    .entries()
    .map(([id, { callee, ...metrics }]) => [
      id,
      arcRowOf(func, callee, metrics, measure),
    ])

const arcRowOf = (
  func: AggregatedCallGraphFunction,
  neighbor: AggregatedCallGraphFunction,
  {
    callCount,
    lacksCost,
    mayOvercount,
    totalValues,
  }: AggregatedCallGraphArcMetrics,
  measure: Measure,
): NeighborRow<AggregatedCallGraphFunction> => ({
  func: neighbor,
  value: totalValueOf(measure, { totalValues }),
  count: callCount,
  lacksCost,
  mayOvercount: mayOvercount || func.mayOvercountTotal,
  total: totalValueOf(measure, func),
})

const COST_ARCS: readonly Neighbors<AggregatedCallGraphFunction>[] = [
  { entity: `Caller`, caveat: ``, rowsOf: callerRowsOf },
  { entity: `Callee`, caveat: ``, rowsOf: calleeRowsOf },
]

/**
 * Ranks a function's arcs by their call counts, for a graph that records no arc
 * costs, or a diff with such a side.
 */
const CALL_COUNT_ARCS: readonly Neighbors<AggregatedCallGraphFunction>[] = [
  {
    entity: `Caller`,
    caveat: ``,
    sentenceOf: ({ type }) =>
      type === `single`
        ? phrasing`Callers with the most calls to each function.`
        : phrasing`Callers with the largest change in calls to each function.`,
    rowsOf: (func, measure) => withoutCosts(callerRowsOf(func, measure)),
  },
  {
    entity: `Callee`,
    caveat: ``,
    sentenceOf: ({ type }) =>
      type === `single`
        ? phrasing`Callees with the most calls from each function.`
        : phrasing`Callees with the largest change in calls from each function.`,
    rowsOf: (func, measure) => withoutCosts(calleeRowsOf(func, measure)),
  },
]

/** Drops the costs of one side of a diff whose other side may lack them. */
function* withoutCosts(
  rows: ReturnType<Neighbors<AggregatedCallGraphFunction>[`rowsOf`]>,
): ReturnType<Neighbors<AggregatedCallGraphFunction>[`rowsOf`]> {
  for (const [id, row] of rows) {
    yield [id, { ...row, lacksCost: true }]
  }
}
