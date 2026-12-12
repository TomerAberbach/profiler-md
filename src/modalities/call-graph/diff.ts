import { currentFunctionInput } from '../function/index.ts'
import type { FunctionInputDiff } from '../function/index.ts'
import { matchDiffedMetric, matchDiffedMetrics } from '../metric.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import type { DiffInputMatch } from '../spec.ts'
import type { AggregatedCallGraph, CallGraphMeasures } from './aggregate.ts'

export type AggregatedCallGraphDiff = FunctionInputDiff<AggregatedCallGraph> &
  CallGraphMatch

/** What a diff of two call graphs compares them by. */
export type CallGraphMatch = {
  /** Metrics recorded in both the base and current call graphs. */
  metrics: DiffMetric[]

  /**
   * The count metric of both sides' call counts, or `null` when either side's
   * call counts measure nothing or the sides' count metrics differ.
   */
  callCountMetric: Metric | null
}

/**
 * Matches the metrics two call graphs share. Call graphs sharing no metric are
 * unmatched, because a call graph has no count to fall back on.
 */
export const matchCallGraphs = (
  base: CallGraphMeasures,
  current: CallGraphMeasures,
): DiffInputMatch<CallGraphMatch> => {
  const metrics = matchDiffedMetrics(base.metrics, current.metrics)
  if (metrics.length === 0) {
    return {
      type: `unmatched`,
      reason: `cannot diff profiles with no metrics in common`,
    }
  }
  return {
    type: `matched`,
    match: {
      metrics,
      callCountMetric: matchDiffedMetric(
        base.callCountMetric,
        current.callCountMetric,
      ),
    },
  }
}

/** {@link graph} as the current side of a diff with an empty base side. */
export const currentCallGraph = (
  graph: AggregatedCallGraph,
): AggregatedCallGraphDiff => {
  const zeros = new Float64Array(graph.metrics.length)
  return {
    ...currentFunctionInput(
      {
        ...graph,
        totalValues: zeros,
        absoluteTotalValues: zeros,
        categoryToMetrics: new Map(),
        functions: [],
      },
      graph,
    ),
    callCountMetric: graph.callCountMetric,
  }
}
