import { fc, test } from '@fast-check/vitest'
import type { RootContent } from 'mdast'
import { describe, expect } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { nodesUnderHeading, parseMd } from '../../helpers/testing.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import type { ProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  callersTables,
  categoryRankingTables,
  categoryTables,
  expectLogs,
  linesTables,
  openingParagraphs,
  paragraphsUnderTitle,
  profileTitles,
  rankingTables,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { countMetricOf } from '../metric.ts'
import type { Metric } from '../metric.ts'
import {
  BYTES_METRIC,
  CALLS,
  INTERRUPTIBLE_SLEEPS_METRIC,
  MEGABYTES_METRIC,
  MICROSECONDS_METRIC,
  MILLISECONDS_METRIC,
  parseMetric,
  RETAINED_HEAP_METRIC,
  SAMPLES,
} from '../metrics.ts'
import { CallStackProfileAggregator } from './aggregate.ts'
import type { AggregatedCallStackProfile } from './aggregate.ts'
import {
  callStackProfileDiffToMd,
  callStackProfileToMd,
  callStackTables,
  convertCallStackProfile,
  makeAggregatedCallStackProfile,
  makeFunction,
  selfTimeTables,
  totalTimeTables,
} from './testing.ts'
import type { CallStackProfile } from './type.ts'

/**
 * The note explaining the ellipsis, shown only when a displayed call stack
 * contains a hidden frame.
 */
const ELLIPSIS_NOTE = `\`…\` stands for omitted frames.`

const CPU_MILLISECONDS_METRIC = parseMetric({
  name: `cpu`,
  unit: `milliseconds`,
})

/** A function that is only a caller in the profile. */
const unsampled = { selfCount: 0, selfValues: [] }

describe(`formatCallStackProfile`, () => {
  test(`ranks negative values by magnitude and states their shares of the summed magnitudes`, () => {
    const md = convertCallStackProfile({
      frames: [{ name: `grow` }, { name: `shrink` }],
      metrics: [MICROSECONDS_METRIC],
      observations: [
        { values: [100], frameIndices: [0] },
        { values: [-400], frameIndices: [1] },
      ],
    })

    expect(summaryLines(md)).toStrictEqual([
      `Spent -0.3ms over 2 samples (-150.0µs per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `-80.0%`,
          Time: `-0.4ms`,
          Samples: `1`,
          Function: `shrink`,
          Location: `<unknown>`,
        },
        {
          '%': `20.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `grow`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `the cores CPU time kept busy`,
      metric: CPU_MILLISECONDS_METRIC,
      values: [2000, 1000],
      summary: `Spent 3.00s over 2 samples (1.50s per sample) in a 2.00s recording (1.50 cores busy on average).`,
    },
    {
      scenario: `a nonzero number of cores that rounds to zero`,
      metric: CPU_MILLISECONDS_METRIC,
      values: [1, 1],
      summary: `Spent 2.0ms over 2 samples (1.0ms per sample) in a 2.00s recording (<0.01 cores busy on average).`,
    },
    {
      scenario: `no cores for CPU time with a negative value`,
      metric: CPU_MILLISECONDS_METRIC,
      values: [2000, -1000],
      summary: `Spent 1.00s over 2 samples (500.0ms per sample) in a 2.00s recording.`,
    },
    {
      scenario: `no cores for a metric other than CPU time`,
      metric: BYTES_METRIC,
      values: [512, 512],
      summary: `Allocated 1\u{A0}KiB over 2 samples (512\u{A0}B per sample) in a 2.00s recording.`,
    },
  ])(
    `states how long the recording lasted, and $scenario`,
    ({ metric, values, summary }) => {
      const md = convertCallStackProfile({
        frames: [{ name: `work` }],
        metrics: [metric],
        duration: 2000,
        observations: values.map(value => ({
          values: [value],
          frameIndices: [0],
        })),
      })

      expect(summaryLines(md)).toStrictEqual([summary])
    },
  )

  test.each([0, Infinity])(`states no recording of duration %d`, duration => {
    const md = convertCallStackProfile({
      frames: [{ name: `work` }],
      metrics: [CPU_MILLISECONDS_METRIC],
      duration,
      observations: [{ values: [1], frameIndices: [0] }],
    })

    expect(summaryLines(md)).toStrictEqual([
      `Spent 1.0ms over 1 sample (1.0ms per sample).`,
    ])
  })

  test(`states how long the recording lasted alone when the counts measure nothing`, () => {
    const md = convertCallStackProfile({
      frames: [{ name: `work` }],
      metrics: [MICROSECONDS_METRIC],
      countMetric: null,
      duration: 2000,
      observations: [{ values: [300], frameIndices: [0] }],
    })

    expect(summaryLines(md)).toStrictEqual([
      `Spent 0.3ms in a 2.00s recording.`,
    ])
  })

  test(`shows the category of a function whose counts cancel`, () => {
    const md = convertCallStackProfile({
      frames: [{ name: `leaf` }],
      metrics: [BYTES_METRIC],
      observations: [
        { values: [1024], frameIndices: [0], count: 10 },
        { values: [512], frameIndices: [0], count: -10 },
      ],
    })

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Native`, '%': `33.3%`, Size: `5 KiB`, Samples: `0` }],
    ])
  })

  test(`omits a line from a metric's lines when the metric has no value there`, () => {
    const makeFrameAt = (line: number) => ({
      name: `work`,
      definition: { type: `file` as const, urlOrPath: `/project/src/a.ts` },
      executing: { line },
    })

    const md = convertCallStackProfile({
      frames: [makeFrameAt(5), makeFrameAt(6)],
      metrics: [MICROSECONDS_METRIC, BYTES_METRIC],
      observations: [
        { values: [100, 1024], frameIndices: [0] },
        { values: [0, 1024], frameIndices: [1] },
      ],
    })

    expect(linesTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Location: `./src/a.ts:5`,
        },
      ],
    ])
  })

  test(`omits zero-valued call stacks from the hottest call stacks table`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `hotLeaf`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1],
        },
        {
          name: `hotCaller`,
          url: `file:///project/src/b.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `coldLeaf`,
          url: `file:///project/src/c.ts`,
          selfCount: 5,
          selfValues: [0],
          callStack: [2, 3],
        },
        {
          name: `coldCaller`,
          url: `file:///project/src/d.ts`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `hotLeaf (./src/a.ts) ← hotCaller (./src/b.ts)`,
        },
      ],
    ])
  })

  test(`ranks a function with no self samples by its callees' time`, () => {
    // Main (ours) → extMid (stdlib, never a leaf) → extLeaf (stdlib). extMid
    // is sampled in no leaf frame, so only its callee's time places it.
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `extLeaf`,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1, 2],
        },
        { name: `extMid`, selfCount: 0, selfValues: [0] },
        {
          name: `main`,
          url: `file:///project/src/main.ts`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          Function: `extLeaf`,
          Location: `<unknown>`,
        },
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          Function: `extMid`,
          Location: `<unknown>`,
        },
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          Function: `main`,
          Location: `./src/main.ts`,
        },
      ],
    ])
  })

  test(`merges call stacks that differ only in hidden frames into one row`, () => {
    // Two call stacks share the visible suffix extApi ← main but end in
    // different leaves the entry filter hides. Without merging, the Markdown
    // would show two identical rows, each containing only its own part of the
    // value.
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `extLeafA`,
          selfCount: 3,
          selfValues: [180],
          callStack: [0, 2, 3],
        },
        {
          name: `extLeafB`,
          selfCount: 2,
          selfValues: [120],
          callStack: [1, 2, 3],
        },
        { name: `extApi`, selfCount: 0, selfValues: [0] },
        {
          name: `main`,
          url: `file:///project/src/main.ts`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => !entry.name?.startsWith(`extLeaf`),
    }

    const md = callStackProfileToMd(profile, options)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `extApi ← main (./src/main.ts)`,
        },
      ],
    ])
  })

  test(`marks hidden frames between two shown frames with an ellipsis`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1, 2],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `funcC`,
          url: `file:///project/src/c.ts`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => entry.name !== `funcB`,
    }

    const md = callStackProfileToMd(profile, options)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `funcA (./src/a.ts) ← … ← funcC (./src/c.ts)`,
        },
      ],
    ])
    expect(md).toContain(ELLIPSIS_NOTE)
  })

  test(`ends a row with an ellipsis when hidden frames precede the common call stack`, () => {
    // One call stack reaches funcC through a hidden frame and the other calls
    // it directly, so the ellipsis prints on the row instead of in the common
    // call stack.
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 6,
          selfValues: [360],
          callStack: [0, 1, 2],
        },
        {
          name: `hiddenMid`,
          url: `file:///project/src/mid.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `funcC`,
          url: `file:///project/src/c.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          selfCount: 3,
          selfValues: [180],
          callStack: [3, 2],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => !entry.name?.startsWith(`hidden`),
    }

    const md = callStackProfileToMd(profile, options)

    expect(md).toContain(`Common call stack: \`funcC\` (\`./src/c.ts\`)`)
    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `0.4ms`,
          Samples: `6`,
          'Call stack': `funcA (./src/a.ts) ← …`,
        },
        {
          '%': `33.3%`,
          Time: `0.2ms`,
          Samples: `3`,
          'Call stack': `funcB (./src/b.ts)`,
        },
      ],
    ])
    expect(md).toContain(ELLIPSIS_NOTE)
  })

  test(`shortens a location across an ellipsis`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1, 2],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `funcC`,
          url: `file:///project/src/a.ts`,
          line: 42,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => entry.name !== `funcB`,
    }

    const md = callStackProfileToMd(profile, options)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `funcA (./src/a.ts:10) ← … ← funcC (42)`,
        },
      ],
    ])
  })

  test(`marks hidden frames above the outermost shown frame and not those below the leaf`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `hiddenLeaf`,
          url: `file:///project/src/leaf.ts`,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1, 2, 3],
        },
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          selfCount: 0,
          selfValues: [0],
        },
        {
          name: `hiddenRoot`,
          url: `file:///project/src/root.ts`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => !entry.name?.startsWith(`hidden`),
    }

    const md = callStackProfileToMd(profile, options)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `funcA (./src/a.ts) ← funcB (./src/b.ts) ← …`,
        },
      ],
    ])
  })

  test(`marks the callers hidden above the common call stack`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `render`,
          selfCount: 5,
          selfValues: [300],
          callStack: [0, 1, 2],
        },
        { name: `page`, selfCount: 5, selfValues: [200], callStack: [1, 2] },
        { name: `hidden`, selfCount: 0, selfValues: [0] },
        {
          name: `parse`,
          selfCount: 5,
          selfValues: [100],
          callStack: [3, 0, 1, 2],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: ({ name }) => name !== `hidden`,
    }

    const md = callStackProfileToMd(profile, options)

    expect(md).toContain(`Common call stack: \`page\` ← …`)
    expect(callStackTables(md)).toStrictEqual([
      [
        { '%': `50.0%`, Time: `0.3ms`, Samples: `5`, 'Call stack': `render` },
        {
          '%': `16.7%`,
          Time: `0.1ms`,
          Samples: `5`,
          'Call stack': `parse ← render`,
        },
      ],
    ])
  })

  test(`has no common call stack where only hidden callers are common`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        { name: `a`, selfCount: 5, selfValues: [300], callStack: [0, 1, 4] },
        { name: `b`, selfCount: 0, selfValues: [0] },
        { name: `c`, selfCount: 5, selfValues: [100], callStack: [2, 3, 4] },
        { name: `d`, selfCount: 0, selfValues: [0] },
        { name: `hidden`, selfCount: 0, selfValues: [0] },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: ({ name }) => name !== `hidden`,
    }

    const md = callStackProfileToMd(profile, options)

    expect(md).not.toContain(`Common call stack`)
    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `a ← b ← …`,
        },
        {
          '%': `25.0%`,
          Time: `0.1ms`,
          Samples: `5`,
          'Call stack': `c ← d ← …`,
        },
      ],
    ])
  })

  test(`does not mark a hidden synthetic root`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        { name: `a`, selfCount: 5, selfValues: [300], callStack: [0, 1, 2] },
        { name: `b`, selfCount: 0, selfValues: [0] },
        { name: `(root)`, selfCount: 0, selfValues: [0] },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `a ← b`,
        },
      ],
    ])
  })

  test(`logs nothing when showEntry hides every function of a metric with no recorded values`, () => {
    const profile = makeAggregatedCallStackProfile(
      [RETAINED_HEAP_METRIC],
      [{ name: `funcA`, selfCount: 5, selfValues: [0] }],
    )

    callStackProfileToMd(profile, { showEntry: () => false })

    expectLogs([])
  })

  test(`notes a metric with no recorded values in place of its sections`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, RETAINED_HEAP_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [300, 0],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(md).toMatch(/^## CPU$/mu)
    expect(md).toContain(`## Retained heap\n\nNo bytes retained in any sample.`)
  })

  test(`notes a single metric with no recorded values in place of all sections`, () => {
    const profile = makeAggregatedCallStackProfile(
      [RETAINED_HEAP_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [0],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(md).toContain(`No bytes retained in any sample.`)
    expect(md).not.toContain(`Hottest`)
  })

  test(`keeps a call stack's module location after a file of the same name`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `leaf`,
          url: `lists`,
          selfCount: 5,
          selfValues: [200],
          callStack: [0, 1],
        },
        {
          name: `caller`,
          logicalName: `lists`,
          selfCount: 0,
          selfValues: [0],
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.2ms`,
          Samples: `5`,
          'Call stack': `leaf (lists) ← caller (lists)`,
        },
      ],
    ])
  })

  test(`breaks down a function's total by its callers`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        makeFunction(`leaf`, 3, { stack: [0, 1, 2] }),
        makeFunction(`mid`, 2, { stack: [1, 2] }),
        makeFunction(`a`, 0),
        makeFunction(`leaf`, 1, { stack: [3, 1, 4] }),
        makeFunction(`b`, 0),
      ],
    )

    const md = callStackProfileToMd(profile)

    // Only `a` called `mid` when it was the leaf.
    expect(callersTables(md, `mid`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0µs`,
          Samples: `2`,
          Caller: `a`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
    expect(totalCallersTables(md, `mid`)).toStrictEqual([
      [
        {
          '%': `83.3%`,
          Time: `5.0µs`,
          Samples: `5`,
          Caller: `a`,
          Location: `./src/a.ts:1`,
        },
        {
          '%': `16.7%`,
          Time: `1.0µs`,
          Samples: `1`,
          Caller: `b`,
          Location: `./src/b.ts:1`,
        },
      ],
    ])
  })

  test(`counts a recursive call under each caller of a function's total`, () => {
    const md = callStackProfileToMd(
      makeAggregatedCallStackProfile(
        [MICROSECONDS_METRIC],
        [
          makeFunction(`rec`, 2, { stack: [0, 0, 1] }),
          makeFunction(`main`, 0),
          makeFunction(`rec`, 1, { stack: [2, 1] }),
        ],
      ),
    )

    // Both of the call stacks with `rec` calling itself also have `main`
    // calling it, so each counts under both callers.
    expect(totalCallersTables(md, `rec`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.0µs`,
          Samples: `3`,
          Caller: `main`,
          Location: `./src/main.ts:1`,
        },
        {
          '%': `66.7%`,
          Time: `2.0µs`,
          Samples: `2`,
          Caller: `rec`,
          Location: `./src/rec.ts:1`,
        },
      ],
    ])
  })

  test(`names a profile's counts by what one of them is`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MEGABYTES_METRIC],
      [
        {
          name: `allocate`,
          url: `file:///project/src/a.ts`,
          selfCount: 4,
          selfValues: [8],
        },
      ],
      undefined,
      countMetricOf(`entry`, { improvement: `decrease` }),
    )

    const md = callStackProfileToMd(profile)

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 8\u{A0}MiB over 4 entries (2\u{A0}MiB per entry).`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Size: `8 MiB`, Entries: `4` }],
    ])
  })

  test(`ranks a metric-less profile by its counts`, () => {
    const profile = makeAggregatedCallStackProfile(
      [],
      [
        {
          name: `spawn`,
          url: `file:///project/src/a.ts`,
          selfCount: 3,
          selfValues: [],
        },
      ],
      undefined,
      countMetricOf(`goroutine`, { improvement: `decrease` }),
    )

    const md = callStackProfileToMd(profile)

    expect(profileTitles(md)).toStrictEqual([`Goroutine profile`])
    expect(summaryLines(md)).toStrictEqual([`Recorded 3 goroutines.`])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Goroutines: `3` }],
    ])
  })

  test.each([
    {
      scenario: `a count beside the metric`,
      metrics: [MICROSECONDS_METRIC],
      countMetric: CALLS,
      heading: `Total time`,
      expected: `Functions with the most time spent within the function and its callees. Every value includes callees.`,
    },
    {
      scenario: `a metric with no count`,
      metrics: [MICROSECONDS_METRIC],
      countMetric: null,
      heading: `Total time`,
      expected: `Functions with the most time spent within the function and its callees.`,
    },
    {
      scenario: `a count with no metric`,
      metrics: [],
      countMetric: CALLS,
      heading: `Total calls`,
      expected: `Functions with the most calls recorded within the function and its callees.`,
    },
  ])(
    `states that every total includes callees only where a count is beside the metric: $scenario`,
    ({ metrics, countMetric, heading, expected }) => {
      const profile = makeAggregatedCallStackProfile(
        metrics,
        [
          {
            name: `funcA`,
            url: `file:///project/src/a.ts`,
            selfCount: 5,
            selfValues: metrics.map(() => 300),
          },
        ],
        undefined,
        countMetric,
      )

      const md = callStackProfileToMd(profile)

      expect(openingParagraphs(md, heading)).toStrictEqual([expected])
    },
  )

  test(`omits the count column and the rate when the counts measure nothing`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [300],
        },
      ],
      undefined,
      null,
    )

    const md = callStackProfileToMd(profile)

    expect(summaryLines(md)).toStrictEqual([`Spent 0.3ms.`])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Time: `0.3ms` }],
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Function: `funcA`,
          Location: `./src/a.ts`,
        },
      ],
    ])
  })
})

describe(`truncated call stacks`, () => {
  /** `index → render`, whose functions are the outermost of a call stack. */
  const callers = [
    { name: `index`, url: `file:///project/src/index.ts`, ...unsampled },
    { name: `render`, url: `file:///project/src/report.ts`, ...unsampled },
  ]

  test(`states the share of the truncated call stacks and marks them`, () => {
    const profile = makeAggregatedCallStackProfile(
      [],
      [
        ...callers,
        { name: `pad`, selfCount: 3, selfValues: [], callStack: [2, 1, 0] },
        {
          name: `pad`,
          selfCount: 1,
          selfValues: [],
          callStack: [2, 1],
          truncated: true,
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(paragraphsUnderTitle(md)).toStrictEqual([
      `Collected 4 samples.`,
      `Paths starting with \`./\` or \`../\` are relative to \`/project/\`.`,
      `Call stacks missing their outermost callers account for 25.0% of the samples collected.`,
      `\`truncated\` stands for missing outermost callers.`,
    ])
    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Samples: `3`,
          'Call stack': `pad ← render (./src/report.ts) ← index (./src/index.ts)`,
        },
        {
          '%': `25.0%`,
          Samples: `1`,
          'Call stack': `pad ← render (./src/report.ts) ← truncated`,
        },
      ],
    ])
  })

  test(`keeps a truncated call stack's callers out of the common call stack`, () => {
    const profile = makeAggregatedCallStackProfile(
      [],
      [
        ...callers,
        { name: `pad`, selfCount: 3, selfValues: [], callStack: [2, 1, 0] },
        { name: `cell`, selfCount: 2, selfValues: [], callStack: [3, 1, 0] },
        {
          name: `pad`,
          selfCount: 1,
          selfValues: [],
          callStack: [2, 1],
          truncated: true,
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(md).toContain(
      `Common call stack: \`render\` (\`./src/report.ts\`) ← \`index\` (\`./src/index.ts\`)`,
    )
    expect(callStackTables(md)).toStrictEqual([
      [
        { '%': `50.0%`, Samples: `3`, 'Call stack': `pad` },
        { '%': `33.3%`, Samples: `2`, 'Call stack': `cell` },
        {
          '%': `16.7%`,
          Samples: `1`,
          'Call stack': `pad ← render (./src/report.ts) ← truncated`,
        },
      ],
    ])
  })

  test(`have no common call stack among themselves`, () => {
    const profile = makeAggregatedCallStackProfile(
      [],
      [
        ...callers,
        {
          name: `pad`,
          selfCount: 3,
          selfValues: [],
          callStack: [2, 1],
          truncated: true,
        },
        {
          name: `cell`,
          selfCount: 1,
          selfValues: [],
          callStack: [3, 1],
          truncated: true,
        },
      ],
    )

    const md = callStackProfileToMd(profile)

    expect(md).not.toContain(`Common call stack`)
    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Samples: `3`,
          'Call stack': `pad ← render (./src/report.ts) ← truncated`,
        },
        {
          '%': `25.0%`,
          Samples: `1`,
          'Call stack': `cell ← render (./src/report.ts) ← truncated`,
        },
      ],
    ])
  })

  const complete = { name: `pad`, selfCount: 3, selfValues: [] }
  const truncated = { ...complete, selfCount: 1, truncated: true }

  test(`state both sides' shares in a diff where either side has one`, () => {
    const md = callStackProfileDiffToMd(
      makeAggregatedCallStackProfile([], [complete]),
      makeAggregatedCallStackProfile([], [complete, truncated]),
    )

    expect(paragraphsUnderTitle(md)).toContain(
      `Call stacks missing their outermost callers account for 0.0% → 25.0% of the samples collected.`,
    )
  })

  test(`state no share in a diff where neither side has one`, () => {
    const md = callStackProfileDiffToMd(
      makeAggregatedCallStackProfile([], [complete]),
      makeAggregatedCallStackProfile([], [complete]),
    )

    expect(md).not.toContain(`missing their outermost callers`)
  })
})

describe(`formatCallStackProfile of a diff`, () => {
  test(`states each side's totals and the change between them`, () => {
    const profileOf = (selfCount: number) =>
      makeAggregatedCallStackProfile(
        [MICROSECONDS_METRIC],
        [
          {
            name: `funcA`,
            url: `file:///project/src/a.ts`,
            selfCount,
            selfValues: [selfCount * 20],
          },
        ],
      )

    const md = callStackProfileDiffToMd(profileOf(5), profileOf(10))

    expect(profileTitles(md)).toStrictEqual([`CPU profile diff`])
    expect(summaryLines(md)).toStrictEqual([
      `Spent 0.1ms → 0.2ms (+0.10ms, +100.0%) over 5 → 10 samples (20.0µs per sample).`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Ours`,
          Change: `+100.0%`,
          Delta: `+0.10ms`,
          '%': `100.0%`,
          Time: `0.1ms → 0.2ms`,
          Samples: `5 → 10`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `a count beside the metric`,
      countMetric: SAMPLES,
      expected: [`Every value includes callees.`],
    },
    { scenario: `a metric with no count`, countMetric: null, expected: [] },
  ])(
    `states above the changes and their breakdowns that every total includes callees only where a count is beside the metric: $scenario`,
    ({ countMetric, expected }) => {
      const profileOf = (selfCount: number) =>
        makeAggregatedCallStackProfile(
          [MICROSECONDS_METRIC],
          [
            {
              name: `funcA`,
              url: `file:///project/src/a.ts`,
              selfCount,
              selfValues: [selfCount * 20],
            },
          ],
          undefined,
          countMetric,
        )

      const md = callStackProfileDiffToMd(profileOf(5), profileOf(10))

      expect(openingParagraphs(md, `Total time`)).toStrictEqual(expected)
    },
  )

  test(`states an unchanged total once, with no change`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [100],
        },
      ],
    )

    const md = callStackProfileDiffToMd(profile, profile)

    expect(summaryLines(md)).toStrictEqual([
      `Spent 0.1ms over 5 samples (20.0µs per sample).`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Ours`,
          Change: `0.0%`,
          Delta: `0ms`,
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `5`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `both sides' durations`,
      baseDuration: 1000,
      currentDuration: 4000,
      duration: `1.00s → 4.00s recording (2.00 → 0.50 cores busy on average)`,
    },
    {
      scenario: `an unchanged duration once`,
      baseDuration: 1000,
      currentDuration: 1000,
      duration: `1.00s recording (2.00 cores busy on average)`,
    },
    {
      scenario: `a dash for a side with no duration`,
      baseDuration: undefined,
      currentDuration: 4000,
      duration: `— → 4.00s recording (— → 0.50 cores busy on average)`,
    },
  ])(`states $scenario`, ({ baseDuration, currentDuration, duration }) => {
    const profile = makeAggregatedCallStackProfile(
      [CPU_MILLISECONDS_METRIC],
      [{ name: `work`, selfCount: 2, selfValues: [2000] }],
    )

    const md = callStackProfileDiffToMd(
      { ...profile, duration: baseDuration },
      { ...profile, duration: currentDuration },
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 2.00s over 2 samples (1.00s per sample) in a ${duration}.`,
    ])
  })

  test.each([
    {
      side: `base`,
      baseMetric: CPU_MILLISECONDS_METRIC,
      currentMetric: MILLISECONDS_METRIC,
      cores: `2.00 → —`,
    },
    {
      side: `current`,
      baseMetric: MILLISECONDS_METRIC,
      currentMetric: CPU_MILLISECONDS_METRIC,
      cores: `— → 2.00`,
    },
  ])(
    `states busy cores for the $side alone when only its time is CPU time`,
    ({ baseMetric, currentMetric, cores }) => {
      const profileOf = (metric: Metric) => ({
        ...makeAggregatedCallStackProfile(
          [metric],
          [{ name: `work`, selfCount: 2, selfValues: [2000] }],
        ),
        duration: 1000,
      })

      const md = callStackProfileDiffToMd(
        profileOf(baseMetric),
        profileOf(currentMetric),
      )

      expect(summaryLines(md)).toStrictEqual([
        `Spent 2.00s over 2 samples (1.00s per sample) in a 1.00s recording (${cores} cores busy on average).`,
      ])
    },
  )

  test(`states the change in the counts of a profile with no metrics`, () => {
    const profileOf = (selfCount: number) =>
      makeAggregatedCallStackProfile(
        [],
        [
          {
            name: `wait`,
            url: `file:///project/src/a.ts`,
            selfCount,
            selfValues: [],
          },
        ],
        undefined,
        INTERRUPTIBLE_SLEEPS_METRIC,
      )

    const md = callStackProfileDiffToMd(profileOf(4), profileOf(6))

    expect(profileTitles(md)).toStrictEqual([
      `Interruptible sleep profile diff`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Slept 4 → 6 times (+2 times, +50.0%).`,
    ])
  })

  test(`dashes the rate of a side that counted nothing`, () => {
    const base = makeAggregatedCallStackProfile(
      [BYTES_METRIC],
      [],
      undefined,
      countMetricOf(`object`, { improvement: `decrease` }),
    )
    const current = makeAggregatedCallStackProfile(
      [BYTES_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 2,
          selfValues: [512],
        },
      ],
      undefined,
      countMetricOf(`object`, { improvement: `decrease` }),
    )

    const md = callStackProfileDiffToMd(base, current)

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 0\u{A0}B → 512\u{A0}B (+512\u{A0}B, new) over 0 → 2 objects (— → 256\u{A0}B per object).`,
    ])
  })

  test.each([
    {
      base: { line: 10 },
      current: { line: 90 },
      location: `./src/a.ts:10 → 90`,
    },
    {
      base: { line: 20, column: 5 },
      current: { line: 20, column: 9 },
      location: `./src/a.ts:20:5 → 20:9`,
    },
    { base: { line: 10 }, current: { line: 10 }, location: `./src/a.ts:10` },
    { base: {}, current: { line: 10 }, location: `./src/a.ts:? → 10` },
  ])(
    `shows both locations of functions paired at $base and $current`,
    ({ base: basePosition, current: currentPosition, location }) => {
      const profileAt = (
        position: { line?: number; column?: number },
        selfCount: number,
      ) =>
        makeAggregatedCallStackProfile(
          [MICROSECONDS_METRIC],
          [
            {
              name: `funcA`,
              url: `file:///project/src/a.ts`,
              ...position,
              selfCount,
              selfValues: [selfCount * 20],
            },
          ],
        )

      const md = callStackProfileDiffToMd(
        profileAt(basePosition, 5),
        profileAt(currentPosition, 10),
      )

      expect(
        categoryRankingTables(md, `Self time`, `Regressions`),
      ).toStrictEqual({
        Ours: [
          {
            '%': `100.0%`,
            Change: `+100.0%`,
            Delta: `+0.10ms`,
            Time: `0.1ms → 0.2ms`,
            Samples: `5 → 10`,
            Function: `funcA`,
            Location: location,
          },
        ],
      })
    },
  )

  test(`notes the unchanged metric while detailing the changed one in a multi-metric diff`, () => {
    const base = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, MEGABYTES_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [100, 100],
        },
      ],
    )
    // Only the CPU metric changes. The heap metric is identical on both sides.
    const current = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, MEGABYTES_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [200, 100],
        },
      ],
    )

    const md = callStackProfileDiffToMd(base, current)

    expect(md).toMatch(/^## CPU$/mu)
    expect(md).toMatch(/^## Heap$/mu)
    expect(rankingTables(md, `Self time`, `Regressions`)).toHaveLength(1)
    expect(md).toContain(
      `No function differed in bytes allocated within the function body, excluding callees.`,
    )
    expect(md).toContain(
      `No function differed in bytes allocated within the function and its callees.`,
    )
  })

  test(`warns once when showEntry would hide every function in a multi-metric diff`, () => {
    const makeSide = (cpu: number) =>
      makeAggregatedCallStackProfile(
        [MICROSECONDS_METRIC, MEGABYTES_METRIC],
        [{ name: `funcA`, selfCount: 5, selfValues: [cpu, 100] }],
      )

    const md = callStackProfileDiffToMd(makeSide(100), makeSide(200), {
      showEntry: () => false,
    })

    expectLogs([
      `warn: entry filter ignored because it hides every function, so all functions are shown`,
    ])
    expect(rankingTables(md, `Self time`, `Regressions`)).toHaveLength(1)
  })

  test(`notes a metric with no recorded values on either side in place of its sections`, () => {
    const base = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, RETAINED_HEAP_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [100, 0],
        },
      ],
    )
    const current = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, RETAINED_HEAP_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [200, 0],
        },
      ],
    )

    const md = callStackProfileDiffToMd(base, current)

    expect(md).toMatch(/^## CPU$/mu)
    expect(md).toContain(`## Retained heap\n\nNo bytes retained in any sample.`)
    expect(md).not.toContain(`No function differed in bytes retained`)
  })

  test(`omits a metric's heading when hidden entries leave it without sections`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC, MEGABYTES_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          selfCount: 5,
          selfValues: [100, 100],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          selfCount: 5,
          selfValues: [0, 100],
        },
      ],
    )
    // Hiding funcA leaves the CPU metric with no active shown function, so
    // its heading should not dangle without sections, while the heap metric's
    // sections still show funcB.
    const options: ProfileToMdOptions = {
      showEntry: entry => entry.name !== `funcA`,
    }

    const md = callStackProfileDiffToMd(profile, profile, options)

    expect(md).not.toMatch(/^## CPU$/mu)
    expect(md).toMatch(/^## Heap$/mu)
  })
})

describe(`formatCallStackProfile of a diff: callers and callees`, () => {
  const base = makeAggregatedCallStackProfile(
    [MICROSECONDS_METRIC],
    [
      makeFunction(`leaf`, 4, { stack: [0, 1] }),
      makeFunction(`parent`, 0),
      makeFunction(`leaf`, 1, { stack: [2, 3] }),
      makeFunction(`gone`, 0),
    ],
  )
  const current = makeAggregatedCallStackProfile(
    [MICROSECONDS_METRIC],
    [
      makeFunction(`leaf`, 6, { stack: [0, 1] }),
      makeFunction(`parent`, 0),
      makeFunction(`leaf`, 2, { stack: [2, 3] }),
      makeFunction(`other`, 0),
    ],
  )
  const md = callStackProfileDiffToMd(base, current)

  test(`pairs each function's callers across the sides`, () => {
    expect(callersTables(md, `leaf`)).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+2.00µs`,
          '%': `0.0% → 25.0%`,
          Time: `0ms → 2.0µs`,
          Samples: `0 → 2`,
          Caller: `other`,
          Location: `./src/other.ts:1`,
        },
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `80.0% → 75.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Caller: `parent`,
          Location: `./src/parent.ts:1`,
        },
        {
          Change: `removed`,
          Delta: `-1.00µs`,
          '%': `20.0% → 0.0%`,
          Time: `1.0µs → 0ms`,
          Samples: `1 → 0`,
          Caller: `gone`,
          Location: `./src/gone.ts:1`,
        },
      ],
    ])
  })

  test(`pairs call stacks across the sides by their functions`, () => {
    expect(
      rankingTables(md, `Hottest call stacks`, `Regressions`),
    ).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+2.00µs`,
          '%': `0.0% → 25.0%`,
          Time: `0ms → 2.0µs`,
          Samples: `0 → 2`,
          'Call stack': `leaf (./src/leaf.ts:1) ← other (./src/other.ts:1)`,
        },
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `80.0% → 75.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          'Call stack': `leaf (./src/leaf.ts:1) ← parent (./src/parent.ts:1)`,
        },
      ],
    ])
    expect(
      rankingTables(md, `Hottest call stacks`, `Improvements`),
    ).toStrictEqual([
      [
        {
          Change: `removed`,
          Delta: `-1.00µs`,
          '%': `20.0% → 0.0%`,
          Time: `1.0µs → 0ms`,
          Samples: `1 → 0`,
          'Call stack': `leaf (./src/leaf.ts:1) ← gone (./src/gone.ts:1)`,
        },
      ],
    ])
  })

  test(`pairs each function's callees across the sides`, () => {
    expect(calleesTables(md, `parent`)).toStrictEqual([
      [
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `100.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Callee: `leaf`,
          Location: `./src/leaf.ts:1`,
        },
      ],
    ])
    expect(calleesTables(md, `other`)).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+2.00µs`,
          '%': `0.0% → 100.0%`,
          Time: `0ms → 2.0µs`,
          Samples: `0 → 2`,
          Callee: `leaf`,
          Location: `./src/leaf.ts:1`,
        },
      ],
    ])
    expect(calleesTables(md, `gone`)).toStrictEqual([
      [
        {
          Change: `removed`,
          Delta: `-1.00µs`,
          '%': `100.0% → 0.0%`,
          Time: `1.0µs → 0ms`,
          Samples: `1 → 0`,
          Callee: `leaf`,
          Location: `./src/leaf.ts:1`,
        },
      ],
    ])
  })

  test(`omits the callers the entry filter hides on both sides`, () => {
    const md = callStackProfileDiffToMd(base, current, {
      showEntry: entry => entry.name !== `other`,
    })

    expect(callersTables(md, `leaf`)).toStrictEqual([
      [
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `80.0% → 75.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Caller: `parent`,
          Location: `./src/parent.ts:1`,
        },
        {
          Change: `removed`,
          Delta: `-1.00µs`,
          '%': `20.0% → 0.0%`,
          Time: `1.0µs → 0ms`,
          Samples: `1 → 0`,
          Caller: `gone`,
          Location: `./src/gone.ts:1`,
        },
      ],
    ])
  })
})

describe(`formatCallStackProfile of a diff: call stacks`, () => {
  const formatDiff = (
    base: ReturnType<typeof makeFunction>[],
    current: ReturnType<typeof makeFunction>[],
    options?: ProfileToMdOptions,
  ) =>
    callStackProfileDiffToMd(
      makeAggregatedCallStackProfile([MICROSECONDS_METRIC], base),
      makeAggregatedCallStackProfile([MICROSECONDS_METRIC], current),
      options,
    )

  const callStacksSection = (md: string) =>
    mdastToMarkdown(
      nodesUnderHeading(parseMd(md), `Hottest call stacks`) as RootContent[],
    )

  test(`states that no call stack differed when every call stack is unchanged`, () => {
    const profile = [
      makeFunction(`leaf`, 4, { stack: [0, 1] }),
      makeFunction(`parent`, 0),
    ]

    expect(callStacksSection(formatDiff(profile, profile))).toBe(
      `No call stack differed in time spent in its leaf frame.\n`,
    )
  })

  test.each([
    { side: `base`, hiddenLine: 1 },
    { side: `current`, hiddenLine: 5 },
  ])(
    `pairs a call stack whose frame the filter hides on the $side side only`,
    ({ hiddenLine }) => {
      const options: ProfileToMdOptions = {
        showEntry: entry =>
          entry.name !== `middle` || entry.location?.line !== hiddenLine,
      }

      const md = formatDiff(
        [
          makeFunction(`leaf`, 4, { stack: [0, 1, 2] }),
          makeFunction(`middle`, 0),
          makeFunction(`parent`, 0),
        ],
        [
          makeFunction(`leaf`, 6, { stack: [0, 1, 2] }),
          makeFunction(`middle`, 0, { line: 5 }),
          makeFunction(`parent`, 0),
        ],
        options,
      )

      expect(
        rankingTables(md, `Hottest call stacks`, `Regressions`),
      ).toStrictEqual([
        [
          {
            Change: `+50.0%`,
            Delta: `+2.00µs`,
            '%': `100.0%`,
            Time: `4.0µs → 6.0µs`,
            Samples: `4 → 6`,
            'Call stack': `leaf (./src/leaf.ts:1) ← middle (./src/middle.ts:5) ← parent (./src/parent.ts:1)`,
          },
        ],
      ])
      expect(
        rankingTables(md, `Hottest call stacks`, `Improvements`),
      ).toStrictEqual([])
    },
  )

  test(`takes the common call stack's locations from the current side`, () => {
    const md = formatDiff(
      [
        makeFunction(`gone`, 5, { stack: [0, 1] }),
        makeFunction(`parent`, 0),
        makeFunction(`leaf`, 3, { stack: [2, 1] }),
      ],
      [
        makeFunction(`leaf`, 1, { stack: [0, 1] }),
        makeFunction(`parent`, 0, { line: 5 }),
      ],
    )

    expect(callStacksSection(md)).toBe(
      [
        `### Improvements`,
        ``,
        `Call stacks with the largest decrease in time spent in their leaf frame.`,
        ``,
        `Common call stack: \`parent\` (\`./src/parent.ts:5\`)`,
        ``,
        `|  Change |   Delta |              % |          Time | Samples | Call stack                 |`,
        `| ------: | ------: | -------------: | ------------: | ------: | -------------------------- |`,
        `| removed | -5.00µs |   62.5% → 0.0% |   5.0µs → 0ms |   5 → 0 | \`gone\` (\`./src/gone.ts:1\`) |`,
        `|  -66.7% | -2.00µs | 37.5% → 100.0% | 3.0µs → 1.0µs |   3 → 1 | \`leaf\` (\`./src/leaf.ts:1\`) |`,
        ``,
      ].join(`\n`),
    )
  })
})

describe(`a profile whose observations are recorded in another order`, () => {
  const locatedFrames = [`main`, `parse`, `print`].map((name, index) => ({
    name,
    definition: {
      type: `file` as const,
      urlOrPath: `file:///project/src/a.ts`,
      position: { line: 10 * (index + 1) },
    },
  }))
  // Only their display names tell these functions apart.
  const moduleFrames = [`/lib/a.so`, `/lib/b.so`].map(module => ({
    name: `visit`,
    module,
  }))
  const frames = [...locatedFrames, ...moduleFrames]

  // A few functions and values make most rows tie.
  const observations = fc.array(
    fc.record({
      frameIndices: fc.array(fc.nat({ max: frames.length - 1 }), {
        minLength: 1,
        maxLength: 4,
      }),
      values: fc.tuple(fc.integer({ min: 1, max: 3 })),
      executingLine: fc.integer({ min: 1, max: 3 }),
      truncated: fc.boolean(),
    }),
    { minLength: 1, maxLength: 10 },
  )
  const reordered = observations.chain(original =>
    fc.record({
      original: fc.constant(original),
      shuffled: fc.shuffledSubarray(original, { minLength: original.length }),
    }),
  )

  const aggregate = (
    observations: CallStackProfile[`observations`],
  ): AggregatedCallStackProfile =>
    new CallStackProfileAggregator({
      type: `call-stack-profile`,
      frames,
      metrics: [MICROSECONDS_METRIC],
      countMetric: SAMPLES,
      observations,
    }).aggregate(resolveProfileToMdOptions({ baseURL: `/project` }), {
      format: `v8-cpu-profile`,
      origin: `unknown`,
    })

  // A small top N truncates the rankings, so ties decide which rows show.
  const options = { topN: 2 }

  test.prop([reordered], { numRuns: 30 })(
    `formats as the same Markdown`,
    ({ original, shuffled }) => {
      expect(callStackProfileToMd(aggregate(shuffled), options)).toBe(
        callStackProfileToMd(aggregate(original), options),
      )
    },
  )

  test.prop([reordered, reordered], { numRuns: 30 })(
    `formats as the same Markdown in a diff`,
    (base, current) => {
      expect(
        callStackProfileDiffToMd(
          aggregate(base.shuffled),
          aggregate(current.shuffled),
          options,
        ),
      ).toBe(
        callStackProfileDiffToMd(
          aggregate(base.original),
          aggregate(current.original),
          options,
        ),
      )
    },
  )

  test(`differs in no function when its values are fractions`, () => {
    const observations = [0.1, 0.2, 0.3].map(value => ({
      frameIndices: [1, 0],
      values: [value] as [number],
    }))

    const md = callStackProfileDiffToMd(
      aggregate(observations),
      aggregate(observations.toReversed()),
    )

    expect(md).toContain(
      `No function differed in time spent within the function body, excluding callees.`,
    )
    expect(md).toContain(`No call path differed`)
    expect(md).not.toMatch(/^#+ (?:Regressions|Improvements)$/mu)
    expect(md).not.toContain(`~0%`)
  })

  test(`ranks functions whose fractional values changed equally by name`, () => {
    const weights = [1000.1, 2000.7, 3000.4]
    const observe = (frameIndex: number, values: number[]) =>
      values.map(value => ({
        frameIndices: [frameIndex],
        values: [value] as [number],
      }))

    const md = callStackProfileDiffToMd(
      aggregate([
        ...observe(0, weights),
        ...observe(1, weights),
        ...observe(2, weights),
      ]),
      aggregate([
        ...observe(0, [0.1, ...weights]),
        ...observe(1, [...weights, 0.1]),
        ...observe(2, [...weights, 0.1]),
      ]),
      options,
    )

    const row = (name: string, line: number) => ({
      Change: `~0%`,
      Delta: `+0.10µs`,
      '%': `33.3%`,
      Time: `6.0ms`,
      Samples: `3 → 4`,
      Function: name,
      Location: `./src/a.ts:${line}`,
    })
    expect(selfTimeTables(md)).toStrictEqual([
      [row(`main`, 10), row(`parse`, 20)],
    ])
  })
})
