import { fc, test } from '@fast-check/vitest'
import { expect } from 'vitest'
import {
  compareLargestFirst,
  compareStrings,
  roundSum,
  subtractSums,
} from './compare.ts'

test.prop([fc.array(fc.string({ unit: `binary` }))])(
  `compareStrings is equivalent to the default sort order`,
  strings => {
    expect(strings.toSorted(compareStrings)).toStrictEqual(strings.toSorted())
  },
)

test(`compareLargestFirst sorts the largest number first`, () => {
  expect([1, 3, -2, 2].toSorted(compareLargestFirst)).toStrictEqual([
    3, 2, 1, -2,
  ])
})

test(`compareLargestFirst ties sums of the same numbers added in different orders`, () => {
  const sum = 0.1 + 0.2 + 0.3
  const reorderedSum = 0.3 + 0.2 + 0.1

  expect(sum).not.toBe(reorderedSum)
  expect(compareLargestFirst(sum, reorderedSum)).toBe(0)
})

test.each([
  { left: 0.1 + 0.2 + 0.3, right: 0.3 + 0.2 + 0.1, expected: 0 },
  { left: 0, right: 0, expected: 0 },
  { left: 5, right: 3, expected: 2 },
  { left: 3, right: 5, expected: -2 },
  { left: 2 ** -30, right: 0, expected: 2 ** -30 },
  { left: 2 ** 39 + 1, right: 2 ** 39, expected: 1 },
])(`subtractSums($left, $right) is $expected`, ({ left, right, expected }) => {
  expect(subtractSums(left, right)).toBe(expected)
})

test(`subtractSums returns one difference for sums added in different orders`, () => {
  const sum = 0.1 + 0.2 + 0.3
  const reorderedSum = 0.3 + 0.2 + 0.1

  expect(sum - 0.5).not.toBe(reorderedSum - 0.5)
  expect(subtractSums(sum, 0.5)).toBe(subtractSums(reorderedSum, 0.5))
})

test.prop([fc.integer({ min: -(2 ** 40), max: 2 ** 40 })])(
  `roundSum keeps an integer of at most 40 bits`,
  integer => {
    expect(roundSum(integer)).toBe(integer)
  },
)

test.each([Infinity, -Infinity, Number.MAX_VALUE, NaN])(
  `roundSum keeps %d, which is too large to scale`,
  value => {
    expect(roundSum(value)).toBe(value)
  },
)
