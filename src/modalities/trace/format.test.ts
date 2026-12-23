import { describe, expect, test } from 'vitest'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  categorySubsectionTables,
  expectLogs,
  openingParagraphs,
  rankingTable,
  summaryLines,
} from '../../testing.ts'
import { countMetricOf } from '../metric.ts'
import {
  headings,
  instant,
  makeAggregatedTrace,
  reading,
  span,
  summaryTables,
  tablesAt,
  tablesBySubheading,
  traceDiffMd,
  traceMd,
} from './testing.ts'

/** The ranking of a section whose spans all fall in the `other` category. */
const spanRanking = (md: string, measure: string) =>
  tablesAt(md, [`Longest thread spans`, measure, `Categories`, `Other`])

const spanBreakdown = (md: string, measure: string, breakdown: string) =>
  tablesBySubheading(md, [`Longest thread spans`, measure, breakdown])

describe(`summary`, () => {
  test(`states the recorded duration from the earliest to the latest time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`a`, { start: 5, duration: 10 }),
        instant(`mark`, { time: 35 }),
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 2 events over 30.0ms.`])
  })

  test(`states no duration for a trace that times nothing`, () => {
    const md = traceMd(makeAggregatedTrace([span(`a`, { duration: 10 })]))

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event.`])
    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, Time: `10.0ms`, Count: `1` }],
    ])
  })

  test(`counts the readings of every gauge in a trace with no events`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        reading(`heap`, 10, { time: 0 }),
        reading(`heap`, 20, { time: 30 }),
        reading(`stack`, 5, { time: 10 }),
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 3 readings over 30.0ms.`])
  })

  test(`states no duration for readings that are untimed`, () => {
    const md = traceMd(makeAggregatedTrace([reading(`heap`, 10)]))

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 reading.`])
  })

  test(`counts the events alone in a trace with events and readings`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        instant(`mark`, { time: 0 }),
        reading(`heap`, 10, { time: 10 }),
        reading(`heap`, 20, { time: 30 }),
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 30.0ms.`])
  })

  test(`states what relative paths are relative to`, () => {
    const md = traceMd(
      makeAggregatedTrace([instant(`mark`)]),
      resolveProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(md).toContain(
      `Paths starting with \`./\` or \`../\` are relative to \`/project/\`.`,
    )
  })

  test(`counts no events in an empty trace`, () => {
    const md = traceMd(makeAggregatedTrace([]))

    expect(summaryLines(md)).toStrictEqual([`Recorded 0 events.`])
  })

  test(`an async span that is its thread's work adds the time no later span covers to its category`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`Source`, {
            async: true,
            start: 10,
            duration: 60,
            beginThread: 0,
          }),
          // Overlaps the span above, so their shared 10ms count once, and
          // outlasts every thread span by 10ms.
          span(`Source`, {
            async: true,
            start: 60,
            duration: 30,
            beginThread: 0,
          }),
          span(`Frontend`, { start: 0, duration: 80, thread: 0 }),
          span(`InstantiateClass`, {
            start: 20,
            duration: 25,
            parent: 2,
            thread: 0,
          }),
        ],
        {
          threads: [`clang`],
          context: { format: `trace-event`, origin: `clang` },
        },
      ),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `Parsing`, '%': `61.1%`, Time: `55.0ms`, Count: `2` },
        { Category: `Compilation`, '%': `38.9%`, Time: `35.0ms`, Count: `2` },
      ],
    ])
  })

  test(`an async span that is its thread's work counts when a thread span lasts as long`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`Source`, {
            async: true,
            start: 0,
            duration: 10,
            beginThread: 0,
          }),
          span(`Frontend`, { start: 0, duration: 10, thread: 0 }),
        ],
        {
          threads: [`clang`],
          context: { format: `trace-event`, origin: `clang` },
        },
      ),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `Parsing`, '%': `100.0%`, Time: `10.0ms`, Count: `1` },
        { Category: `Compilation`, '%': `0.0%`, Time: `0ms`, Count: `1` },
      ],
    ])
  })

  test.each([
    { scenario: `sum to more than 100%`, workerDuration: 60, notes: 1 },
    { scenario: `sum to 100%`, workerDuration: 0, notes: 0 },
  ])(
    `states that threads run concurrently $notes times when the category percentages $scenario`,
    ({ workerDuration, notes }) => {
      const md = traceMd(
        makeAggregatedTrace(
          [
            span(`run`, { start: 0, duration: 100, thread: 0 }),
            span(`work`, { start: 0, duration: workerDuration, thread: 1 }),
          ],
          { threads: [`main`, `worker`] },
        ),
      )

      expect(
        md.split(
          `Threads run concurrently, so percentages can sum to more than 100%.`,
        ),
      ).toHaveLength(notes + 1)
    },
  )

  test(`a category's share is its self time over the recorded duration`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`collect`, {
          category: `garbage-collection-pause`,
          start: 0,
          duration: 25,
        }),
        span(`run`, { category: `script`, start: 25, duration: 75 }),
        instant(`mark`, { category: `script`, time: 100 }),
      ]),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `Script`, '%': `75.0%`, Time: `75.0ms`, Count: `2` },
        {
          Category: `Garbage collection pause`,
          '%': `25.0%`,
          Time: `25.0ms`,
          Count: `1`,
        },
      ],
    ])
  })

  test(`categories are sorted by time when the recorded duration is 0`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`slow`, { duration: 5, category: `compilation` }),
        span(`fast`, { duration: 1, category: `script` }),
        span(`fast`, { duration: 1, category: `script` }),
        instant(`mark`, { time: 7, category: `other` }),
      ]),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `Compilation`, Time: `5.0ms`, Count: `1` },
        { Category: `Script`, Time: `2.0ms`, Count: `2` },
        { Category: `Other`, Time: `—`, Count: `1` },
      ],
    ])
    expect(md).not.toContain(`percentages can sum to more than 100%`)
  })

  test(`a trace of instants alone counts each category`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        instant(`a`, { category: `script`, time: 0 }),
        instant(`a`, { category: `script`, time: 5 }),
        instant(`b`, { category: `io`, time: 5 }),
      ]),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `Script`, Count: `2` },
        { Category: `I/O`, Count: `1` },
      ],
    ])
  })

  test(`a trace of async spans alone counts each category`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`a`, { async: true, category: `io`, start: 0, duration: 10 }),
        span(`b`, { async: true, category: `io`, start: 5, duration: 10 }),
        span(`c`, { async: true, category: `script`, start: 5, duration: 10 }),
      ]),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        { Category: `I/O`, Count: `2` },
        { Category: `Script`, Count: `1` },
      ],
    ])
  })

  test(`a category of async spans alone has no time beside one of thread spans`, () => {
    const trace = makeAggregatedTrace([
      span(`a`, { category: `script`, start: 0, duration: 10 }),
      span(`b`, { async: true, category: `io`, start: 0, duration: 5 }),
    ])

    expect(summaryTables(traceMd(trace))).toStrictEqual([
      [
        { Category: `Script`, '%': `100.0%`, Time: `10.0ms`, Count: `1` },
        { Category: `I/O`, '%': `—`, Time: `—`, Count: `1` },
      ],
    ])
    expect(summaryTables(traceDiffMd(trace, trace))).toStrictEqual([
      [
        {
          Category: `Script`,
          Change: `0.0%`,
          Delta: `0ms`,
          '%': `100.0%`,
          Time: `10.0ms`,
          Count: `1`,
        },
        {
          Category: `I/O`,
          Change: `—`,
          Delta: `—`,
          '%': `—`,
          Time: `—`,
          Count: `1`,
        },
      ],
    ])
  })

  test.each([
    { work: `a thread span`, async: false },
    { work: `an async span of its thread's work`, async: true },
  ])(`$work that took no time has a time of 0`, ({ async }) => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`Source`, {
            async,
            beginThread: 0,
            category: `parsing`,
            start: 5,
            duration: 0,
          }),
        ],
        {
          threads: [`clang`],
          context: { format: `trace-event`, origin: `clang` },
        },
      ),
    )

    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Parsing`, Time: `0ms`, Count: `1` }],
    ])
  })

  test(`threads sharing a name are one row, and an unused thread has none`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`a`, { thread: 0, start: 0, duration: 60 }),
          span(`b`, { thread: 1, start: 0, duration: 30 }),
          span(`c`, { thread: 2, start: 10, duration: 40 }),
        ],
        { threads: [`main`, `worker`, `worker`, `idle`] },
      ),
    )

    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, '%': `216.7%`, Time: `130.0ms`, Count: `3` }],
    ])
    expect(tablesAt(md, [`Threads`])).toStrictEqual([
      [
        { Thread: `worker`, '%': `116.7%`, Time: `70.0ms`, Count: `2` },
        { Thread: `main`, '%': `100.0%`, Time: `60.0ms`, Count: `1` },
      ],
    ])
  })

  test(`the thread table shows the top N threads by time`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`a`, { thread: 0, start: 0, duration: 60 }),
          span(`b`, { thread: 1, start: 0, duration: 30 }),
        ],
        { threads: [`main`, `worker`] },
      ),
      resolveProfileToMdOptions({ topN: 1 }),
    )

    expect(tablesAt(md, [`Threads`])).toStrictEqual([
      [{ '%': `100.0%`, Time: `60.0ms`, Count: `1`, Thread: `main` }],
    ])
  })

  test(`a trace on one thread has a thread table`, () => {
    const md = traceMd(
      makeAggregatedTrace([span(`a`, { thread: 0, start: 0, duration: 60 })], {
        threads: [`main`],
      }),
    )

    expect(tablesAt(md, [`Threads`])).toStrictEqual([
      [{ Thread: `main`, '%': `100.0%`, Time: `60.0ms`, Count: `1` }],
    ])
  })
})

describe(`longest spans`, () => {
  test(`self time excludes nested spans and total time includes them`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`outer`, { start: 0, duration: 100 }),
        span(`inner`, { start: 10, duration: 30, parent: 0 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest thread spans`,
      `### Self time`,
      `### Total time`,
      `### Count`,
    ])
    expect(spanRanking(md, `Self time`)).toStrictEqual([
      [
        {
          '%': `70.0%`,
          Time: `70.0ms`,
          Count: `1`,
          Mean: `70.0ms`,
          Max: `70.0ms`,
          Span: `outer`,
        },
        {
          '%': `30.0%`,
          Time: `30.0ms`,
          Count: `1`,
          Mean: `30.0ms`,
          Max: `30.0ms`,
          Span: `inner`,
        },
      ],
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `1`,
          Mean: `100.0ms`,
          Max: `100.0ms`,
          Span: `outer`,
        },
        {
          '%': `30.0%`,
          Time: `30.0ms`,
          Count: `1`,
          Mean: `30.0ms`,
          Max: `30.0ms`,
          Span: `inner`,
        },
      ],
    ])
  })

  test(`a span nested in one its origin drops is nested in that span's parent`, () => {
    // Clang's origin drops the `Total <name>` rollup event.
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`outer`, { start: 0, duration: 100 }),
          span(`Total inner`, {
            start: 0,
            duration: 60,
            parent: 0,
            arguments: { count: 1, 'avg ms': 60 },
          }),
          span(`inner`, { start: 10, duration: 40, parent: 1 }),
        ],
        { context: { format: `trace-event`, origin: `clang` } },
      ),
    )

    expect(categorySubsectionTables(md, `Self time`)).toStrictEqual({
      Compilation: [
        {
          '%': `60.0%`,
          Time: `60.0ms`,
          Count: `1`,
          Mean: `60.0ms`,
          Max: `60.0ms`,
          Span: `outer`,
        },
        {
          '%': `40.0%`,
          Time: `40.0ms`,
          Count: `1`,
          Mean: `40.0ms`,
          Max: `40.0ms`,
          Span: `inner`,
        },
      ],
    })
  })

  test(`a trace with no nesting has no self time section`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`a`, { start: 0, duration: 10 }),
        span(`b`, { start: 10, duration: 10 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest thread spans`,
      `### Total time`,
      `### Count`,
    ])
  })

  test(`a span nested in a span of its own name adds nothing to total time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`f`, { start: 0, duration: 100 }),
        span(`f`, { start: 10, duration: 50, parent: 0 }),
        span(`f`, { start: 20, duration: 10, parent: 1 }),
      ]),
    )

    expect(spanRanking(md, `Self time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `3`,
          Mean: `33.3ms`,
          Max: `50.0ms`,
          Span: `f`,
        },
      ],
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `3`,
          Mean: `33.3ms`,
          Max: `100.0ms`,
          Span: `f`,
        },
      ],
    ])
  })

  test(`a span nested in a span of its own name adds nothing to a breakdown row of both`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`run`, { start: 0, duration: 100, thread: 0 }),
          span(`f`, {
            start: 0,
            duration: 80,
            parent: 0,
            thread: 0,
            attributes: { file: `a` },
          }),
          span(`f`, {
            start: 10,
            duration: 50,
            parent: 1,
            thread: 0,
            attributes: { file: `b` },
          }),
          span(`f`, {
            start: 20,
            duration: 10,
            parent: 2,
            thread: 0,
            attributes: { file: `a` },
          }),
          // Nested in none of the spans above, so its time counts again.
          span(`f`, {
            start: 80,
            duration: 20,
            parent: 0,
            thread: 0,
            attributes: { file: `a` },
          }),
        ],
        { threads: [`main`] },
      ),
    )

    expect(spanBreakdown(md, `Total time`, `Threads`).f).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `4`,
          Mean: `25.0ms`,
          Max: `80.0ms`,
          Thread: `main`,
        },
      ],
    ])
    expect(spanBreakdown(md, `Total time`, `Attribute values`).f).toStrictEqual(
      [
        [
          {
            '%': `100.0%`,
            Time: `100.0ms`,
            Count: `3`,
            Mean: `33.3ms`,
            Max: `80.0ms`,
            Attribute: `file`,
            Value: `a`,
          },
          {
            '%': `50.0%`,
            Time: `50.0ms`,
            Count: `1`,
            Mean: `50.0ms`,
            Max: `50.0ms`,
            Attribute: `file`,
            Value: `b`,
          },
        ],
      ],
    )
    expect(spanBreakdown(md, `Total time`, `Parents`).f).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `2`,
          Mean: `50.0ms`,
          Max: `80.0ms`,
          Parent: `run`,
        },
        {
          '%': `50.0%`,
          Time: `50.0ms`,
          Count: `2`,
          Mean: `25.0ms`,
          Max: `50.0ms`,
          Parent: `f`,
        },
      ],
    ])
  })

  test(`a span nested in a span of its own name adds nothing to their total amount`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`f`, {
          start: 0,
          duration: 80,
          attributes: { allocated: 3072 },
        }),
        span(`f`, {
          start: 10,
          duration: 50,
          parent: 0,
          attributes: { allocated: 2048 },
        }),
        span(`f`, {
          start: 80,
          duration: 20,
          attributes: { allocated: 3072 },
        }),
      ]),
    )

    expect(
      spanBreakdown(md, `Total time`, `Attribute amounts`).f,
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `100.0ms`,
          Count: `3`,
          Attribute: `allocated`,
          Total: `6 KiB`,
          Mean: `2 KiB`,
          Max: `3 KiB`,
        },
      ],
    ])
  })

  test(`a timed span nested in an untimed span of its own name counts`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`f`, { start: 0 }),
        span(`f`, { start: 10, duration: 50, parent: 0 }),
      ]),
    )

    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `83.3%`,
          Time: `50.0ms`,
          Count: `2`,
          Mean: `50.0ms`,
          Max: `50.0ms`,
          Span: `f`,
        },
      ],
    ])
  })

  test(`a child outlasting its parent leaves the parent no self time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`parent`, { start: 0, duration: 10 }),
        span(`child`, { start: 5, duration: 20, parent: 0 }),
      ]),
    )

    expect(spanRanking(md, `Self time`)).toStrictEqual([
      [
        {
          '%': `80.0%`,
          Time: `20.0ms`,
          Count: `1`,
          Mean: `20.0ms`,
          Max: `20.0ms`,
          Span: `child`,
        },
      ],
    ])
  })

  test(`a span the input never ends counts with no time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`done`, { start: 0, duration: 10 }),
        span(`open`, { start: 5 }),
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 2 events over 10.0ms.`])
    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, '%': `100.0%`, Time: `10.0ms`, Count: `2` }],
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `done`,
        },
      ],
    ])
  })

  test(`a span that ends before it starts has no time to rank`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`done`, { start: 0, duration: 10 }),
        span(`skewed`, { start: 5, duration: -20 }),
      ]),
    )

    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `done`,
        },
      ],
    ])
  })

  test(`ranks CPU time where spans record a thread clock`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`outer`, { start: 0, duration: 100, cpuDuration: 60 }),
        span(`inner`, { start: 10, duration: 30, cpuDuration: 20, parent: 0 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest thread spans`,
      `### Self time`,
      `### Total time`,
      `### Self CPU time`,
      `### Total CPU time`,
      `### Count`,
    ])
    expect(spanRanking(md, `Self CPU time`)).toStrictEqual([
      [
        {
          '%': `40.0%`,
          'CPU time': `40.0ms`,
          Count: `1`,
          Mean: `40.0ms`,
          Max: `40.0ms`,
          Span: `outer`,
        },
        {
          '%': `20.0%`,
          'CPU time': `20.0ms`,
          Count: `1`,
          Mean: `20.0ms`,
          Max: `20.0ms`,
          Span: `inner`,
        },
      ],
    ])
    expect(spanRanking(md, `Total CPU time`)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          'CPU time': `60.0ms`,
          Count: `1`,
          Mean: `60.0ms`,
          Max: `60.0ms`,
          Span: `outer`,
        },
        {
          '%': `20.0%`,
          'CPU time': `20.0ms`,
          Count: `1`,
          Mean: `20.0ms`,
          Max: `20.0ms`,
          Span: `inner`,
        },
      ],
    ])
  })

  test(`ranks async spans by elapsed time, apart from the spans on a thread`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`task`, { start: 0, duration: 50 }),
        span(`request`, { start: 0, duration: 80, async: true }),
        span(`request`, { start: 10, duration: 80, async: true }),
        span(`request`, { start: 50, duration: 10 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest thread spans`,
      `### Total time`,
      `### Count`,
      `## Longest async spans`,
      `### Elapsed time`,
      `### Count`,
    ])
    expect(openingParagraphs(md, `Longest thread spans`)).toStrictEqual([
      `Spans recorded on one thread. A span's time includes time its thread spent waiting.`,
    ])
    expect(openingParagraphs(md, `Longest async spans`)).toStrictEqual([
      `Spans of operations that stay pending while threads do other work. Async spans overlap one another, so their times can sum to more than the trace's duration.`,
    ])
    expect(openingParagraphs(md, `Total time`)).toStrictEqual([
      `Thread spans with the most time.`,
    ])
    expect(openingParagraphs(md, `Elapsed time`)).toStrictEqual([
      `Async spans with the most time elapsed from start to end.`,
    ])
    // An async span's time is no thread's, so it adds to no category's time.
    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, '%': `66.7%`, Time: `60.0ms`, Count: `4` }],
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `55.6%`,
          Time: `50.0ms`,
          Count: `1`,
          Mean: `50.0ms`,
          Max: `50.0ms`,
          Span: `task`,
        },
        {
          '%': `11.1%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `request`,
        },
      ],
    ])
    expect(rankingTable(md, `Elapsed time`)).toStrictEqual([
      {
        Time: `160.0ms`,
        Count: `2`,
        Mean: `80.0ms`,
        Max: `80.0ms`,
        Span: `request`,
      },
    ])
  })

  test(`nested async spans give thread spans no self time section`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`task`, { start: 0, duration: 50 }),
        span(`outer`, { start: 0, duration: 40, async: true }),
        span(`inner`, { start: 10, duration: 10, async: true, parent: 1 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest thread spans`,
      `### Total time`,
      `### Count`,
      `## Longest async spans`,
      `### Elapsed time`,
      `### Count`,
    ])
    expect(openingParagraphs(md, `Total time`)).toStrictEqual([
      `Thread spans with the most time.`,
    ])
  })

  test(`a span nested in a collector's pause counts toward the pause`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`pause`, {
          start: 0,
          duration: 50,
          category: `garbage-collection-pause`,
        }),
        span(`sweep`, {
          start: 10,
          duration: 20,
          parent: 0,
          category: `garbage-collection`,
        }),
        span(`sweep`, {
          start: 60,
          duration: 5,
          category: `garbage-collection`,
        }),
      ]),
    )

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          Category: `Garbage collection pause`,
          '%': `76.9%`,
          Time: `50.0ms`,
          Count: `2`,
        },
        {
          Category: `Garbage collection`,
          '%': `7.7%`,
          Time: `5.0ms`,
          Count: `1`,
        },
      ],
    ])
  })

  test(`an async span nested in another adds no self time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`outer`, { start: 0, duration: 40, async: true }),
        span(`inner`, { start: 10, duration: 10, async: true, parent: 0 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Longest async spans`,
      `### Elapsed time`,
      `### Count`,
    ])
    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, Count: `2` }],
    ])
  })

  test(`shows the top N spans`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`a`, { start: 0, duration: 10 }),
        span(`b`, { start: 10, duration: 30 }),
        span(`c`, { start: 40, duration: 20 }),
      ]),
      resolveProfileToMdOptions({ topN: 2 }),
    )

    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `30.0ms`,
          Count: `1`,
          Mean: `30.0ms`,
          Max: `30.0ms`,
          Span: `b`,
        },
        {
          '%': `33.3%`,
          Time: `20.0ms`,
          Count: `1`,
          Mean: `20.0ms`,
          Max: `20.0ms`,
          Span: `c`,
        },
      ],
    ])
  })

  test(`breaks down only the categories meeting the minimum share`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`run`, { category: `script`, start: 0, duration: 99 }),
        span(`read`, { category: `io`, start: 99, duration: 1 }),
      ]),
      resolveProfileToMdOptions({ minCategoryShare: 0.05 }),
    )

    const run = {
      '%': `99.0%`,
      Time: `99.0ms`,
      Count: `1`,
      Mean: `99.0ms`,
      Max: `99.0ms`,
      Span: `run`,
    }
    expect(rankingTable(md, `Total time`)).toStrictEqual([
      run,
      {
        '%': `1.0%`,
        Time: `1.0ms`,
        Count: `1`,
        Mean: `1.0ms`,
        Max: `1.0ms`,
        Span: `read`,
      },
    ])
    expect(categorySubsectionTables(md, `Total time`)).toStrictEqual({
      Script: [run],
    })
  })
})

describe(`span breakdowns`, () => {
  test(`an attribute value recorded as empty leaves its cell blank`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`load`, { duration: 10, attributes: { k: `` } }),
      ]),
    )

    expect(spanBreakdown(md, `Total time`, `Attribute values`)).toStrictEqual({
      load: [
        [
          {
            '%': `100.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Attribute: `k`,
            Value: ``,
          },
        ],
      ],
    })
  })

  test(`attributes show each key's top values by time, and each amount`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`load`, {
          duration: 30,
          attributes: { kind: `x`, path: `a`, read: 1024 },
        }),
        span(`load`, {
          duration: 10,
          attributes: { kind: `x`, path: `a`, read: 3072 },
        }),
        span(`load`, { duration: 20, attributes: { kind: `x`, path: `b` } }),
        span(`load`, { duration: 5, attributes: { kind: `x`, path: `c` } }),
      ]),
      // A breakdown shows a quarter of the top N, rounded up.
      resolveProfileToMdOptions({ topN: 8 }),
    )

    expect(spanBreakdown(md, `Total time`, `Attribute values`)).toStrictEqual({
      load: [
        [
          {
            '%': `100.0%`,
            Time: `65.0ms`,
            Count: `4`,
            Mean: `16.3ms`,
            Max: `30.0ms`,
            Attribute: `kind`,
            Value: `x`,
          },
          {
            '%': `61.5%`,
            Time: `40.0ms`,
            Count: `2`,
            Mean: `20.0ms`,
            Max: `30.0ms`,
            Attribute: `path`,
            Value: `a`,
          },
          {
            '%': `30.8%`,
            Time: `20.0ms`,
            Count: `1`,
            Mean: `20.0ms`,
            Max: `20.0ms`,
            Attribute: `path`,
            Value: `b`,
          },
        ],
      ],
    })
    expect(spanBreakdown(md, `Total time`, `Attribute amounts`)).toStrictEqual({
      load: [
        [
          {
            '%': `61.5%`,
            Time: `40.0ms`,
            Count: `2`,
            Attribute: `read`,
            Total: `4 KiB`,
            Mean: `2 KiB`,
            Max: `3 KiB`,
          },
        ],
      ],
    })
  })

  test(`attributes show a breakdown's limit of keys and of amounts`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`load`, {
          duration: 30,
          attributes: { path: `a`, kind: `x`, read: 1024, sent: 5 },
        }),
        span(`load`, {
          duration: 20,
          attributes: { path: `b`, kind: `x`, read: 1024 },
        }),
      ]),
      resolveProfileToMdOptions({ topN: 4 }),
    )

    expect(spanBreakdown(md, `Total time`, `Attribute values`)).toStrictEqual({
      load: [
        [
          {
            '%': `100.0%`,
            Time: `50.0ms`,
            Count: `2`,
            Mean: `25.0ms`,
            Max: `30.0ms`,
            Attribute: `kind`,
            Value: `x`,
          },
        ],
      ],
    })
    expect(spanBreakdown(md, `Total time`, `Attribute amounts`)).toStrictEqual({
      load: [
        [
          {
            '%': `100.0%`,
            Time: `50.0ms`,
            Count: `2`,
            Attribute: `read`,
            Total: `2 KiB`,
            Mean: `1 KiB`,
            Max: `1 KiB`,
          },
        ],
      ],
    })
  })

  test(`a breakdown shows one row for a top N of four`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`load`, { duration: 30, attributes: { path: `a` } }),
        span(`load`, { duration: 20, attributes: { path: `b` } }),
      ]),
      resolveProfileToMdOptions({ topN: 4 }),
    )

    expect(spanBreakdown(md, `Total time`, `Attribute values`)).toStrictEqual({
      load: [
        [
          {
            '%': `60.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Attribute: `path`,
            Value: `a`,
          },
        ],
      ],
    })
  })

  test(`threads break down each span, including one recorded on one thread`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`job`, { thread: 0, duration: 30 }),
          span(`job`, { thread: 1, duration: 10 }),
          span(`job`, { thread: 1, duration: 10 }),
          span(`solo`, { thread: 0, duration: 5 }),
        ],
        { threads: [`main`, `worker`] },
      ),
    )

    expect(spanBreakdown(md, `Total time`, `Threads`)).toStrictEqual({
      job: [
        [
          {
            '%': `60.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Thread: `main`,
          },
          {
            '%': `40.0%`,
            Time: `20.0ms`,
            Count: `2`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Thread: `worker`,
          },
        ],
      ],
      solo: [
        [
          {
            '%': `100.0%`,
            Time: `5.0ms`,
            Count: `1`,
            Mean: `5.0ms`,
            Max: `5.0ms`,
            Thread: `main`,
          },
        ],
      ],
    })
  })

  test(`functions show the functions the spans are about`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`compile`, { start: 0, duration: 10, frame: 0 }),
          span(`compile`, { start: 10, duration: 20, frame: 1 }),
          span(`compile`, { start: 30, duration: 5, frame: 0 }),
          span(`compile`, { start: 35, duration: 5 }),
        ],
        {
          frames: [
            {
              name: `parse`,
              definition: {
                type: `file`,
                urlOrPath: `src/parse.js`,
                position: { line: 3, column: 7 },
              },
            },
            { name: `print` },
          ],
        },
      ),
    )

    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [
        [
          {
            '%': `50.0%`,
            Time: `20.0ms`,
            Count: `1`,
            Mean: `20.0ms`,
            Max: `20.0ms`,
            Function: `print`,
            Location: `<unknown>`,
          },
          {
            '%': `37.5%`,
            Time: `15.0ms`,
            Count: `2`,
            Mean: `7.5ms`,
            Max: `10.0ms`,
            Function: `parse`,
            Location: `src/parse.js:3:7`,
          },
        ],
      ],
    })
  })

  test(`ranks the functions of one time by name`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`compile`, { start: 0, duration: 10, frame: 0 }),
          span(`compile`, { start: 10, duration: 10, frame: 1 }),
        ],
        { frames: [{ name: `print` }, { name: `parse` }] },
      ),
    )

    const row = (name: string) => ({
      '%': `50.0%`,
      Time: `10.0ms`,
      Count: `1`,
      Mean: `10.0ms`,
      Max: `10.0ms`,
      Function: name,
      Location: `<unknown>`,
    })
    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [[row(`parse`), row(`print`)]],
    })
  })

  test(`ranks a thread child and an async child of one name, time, and count by longest`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`load`, { start: 0, duration: 100 }),
        span(`read`, { start: 0, duration: 5, parent: 0, async: true }),
        span(`read`, { start: 0, duration: 5, parent: 0, async: true }),
        span(`read`, { start: 10, duration: 3, parent: 0 }),
        span(`read`, { start: 20, duration: 7, parent: 0 }),
      ]),
    )

    const row = (max: string) => ({
      '%': `10.0%`,
      Time: `10.0ms`,
      Count: `2`,
      Mean: `5.0ms`,
      Max: max,
      Child: `read`,
    })
    expect(spanBreakdown(md, `Total time`, `Children`)).toStrictEqual({
      load: [[row(`7.0ms`), row(`5.0ms`)]],
    })
  })

  test(`a span nested in another about its function adds nothing to the function's row`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`compile`, { start: 0, duration: 10, frame: 0 }),
          span(`compile`, { start: 2, duration: 4, parent: 0, frame: 0 }),
        ],
        { frames: [{ name: `parse` }] },
      ),
    )

    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [
        [
          {
            '%': `100.0%`,
            Time: `10.0ms`,
            Count: `2`,
            Mean: `5.0ms`,
            Max: `10.0ms`,
            Function: `parse`,
            Location: `<unknown>`,
          },
        ],
      ],
    })
  })

  test(`parents and children show the spans nested directly`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`root`, { start: 0, duration: 100 }),
        span(`first`, { start: 0, duration: 40, parent: 0 }),
        span(`second`, { start: 10, duration: 10, parent: 1 }),
        span(`second`, { start: 50, duration: 30, parent: 0 }),
      ]),
    )

    expect(spanBreakdown(md, `Self time`, `Parents`)).toStrictEqual({
      first: [
        [
          {
            '%': `100.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Parent: `root`,
          },
        ],
      ],
      second: [
        [
          {
            '%': `75.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Parent: `root`,
          },
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Parent: `first`,
          },
        ],
      ],
    })
    expect(spanBreakdown(md, `Self time`, `Children`)).toStrictEqual({})
    expect(spanBreakdown(md, `Total time`, `Parents`)).toStrictEqual({
      first: [
        [
          {
            '%': `100.0%`,
            Time: `40.0ms`,
            Count: `1`,
            Mean: `40.0ms`,
            Max: `40.0ms`,
            Parent: `root`,
          },
        ],
      ],
      second: [
        [
          {
            '%': `75.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Parent: `root`,
          },
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Parent: `first`,
          },
        ],
      ],
    })
    expect(spanBreakdown(md, `Total time`, `Children`)).toStrictEqual({
      root: [
        [
          {
            '%': `40.0%`,
            Time: `40.0ms`,
            Count: `1`,
            Mean: `40.0ms`,
            Max: `40.0ms`,
            Child: `first`,
          },
          {
            '%': `30.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Child: `second`,
          },
        ],
      ],
      first: [
        [
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Child: `second`,
          },
        ],
      ],
    })
  })

  test(`longest instances state when each started, its thread, and its attributes`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`query`, {
            thread: 0,
            start: 1100,
            duration: 5,
            attributes: { sql: `A` },
          }),
          span(`query`, {
            thread: 1,
            start: 1010,
            duration: 50,
            attributes: { sql: `B`, rows: 2048 },
          }),
          span(`query`, { start: 1000, duration: 1 }),
          span(`query`, { thread: 0, start: 1200, duration: 0.5 }),
        ],
        { threads: [`main`, `worker`] },
      ),
      resolveProfileToMdOptions({ topN: 12 }),
    )

    expect(spanBreakdown(md, `Total time`, `Longest instances`)).toStrictEqual({
      query: [
        [
          {
            '%': `88.5%`,
            Start: `10.0ms`,
            Time: `50.0ms`,
            Thread: `worker`,
            Attributes: `sql=B, rows=2 KiB`,
          },
          {
            '%': `8.8%`,
            Start: `100.0ms`,
            Time: `5.0ms`,
            Thread: `main`,
            Attributes: `sql=A`,
          },
          {
            '%': `1.8%`,
            Start: `0ms`,
            Time: `1.0ms`,
            Thread: ``,
            Attributes: ``,
          },
        ],
      ],
    })
  })

  test(`longest instances state the CPU time of those that record it`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`work`, { start: 0, duration: 30, cpuDuration: 10 }),
        span(`work`, { start: 50, duration: 10 }),
      ]),
    )

    expect(spanBreakdown(md, `Total time`, `Longest instances`)).toStrictEqual({
      work: [
        [
          { '%': `75.0%`, Time: `30.0ms`, 'CPU time': `10.0ms`, Start: `0ms` },
          { '%': `25.0%`, Time: `10.0ms`, 'CPU time': ``, Start: `50.0ms` },
        ],
      ],
    })
  })

  test(`ranks breakdown rows of one time by name, and instances of one time by start`, () => {
    const load = (start: number, url: string) =>
      span(`load`, { start, duration: 10, attributes: { url } })

    const md = traceMd(
      makeAggregatedTrace([load(0, `b.js`), load(10, `a.js`)]),
      resolveProfileToMdOptions({ topN: 8 }),
    )

    expect(tablesAt(md, [`Total time`, `Attribute values`])).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Attribute: `url`,
          Value: `a.js`,
        },
        {
          '%': `50.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Attribute: `url`,
          Value: `b.js`,
        },
      ],
    ])
    expect(tablesAt(md, [`Total time`, `Longest instances`])).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `10.0ms`,
          Start: `0ms`,
          Attributes: `url=b.js`,
        },
        {
          '%': `50.0%`,
          Time: `10.0ms`,
          Start: `10.0ms`,
          Attributes: `url=a.js`,
        },
      ],
    ])
  })

  test(`untimed instances state their time alone, and a lone one is omitted`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        span(`twice`, { duration: 5 }),
        span(`twice`, { duration: 9 }),
        span(`once`, { duration: 7 }),
      ]),
    )

    expect(spanBreakdown(md, `Total time`, `Longest instances`)).toStrictEqual({
      twice: [
        [
          { '%': `64.3%`, Time: `9.0ms` },
          { '%': `35.7%`, Time: `5.0ms` },
        ],
      ],
    })
  })
})

describe(`most frequent instants`, () => {
  test(`ranks instants by count and breaks down their attributes`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        instant(`deopt`, { attributes: { reason: `wrong map` } }),
        instant(`deopt`, { attributes: { reason: `not a Smi` } }),
        instant(`deopt`, { attributes: { reason: `wrong map` } }),
        instant(`mark`),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([
      `# Trace`,
      `## Most frequent instants`,
      `### Count`,
    ])
    expect(
      tablesAt(md, [`Most frequent instants`, `Count`, `Categories`, `Other`]),
    ).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Count: `3`,
          Instant: `deopt`,
        },
        {
          '%': `25.0%`,
          Count: `1`,
          Instant: `mark`,
        },
      ],
    ])
    expect(
      tablesBySubheading(md, [
        `Most frequent instants`,
        `Count`,
        `Attribute values`,
      ]),
    ).toStrictEqual({
      deopt: [
        [
          {
            '%': `66.7%`,
            Count: `2`,
            Attribute: `reason`,
            Value: `wrong map`,
          },
          {
            '%': `33.3%`,
            Count: `1`,
            Attribute: `reason`,
            Value: `not a Smi`,
          },
        ],
      ],
    })
  })

  test(`threads break down an instant recorded on several`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          instant(`tick`, { thread: 0 }),
          instant(`tick`, { thread: 1 }),
          instant(`tick`, { thread: 1 }),
        ],
        { threads: [`main`, `worker`] },
      ),
    )

    expect(
      tablesBySubheading(md, [`Most frequent instants`, `Count`, `Threads`]),
    ).toStrictEqual({
      tick: [
        [
          {
            '%': `66.7%`,
            Count: `2`,
            Thread: `worker`,
          },
          {
            '%': `33.3%`,
            Count: `1`,
            Thread: `main`,
          },
        ],
      ],
    })
  })
})

test(`functions break down an instant by count`, () => {
  const md = traceMd(
    makeAggregatedTrace(
      [
        instant(`deopt`, { frame: 0 }),
        instant(`deopt`, { frame: 1 }),
        instant(`deopt`, { frame: 0 }),
      ],
      { frames: [{ name: `parse` }, { name: `print` }] },
    ),
  )

  expect(
    tablesBySubheading(md, [`Most frequent instants`, `Count`, `Functions`]),
  ).toStrictEqual({
    deopt: [
      [
        {
          '%': `66.7%`,
          Count: `2`,
          Function: `parse`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Count: `1`,
          Function: `print`,
          Location: `<unknown>`,
        },
      ],
    ],
  })
})

describe(`gauges`, () => {
  test(`weighs the mean by the time each reading held, and orders by time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        reading(`heap`, 30, { time: 10 }),
        reading(`heap`, 20, { time: 40 }),
        reading(`heap`, 10, { time: 0 }),
      ]),
    )

    expect(headings(md, 3)).toStrictEqual([`# Trace`, `## Gauges`])
    expect(summaryLines(md)).toStrictEqual([`Recorded 3 readings over 40.0ms.`])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `heap`,
          Readings: `3`,
          Min: `10 B at 0ms`,
          Mean: `25 B`,
          Max: `30 B at 10.0ms`,
          First: `10 B`,
          Last: `20 B`,
          Trend: `▁▁▁▁▁██████████████▅`,
        },
      ],
    ])
  })

  test(`shows the top N gauges with the most readings`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        reading(`stack`, 5),
        reading(`heap`, 30),
        reading(`heap`, 10),
      ]),
      resolveProfileToMdOptions({ topN: 1 }),
    )

    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `heap`,
          Readings: `2`,
          Min: `10 B`,
          Max: `30 B`,
          First: `30 B`,
          Last: `10 B`,
          Trend: `█▁`,
        },
      ],
    ])
  })

  test(`ranks the gauges with one number of readings by thread, then name`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          reading(`stack`, 1, { thread: 1 }),
          reading(`heap`, 1, { thread: 1 }),
          reading(`stack`, 1, { thread: 0 }),
          reading(`heap`, 1, { thread: 0 }),
        ],
        { threads: [`main`, `worker`] },
      ),
    )

    const row = (gauge: string) => ({
      Gauge: gauge,
      Readings: `1`,
      Min: `1 B`,
      Max: `1 B`,
      First: `1 B`,
      Last: `1 B`,
      Trend: `▄`,
    })
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        row(`main / heap`),
        row(`main / stack`),
        row(`worker / heap`),
        row(`worker / stack`),
      ],
    ])
  })

  test(`tells apart the gauges of one name that are several threads'`, () => {
    const collection = (thread: number, before: number, after: number) =>
      span(`MinorGC`, {
        thread,
        arguments: { usedHeapSizeBefore: before, usedHeapSizeAfter: after },
      })
    const md = traceMd(
      makeAggregatedTrace([collection(0, 100, 40), collection(1, 9000, 8000)], {
        threads: [`main`, `worker`],
        context: { format: `trace-event`, origin: `node` },
      }),
    )

    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `main / Heap used after collection`,
          Readings: `1`,
          Min: `40 B`,
          Max: `40 B`,
          First: `40 B`,
          Last: `40 B`,
          Trend: `▄`,
        },
        {
          Gauge: `main / Heap used before collection`,
          Readings: `1`,
          Min: `100 B`,
          Max: `100 B`,
          First: `100 B`,
          Last: `100 B`,
          Trend: `▄`,
        },
        {
          Gauge: `worker / Heap used after collection`,
          Readings: `1`,
          Min: `7.81 KiB`,
          Max: `7.81 KiB`,
          First: `7.81 KiB`,
          Last: `7.81 KiB`,
          Trend: `▄`,
        },
        {
          Gauge: `worker / Heap used before collection`,
          Readings: `1`,
          Min: `8.79 KiB`,
          Max: `8.79 KiB`,
          First: `8.79 KiB`,
          Last: `8.79 KiB`,
          Trend: `▄`,
        },
      ],
    ])
  })

  test(`untimed readings have no mean, and keep their order`, () => {
    const md = traceMd(
      makeAggregatedTrace([reading(`heap`, 30), reading(`heap`, 10)]),
    )

    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `heap`,
          Readings: `2`,
          Min: `10 B`,
          Max: `30 B`,
          First: `30 B`,
          Last: `10 B`,
          Trend: `█▁`,
        },
      ],
    ])
  })

  test(`a trend draws the level across the trace, and an extreme states its first time`, () => {
    const md = traceMd(
      makeAggregatedTrace([
        instant(`start`, { time: 0 }),
        reading(`heap`, 10, { time: 50 }),
        reading(`heap`, 30, { time: 100 }),
        reading(`heap`, 10, { time: 150 }),
        reading(`heap`, 30, { time: 200 }),
      ]),
    )

    // The level is unknown before the first reading, and holds from each
    // reading until the next.
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `heap`,
          Readings: `4`,
          Min: `10 B at 50.0ms`,
          Mean: `16.7 B`,
          Max: `30 B at 100.0ms`,
          First: `10 B`,
          Last: `30 B`,
          Trend: `·····▁▁▁▁▁█████▁▁▁▁█`,
        },
      ],
    ])
  })

  test(`an untimed gauge states no mean beside a timed one`, () => {
    const requests = countMetricOf(`request`, { improvement: `increase` })
    const md = traceMd(
      makeAggregatedTrace([
        reading(`heap`, 10, { time: 0 }),
        reading(`heap`, 30, { time: 10 }),
        reading(`served`, 4, { metric: requests }),
      ]),
    )

    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `heap`,
          Readings: `2`,
          Min: `10 B at 0ms`,
          Mean: `10 B`,
          Max: `30 B at 10.0ms`,
          First: `10 B`,
          Last: `30 B`,
          Trend: `▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁█`,
        },
        {
          Gauge: `served`,
          Readings: `1`,
          Min: `4`,
          Mean: `—`,
          Max: `4`,
          First: `4`,
          Last: `4`,
          Trend: `▄`,
        },
      ],
    ])
  })
})

describe(`entry filter`, () => {
  const traceWithFunctions = () =>
    makeAggregatedTrace(
      [
        span(`compile`, { start: 0, duration: 10, frame: 0 }),
        span(`compile`, { start: 10, duration: 30, frame: 1 }),
        span(`collect`, { start: 40, duration: 10 }),
      ],
      { frames: [{ name: `parse` }, { name: `print` }] },
    )

  const trace = () =>
    makeAggregatedTrace([
      span(`shown`, { start: 0, duration: 10 }),
      span(`hidden`, { start: 10, duration: 30 }),
    ])

  test(`hides an event from the rankings and keeps it in the summary`, () => {
    const md = traceMd(
      trace(),
      resolveProfileToMdOptions({ showEntry: ({ name }) => name !== `hidden` }),
    )

    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Other`, '%': `100.0%`, Time: `40.0ms`, Count: `2` }],
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `25.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `shown`,
        },
      ],
    ])
  })

  test(`hides a function from an event's functions and keeps the event`, () => {
    const md = traceMd(
      makeAggregatedTrace(
        [
          span(`compile`, { start: 0, duration: 10, frame: 0 }),
          span(`compile`, { start: 10, duration: 30, frame: 1 }),
        ],
        { frames: [{ name: `parse` }, { name: `hidden` }] },
      ),
      resolveProfileToMdOptions({ showEntry: ({ name }) => name !== `hidden` }),
    )

    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [
        [
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Function: `parse`,
            Location: `<unknown>`,
          },
        ],
      ],
    })
  })

  test(`selecting an event shows every function of it`, () => {
    const md = traceMd(
      traceWithFunctions(),
      resolveProfileToMdOptions({
        showEntry: ({ name }) => name === `compile`,
      }),
    )

    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [
        [
          {
            '%': `75.0%`,
            Time: `30.0ms`,
            Count: `1`,
            Mean: `30.0ms`,
            Max: `30.0ms`,
            Function: `print`,
            Location: `<unknown>`,
          },
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Function: `parse`,
            Location: `<unknown>`,
          },
        ],
      ],
    })
  })

  test(`selecting a function shows every event and that function alone`, () => {
    const md = traceMd(
      traceWithFunctions(),
      resolveProfileToMdOptions({ showEntry: ({ name }) => name === `parse` }),
    )

    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `80.0%`,
          Time: `40.0ms`,
          Count: `2`,
          Mean: `20.0ms`,
          Max: `30.0ms`,
          Span: `compile`,
        },
        {
          '%': `20.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `collect`,
        },
      ],
    ])
    expect(spanBreakdown(md, `Total time`, `Functions`)).toStrictEqual({
      compile: [
        [
          {
            '%': `25.0%`,
            Time: `10.0ms`,
            Count: `1`,
            Mean: `10.0ms`,
            Max: `10.0ms`,
            Function: `parse`,
            Location: `<unknown>`,
          },
        ],
      ],
    })
  })

  test(`is ignored with a warning when it hides every event`, () => {
    const md = traceMd(
      trace(),
      resolveProfileToMdOptions({ showEntry: () => false }),
    )

    expectLogs([
      `warn: entry filter ignored because it hides every event, so all events are shown`,
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `30.0ms`,
          Count: `1`,
          Mean: `30.0ms`,
          Max: `30.0ms`,
          Span: `hidden`,
        },
        {
          '%': `25.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `shown`,
        },
      ],
    ])
  })

  test(`is ignored with an info line when the default hides every event`, () => {
    const md = traceMd(
      makeAggregatedTrace([span(`(root)`, { start: 0, duration: 10 })]),
    )

    expectLogs([
      `info: default entry filter ignored because it hides every event, so all events are shown`,
    ])
    expect(spanRanking(md, `Total time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Count: `1`,
          Mean: `10.0ms`,
          Max: `10.0ms`,
          Span: `(root)`,
        },
      ],
    ])
  })
})
