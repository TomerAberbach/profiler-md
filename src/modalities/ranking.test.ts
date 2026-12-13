import { describe, expect, test } from 'vitest'
import type { ProfileToMdOptions } from '../options.ts'
import {
  callersTables,
  categoryRankingTables,
  categorySubsectionTables,
  diffRankingTable,
  openingParagraphs,
  rankingTable,
  rankingTables,
} from '../testing.ts'
import {
  callStackProfileDiffToMd,
  callStackProfileToMd,
  makeAggregatedCallStackProfile,
  makeMixedProfile,
  selfTimeTables,
} from './call-stack-profile/testing.ts'
import type { Metric } from './metric.ts'
import { MICROSECONDS_METRIC, parseMetric } from './metrics.ts'

describe(`a ranking`, () => {
  test(`splits a ranking into a subsection per qualifying category`, () => {
    const md = callStackProfileToMd(makeMixedProfile([60, 39, 1]), {
      minCategoryShare: 0.02,
    })

    expect(rankingTable(md, `Self time`)).toStrictEqual([
      {
        '%': `60.0%`,
        Time: `0.6ms`,
        Samples: `60`,
        Function: `ourFunc`,
        Location: `./src/a.ts`,
      },
      {
        '%': `39.0%`,
        Time: `0.4ms`,
        Samples: `39`,
        Function: `libFunc`,
        Location: `./node_modules/lib/index.js`,
      },
      {
        '%': `1.0%`,
        Time: `10.0µs`,
        Samples: `1`,
        Function: `nativeCall`,
        Location: `<unknown>`,
      },
    ])
    expect(categorySubsectionTables(md, `Self time`)).toStrictEqual({
      Ours: [
        {
          '%': `60.0%`,
          Time: `0.6ms`,
          Samples: `60`,
          Function: `ourFunc`,
          Location: `./src/a.ts`,
        },
      ],
      'Third-party': [
        {
          '%': `39.0%`,
          Time: `0.4ms`,
          Samples: `39`,
          Function: `libFunc`,
          Location: `./node_modules/lib/index.js`,
        },
      ],
    })
  })

  test(`shows entries that all fall in one category only under that category`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `ourFunc`,
          url: `file:///project/src/a.ts`,
          selfCount: 100,
          selfValues: [1000],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(rankingTable(md, `Self time`)).toBeUndefined()
    expect(categorySubsectionTables(md, `Self time`)).toStrictEqual({
      Ours: [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `100`,
          Function: `ourFunc`,
          Location: `./src/a.ts`,
        },
      ],
    })
  })

  test(`breaks down a function only a category subsection ranks`, () => {
    const md = callStackProfileToMd(makeMixedProfile([60, 39, 1]), { topN: 1 })

    // The overall ranking shows `ourFunc` alone, so `libFunc` reaches the
    // output through its category's subsection and must be broken down too.
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Time: `0.6ms`,
          Samples: `60`,
          Function: `ourFunc`,
          Location: `./src/a.ts`,
        },
      ],
    ])
    expect(callersTables(md, `libFunc`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.4ms`,
          Samples: `39`,
          Caller: `ourFunc`,
          Location: `./src/a.ts`,
        },
      ],
    ])
  })
})

/**
 * A diff in {@link metric} of one function whose value doubled and one whose
 * value fell, so both of its rankings have a row.
 */
const formatDiffOfMetric = (metric: Metric): string => {
  const profileOf = (funcAValue: number, funcBValue: number) =>
    makeAggregatedCallStackProfile(
      [metric],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: funcAValue / 20,
          selfValues: [funcAValue],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          line: 20,
          selfCount: funcBValue / 20,
          selfValues: [funcBValue],
        },
      ],
    )

  return callStackProfileDiffToMd(profileOf(100, 60), profileOf(200, 20))
}

describe(`a diff ranking`, () => {
  test(`lists regressions and improvements per direction`, () => {
    const base = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [100],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          line: 20,
          selfCount: 3,
          selfValues: [60],
        },
      ],
    )
    const current = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 10,
          selfValues: [200],
        },
        {
          name: `funcC`,
          url: `file:///project/src/c.ts`,
          line: 30,
          selfCount: 2,
          selfValues: [40],
        },
      ],
    )

    const md = callStackProfileDiffToMd(base, current)

    // `funcA` grew and `funcC` is new, so both are regressions. `funcB` was
    // removed, an improvement. `funcA` and `funcB` are leaves, so self and
    // total match.
    const expectedRegressions = [
      {
        Change: `+100.0%`,
        Delta: `+0.10ms`,
        '%': `62.5% → 83.3%`,
        Time: `0.1ms → 0.2ms`,
        Samples: `5 → 10`,
        Function: `funcA`,
        Location: `./src/a.ts:10`,
      },
      {
        Change: `new`,
        Delta: `+40.00µs`,
        '%': `0.0% → 16.7%`,
        Time: `0ms → 40.0µs`,
        Samples: `0 → 2`,
        Function: `funcC`,
        Location: `./src/c.ts:30`,
      },
    ]
    const expectedImprovements = [
      {
        Change: `removed`,
        Delta: `-0.06ms`,
        '%': `37.5% → 0.0%`,
        Time: `0.1ms → 0ms`,
        Samples: `3 → 0`,
        Function: `funcB`,
        Location: `./src/b.ts:20`,
      },
    ]

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      expectedRegressions,
    ])
    expect(rankingTables(md, `Self time`, `Improvements`)).toStrictEqual([
      expectedImprovements,
    ])
    expect(rankingTables(md, `Total time`, `Regressions`)).toStrictEqual([
      expectedRegressions,
    ])
    expect(rankingTables(md, `Total time`, `Improvements`)).toStrictEqual([
      expectedImprovements,
    ])
  })

  test(`names each ranking after its change when the metric's improvement direction is unknown`, () => {
    const md = formatDiffOfMetric(
      parseMetric({ name: `weight`, unit: `weight` }),
    )

    expect(rankingTables(md, `Self weight`, `Increases`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+100`,
          '%': `62.5% → 90.9%`,
          Weight: `100 → 200`,
          Samples: `5 → 10`,
          Function: `funcA`,
          Location: `./src/a.ts:10`,
        },
      ],
    ])
    expect(rankingTables(md, `Self weight`, `Decreases`)).toStrictEqual([
      [
        {
          Change: `-66.7%`,
          Delta: `-40`,
          '%': `37.5% → 9.1%`,
          Weight: `60 → 20`,
          Samples: `3 → 1`,
          Function: `funcB`,
          Location: `./src/b.ts:20`,
        },
      ],
    ])
    expect(rankingTables(md, `Self weight`, `Regressions`)).toStrictEqual([])
    expect(rankingTables(md, `Self weight`, `Improvements`)).toStrictEqual([])
    expect(md).toContain(
      `Functions with the largest increase in weight recorded within the function body, excluding callees.`,
    )
    expect(md.indexOf(`#### Increases`)).toBeLessThan(
      md.indexOf(`#### Decreases`),
    )
  })

  test(`ranks a decrease as a regression when a higher value is an improvement`, () => {
    const md = formatDiffOfMetric(
      parseMetric({
        name: `request`,
        unit: `request`,
        improvement: `increase`,
      }),
    )

    expect(rankingTables(md, `Self request`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `-66.7%`,
          Delta: `-40`,
          '%': `37.5% → 9.1%`,
          Request: `60 → 20`,
          Samples: `3 → 1`,
          Function: `funcB`,
          Location: `./src/b.ts:20`,
        },
      ],
    ])
    expect(rankingTables(md, `Self request`, `Improvements`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+100`,
          '%': `62.5% → 90.9%`,
          Request: `100 → 200`,
          Samples: `5 → 10`,
          Function: `funcA`,
          Location: `./src/a.ts:10`,
        },
      ],
    ])
    expect(md).toContain(
      `Functions with the largest decrease in request recorded within the function body, excluding callees.`,
    )
    expect(md.indexOf(`#### Regressions`)).toBeLessThan(
      md.indexOf(`#### Improvements`),
    )
  })

  test(`states that nothing changed in place of each ranking of a diff without changes`, () => {
    const profile = makeMixedProfile([60, 39, 1])

    const md = callStackProfileDiffToMd(profile, profile)

    expect(openingParagraphs(md, `Self time`)).toStrictEqual([
      `No function differed in time spent within the function body, excluding callees.`,
    ])
    expect(openingParagraphs(md, `Total time`)).toStrictEqual([
      `No function differed in time spent within the function and its callees.`,
    ])
    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([])
    expect(rankingTables(md, `Self time`, `Improvements`)).toStrictEqual([])
  })

  test(`omits each function section a non-diff profile would omit instead of noting it`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [100],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [0],
        },
      ],
    )
    // Hiding the only active function leaves nothing to rank while funcB
    // keeps the filter from emptying the whole profile, so a non-diff profile
    // would omit the function sections entirely.
    const options: ProfileToMdOptions = {
      showEntry: entry => entry.name !== `funcA`,
    }

    const md = callStackProfileDiffToMd(profile, profile, options)

    expect(md).not.toMatch(/^## Hottest functions$/mu)
    expect(md).not.toContain(`No function differed`)
  })

  test(`ranks a diff's entries above their category subsections`, () => {
    const md = callStackProfileDiffToMd(
      makeMixedProfile([60, 39, 1]),
      makeMixedProfile([30, 70, 10]),
    )

    expect(diffRankingTable(md, `Self time`, `Regressions`)).toStrictEqual([
      {
        '%': `39.0% → 63.6%`,
        Change: `+79.5%`,
        Delta: `+0.31ms`,
        Time: `0.4ms → 0.7ms`,
        Samples: `39 → 70`,
        Function: `libFunc`,
        Location: `./node_modules/lib/index.js`,
      },
      {
        '%': `1.0% → 9.1%`,
        Change: `+900.0%`,
        Delta: `+0.09ms`,
        Time: `10.0µs → 0.1ms`,
        Samples: `1 → 10`,
        Function: `nativeCall`,
        Location: `<unknown>`,
      },
    ])
    expect(
      Object.keys(categoryRankingTables(md, `Self time`, `Regressions`)),
    ).toStrictEqual([`Third-party`, `Native`])
  })

  test(`shows entries that all fall in one category only under that category`, () => {
    const md = callStackProfileDiffToMd(
      makeMixedProfile([100, 0, 0]),
      makeMixedProfile([50, 0, 0]),
    )

    expect(diffRankingTable(md, `Self time`, `Improvements`)).toBeUndefined()
    expect(
      categoryRankingTables(md, `Self time`, `Improvements`),
    ).toStrictEqual({
      Ours: [
        {
          '%': `100.0%`,
          Change: `-50.0%`,
          Delta: `-0.50ms`,
          Time: `1.0ms → 0.5ms`,
          Samples: `100 → 50`,
          Function: `ourFunc`,
          Location: `./src/a.ts`,
        },
      ],
    })
  })
})
