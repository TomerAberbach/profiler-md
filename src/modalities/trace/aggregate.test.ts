import { expect, test } from 'vitest'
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
