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
  callees,
  callers,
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
import { matchDiffedMetric } from '../metric.ts'
import type { Metric } from '../metric.ts'
import { CALLS } from '../metrics.ts'
import { EMPTY } from '../table.ts'
import { formatMeasures, formatViewTitle, resolveViewFilter } from '../view.ts'
import type {
  AggregatedCallGraph,
  AggregatedCallGraphArc,
  AggregatedCallGraphFunction,
} from './aggregate.ts'
import type { AggregatedCallGraphDiff } from './diff.ts'
import { arcColumnsOf, calledFunctionColumnsOf } from './table.ts'
import type { CallGraphNotation } from './table.ts'

export const formatCallGraph = (
  diff: AggregatedCallGraphDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const { base, current, metrics, functions } = diff
  const measures = metrics.map(metric =>
    metricDiffMeasure(metric, base, current, null),
  )
  const view = resolveViewFilter(
    { type: diff.type, sides: diff, options },
    {
      entities: functions,
      formatsAnyEntity: functions.length > 0 && !measures.every(isZeroTotal),
      noun: `function`,
    },
  )
  const matchers = functionMatchers(diff)
  const showsArcCosts =
    base.arcCosts !== `unrecorded` && current.arcCosts !== `unrecorded`
  const functionCallMetric = functionCallMetricOf(diff)
  const ranking = functionRanking(diff, showsArcCosts, functionCallMetric)
  const notation: CallGraphNotation = {
    showsMissingCost: false,
    showsMissingCallCount: false,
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
        () => formatNotationNotes(notation),
        formatMeasures(measures, measure =>
          isZeroTotal(measure)
            ? formatZeroTotalNote(measure.metric, ``)
            : formatHottestFunctions(view, {
                ranking,
                functions,
                matchers,
                measure,
                columnsOf: calledFunctionColumnsOf(
                  functionCallMetric,
                  notation,
                ),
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

/**
 * The metric of the calls to each function, or `null` where neither side counts
 * any.
 *
 * Arcs can count samples instead of calls. One sample can count toward several
 * of a function's incoming arcs, so their sum measures nothing.
 */
const functionCallMetricOf = ({
  callCountMetric,
  base,
  current,
}: AggregatedCallGraphDiff): Metric | null =>
  [base, current].some(({ functions }) =>
    functions.some(({ callCount }) => callCount > 0),
  )
    ? matchDiffedMetric(callCountMetric, CALLS)
    : null

const formatNotationNotes = ({
  showsMissingCost,
  showsMissingCallCount,
  showsOvercount,
}: CallGraphNotation): Block => [
  showsMissingCost || showsMissingCallCount
    ? paragraph(
        phrasing`${inlineCode(EMPTY)} stands for ${[
          ...(showsMissingCallCount ? [`an unrecorded number of calls`] : []),
          ...(showsMissingCost
            ? [`a recursive call's cost, which may be overcounted`]
            : []),
        ].join(` or `)}.`,
      )
    : [],
  showsOvercount
    ? paragraph(phrasing`The cost of recursive calls may be overcounted.`)
    : [],
]

const functionRanking = (
  { base, current, callCountMetric }: AggregatedCallGraphDiff,
  showsArcCosts: boolean,
  functionCallMetric: Metric | null,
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
  totalValuesSentenceOf: () =>
    functionCallMetric
      ? `Means divide by every call, including recursive ones.`
      : undefined,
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

const arcRowOf = (
  func: AggregatedCallGraphFunction,
  arc: AggregatedCallGraphArc,
  measure: Measure,
) => ({
  value: totalValueOf(measure, arc),
  count: arc.callCount,
  lacksCost: arc.lacksCost,
  mayOvercount: arc.mayOvercount || func.mayOvercountTotal,
  total: totalValueOf(measure, func),
})

const COST_ARCS: readonly Neighbors<AggregatedCallGraphFunction>[] = [
  { ...callers(arcRowOf), caveat: `` },
  { ...callees(arcRowOf), caveat: `` },
]

/** Drops the cost of one side of a diff whose other side may lack it. */
const callCountRowOf: typeof arcRowOf = (func, arc, measure) => ({
  ...arcRowOf(func, arc, measure),
  lacksCost: true,
})

/**
 * Ranks a function's arcs by their call counts, for a graph that records no arc
 * costs, or a diff with such a side.
 */
const CALL_COUNT_ARCS: readonly Neighbors<AggregatedCallGraphFunction>[] = [
  {
    ...callers(callCountRowOf),
    caveat: ``,
    sentenceOf: ({ type }) =>
      type === `single`
        ? phrasing`Callers with the most calls to each function.`
        : phrasing`Callers with the largest change in calls to each function.`,
  },
  {
    ...callees(callCountRowOf),
    caveat: ``,
    sentenceOf: ({ type }) =>
      type === `single`
        ? phrasing`Callees with the most calls from each function.`
        : phrasing`Callees with the largest change in calls from each function.`,
  },
]
