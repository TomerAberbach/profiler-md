import { toOneLine } from '../../helpers/format.ts'
import { currentFunctionInput } from '../function/index.ts'
import type { FunctionInputDiff } from '../function/index.ts'
import { matchDiffedMetric, matchDiffedMetrics } from '../metric.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import type { DiffInputMatch } from '../spec.ts'
import type {
  AggregatedCallStackProfile,
  CallStackProfileMeasures,
} from './aggregate.ts'

export type AggregatedCallStackProfileDiff =
  FunctionInputDiff<AggregatedCallStackProfile> & CallStackProfileMatch

/** What a diff of two call stack profiles compares them by. */
export type CallStackProfileMatch = {
  /** Metrics recorded in both the base and current profiles. */
  metrics: DiffMetric[]

  /**
   * What one count of both profiles measures, or `null` when one counts
   * nothing or the two count different things. The two can differ because a
   * diff pairs inputs written in any two formats.
   */
  countMetric: Metric | null
}

/**
 * Matches the metrics two profiles share, and what one count of both measures.
 * Profiles sharing no metric are unmatched, unless neither has metrics and the
 * two count the same thing, because the diff would then have nothing to rank.
 */
export const matchCallStackProfiles = (
  base: CallStackProfileMeasures,
  current: CallStackProfileMeasures,
): DiffInputMatch<CallStackProfileMatch> => {
  const metrics = matchDiffedMetrics(base.metrics, current.metrics)
  if (
    metrics.length === 0 &&
    (base.metrics.length > 0 || current.metrics.length > 0)
  ) {
    return {
      type: `unmatched`,
      reason: `cannot diff profiles with no metrics in common`,
    }
  }

  const countMetric = matchDiffedMetric(base.countMetric, current.countMetric)
  if (!countMetric && metrics.length === 0) {
    return {
      type: `unmatched`,
      reason: `cannot diff profiles with no metrics in common that count different things, got: ${describeCounts(base, current)} and ${describeCounts(current, base)}`,
    }
  }
  return { type: `matched`, match: { metrics, countMetric } }
}

// A count metric's column noun names the counted thing ("samples", "objects").
// A time or size count metric measures a quantity instead, so its title noun
// ("wall time") names that quantity where its column noun ("time") would name
// only the unit. Two profiles counting different things can share a column
// noun ("sleeps"), which their title nouns ("interruptible sleep") separate.
const describeCounts = (
  { countMetric }: CallStackProfileMeasures,
  { countMetric: otherCountMetric }: CallStackProfileMeasures,
): string => {
  if (!countMetric) {
    return `nothing`
  }
  const { titleNoun, columnNoun } = countMetric.phrases
  return toOneLine(
    countMetric.type === `count` &&
      columnNoun !== otherCountMetric?.phrases.columnNoun
      ? columnNoun
      : titleNoun,
  )
}

/** {@link profile} as the current side of a diff with an empty base side. */
export const currentCallStackProfile = (
  profile: AggregatedCallStackProfile,
): AggregatedCallStackProfileDiff => {
  const zeros = new Float64Array(profile.metrics.length)
  return {
    ...currentFunctionInput(
      {
        ...profile,
        totalCount: 0,
        absoluteTotalCount: 0,
        totalValues: zeros,
        absoluteTotalValues: zeros,
        rates: zeros,
        categoryToMetrics: new Map(),
        functions: [],
        callStacks: [],
      },
      profile,
    ),
    countMetric: profile.countMetric,
  }
}
