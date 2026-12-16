import { expect, test } from 'vitest'
import { AddressMap } from './address-map.ts'

test(`get returns the value of the range containing the address`, () => {
  const map = new AddressMap<string>()
  map.set(100, 10, `a`)
  map.set(110, 5, `b`)

  const values = [99, 100, 109, 110, 114, 115].map(address => map.get(address))

  expect(values).toStrictEqual([undefined, `a`, `a`, `b`, `b`, undefined])
})

test(`set removes every range it overlaps`, () => {
  const map = new AddressMap<string>()
  map.set(100, 10, `a`)
  map.set(110, 10, `b`)
  map.set(120, 10, `c`)
  map.set(130, 10, `d`)

  map.set(115, 10, `new`)

  expect(
    [105, 112, 115, 124, 127, 130].map(address => map.get(address)),
  ).toStrictEqual([`a`, undefined, `new`, `new`, undefined, `d`])
})

test(`set ignores an empty range`, () => {
  const map = new AddressMap<string>()
  map.set(100, 10, `a`)

  map.set(105, 0, `empty`)

  expect(map.get(105)).toBe(`a`)
})

test(`move moves a range with its value`, () => {
  const map = new AddressMap<string>()
  map.set(100, 10, `a`)

  map.move(100, 200)

  expect([105, 205, 210].map(address => map.get(address))).toStrictEqual([
    undefined,
    `a`,
    undefined,
  ])
})

test(`move ignores an address no range starts at`, () => {
  const map = new AddressMap<string>()
  map.set(100, 10, `a`)

  map.move(105, 200)

  expect([105, 200].map(address => map.get(address))).toStrictEqual([
    `a`,
    undefined,
  ])
})

test(`holds thousands of ranges added in no order`, () => {
  const map = new AddressMap<number>()
  // 7919 is coprime with 5000, so this visits every index once.
  const starts = Array.from(
    { length: 5000 },
    (_, i) => ((i * 7919) % 5000) * 10,
  )
  for (const start of starts) {
    map.set(start, 10, start)
  }

  map.set(10_000, 20_000, -1)

  expect(starts.map(start => map.get(start + 9))).toStrictEqual(
    starts.map(start => (start >= 10_000 && start < 30_000 ? -1 : start)),
  )
})
