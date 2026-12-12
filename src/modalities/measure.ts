import {
  formatArrow,
  formatBytes,
  formatBytesDelta,
  formatCount,
  formatCountArrow,
  formatMilliseconds,
  formatMillisecondsDelta,
} from '../helpers/format.ts'
import { capitalizePhrase, inlineCode, phrasing } from '../helpers/markdown.ts'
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
): Phrase => {
  // A metric named by the profiler has its name as its nouns and within its
  // verb phrase.
  const phrase = phrases[name]
  const noun = phrases.proseNoun
  if (isPlainName(noun)) {
    return phrase
  }
  const index = phrase.indexOf(noun)
  return index === -1
    ? codeUnlessPlain(phrase)
    : phrasing`${phrase.slice(0, index)}${inlineCode(noun)}${phrase.slice(index + noun.length)}`
}

const codeUnlessPlain = (name: string): Phrase =>
  isPlainName(name) ? name : [inlineCode(name)]

/**
 * Whether prose can state a name a profiler chose as text. A Markdown renderer
 * can turn other names into links, mentions, or formatting.
 */
const isPlainName = (name: string): boolean =>
  PLAIN_NAME.test(name) && !LINKED_REFERENCE.test(name)

const PLAIN_NAME = /^(?:[\p{L}\p{N}](?:[\p{L}\p{N} _-]*[\p{L}\p{N}])?)?$/u

/** GitHub links a commit hash and an issue key. */
const LINKED_REFERENCE = /\b(?:[\da-f]{7,}|GH-\d+)\b/iu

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
    ? formatProseCountArrow(base, current, metric)
    : formatArrow(formatValue(base, metric), formatValue(current, metric))

/**
 * A diff's base and current values in prose with the change between them, or a
 * single input's value.
 */
export const formatProseSides = (
  type: `single` | `diff`,
  base: number,
  current: number,
  metric: Metric,
): Phrase =>
  type === `single`
    ? formatProseValue(current, metric)
    : phrasing`${formatProseValueArrow(base, current, metric)}${formatProseChange(base, current, metric)}`

/** The {@link formatChange} suffix, with a count's unit after its delta. */
const formatProseChange = (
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

const formatProseCountArrow = (
  base: number,
  current: number,
  metric: CountMetric,
): Phrase => {
  const unit = proseUnitOf(metric)
  return typeof unit === `string`
    ? formatCountArrow(base, current, unit)
    : phrasing`${formatArrow(formatCount(base), formatCount(current))} ${unit}`
}

/** A count metric's unit in the singular. */
export const proseUnitOf = ({ proseUnit }: CountMetric): Phrase =>
  codeUnlessPlain(proseUnit)

/** A count followed by its unit. */
export const formatProseCount = (
  count: number,
  metric: CountMetric,
): Phrase => {
  const unit = proseUnitOf(metric)
  return typeof unit === `string`
    ? formatCount(count, unit)
    : phrasing`${formatCount(count)} ${unit}`
}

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
