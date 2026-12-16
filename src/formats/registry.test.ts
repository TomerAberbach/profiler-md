import { expect, test } from 'vitest'
import { formats } from './registry.ts'

// A duplicate ID would overwrite the earlier format spec in the registry's map
// without a type error.
test(`formats are distinct IDs in sorted order`, () => {
  expect(formats).toStrictEqual([...new Set(formats)].sort())
})
