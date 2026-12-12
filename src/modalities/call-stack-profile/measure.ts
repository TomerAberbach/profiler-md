import { phrasing } from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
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
 * The metrics that name a profile: its metrics, or its count metric when it
 * has none, matching its {@link measuresOf}.
 */
export const namingMetricsOf = ({
  metrics,
  countMetric,
}: CallStackProfileMeasures): Metric[] =>
  metrics.length > 0 || !countMetric ? metrics : [countMetric]

/**
 * The measures of a diff's sides: one per metric, or a single count measure
 * when the diff has no metrics.
 *
 * The count is never its own measure beside metrics, since ranking by it would
 * repeat every section for a number the metric tables already contain.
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
      base: countMeasure(countMetric, base),
      current: countMeasure(countMetric, current),
    },
  ]
}

const countMeasure = (
  countMetric: Metric,
  profile: AggregatedCallStackProfile,
): Measure => ({
  type: `count`,
  metric: countMetric,
  countMetric,
  valueOf: (_values, count) => count,
  total: profile.absoluteTotalCount,
})

/** The self value of a diff side's entity, or 0 when the side lacks it. */
export const sideSelfValueOf = (
  measure: Measure,
  entity: { selfValues: Float64Array; selfCount: number } | undefined,
): number => (entity === undefined ? 0 : selfValueOf(measure, entity))

/** {@link value}'s share of the measure's total, or 0 when the total is 0. */
export const shareOf = (value: number, { total }: Measure): number =>
  total === 0 ? 0 : value / total

/**
 * The functions a ranking by self value ranks: those the entry filter shows
 * that the profile recorded executing.
 */
export const selfRankedFunctions = (
  { functions, context }: AggregatedCallStackProfile,
  measure: Measure,
  { showEntry }: FormattingProfileToMdOptions,
): AggregatedCallStackProfile[`functions`] =>
  functions.filter(
    func => selfValueOf(measure, func) !== 0 && showEntry(func, context),
  )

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
