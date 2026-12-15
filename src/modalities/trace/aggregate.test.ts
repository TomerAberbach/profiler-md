import { expect, test } from 'vitest'
import { summaryLines } from '../../testing.ts'
import {
  instant,
  makeAggregatedTrace,
  reading,
  span,
  tablesAt,
  tablesBySubheading,
  traceDiffMd,
  traceMd,
} from './testing.ts'

test(`labels an event, a gauge, and an attribute key with no name`, () => {
  const md = traceMd(
    makeAggregatedTrace([
      span(``, { duration: 10, attributes: { '': `v` } }),
      instant(``),
      reading(``, 1024),
    ]),
  )

  expect(
    tablesAt(md, [`Longest thread spans`, `Total time`, `Categories`, `Other`]),
  ).toStrictEqual([
    [
      {
        Time: `10.0ms`,
        Count: `1`,
        Mean: `10.0ms`,
        Max: `10.0ms`,
        Span: `(unnamed)`,
      },
    ],
  ])
  expect(
    tablesBySubheading(md, [
      `Longest thread spans`,
      `Total time`,
      `Attribute values`,
    ]),
  ).toStrictEqual({
    '(unnamed)': [
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Attribute: `(unnamed)`,
          Value: `v`,
        },
      ],
    ],
  })
  expect(
    tablesAt(md, [`Most frequent instants`, `Count`, `Categories`, `Other`]),
  ).toStrictEqual([[{ '%': `100.0%`, Count: `1`, Instant: `(unnamed)` }]])
  expect(tablesAt(md, [`Gauges`])).toStrictEqual([
    [
      {
        Gauge: `(unnamed)`,
        Readings: `1`,
        Min: `1 KiB`,
        Max: `1 KiB`,
        First: `1 KiB`,
        Last: `1 KiB`,
        Trend: `▄`,
      },
    ],
  ])
})

test(`labels an event with no name in a diff`, () => {
  const md = traceDiffMd(
    makeAggregatedTrace([span(``, { duration: 10 })]),
    makeAggregatedTrace([span(``, { duration: 20 })]),
  )

  expect(
    tablesAt(md, [`Longest thread spans`, `Total time`, `Regressions`]),
  ).toStrictEqual([
    [
      {
        Change: `+100.0%`,
        Delta: `+10.00ms`,
        Time: `10.0ms → 20.0ms`,
        Count: `1`,
        Mean: `10.0ms → 20.0ms`,
        Max: `10.0ms → 20.0ms`,
        Span: `(unnamed)`,
      },
    ],
  ])
})

test(`measures shares of a recording that outlasts its events`, () => {
  const md = traceMd(
    makeAggregatedTrace([span(`a`, { start: 40, duration: 10 })], {
      recordingStart: 0,
      recordingEnd: 100,
    }),
  )

  expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 100.0ms.`])
  expect(
    tablesAt(md, [`Longest thread spans`, `Total time`, `Longest instances`]),
  ).toStrictEqual([[{ '%': `100.0%`, Time: `10.0ms`, Start: `40.0ms` }]])
})

test(`gives no self time to a span whose children take all of its time`, () => {
  const md = traceMd(
    makeAggregatedTrace(
      [
        span(`outer`, { start: 0, duration: 1_300_000 }),
        span(`inner`, { start: 0, duration: 600_000, parent: 0 }),
        span(`inner`, { start: 600_000, duration: 700_000, parent: 0 }),
      ],
      { millisecondsPerTimeUnit: 1e-6 },
    ),
  )

  expect(
    tablesAt(md, [`Longest thread spans`, `Self time`, `Categories`, `Other`]),
  ).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `1.3ms`,
        Count: `2`,
        Mean: `0.7ms`,
        Max: `0.7ms`,
        Span: `inner`,
      },
    ],
  ])
})
