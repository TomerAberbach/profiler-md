import { describe, expect, test } from 'vitest'
import { categoryTables, expectLogs } from '../../testing.ts'
import { countMetricOf } from '../metric.ts'
import {
  BYTES_METRIC,
  INTERRUPTIBLE_SLEEPS_METRIC,
  MICROSECONDS_METRIC,
  MILLISECONDS_METRIC,
  SAMPLES,
  UNINTERRUPTIBLE_SLEEPS_METRIC,
} from '../metrics.ts'
import { matchCallStackProfiles } from './diff.ts'
import {
  callStackProfileDiffToMd,
  makeAggregatedCallStackProfile,
  makeFunction,
} from './testing.ts'

describe(`matchCallStackProfiles`, () => {
  test.each([
    { difference: `type`, currentMetric: BYTES_METRIC },
    { difference: `unit`, currentMetric: MILLISECONDS_METRIC },
  ])(
    `leaves profiles whose metrics differ in $difference unmatched`,
    ({ currentMetric }) => {
      const functions = [makeFunction(`funcA`, 5)]
      const base = makeAggregatedCallStackProfile(
        [MICROSECONDS_METRIC],
        functions,
      )
      const current = makeAggregatedCallStackProfile([currentMetric], functions)

      const match = matchCallStackProfiles(base, current)

      expect(match).toStrictEqual({
        type: `unmatched`,
        reason: `cannot diff profiles with no metrics in common`,
      })
    },
  )

  test.each([
    {
      baseCountMetric: SAMPLES,
      currentCountMetric: countMetricOf(`entry`, { improvement: `decrease` }),
      counts: `samples and entries`,
    },
    {
      baseCountMetric: INTERRUPTIBLE_SLEEPS_METRIC,
      currentCountMetric: UNINTERRUPTIBLE_SLEEPS_METRIC,
      counts: `interruptible sleep and uninterruptible sleep`,
    },
  ])(
    `leaves metric-less profiles that count $counts unmatched`,
    ({ baseCountMetric, currentCountMetric, counts }) => {
      const base = makeAggregatedCallStackProfile(
        [],
        [],
        undefined,
        baseCountMetric,
      )
      const current = makeAggregatedCallStackProfile(
        [],
        [],
        undefined,
        currentCountMetric,
      )

      const match = matchCallStackProfiles(base, current)

      expect(match).toStrictEqual({
        type: `unmatched`,
        reason: `cannot diff profiles with no metrics in common that count different things, got: ${counts}`,
      })
    },
  )

  test(`states what each metric-less profile counts on one line`, () => {
    const profileCounting = (noun: string) =>
      makeAggregatedCallStackProfile(
        [],
        [],
        undefined,
        countMetricOf(noun, { improvement: `decrease` }),
      )

    const match = matchCallStackProfiles(
      profileCounting(`a\nerror: entry`),
      profileCounting(`b\n  hint: object`),
    )

    expect(match).toStrictEqual({
      type: `unmatched`,
      reason: `cannot diff profiles with no metrics in common that count different things, got: a error: entries and b hint: objects`,
    })
  })
})

describe(`a diff`, () => {
  test(`compares only the metrics both sides measure, with a warning`, () => {
    const base = makeAggregatedCallStackProfile(
      [BYTES_METRIC, MICROSECONDS_METRIC],
      [{ name: `funcA`, selfValues: [500, 100], selfCount: 5 }],
    )
    const current = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [{ name: `funcA`, selfValues: [200], selfCount: 10 }],
    )

    const md = callStackProfileDiffToMd(base, current)

    expectLogs([
      `warn: diff omits metrics only the base side measures, got: bytes allocated`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Native`,
          Change: `+100.0%`,
          Delta: `+0.10ms`,
          '%': `100.0%`,
          Time: `0.1ms → 0.2ms`,
          Samples: `5 → 10`,
        },
      ],
    ])
  })

  test(`omits the counts of profiles with a shared metric that count different things`, () => {
    const functions = [{ name: `funcA`, selfValues: [100], selfCount: 5 }]
    const base = makeAggregatedCallStackProfile(
      [BYTES_METRIC],
      functions,
      undefined,
      SAMPLES,
    )
    const current = makeAggregatedCallStackProfile(
      [BYTES_METRIC],
      functions,
      undefined,
      countMetricOf(`entry`, { improvement: `decrease` }),
    )

    const md = callStackProfileDiffToMd(base, current)

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Native`,
          Change: `0.0%`,
          Delta: `0 B`,
          '%': `100.0%`,
          Size: `100 B`,
        },
      ],
    ])
  })
})
