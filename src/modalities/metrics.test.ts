import { describe, expect, test } from 'vitest'
import {
  ALLOCATED_HEAP_METRIC,
  BYTES_METRIC,
  CPU_TIME_METRIC,
  LOCK_CONTENTION_TIME_METRIC,
  NANOSECONDS_METRIC,
  parseMetric,
  RETAINED_HEAP_METRIC,
  SAMPLED_HEAP_METRIC,
  WALL_TIME_METRIC,
} from './metrics.ts'

describe(`parseMetric`, () => {
  test.each([
    { name: `alloc_space`, unit: `bytes`, expected: ALLOCATED_HEAP_METRIC },
    { name: `inuse_space`, unit: `bytes`, expected: RETAINED_HEAP_METRIC },
    { name: `space`, unit: `bytes`, expected: SAMPLED_HEAP_METRIC },
    { name: `foo`, unit: `bytes`, expected: BYTES_METRIC },
    { name: `foo`, unit: `nanoseconds`, expected: NANOSECONDS_METRIC },
    { name: `cpu`, unit: `nanoseconds`, expected: CPU_TIME_METRIC },
    { name: `wall`, unit: `microseconds`, expected: WALL_TIME_METRIC },
    {
      name: `block_time`,
      unit: `nanoseconds`,
      expected: LOCK_CONTENTION_TIME_METRIC,
    },
  ])(
    `maps $name measured in $unit to its named metric`,
    ({ name, unit, expected }) => {
      const metric = parseMetric({ name, unit })

      expect(metric).toStrictEqual(expected)
    },
  )

  test(`derives the scale from the unit and the phrases from the name`, () => {
    const metric = parseMetric({ name: `alloc_space`, unit: `kilobytes` })

    expect(metric).toStrictEqual({ ...ALLOCATED_HEAP_METRIC, bytes: 1024 })
  })

  test.each([
    { name: `delay`, titleNoun: `contention`, pastTenseVerb: `blocked` },
    { name: `nanoseconds`, titleNoun: `sampling`, pastTenseVerb: `spent` },
  ])(
    `titles the time metric named $name as $titleNoun`,
    ({ name, titleNoun, pastTenseVerb }) => {
      const metric = parseMetric({ name, unit: `nanoseconds` })

      expect(metric).toMatchObject({
        type: `time`,
        milliseconds: 1e-6,
        phrases: { titleNoun, pastTenseVerb },
      })
    },
  )

  test(`returns custom metric for unknown name and unit`, () => {
    const metric = parseMetric({ name: `my_metric`, unit: `widgets` })

    expect(metric).toMatchObject({
      type: `count`,
      proseUnit: `widgets`,
      phrases: {
        titleNoun: `my_metric`,
        columnNoun: `my_metric`,
        proseNoun: `my_metric`,
        pastTenseVerb: `recorded`,
        pastParticipleVerbPhrase: `my_metric recorded`,
      },
    })
  })

  test.each([``, `widgets`])(
    `labels a metric with no name in the unit %j`,
    unit => {
      const metric = parseMetric({ name: ``, unit })

      expect(metric).toMatchObject({
        type: `count`,
        proseUnit: unit,
        phrases: {
          titleNoun: `(unnamed)`,
          columnNoun: `(unnamed)`,
          proseNoun: `(unnamed)`,
          pastParticipleVerbPhrase: `(unnamed) recorded`,
        },
      })
    },
  )

  test(`returns count metric for "none" unit`, () => {
    const metric = parseMetric({ name: `foo`, unit: `none` })

    expect(metric).toMatchObject({
      type: `count`,
      proseUnit: `occurrence`,
      phrases: { titleNoun: `count`, columnNoun: `occurrences` },
    })
  })

  test.each([
    { scenario: `a time unit`, unit: `nanoseconds`, improvement: `decrease` },
    { scenario: `a size unit`, unit: `bytes`, improvement: `decrease` },
    {
      scenario: `an unrecognized unit`,
      unit: `widgets`,
      improvement: `unknown`,
    },
    { scenario: `the "none" unit`, unit: `none`, improvement: `unknown` },
  ])(
    `derives $improvement as the improvement for $scenario`,
    ({ unit, improvement }) => {
      expect(parseMetric({ name: `foo`, unit }).improvement).toBe(improvement)
    },
  )

  test(`takes the improvement direction the caller states over the unit's`, () => {
    const metric = parseMetric({
      name: `cache hit`,
      unit: `hit`,
      improvement: `increase`,
    })

    expect(metric.improvement).toBe(`increase`)
  })
})
