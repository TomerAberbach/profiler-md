import { isArray, isNumber } from '../../helpers/decode.ts'

/** Whether a value is the index of a row of a table of {@link length} rows. */
export const isIndex = (value: unknown, length: number): value is number =>
  isNumber(value) && Number.isSafeInteger(value) && value >= 0 && value < length

/**
 * A row's flags, or every flag in a table from before its column existed, whose
 * columns have `null` or -1 for a missing value.
 */
export const flagsAt = (flags: unknown, row: number): number => {
  const value = isArray(flags) ? flags[row] : undefined
  return isNumber(value) ? value : ~0
}

/** A row's index into another table, where it has one. */
export const indexAt = (
  column: unknown,
  row: number | undefined,
): number | undefined => {
  const value = isArray(column) && row !== undefined ? column[row] : undefined
  return isNumber(value) && value >= 0 ? value : undefined
}

/** A row's 1-based line or column number, where it has one. */
export const positionAt = (
  column: unknown,
  row: number | undefined,
): number | undefined => {
  const value = indexAt(column, row)
  return value === 0 ? undefined : value
}
