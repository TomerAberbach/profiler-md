import plur from 'plur'
import prettyBytes from 'pretty-bytes'
import type { Options as PrettyBytesOptions } from 'pretty-bytes'
import prettyMilliseconds from 'pretty-ms'

export const formatCount = (
  count: number,
  unit?: string,
  plural?: string,
): string => {
  const rounded = roundCount(count)
  const formatted = formatRoundedCount(rounded)
  return unit
    ? `${formatted} ${plural === undefined ? plur(unit, rounded) : plur(unit, plural, rounded)}`
    : formatted
}

const formatRoundedCount = (rounded: number): string => {
  // A nonzero count that formats as `0` would read as absent.
  if (rounded !== 0 && Math.abs(rounded) < COUNT_RESOLUTION) {
    return rounded > 0 ? `<0.001` : `>-0.001`
  }
  return (countFormatter ??= new Intl.NumberFormat(`en-US`)).format(rounded)
}

/** The smallest count {@link formatCount} states as more than `<0.001`. */
const COUNT_RESOLUTION = 0.0005

let countFormatter: Intl.NumberFormat | undefined

/**
 * A base and a current count joined by an arrow, with {@link unit} stated once
 * after the current count, or the count alone when they are equal.
 */
export const formatCountArrow = (
  base: number,
  current: number,
  unit: string,
  plural?: string,
): string =>
  roundCount(base) === roundCount(current)
    ? formatCount(current, unit, plural)
    : `${formatCount(base)} → ${formatCount(current, unit, plural)}`

/**
 * Rounds like {@link roundSumDigits}, but keeps every digit before the decimal
 * point and the three after it that {@link formatCount} shows.
 */
const roundCount = (count: number): number => {
  if (
    Number.isSafeInteger(count) ||
    Math.abs(count) > Number.MAX_SAFE_INTEGER
  ) {
    return count
  }
  const integerDigits = Math.trunc(Math.abs(count)).toString().length
  return Number(count.toPrecision(Math.max(12, integerDigits + 3)))
}

export const formatMicroseconds = (microseconds: number): string =>
  formatMicrosecondsToDigits(roundSumDigits(microseconds), 1)

export const formatMilliseconds = (milliseconds: number): string =>
  formatMillisecondsToDigits(roundSumDigits(milliseconds), 1)

/**
 * Formats a delta magnitude with one more decimal digit than
 * {@link formatMilliseconds}. Deltas are smaller than the endpoints they
 * relate, so they warrant finer resolution, and the differing precision
 * signals that endpoints and delta are rounded independently and may not sum
 * exactly.
 */
export const formatMillisecondsDelta = (milliseconds: number): string =>
  formatMillisecondsToDigits(roundSumDigits(milliseconds), 2)

const formatMicrosecondsToDigits = (
  microseconds: number,
  decimalDigits: number,
): string => {
  if (microseconds < 0) {
    return `-${formatMicrosecondsToDigits(-microseconds, decimalDigits)}`
  }
  if (microseconds >= 1000) {
    return formatMillisecondsToDigits(microseconds / 1000, decimalDigits)
  }
  const formatted = `${microseconds.toFixed(decimalDigits)}µs`
  // A nonzero time that rounds to zero would read as absent, so clamp it to
  // the display resolution instead.
  return microseconds > 0 && formatted === `${(0).toFixed(decimalDigits)}µs`
    ? `<${10 ** -decimalDigits}µs`
    : formatted
}

const formatMillisecondsToDigits = (
  milliseconds: number,
  decimalDigits: number,
): string => {
  // Values can sum to Infinity, which pretty-ms rejects.
  if (!Number.isFinite(milliseconds)) {
    return formatCount(milliseconds)
  }
  return milliseconds !== 0 && Math.abs(milliseconds) < MIN_MILLISECONDS
    ? formatMicrosecondsToDigits(milliseconds * 1000, decimalDigits)
    : prettyMilliseconds(
        roundToSecondsDigits(milliseconds, decimalDigits + 1),
        {
          secondsDecimalDigits: decimalDigits + 1,
          millisecondsDecimalDigits: decimalDigits,
          keepDecimalsOnWholeSeconds: true,
          unitCount: 2,
        },
      )
}

/**
 * The shortest nonzero time shown in milliseconds rather than microseconds.
 *
 * A shorter one is under half of {@link formatMilliseconds}' 0.1ms resolution.
 * {@link formatMillisecondsDelta} switches units at the same time despite its
 * finer resolution, so a delta between two endpoints in microseconds is in
 * microseconds too, unless their signs differ.
 */
const MIN_MILLISECONDS = 0.05

/** Rounds a time to its displayed seconds digits, which pretty-ms truncates. */
const roundToSecondsDigits = (
  milliseconds: number,
  secondsDecimalDigits: number,
): number => {
  if (Math.abs(milliseconds) < 1000) {
    return milliseconds
  }
  const step = 10 ** (3 - secondsDecimalDigits)
  return Math.round(milliseconds / step) * step
}

export const formatBytes = (bytes: number): string =>
  formatBytesWith(bytes, prettyBytesOptions)

/**
 * Formats a delta magnitude exactly at the unit pretty-bytes picks for it,
 * rather than at {@link formatBytes}' three significant digits. Deltas are
 * smaller than the endpoints they relate, so they warrant finer resolution,
 * and the differing precision signals that endpoints and delta are rounded
 * independently and may not sum exactly.
 */
export const formatBytesDelta = (bytes: number): string =>
  formatBytesWith(bytes, { ...prettyBytesOptions, maximumFractionDigits: 3 })

const formatBytesWith = (bytes: number, options: PrettyBytesOptions): string =>
  // Values can sum to Infinity, which pretty-bytes rejects.
  Number.isFinite(bytes)
    ? prettyBytes(roundSumDigits(bytes), options)
    : formatCount(bytes)

const prettyBytesOptions: PrettyBytesOptions = {
  nonBreakingSpace: true,
  binary: true,
  // Counts are grouped in en-US, so a size in the same row must be too.
  locale: `en-US`,
}

/** The smallest fraction {@link formatPercent} states as more than `<0.1%`. */
export const PERCENT_RESOLUTION = 0.0005

export const formatPercent = (fraction: number): string => {
  if (fraction < 0) {
    const magnitude = formatPercent(-fraction)
    return magnitude.startsWith(`<`)
      ? `>-${magnitude.slice(1)}`
      : `-${magnitude}`
  }
  const formatted = `${formatDecimal(fraction * 100, 1)}%`
  // A nonzero value that rounds to `0.0%` would read as absent, so clamp it to
  // the display resolution instead.
  return fraction > 0 && formatted === `0.0%` ? `<0.1%` : formatted
}

export const formatDecimal = (value: number, decimalDigits: number): string =>
  roundSumDigits(value).toFixed(decimalDigits)

/**
 * Rounds to 12 significant decimal digits, so sums of the same numbers added in
 * different orders format alike where one is just below a halfway point.
 *
 * Rounding to fewer bits instead would move a value that is on a halfway point,
 * such as 0.65, below it.
 */
const roundSumDigits = (sum: number): number => Number(sum.toPrecision(12))

export const formatArrow = (left: string, right: string): string =>
  left === right ? left : `${left} → ${right}`

/** The article before a number in prose, e.g. "a 7.58s recording". */
export const indefiniteArticleOf = (formattedNumber: string): `a` | `an` =>
  STARTS_WITH_VOWEL_SOUND.test(formattedNumber) ? `an` : `a`

/** Eight, eleven, eighteen, and the eighties and eight hundreds. */
const STARTS_WITH_VOWEL_SOUND = /^(?:8|1[18](?!\d))/u

export const formatConjunction = (strings: Iterable<string>): string =>
  conjunctionFormat().format(strings)

/** The strings and the separators {@link formatConjunction} joins them with. */
export const conjunctionParts = (
  strings: Iterable<string>,
): { type: `element` | `literal`; value: string }[] =>
  conjunctionFormat().formatToParts(strings)

const conjunctionFormat = (): Intl.ListFormat =>
  (conjunctionFormatter ??= new Intl.ListFormat(`en`, {
    style: `long`,
    type: `conjunction`,
  }))

let conjunctionFormatter: Intl.ListFormat | undefined

/**
 * {@link string} with each run of whitespace as one space, so a message that
 * states it stays on its line.
 */
export const toOneLine = (string: string): string =>
  string.replaceAll(/\s+/gu, ` `).trim()

export const capitalizeFirst = (string: string): string =>
  string.length === 0 ? string : string[0]!.toUpperCase() + string.slice(1)

export const uncapitalizeFirst = (string: string): string =>
  string.length === 0 ? string : string[0]!.toLowerCase() + string.slice(1)
