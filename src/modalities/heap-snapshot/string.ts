/** Formats a string's value on one line, cut to a length. */
export const formatStringValue = (value: string): string => {
  if (value.length > MAX_STRING_LENGTH) {
    value = `${value.slice(0, MAX_STRING_LENGTH - 1).replace(TRAILING_HIGH_SURROGATE, ``)}…`
  }
  return value.replaceAll(`\n`, String.raw`\n`)
}

const MAX_STRING_LENGTH = 50

/** The half left of a surrogate pair that a cut falls within. */
const TRAILING_HIGH_SURROGATE = /[\uD800-\uDBFF]$/u
