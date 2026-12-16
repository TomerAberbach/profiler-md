import { describe, expect, test } from 'vitest'
import { resolveProfileToMdOptions } from '../options.ts'
import { expectLogs } from '../testing.ts'
import {
  countMetricOf,
  matchDiffedMetrics,
  metricsEqual,
  warnUnmatchedMetrics,
} from './metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  BYTES_METRIC,
  NANOSECONDS_METRIC,
  RETAINED_HEAP_METRIC,
  SECONDS_METRIC,
} from './metrics.ts'

describe(`metricsEqual`, () => {
  test.each([
    {
      scenario: `distinct size metrics with the same scale and phrases`,
      left: ALLOCATED_HEAP_METRIC,
      right: structuredClone(ALLOCATED_HEAP_METRIC),
    },
    {
      scenario: `distinct count metrics with the same unit and phrases`,
      left: countMetricOf(`widget`, { improvement: `decrease` }),
      right: countMetricOf(`widget`, { improvement: `decrease` }),
    },
  ])(`returns true for $scenario`, ({ left, right }) => {
    expect(metricsEqual(left, right)).toBe(true)
  })

  test.each([
    {
      scenario: `different types`,
      left: NANOSECONDS_METRIC,
      right: BYTES_METRIC,
    },
    {
      scenario: `the same type but a different unit scale`,
      left: NANOSECONDS_METRIC,
      right: SECONDS_METRIC,
    },
    {
      scenario: `the same type and unit but different phrases`,
      left: ALLOCATED_HEAP_METRIC,
      right: RETAINED_HEAP_METRIC,
    },
    {
      scenario: `custom metrics with different units`,
      left: countMetricOf(`widget`, { improvement: `decrease` }),
      right: countMetricOf(`gadget`, { improvement: `decrease` }),
    },
    {
      scenario: `the same unit and phrases but different improvement directions`,
      left: countMetricOf(`widget`, { improvement: `decrease` }),
      right: countMetricOf(`widget`, { improvement: `increase` }),
    },
  ])(`returns false for $scenario`, ({ left, right }) => {
    expect(metricsEqual(left, right)).toBe(false)
  })
})

test(`matchDiffedMetrics pairs several equal metrics in order`, () => {
  const metrics = [NANOSECONDS_METRIC, NANOSECONDS_METRIC]

  expect(matchDiffedMetrics(metrics, metrics)).toStrictEqual([
    { metric: NANOSECONDS_METRIC, baseIndex: 0, currentIndex: 0 },
    { metric: NANOSECONDS_METRIC, baseIndex: 1, currentIndex: 1 },
  ])
})

test(`states each unmatched metric of a diff on one line`, () => {
  const metric = (noun: string) =>
    countMetricOf(noun, { improvement: `decrease` })

  warnUnmatchedMetrics(
    [metric(`a\nerror: entry`)],
    [metric(`b\n  hint: object`)],
    [],
    resolveProfileToMdOptions().logger,
  )

  expectLogs([
    `warn: diff omits metrics only the base side measures, got: a error: entries recorded`,
    `warn: diff omits metrics only the current side measures, got: b hint: objects recorded`,
  ])
})
