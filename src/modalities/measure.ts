import {
  formatArrow,
  formatBytes,
  formatBytesDelta,
  formatCount,
  formatCountArrow,
  formatMilliseconds,
  formatMillisecondsDelta,
} from '../helpers/format.ts'
import { capitalizePhrase, phrasing } from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { formatPercentChange, formatSigned } from './change.ts'
import type { CountMetric, Metric, MetricPhrases } from './metric.ts'
import { numberCell } from './table.ts'
import type { Cell } from './table.ts'

/**
 * The header noun for each metric's column. Two metrics sharing a noun
 * (allocated and retained heap are both "Size") would produce
 * indistinguishable columns, so those fall back to each metric's verb
 * ("Allocated", "Retained"), and metrics sharing that too fall back to their
 * title ("CPU", "Wall time").
 */
export const metricColumnNouns = (metrics: Metric[]): Phrase[] => {
  const columnNouns = uniquePhrases(metrics, ({ columnNoun }) => columnNoun)
  const pastTenseVerbs = uniquePhrases(
    metrics.filter(({ phrases }) => !columnNouns.has(phrases.columnNoun)),
    ({ pastTenseVerb }) => pastTenseVerb,
  )
  return metrics.map(metric =>
    capitalizePhrase(
      phraseOf(
        metric,
        columnNouns.has(metric.phrases.columnNoun)
          ? `columnNoun`
          : pastTenseVerbs.has(metric.phrases.pastTenseVerb)
            ? `pastTenseVerb`
            : `titleNoun`,
      ),
    ),
  )
}

/** A metric's phrase for Markdown, where its string is for other text. */
export const phraseOf = (
  { phrases }: Metric,
  name: keyof MetricPhrases,
): Phrase => phrases[name]

/** The phrases {@link selectPhrase} returns for exactly one of {@link metrics}. */
const uniquePhrases = (
  metrics: Metric[],
  selectPhrase: (phrases: MetricPhrases) => string,
): Set<string> => {
  const phraseCounts = new Map<string, number>()
  for (const { phrases } of metrics) {
    const phrase = selectPhrase(phrases)
    phraseCounts.set(phrase, (phraseCounts.get(phrase) ?? 0) + 1)
  }
  return new Set(
    [...phraseCounts]
      .filter(([, count]) => count === 1)
      .map(([phrase]) => phrase),
  )
}

export const metricCell = (value: number, metric: Metric): Cell =>
  numberCell(
    value,
    value => formatValue(value, metric),
    value => formatValueDelta(value, metric),
  )

/**
 * Formats a metric value for prose, where no column header names a count
 * metric's unit, so the unit noun follows the count.
 */
export const formatProseValue = (value: number, metric: Metric): Phrase =>
  metric.type === `count`
    ? formatProseCount(value, metric)
    : formatValue(value, metric)

/**
 * A diff's base and current values in prose, joined by an arrow. A count
 * states its unit once, after the current count.
 */
export const formatProseValueArrow = (
  base: number,
  current: number,
  metric: Metric,
): Phrase =>
  metric.type === `count`
    ? formatCountArrow(base, current, metric.proseUnit)
    : formatArrow(formatValue(base, metric), formatValue(current, metric))

/** The {@link formatChange} suffix, with a count's unit after its delta. */
export const formatProseChange = (
  base: number,
  current: number,
  metric: Metric,
): Phrase => {
  if (base === current) {
    return ``
  }
  const delta = current - base
  return phrasing` (${formatSigned(delta, ``)}${formatProseValueDelta(
    Math.abs(delta),
    metric,
  )}, ${formatPercentChange(base, current)})`
}

/** The delta-precision counterpart to {@link formatProseValue}. */
const formatProseValueDelta = (value: number, metric: Metric): Phrase =>
  metric.type === `count`
    ? formatProseCount(value, metric)
    : formatValueDelta(value, metric)

/** A count metric's unit in the singular. */
export const proseUnitOf = ({ proseUnit }: CountMetric): Phrase => proseUnit

/** A count followed by its unit. */
export const formatProseCount = (
  count: number,
  { proseUnit }: CountMetric,
): Phrase => formatCount(count, proseUnit)

/**
 * A count metric formats as a bare count, since the column header above the
 * cell already names the unit. Prose uses {@link formatProseValue} instead.
 */
export const formatValue = (value: number, metric: Metric): string => {
  switch (metric.type) {
    case `time`:
      return formatMilliseconds(value * metric.milliseconds)
    case `size`:
      return formatBytes(value * metric.bytes)
    case `count`:
      return formatCount(value)
  }
}

const formatValueDelta = (value: number, metric: Metric): string => {
  switch (metric.type) {
    case `time`:
      return formatMillisecondsDelta(value * metric.milliseconds)
    case `size`:
      return formatBytesDelta(value * metric.bytes)
    case `count`:
      return formatCount(value)
  }
}
