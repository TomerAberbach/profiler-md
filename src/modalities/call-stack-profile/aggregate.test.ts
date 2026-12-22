import { expect, test } from 'vitest'
import {
  calleesTables,
  categoryTables,
  linesTables,
  summaryLines,
} from '../../testing.ts'
import type { FunctionCategory } from '../category-sets.ts'
import { MICROSECONDS_METRIC } from '../metrics.ts'
import type { StackFrame } from '../stack-frame.ts'
import {
  callStackProfileToMd,
  callStackTables,
  convertCallStackProfile,
  makeAggregatedCallStackProfile,
  selfSamplesTables,
  selfTimeTables,
  totalTimeTables,
} from './testing.ts'

/** A frame in `./src/<name>.ts`, at {@link executingLine} when recorded. */
const makeFrame = (name: string, executingLine?: number): StackFrame => ({
  name,
  definition: { type: `file`, urlOrPath: `/project/src/${name}.ts` },
  ...(executingLine !== undefined && { executing: { line: executingLine } }),
})

test(`counts a recursive function once per call stack in its total`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`factorial`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [100], frameIndices: [0, 0, 0] },
      { values: [200], frameIndices: [0] },
    ],
  })

  expect(totalTimeTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.3ms`,
        Samples: `2`,
        Function: `factorial`,
        Location: `./src/factorial.ts`,
      },
    ],
  ])
})

test(`counts a callee called twice by one caller in a call stack once`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`isEven`), makeFrame(`isOdd`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [{ values: [100], frameIndices: [1, 0, 1, 0] }],
  })

  expect(calleesTables(md, `isEven`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.1ms`,
        Samples: `1`,
        Callee: `isOdd`,
        Location: `./src/isOdd.ts`,
      },
    ],
  ])
})

test(`breaks a function down by the executing lines its leaf frames record`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`work`, 20), makeFrame(`work`, 22), makeFrame(`main`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [100], frameIndices: [0, 2] },
      { values: [300], frameIndices: [1, 2] },
    ],
  })

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.4ms`,
        Samples: `2`,
        Function: `work`,
        Location: `./src/work.ts`,
      },
    ],
  ])
  expect(linesTables(md, `work`)).toStrictEqual([
    [
      {
        '%': `75.0%`,
        Time: `0.3ms`,
        Samples: `1`,
        Location: `./src/work.ts:22`,
      },
      {
        '%': `25.0%`,
        Time: `0.1ms`,
        Samples: `1`,
        Location: `./src/work.ts:20`,
      },
    ],
  ])
})

test(`sums the line metrics of every frame of a function by line`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`work`), makeFrame(`work`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [100], count: 2, frameIndices: [0] },
      { values: [100], count: 1, frameIndices: [1] },
    ],
    lineMetrics: [
      {
        frame: 0,
        lines: [
          { line: 8, count: 1, values: [100] },
          { line: 5, count: 1, values: [100] },
        ],
      },
      { frame: 1, lines: [{ line: 5, count: 1, values: [100] }] },
    ],
  })

  expect(linesTables(md, `work`)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Time: `0.2ms`,
        Samples: `2`,
        Location: `./src/work.ts:5`,
      },
      {
        '%': `33.3%`,
        Time: `0.1ms`,
        Samples: `1`,
        Location: `./src/work.ts:8`,
      },
    ],
  ])
})

test(`attributes every observation with no call stack to one function`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`main`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [100], frameIndices: [] },
      { values: [50], frameIndices: [0] },
      { values: [100], frameIndices: [] },
    ],
  })

  expect(summaryLines(md)).toStrictEqual([
    `Spent 0.3ms over 3 samples (83.3µs per sample).`,
  ])
  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `80.0%`,
        Time: `0.2ms`,
        Samples: `2`,
        Function: `(no call stack)`,
        Location: `<unknown>`,
      },
      {
        '%': `20.0%`,
        Time: `0.1ms`,
        Samples: `1`,
        Function: `main`,
        Location: `./src/main.ts`,
      },
    ],
  ])
})

test(`counts an observation whose value is 0`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`main`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [300], frameIndices: [0] },
      { values: [0], frameIndices: [0] },
    ],
  })

  expect(summaryLines(md)).toStrictEqual([
    `Spent 0.3ms over 2 samples (150.0µs per sample).`,
  ])
})

test(`sums the observations that share a call stack ID`, () => {
  const md = convertCallStackProfile({
    frames: [makeFrame(`work`), makeFrame(`main`)],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { id: 7, values: [100], count: 2, frameIndices: [0, 1] },
      { id: 7, values: [100], count: 3, frameIndices: [0, 1] },
    ],
  })

  expect(callStackTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.5ms`,
        Samples: `5`,
        'Call stack': `work (./src/work.ts) ← main (./src/main.ts)`,
      },
    ],
  ])
})

test(`leaves the frames the origin drops out of every call stack`, () => {
  const md = convertCallStackProfile(
    {
      frames: [
        { name: `app.py:work:20` },
        { name: `app.py:main:10` },
        { name: `tid:1` },
      ],
      metrics: [],
      observations: [{ values: [], count: 6, frameIndices: [0, 1, 2] }],
    },
    { context: { format: `collapsed`, origin: `tachyon` } },
  )

  expect(callStackTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Samples: `6`,
        'Call stack': `work (app.py) ← main`,
      },
    ],
  ])
})

test(`sums each category's functions by the category categorizeFunction returns`, () => {
  const md = convertCallStackProfile(
    {
      frames: [makeFrame(`main`), makeFrame(`parse`), makeFrame(`print`)],
      metrics: [MICROSECONDS_METRIC],
      observations: [
        { values: [100], frameIndices: [0] },
        { values: [100], frameIndices: [1, 0] },
        { values: [200], frameIndices: [2, 0] },
      ],
    },
    {
      categorizeFunction: ({ name }) =>
        name === `main` ? `ours` : `third-party`,
    },
  )

  expect(categoryTables(md)).toStrictEqual([
    [
      { Category: `Third-party`, '%': `75.0%`, Time: `0.3ms`, Samples: `2` },
      { Category: `Ours`, '%': `25.0%`, Time: `0.1ms`, Samples: `1` },
    ],
  ])
})

test(`passes categorizeFunction each function with its inferred category`, () => {
  const received = new Map<string, FunctionCategory>()

  convertCallStackProfile(
    {
      frames: [
        {
          name: `main`,
          definition: { type: `file`, urlOrPath: `file:///app/main.js` },
        },
        {
          name: `parse`,
          definition: {
            type: `file`,
            urlOrPath: `file:///app/node_modules/csv/index.js`,
          },
        },
      ],
      metrics: [],
      observations: [
        { values: [], count: 1, frameIndices: [1, 0] },
        { values: [], count: 1, frameIndices: [] },
      ],
    },
    {
      context: { format: `v8-cpu-profile`, origin: `node` },
      categorizeFunction: ({ name, category }) => {
        received.set(name, category)
        return category
      },
    },
  )

  expect(received).toStrictEqual(
    new Map([
      [`parse`, `third-party`],
      [`main`, `ours`],
      [`(no call stack)`, `unknown`],
    ]),
  )
})

test(`replaces the marker an origin roots a call stack at with the truncated mark`, () => {
  const md = convertCallStackProfile(
    {
      frames: [{ name: `pad_rows` }, { name: `excimer_truncated` }],
      metrics: [],
      observations: [{ values: [], count: 2, frameIndices: [0, 1] }],
    },
    { context: { format: `collapsed`, origin: `excimer` } },
  )

  expect(callStackTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Samples: `2`,
        'Call stack': `pad_rows ← truncated`,
      },
    ],
  ])
})

test(`keeps a truncation frame with no frame below it as a frame`, () => {
  const md = convertCallStackProfile(
    {
      frames: [{ name: `excimer_truncated` }],
      metrics: [],
      observations: [{ values: [], count: 2, frameIndices: [0] }],
    },
    { context: { format: `collapsed`, origin: `excimer` } },
  )

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Samples: `2`,
        Function: `excimer_truncated`,
        Location: `<unknown>`,
      },
    ],
  ])
})

test(`keeps a function in a file and one in a module of the same name apart`, () => {
  const profile = makeAggregatedCallStackProfile(
    [MICROSECONDS_METRIC],
    [
      {
        name: `sort`,
        url: `lists`,
        selfCount: 5,
        selfValues: [200],
      },
      {
        name: `sort`,
        logicalName: `lists`,
        selfCount: 5,
        selfValues: [100],
      },
    ],
  )

  const md = callStackProfileToMd(profile)

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Time: `0.2ms`,
        Samples: `5`,
        Function: `sort`,
        Location: `lists`,
      },
      {
        '%': `33.3%`,
        Time: `0.1ms`,
        Samples: `5`,
        Function: `sort`,
        Location: `lists`,
      },
    ],
  ])
})
