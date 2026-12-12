import { expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  linesTables,
  rankingTables,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { BYTES_METRIC } from '../metrics.ts'
import { matchCallGraphs } from './diff.ts'
import { formatCallGraphDiff } from './format.ts'
import {
  diffCallGraphs,
  INSTRUCTIONS,
  makeAggregatedCallGraph,
} from './testing.ts'

const options = resolveProfileToMdOptions({ baseURL: `/project` })

test(`leaves call graphs with no metric in common unmatched`, () => {
  const base = makeAggregatedCallGraph([], { metrics: [INSTRUCTIONS] })
  const current = makeAggregatedCallGraph([], { metrics: [BYTES_METRIC] })

  expect(matchCallGraphs(base, current)).toStrictEqual({
    type: `unmatched`,
    reason: `cannot diff profiles with no metrics in common`,
  })
})

test(`pairs each function and its calls across the sides`, () => {
  const makeGraph = (mainSelf: number, compressSelf: number) =>
    makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [mainSelf],
        arcs: [{ callee: 1, callCount: 1, totalValues: [compressSelf] }],
      },
      {
        name: `compress`,
        url: `file:///project/src/compress.c`,
        selfValues: [compressSelf],
      },
    ])

  const diff = diffCallGraphs(makeGraph(100, 200), makeGraph(80, 300), options)
  const md = mdastToMarkdown(formatCallGraphDiff(diff, options))

  expect(summaryLines(md)).toStrictEqual([
    `Recorded 300 → 380 instructions (+80 instructions, +26.7%).`,
  ])
  expect(rankingTables(md, `Self instructions`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+50.0%`,
        Delta: `+100`,
        '%': `66.7% → 78.9%`,
        Instructions: `200 → 300`,
        Function: `compress`,
        Location: `./src/compress.c`,
      },
    ],
  ])
  expect(rankingTables(md, `Self instructions`, `Improvements`)).toStrictEqual([
    [
      {
        Change: `-20.0%`,
        Delta: `-20`,
        '%': `33.3% → 21.1%`,
        Instructions: `100 → 80`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(totalCallersTables(md, `compress`)).toStrictEqual([
    [
      {
        Change: `+50.0%`,
        Delta: `+100`,
        '%': `100.0%`,
        Instructions: `200 → 300`,
        Calls: `1`,
        Caller: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(calleesTables(md, `main`)).toStrictEqual([
    [
      {
        Change: `+50.0%`,
        Delta: `+100`,
        '%': `66.7% → 78.9%`,
        Instructions: `200 → 300`,
        Calls: `1`,
        Callee: `compress`,
        Location: `./src/compress.c`,
      },
    ],
  ])
})

test(`pairs a function's inlined lines by the file they were inlined from`, () => {
  const makeGraph = (inlinedValue: number, otherInlinedValue: number) =>
    makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [100 + inlinedValue + otherInlinedValue],
        lineToValues: new Map([[1, [100]]]),
        inlinedLines: [
          {
            source: { type: `file`, urlOrPath: `file:///project/src/inline.h` },
            lineToValues: new Map([[1, [inlinedValue]]]),
          },
          {
            source: { type: `file`, urlOrPath: `file:///project/src/other.h` },
            lineToValues: new Map([[1, [otherInlinedValue]]]),
          },
        ],
      },
    ])

  const diff = diffCallGraphs(makeGraph(50, 10), makeGraph(80, 5), options)
  const md = mdastToMarkdown(formatCallGraphDiff(diff, options))

  expect(linesTables(md, `main`)).toStrictEqual([
    [
      {
        Change: `+60.0%`,
        Delta: `+30`,
        '%': `31.3% → 43.2%`,
        Instructions: `50 → 80`,
        Location: `./src/inline.h:1`,
      },
      {
        Change: `-50.0%`,
        Delta: `-5`,
        '%': `6.3% → 2.7%`,
        Instructions: `10 → 5`,
        Location: `./src/other.h:1`,
      },
    ],
  ])
})
