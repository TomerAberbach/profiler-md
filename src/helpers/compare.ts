/** Compares by UTF-16 code unit, so the order is the same in every locale. */
export const compareStrings = (left: string, right: string): number => {
  if (left === right) {
    return 0
  }
  return left < right ? -1 : 1
}

/**
 * Compares by UTF-16 code unit, except that a run of digits compares by its
 * value, so `f9` is before `f10`.
 */
export const compareNumbered = (left: string, right: string): number => {
  const length = Math.min(left.length, right.length)
  let start = 0
  while (
    start < length &&
    left.codePointAt(start) === right.codePointAt(start)
  ) {
    start++
  }
  // The strings can first differ in the middle of a run of digits.
  while (start > 0 && isDigitAt(left, start - 1)) {
    start--
  }
  return (
    compareDigits(digitsFrom(left, start), digitsFrom(right, start)) ||
    compareStrings(left, right)
  )
}

const isDigitAt = (string: string, index: number): boolean => {
  const codePoint = string.codePointAt(index)
  return codePoint !== undefined && codePoint >= 0x30 && codePoint <= 0x39
}

const digitsFrom = (string: string, start: number): string => {
  let end = start
  while (isDigitAt(string, end)) {
    end++
  }
  return string.slice(start, end)
}

/**
 * Compares without converting to numbers, which cannot hold every digit.
 * Returns 0 when either has no digits.
 */
const compareDigits = (left: string, right: string): number => {
  if (left === `` || right === ``) {
    return 0
  }
  const leftDigits = left.replace(LEADING_ZEROS, ``)
  const rightDigits = right.replace(LEADING_ZEROS, ``)
  return (
    leftDigits.length - rightDigits.length ||
    compareStrings(leftDigits, rightDigits)
  )
}

const LEADING_ZEROS = /^0+/u

/** Compares numbers, largest first, as {@link roundSum} rounds them. */
export const compareLargestFirst = (left: number, right: number): number =>
  roundSum(right) - roundSum(left)

/**
 * Subtracts {@link right} from {@link left}, rounded to 40 significant bits of
 * the larger one, so the result is the same for sums of the same numbers added
 * in different orders. The difference of integers below 2^40 keeps its value.
 */
export const subtractSums = (left: number, right: number): number => {
  const difference = left - right
  // Adding a number 2^12 times the larger one rounds the difference to the 53
  // significant bits of that number.
  const scale = Math.max(Math.abs(left), Math.abs(right)) * 2 ** 12
  return Number.isFinite(scale) ? difference + scale - scale : difference
}

/**
 * Rounds to 40 significant bits, so sums of the same numbers added in different
 * orders are equal. An integer below 2^40 keeps its value.
 *
 * This is Veltkamp's splitting, see
 * https://en.wikipedia.org/wiki/2Sum#Related_algorithms.
 */
export const roundSum = (sum: number): number => {
  const scaled = sum * SPLITTER
  return Number.isFinite(scaled) ? scaled - (scaled - sum) : sum
}

/** Drops 13 of a double's 53 significant bits. */
const SPLITTER = 2 ** 13 + 1
