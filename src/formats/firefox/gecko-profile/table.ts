import { isArray, isNumber, isRecord, object } from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'

/**
 * A table of rows. The position of a column differs between versions, and a row
 * ends at its last column that has a value.
 */
export const isGeckoTable = object({
  /** Each column's index in a row. */
  schema: isRecord,

  data: isArray,
})

export type GeckoTable = Decoded<typeof isGeckoTable>

/**
 * Returns a column's value in each row, `null` where the row has none or is not
 * a row.
 *
 * Returns `undefined` for a column the table lacks.
 */
export const readColumn = (
  { schema, data }: GeckoTable,
  name: string,
): unknown[] | undefined => {
  const index = schema[name]
  return isNumber(index)
    ? data.map(row => (isArray(row) ? (row[index] ?? null) : null))
    : undefined
}
