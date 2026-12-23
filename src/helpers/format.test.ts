import { expect, test } from 'vitest'
import {
  formatBytes,
  formatBytesDelta,
  formatCount,
  formatCountArrow,
  formatDecimal,
  formatMicroseconds,
  formatMilliseconds,
  formatMillisecondsDelta,
  formatPercent,
  indefiniteArticleOf,
} from './format.ts'

test.each([
  [0, `0ms`],
  [0.00001, `<0.1µs`],
  [0.0004, `0.4µs`],
  [0.028, `28.0µs`],
  [0.049, `49.0µs`],
  [0.05, `0.1ms`],
  [0.09, `0.1ms`],
  [0.55, `0.6ms`],
  [1.4, `1.4ms`],
  [1500, `1.50s`],
  [1239, `1.24s`],
  [9599.999999999982, `9.60s`],
  [3698, `3.70s`],
  [15_749.9, `15.75s`],
  [1999.6, `2.00s`],
  [61_999, `1m 2.00s`],
  [Infinity, `∞`],
])(`formatMilliseconds formats %f as %s`, (milliseconds, expected) => {
  expect(formatMilliseconds(milliseconds)).toBe(expected)
})

test.each([
  [0, `0.0µs`],
  [0.01, `<0.1µs`],
  [28, `28.0µs`],
  [1000, `1.0ms`],
])(`formatMicroseconds formats %f as %s`, (microseconds, expected) => {
  expect(formatMicroseconds(microseconds)).toBe(expected)
})

test.each([
  [0, `0ms`],
  [0.000001, `<0.01µs`],
  [0.00001, `0.01µs`],
  [0.0004, `0.40µs`],
  [0.004, `4.00µs`],
  [0.005, `5.00µs`],
  [0.025, `25.00µs`],
  [0.0499, `49.90µs`],
  [0.05, `0.05ms`],
  [0.09, `0.09ms`],
  [0.55, `0.55ms`],
  [1.4, `1.40ms`],
  [1560, `1.560s`],
  [1559.9999999999998, `1.560s`],
  [Infinity, `∞`],
])(`formatMillisecondsDelta formats %f as %s`, (milliseconds, expected) => {
  expect(formatMillisecondsDelta(milliseconds)).toBe(expected)
})

test.each([
  [0, `0\u{A0}B`, `0\u{A0}B`],
  [42, `42\u{A0}B`, `42\u{A0}B`],
  [1337, `1.31\u{A0}KiB`, `1.305\u{A0}KiB`],
  [1999, `1.95\u{A0}KiB`, `1.952\u{A0}KiB`],
  [133_712, `131\u{A0}KiB`, `130.578\u{A0}KiB`],
  [Infinity, `∞`, `∞`],
])(
  `formatBytes and formatBytesDelta format %d as %s and %s`,
  (bytes, expected, expectedDelta) => {
    expect(formatBytes(bytes)).toBe(expected)
    expect(formatBytesDelta(bytes)).toBe(expectedDelta)
  },
)

test.each([
  [0, `0.0%`],
  [0.0004, `<0.1%`],
  [0.00049, `<0.1%`],
  [0.0006, `0.1%`],
  [0.001, `0.1%`],
  [0.123, `12.3%`],
  [1, `100.0%`],
])(`formatPercent formats %f as %s`, (fraction, expected) => {
  expect(formatPercent(fraction)).toBe(expected)
})

test.each([
  [`7.58s`, `a`],
  [`8.35s`, `an`],
  [`11.00s`, `an`],
  [`18.2ms`, `an`],
  [`1.80s`, `a`],
  [`110.0ms`, `a`],
  [`180.0ms`, `a`],
  [`800.0ms`, `an`],
  [`0.8ms`, `a`],
])(`indefiniteArticleOf %s is %s`, (formattedNumber, expected) => {
  expect(indefiniteArticleOf(formattedNumber)).toBe(expected)
})

test.each([
  { name: `formatMilliseconds`, format: formatMilliseconds, expected: `0.2ms` },
  {
    name: `formatDecimal`,
    format: (value: number) => formatDecimal(value, 1),
    expected: `0.1`,
  },
])(
  `$name formats sums of the same numbers added in different orders alike`,
  ({ format, expected }) => {
    const justBelowHalfway = 0.01 + 0.01 + 0.13
    const justAboveHalfway = 0.13 + 0.01 + 0.01

    const formatted = [justBelowHalfway, justAboveHalfway].map(format)

    expect(formatted).toStrictEqual([expected, expected])
  },
)

test.each([
  [1_234_567_890_123_457, `1,234,567,890,123,457`],
  [1_234_567_890_123.5, `1,234,567,890,123.5`],
  [2 ** 64, `18,446,744,073,709,552,000`],
])(`formatCount shows every digit of %f`, (count, expected) => {
  expect(formatCount(count)).toBe(expected)
})

test.each([
  [0.0004, `<0.001`],
  [-0.0004, `>-0.001`],
  [0.0005, `0.001`],
  [0, `0`],
])(`formatCount tells %f from an absent count`, (count, expected) => {
  expect(formatCount(count)).toBe(expected)
})

test(`formatCount and formatCountArrow state sums of the same numbers added in different orders alike`, () => {
  const justBelowOne = 0.7 + 0.2 + 0.1
  const one = 0.1 + 0.2 + 0.7

  expect(justBelowOne).not.toBe(one)
  expect(formatCount(justBelowOne, `sample`)).toBe(`1 sample`)
  expect(formatCount(one, `sample`)).toBe(`1 sample`)
  expect(formatCountArrow(justBelowOne, one, `sample`)).toBe(`1 sample`)
})
