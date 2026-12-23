import { phrasing } from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { metricDiffMeasure, selfValueOf } from '../function/index.ts'
import type { DiffMeasure, Measure, MeasureColumns } from '../function/index.ts'
import { proseUnitOf } from '../measure.ts'
import type { Metric } from '../metric.ts'
import type {
  AggregatedCallStackProfile,
  CallStackProfileMeasures,
} from './aggregate.ts'
import type { AggregatedCallStackProfileDiff } from './diff.ts'

/** The share of the profile below which a value goes unstated. */
export const NEGLIGIBLE_SHARE = 0.005

/**
 * The profile's metrics, or its count metric when it has none, matching its
 * {@link measuresOf}.
 */
export const namingMetricsOf = ({
  metrics,
  countMetric,
}: CallStackProfileMeasures): Metric[] =>
  metrics.length > 0 || !countMetric ? metrics : [countMetric]

/**
 * The count is a measure only when the diff has no metrics. Ranking by it
 * beside metrics would repeat every section for a number the metric tables
 * already contain.
 */
export const measuresOf = ({
  base,
  current,
  metrics,
  countMetric,
}: AggregatedCallStackProfileDiff): DiffMeasure[] => {
  if (metrics.length > 0) {
    return metrics.map(metric =>
      metricDiffMeasure(metric, base, current, countMetric),
    )
  }

  if (!countMetric) {
    // `matchCallStackProfiles` rejects such a pairing, and a parser that
    // returns such a profile has a bug.
    throw new Error(`formatted a profile with no metrics and no shared counts`)
  }
  return [
    {
      type: `count`,
      metric: countMetric,
      countMetric,
      base: countMeasure(base),
      current: countMeasure(current),
    },
  ]
}

const countMeasure = (profile: AggregatedCallStackProfile): Measure => ({
  valueOf: (_values, count) => count,
  total: profile.absoluteTotalCount,
})

export const sideSelfValueOf = (
  measure: Measure,
  entity: { selfValues: Float64Array; selfCount: number } | undefined,
): number => (entity === undefined ? 0 : selfValueOf(measure, entity))

export const shareOf = (value: number, { total }: Measure): number =>
  total === 0 ? 0 : value / total

/** Whether a value is less than {@link NEGLIGIBLE_SHARE} of its measure's total. */
export const isNegligible = (value: number, measure: Measure): boolean =>
  Math.abs(shareOf(value, measure)) < NEGLIGIBLE_SHARE

/**
 * The scope of a measure's zero total, for the note shown in place of its
 * sections. A count measure ranks the counted things themselves, so nothing
 * narrows the note further. Counts measuring a quantity, or measuring nothing,
 * have no noun to narrow it with.
 */
export const zeroTotalScope = ({
  type,
  countMetric,
}: MeasureColumns): Phrase =>
  type === `count` || countMetric?.type !== `count`
    ? ``
    : phrasing` in any ${proseUnitOf(countMetric)}`
