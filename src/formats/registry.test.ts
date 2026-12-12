import { expect, test } from 'vitest'
import { formats } from './registry.ts'

// A duplicate ID would overwrite the earlier format spec in the registry's map
// without a type error, and detection runs the format specs in list order.
test(`registered format specs have distinct IDs in sorted order`, () => {
  expect(formats).toStrictEqual([...new Set(formats)].sort())
})
