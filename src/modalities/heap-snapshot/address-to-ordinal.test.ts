import { expect, test } from 'vitest'
import { AddressToOrdinal } from './address-to-ordinal.ts'

test(`returns the ordinal last set for an address, and -1 for any other`, () => {
  const addressToOrdinal = new AddressToOrdinal()

  addressToOrdinal.set(0x7f_00_00_00_00_10, 1)
  addressToOrdinal.set(0x7f_00_00_00_00_20, 2)
  addressToOrdinal.set(0x7f_00_00_00_00_10, 3)

  expect(addressToOrdinal.get(0x7f_00_00_00_00_10)).toBe(3)
  expect(addressToOrdinal.get(0x7f_00_00_00_00_20)).toBe(2)
  expect(addressToOrdinal.get(0x7f_00_00_00_00_30)).toBe(-1)
  expect(addressToOrdinal.get(Number.NaN)).toBe(-1)
})
