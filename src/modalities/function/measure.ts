import {
  capitalizePhrase,
  conjunctionPhrase,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { formatProseSides } from '../measure.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import type { View } from '../view.ts'

/**
 * What a function ranking ranks, percentages, and tabulates by, resolved
 * against one input so reading a value or the total needs no metric-index
 * bookkeeping.
 */
export type Measure = MeasureColumns & {
  /** The value an entity contributes: its metric value, or its count. */
  valueOf: (values: Float64Array, count: number) => number

  /**
   * The total of the input's values without their signs, so every share of it
   * is at most 100% where the input records negative values.
   */
  total: number
}

/**
 * What a measure's table columns are built from: what the measure ranks by, and
 * what the input it was resolved against counts.
 */
export type MeasureColumns = {
  /** Whether this measure uses the input's count or one of its metric values. */
  type: `count` | `metric`

  /** The metric this measure's values are in. */
  metric: Metric

  /**
   * What one unit of the input's count measures, or `null` when the input
   * counts nothing its tables show.
   */
  countMetric: Metric | null
}

/** A measure resolved against each side of a diff. */
export type DiffMeasure = MeasureColumns & {
  base: Measure
  current: Measure
}

/**
 * An input a measure is resolved against: its absolute totals, indexed like its
 * metrics, and what one unit of its count measures, which an input that counts
 * nothing lacks.
 */
type MeasuredInput = {
  absoluteTotalValues: Float64Array
  countMetric?: Metric | null
}

/** The measure of the metric at {@link index} in {@link input}'s metrics. */
const metricMeasure = (
  metric: Metric,
  index: number,
  { absoluteTotalValues, countMetric = null }: MeasuredInput,
): Measure => ({
  type: `metric`,
  metric,
  countMetric,
  valueOf: values => values[index]!,
  total: absoluteTotalValues[index]!,
})

/** The diffing counterpart to {@link metricMeasure}. */
export const metricDiffMeasure = (
  { metric, baseIndex, currentIndex }: DiffMetric,
  base: MeasuredInput,
  current: MeasuredInput,
  countMetric: Metric | null,
): DiffMeasure => ({
  type: `metric`,
  metric,
  countMetric,
  base: metricMeasure(metric, baseIndex, base),
  current: metricMeasure(metric, currentIndex, current),
})

export const isZeroTotal = ({ base, current }: DiffMeasure): boolean =>
  base.total === 0 && current.total === 0

/** The clause stating a view's total of each metric. */
export const formatMetricTotals = (
  { type }: View,
  {
    base,
    current,
    metrics,
  }: {
    base: { totalValues: Float64Array }
    current: { totalValues: Float64Array }
    metrics: DiffMetric[]
  },
): Phrase =>
  capitalizePhrase(
    conjunctionPhrase(
      metrics.map(
        ({ metric, baseIndex, currentIndex }) =>
          phrasing`${metric.phrases.pastTenseVerb} ${formatProseSides(
            type,
            base.totalValues[baseIndex]!,
            current.totalValues[currentIndex]!,
            metric,
          )}`,
      ),
    ),
  )

/** An entity's self value. An input that counts nothing has no counts. */
export const selfValueOf = (
  measure: Measure,
  entity: { selfValues: Float64Array; selfCount?: number },
): number => measure.valueOf(entity.selfValues, entity.selfCount ?? 0)

export const totalValueOf = (
  measure: Measure,
  entity: { totalValues: Float64Array; totalCount?: number },
): number => measure.valueOf(entity.totalValues, entity.totalCount ?? 0)

/** The values of a line or category, with a count where the input counts. */
export type FunctionMetrics = { values: Float64Array; count?: number }
