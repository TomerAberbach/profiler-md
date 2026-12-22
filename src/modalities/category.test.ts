import { describe, expect, test } from 'vitest'
import {
  categoryRankingTables,
  categorySubsectionTables,
  categoryTables,
} from '../testing.ts'
import {
  callStackProfileDiffToMd,
  callStackProfileToMd,
  makeAggregatedCallStackProfile,
  makeMixedProfile,
} from './call-stack-profile/testing.ts'
import { MICROSECONDS_METRIC } from './metrics.ts'

describe(`category subsections`, () => {
  test.each([
    { minCategoryShare: 0.02, expected: [`Ours`, `Third-party`] },
    { minCategoryShare: 0, expected: [`Ours`, `Third-party`, `Native`] },
  ])(
    `rank the categories accounting for at least $minCategoryShare of the self time, largest first`,
    ({ minCategoryShare, expected }) => {
      const profile = makeMixedProfile([60, 39, 1])

      const md = callStackProfileToMd(profile, { minCategoryShare })

      expect(
        Object.keys(categorySubsectionTables(md, `Self time`)),
      ).toStrictEqual(expected)
    },
  )

  test(`order the categories whose shares tie by name`, () => {
    const md = callStackProfileToMd(makeMixedProfile([10, 10, 10]))

    expect(
      Object.keys(categorySubsectionTables(md, `Self time`)),
    ).toStrictEqual([`Native`, `Ours`, `Third-party`])
  })

  test(`admit a category of a diff by its larger side`, () => {
    // The dependency's share drops from 39.0% to under 1%, so only its base
    // side meets the threshold.
    const md = callStackProfileDiffToMd(
      makeMixedProfile([60, 39, 1]),
      makeMixedProfile([100, 1, 1]),
    )

    expect(
      Object.keys(categoryRankingTables(md, `Self time`, `Improvements`)),
    ).toStrictEqual([`Third-party`])
  })

  test(`omit a category of a diff below the threshold on both sides`, () => {
    // The dependency's two functions swap which one runs, so it accounts for
    // 0.7% of each side while its functions' larger shares add up to more
    // than the threshold.
    const churning = (firstSamples: number, secondSamples: number) =>
      makeAggregatedCallStackProfile(
        [MICROSECONDS_METRIC],
        [
          {
            name: `ourFunc`,
            url: `file:///project/src/a.ts`,
            selfCount: 994,
            selfValues: [9940],
          },
          {
            name: `libFirst`,
            url: `file:///project/node_modules/lib/first.js`,
            selfCount: firstSamples,
            selfValues: [firstSamples * 10],
            callStack: [1, 0],
          },
          {
            name: `libSecond`,
            url: `file:///project/node_modules/lib/second.js`,
            selfCount: secondSamples,
            selfValues: [secondSamples * 10],
            callStack: [2, 0],
          },
        ],
        { format: `v8-cpu-profile`, origin: `node` },
      )

    const md = callStackProfileDiffToMd(churning(6, 1), churning(1, 6))

    expect(categoryRankingTables(md, `Self time`, `Regressions`)).toStrictEqual(
      {},
    )
  })
})

test(`sorts a diff's categories by their larger side's share`, () => {
  const base = makeMixedProfile([10, 90, 0])
  const current = makeMixedProfile([30, 10, 0])

  const md = callStackProfileDiffToMd(base, current)

  expect(categoryTables(md)).toStrictEqual([
    [
      {
        Category: `Third-party`,
        Change: `-88.9%`,
        Delta: `-0.80ms`,
        '%': `90.0% → 25.0%`,
        Time: `0.9ms → 0.1ms`,
        Samples: `90 → 10`,
      },
      {
        Category: `Ours`,
        Change: `+200.0%`,
        Delta: `+0.20ms`,
        '%': `10.0% → 75.0%`,
        Time: `0.1ms → 0.3ms`,
        Samples: `10 → 30`,
      },
    ],
  ])
})
