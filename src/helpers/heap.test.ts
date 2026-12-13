import { fc, test } from '@fast-check/vitest'
import { expect } from 'vitest'
import { selectTopN } from './heap.ts'

test.prop([fc.array(fc.nat()), fc.nat(), fc.func(fc.integer())], {
  numRuns: 500,
})(
  `selectTopN is equivalent to sorting and then selecting the top N`,
  (values, topN, select) => {
    const expectedTopN = values
      .toSorted((left, right) => select(right) - select(left) || left - right)
      .slice(0, topN)

    const actualTopN = selectTopN(
      values,
      topN,
      select,
      (left, right) => left - right,
    )

    expect(actualTopN).toStrictEqual(expectedTopN)
  },
)

test.each([
  { scenario: `some values`, topN: 2, expected: [`b1`, `a`] },
  { scenario: `every value`, topN: 4, expected: [`b1`, `a`, `c`, `b2`] },
])(
  `selectTopN keeps the order of values that compare equal when selecting $scenario`,
  ({ topN, expected }) => {
    const values = [`b1`, `a`, `c`, `b2`]

    const selected = selectTopN(
      values,
      topN,
      () => 0,
      () => 0,
    )

    expect(selected).toStrictEqual(expected)
  },
)
