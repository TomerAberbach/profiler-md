import { fc, test } from '@fast-check/vitest'
import { describe, expect } from 'vitest'
import { HASH_SEED, HashInterner, mixHash } from './intern.ts'

describe(`mixHash`, () => {
  const hash = (values: number[]) =>
    values.reduce((hash, value) => mixHash(hash, value), HASH_SEED) >>> 0

  test(`accumulates the same value for the same sequence`, () => {
    expect(hash([1, 2, 3])).toBe(hash([1, 2, 3]))
  })

  test(`distinguishes order and content`, () => {
    expect(hash([1, 2])).not.toBe(hash([2, 1]))
    expect(hash([1, 2])).not.toBe(hash([1, 3]))
    expect(hash([1, 2])).not.toBe(hash([1, 2, 0]))
  })

  test(`is a 32-bit integer`, () => {
    const value = mixHash(mixHash(HASH_SEED, -1), 0xff_ff_ff_ff)

    expect(value).toBeGreaterThanOrEqual(-0x80_00_00_00)
    expect(value).toBeLessThanOrEqual(0x7f_ff_ff_ff)
    expect(Number.isSafeInteger(value)).toBe(true)
  })
})

test(`interns keys that hash alike separately, and each distinct key once`, () => {
  const interner = new HashInterner<string, { key: string }>(
    () => 0,
    (item, key) => item.key === key,
  )
  const intern = (key: string) => interner.intern(key, () => ({ key }))

  const indices = [`a`, `b`, `a`, ``, ``].map(intern)

  expect(indices).toStrictEqual([0, 1, 0, 2, 2])
  expect(interner.items).toStrictEqual([
    { key: `a` },
    { key: `b` },
    { key: `` },
  ])
})

// Keys drawn from a small value space with bounded length so structurally
// equal keys recur within a sequence, exercising dedup and collision lookups.
const keysArb = fc.array(fc.array(fc.nat({ max: 3 }), { maxLength: 4 }), {
  maxLength: 64,
})

// A hash with a tunable bucket count: a modulus of 1 funnels every key into one
// bucket (all collisions), while a larger one spreads them out. The interner's
// result must be identical across the whole range.
const hashArb = fc
  .integer({ min: 1, max: 8 })
  .map(
    buckets => (key: number[]) =>
      key.reduce((sum, value) => sum + value, 0) % buckets,
  )

const arraysEqual = (left: number[], right: number[]) =>
  left.length === right.length && left.every((value, i) => value === right[i])

test.prop([keysArb, hashArb])(
  `interns each key to its first-occurrence index regardless of hashing`,
  (keys, hash) => {
    const interner = new HashInterner<number[], { key: number[] }>(
      hash,
      (item, key) => arraysEqual(item.key, key),
    )
    let creates = 0

    const indices = keys.map(key =>
      interner.intern(key, () => {
        creates++
        return { key }
      }),
    )

    const distinct = [...new Set(keys.map(key => JSON.stringify(key)))]
    expect(indices).toStrictEqual(
      keys.map(key => distinct.indexOf(JSON.stringify(key))),
    )
    expect(interner.items).toStrictEqual(
      distinct.map(serialized => ({ key: JSON.parse(serialized) as number[] })),
    )
    expect(creates).toBe(distinct.length)
  },
)

test.prop([keysArb, hashArb])(
  `re-interning the same keys returns the same indices and adds no items`,
  (keys, hash) => {
    const interner = new HashInterner<number[], { key: number[] }>(
      hash,
      (item, key) => arraysEqual(item.key, key),
    )
    const intern = (key: number[]) => interner.intern(key, () => ({ key }))
    const firstPass = keys.map(intern)
    const itemsAfterFirstPass = [...interner.items]

    const secondPass = keys.map(intern)

    expect(secondPass).toStrictEqual(firstPass)
    expect(interner.items).toStrictEqual(itemsAfterFirstPass)
  },
)
