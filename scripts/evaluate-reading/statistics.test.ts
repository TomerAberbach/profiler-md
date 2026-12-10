import { expect, test } from 'vitest'
import { isSignificantChange, pairedRatio } from './statistics.ts'

test(`pairedRatio of a constant ratio is that ratio with no uncertainty`, () => {
  const interval = pairedRatio([
    { base: 1, current: 2 },
    { base: 5, current: 10 },
    { base: 3, current: 6 },
  ])!

  expect(interval.low).toBeCloseTo(2)
  expect(interval.ratio).toBeCloseTo(2)
  expect(interval.high).toBeCloseTo(2)
})

test(`pairedRatio's interval follows Student's t-distribution`, () => {
  // Logs of mean 0 and standard deviation 1 over 4 pairs, so the margin is
  // 3.182 ÷ √4.
  const log = Math.sqrt(3) / 2
  const pairs = [log, log, -log, -log].map(value => ({
    base: 1,
    current: Math.exp(value),
  }))

  const interval = pairedRatio(pairs)!

  expect(interval.ratio).toBeCloseTo(1)
  expect(Math.log(interval.high)).toBeCloseTo(3.182 / 2, 1)
  expect(Math.log(interval.low)).toBeCloseTo(-3.182 / 2, 1)
})

test(`pairedRatio of two pairs is undefined`, () => {
  const interval = pairedRatio([
    { base: 1, current: 2 },
    { base: 2, current: 4 },
  ])

  expect(interval).toBeUndefined()
})

test.each([
  { base: 4, current: 0, total: 4, isSignificant: true },
  { base: 4, current: 1, total: 4, isSignificant: false },
  { base: 60, current: 50, total: 62, isSignificant: true },
  { base: 60, current: 58, total: 62, isSignificant: false },
  { base: 4, current: 4, total: 4, isSignificant: false },
])(
  `isSignificantChange of $base to $current out of $total is $isSignificant`,
  ({ base, current, total, isSignificant }) => {
    const result = isSignificantChange(base, current, total)

    expect(result).toBe(isSignificant)
  },
)
