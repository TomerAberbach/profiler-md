import { expect, test } from 'vitest'
import { lastIndexWhere } from './array.ts'

test.each([
  { items: [], expected: -1 },
  { items: [5], expected: -1 },
  { items: [1], expected: 0 },
  { items: [1, 2, 5], expected: 1 },
  { items: [1, 2, 3, 4], expected: 3 },
])(
  `lastIndexWhere returns the last index of $items below 5`,
  ({ items, expected }) => {
    expect(lastIndexWhere(items, item => item < 5)).toBe(expected)
  },
)
