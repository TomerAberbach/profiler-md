import { expect, test } from 'vitest'
import {
  selfValuesTables,
  totalValuesTables,
} from '../../modalities/call-graph/testing.ts'
import { profileTitles, totalCallersTables } from '../../testing.ts'
import { breakdownTables, convertTraceEvents } from './testing.ts'

const MAIN = `main (/app/main.py:1)`
const VISIT = `visit (/app/tree.py:10)`

/** A call in VizTracer's shape, timed in milliseconds. */
const call = (name: string, start: number, time: number, tid = 1) => ({
  ph: `X`,
  cat: `FEE`,
  name,
  pid: 1,
  tid,
  ts: start * 1000,
  dur: time * 1000,
})

test(`sums the calls of each function, counting a recursive call's time once`, () => {
  const md = convertTraceEvents({
    traceEvents: [
      // VizTracer writes a call when it returns, so a callee precedes its caller.
      call(`builtins.len`, 3, 1),
      call(VISIT, 2, 3),
      call(VISIT, 1, 8),
      call(MAIN, 0, 10),
    ],
    viztracer_metadata: {},
  })

  expect(profileTitles(md)).toStrictEqual([`Execution time profile`])
  expect(selfValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `70.0%`,
        Time: `7.0ms`,
        Function: `visit`,
        Location: `/app/tree.py:10`,
      },
      {
        '%': `20.0%`,
        Time: `2.0ms`,
        Function: `main`,
        Location: `/app/main.py:1`,
      },
      {
        '%': `10.0%`,
        Time: `1.0ms`,
        Function: `len`,
        Location: `builtins`,
      },
    ],
  ])
  expect(totalValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `10.0ms`,
        Function: `main`,
        Location: `/app/main.py:1`,
      },
      {
        '%': `80.0%`,
        Time: `8.0ms`,
        Function: `visit`,
        Location: `/app/tree.py:10`,
      },
      {
        '%': `10.0%`,
        Time: `1.0ms`,
        Function: `len`,
        Location: `builtins`,
      },
    ],
  ])
  expect(totalCallersTables(md, `visit`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `8.0ms`,
        Calls: `1`,
        Caller: `main`,
        Location: `/app/main.py:1`,
      },
      {
        '%': `37.5%`,
        Time: `3.0ms`,
        Calls: `1`,
        Caller: `visit`,
        Location: `/app/tree.py:10`,
      },
    ],
  ])
})

test(`nests no call in a call of another thread`, () => {
  const md = convertTraceEvents({
    traceEvents: [call(MAIN, 0, 10), call(VISIT, 2, 5, 2)],
    viztracer_metadata: {},
  })

  expect(selfValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Time: `10.0ms`,
        Function: `main`,
        Location: `/app/main.py:1`,
      },
      {
        '%': `33.3%`,
        Time: `5.0ms`,
        Function: `visit`,
        Location: `/app/tree.py:10`,
      },
    ],
  ])
})

test(`converts the events beside the calls to a trace`, () => {
  const md = convertTraceEvents({
    traceEvents: [
      { ...call(`load data`, 1, 4), cat: `custom` },
      call(MAIN, 0, 10),
    ],
    viztracer_metadata: {},
  })

  expect(profileTitles(md)).toStrictEqual([`Execution time profile`, `Trace`])
  expect(breakdownTables(md, `Longest instances`, `load data`)).toStrictEqual([
    [{ '%': `100.0%`, Time: `4.0ms`, Start: `0ms`, Thread: `(unnamed)` }],
  ])
})

test.each([`FEE`, `fee`])(
  `reads the calls of a file cut short before VizTracer's own keys: %s`,
  cat => {
    const md = convertTraceEvents([{ ...call(MAIN, 0, 10), cat }])

    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Function: `main`,
          Location: `/app/main.py:1`,
        },
      ],
    ])
  },
)

test.each([
  {
    scenario: `a callee's rounded end is past its caller's`,
    callee: { ts: 0.125, dur: 0.12500000001 },
    caller: { ts: 0.042, dur: 0.2079 },
  },
  {
    scenario: `a callee has its caller's start and end`,
    callee: { ts: 0.042, dur: 0.2 },
    caller: { ts: 0.042, dur: 0.2 },
  },
])(`nests a callee in its caller where $scenario`, ({ callee, caller }) => {
  const md = convertTraceEvents({
    traceEvents: [
      { ...call(VISIT, 0, 0), ...callee },
      { ...call(MAIN, 0, 0), ...caller },
    ],
    viztracer_metadata: {},
  })

  const callers = totalCallersTables(md, `visit`).flat()
  expect(callers.map(({ Caller }) => Caller)).toStrictEqual([`main`])
})
