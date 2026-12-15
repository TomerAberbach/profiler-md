import { expect, test } from 'vitest'
import { formats } from './registry.ts'

// A duplicate ID would overwrite the earlier format spec in the registry's map
// without a type error, and detection tries the format specs in list order
// wherever no spec states that other formats match its inputs.
test(`registered format specs have distinct IDs in sorted order`, () => {
  expect(formats).toStrictEqual([...new Set(formats)].sort())
})
