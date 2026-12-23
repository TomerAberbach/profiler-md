import { describe, expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  categorySubsectionTables,
  paragraphsUnderTitle,
  profileTitles,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { BYTES_METRIC } from '../metrics.ts'
import { formatCallGraph } from './format.ts'
import {
  callGraphToMd,
  diffCallGraphs,
  INSTRUCTIONS,
  makeAggregatedCallGraph,
  selfValuesTables,
  totalValuesTables,
} from './testing.ts'
import type { ArcCosts } from './type.ts'

const options = resolveProfileToMdOptions({ baseURL: `/project` })

const RECURSION_NOTE = `\`—\` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.`

const UNRECORDED_CALLS_NOTE = `\`—\` stands for an unrecorded number of calls.`

const OVERCOUNT_NOTE = `The cost of recursive calls may be overcounted.`

test(`ranks functions by each metric under one title`, () => {
  const graph = makeAggregatedCallGraph(
    [{ name: `main`, selfValues: [150, 40] }],
    { metrics: [INSTRUCTIONS, BYTES_METRIC] },
  )

  const md = callGraphToMd(graph, options)

  expect(profileTitles(md)).toStrictEqual([`Instruction and heap profile`])
  expect(summaryLines(md)).toStrictEqual([
    `Recorded 150 instructions and allocated 40\u{A0}B.`,
  ])
  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `150`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(selfValuesTables(md, `size`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Size: `40 B`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`splits the self and total rankings into the same category subsections`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [600],
      arcs: [{ callee: 1, callCount: 1, totalValues: [400] }],
    },
    {
      name: `malloc`,
      url: `file:///usr/lib/libc.so`,
      selfValues: [400],
    },
  ])

  const md = callGraphToMd(graph, options)

  const nativeRows = [
    {
      '%': `40.0%`,
      Instructions: `400`,
      Calls: `1`,
      Mean: `400`,
      Function: `malloc`,
      Location: `/usr/lib/libc.so`,
    },
  ]
  expect(categorySubsectionTables(md, `Self instructions`)).toStrictEqual({
    Ours: [
      {
        '%': `60.0%`,
        Instructions: `600`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
    Native: nativeRows,
  })
  expect(categorySubsectionTables(md, `Total instructions`)).toStrictEqual({
    Ours: [
      {
        '%': `100.0%`,
        Instructions: `1,000`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
    Native: nativeRows,
  })
})

test(`shows the calls to each function and its mean cost per call`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [100],
      arcs: [
        { callee: 1, callCount: 2, totalValues: [120] },
        { callee: 2, callCount: 1, totalValues: [200] },
      ],
    },
    {
      name: `parse`,
      selfValues: [40],
      arcs: [{ callee: 2, callCount: 3, totalValues: [80] }],
    },
    { name: `read`, selfValues: [280] },
  ])

  const md = callGraphToMd(graph, options)

  expect(paragraphsUnderTitle(md)).toContain(UNRECORDED_CALLS_NOTE)
  expect(md).toContain(`Means divide by every call, including recursive ones.`)
  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Instructions: `280`,
        Calls: `4`,
        Mean: `70`,
        Function: `read`,
        Location: `./src/a.c`,
      },
      {
        '%': `23.8%`,
        Instructions: `100`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
      {
        '%': `9.5%`,
        Instructions: `40`,
        Calls: `2`,
        Mean: `20`,
        Function: `parse`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `420`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
      {
        '%': `66.7%`,
        Instructions: `280`,
        Calls: `4`,
        Mean: `70`,
        Function: `read`,
        Location: `./src/a.c`,
      },
      {
        '%': `28.6%`,
        Instructions: `120`,
        Calls: `2`,
        Mean: `60`,
        Function: `parse`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`omits the calls of a graph that records none`, () => {
  const graph = makeAggregatedCallGraph([{ name: `main`, selfValues: [100] }])

  const md = callGraphToMd(graph, options)

  expect(paragraphsUnderTitle(md)).not.toContain(UNRECORDED_CALLS_NOTE)
  expect(md).not.toContain(`Means`)
  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `100`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

describe(`recursion cycles`, () => {
  /** `main` calls `ping`, and `ping` and `pong` call each other. */
  const makeCyclicGraph = ({
    pingCalls = 3,
    pongCalls = 2,
    pingSelf = 30,
  }: {
    pingCalls?: number
    pongCalls?: number
    pingSelf?: number
  } = {}) =>
    makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [10],
        arcs: [{ callee: 1, callCount: 1, totalValues: [60 + pingSelf] }],
      },
      {
        name: `ping`,
        selfValues: [pingSelf],
        arcs: [{ callee: 2, callCount: pingCalls, totalValues: [60] }],
      },
      {
        name: `pong`,
        selfValues: [60],
        arcs: [{ callee: 1, callCount: pongCalls, totalValues: [25] }],
      },
    ])

  test(`shows a recursive call without its cost, below the calls with one`, () => {
    const md = callGraphToMd(makeCyclicGraph(), options)

    expect(paragraphsUnderTitle(md)).toContain(RECURSION_NOTE)
    expect(totalCallersTables(md, `ping`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `90`,
          Calls: `1`,
          Caller: `main`,
          Location: `./src/a.c`,
        },
        {
          '%': `—`,
          Instructions: `—`,
          Calls: `2`,
          Caller: `pong`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })

  test(`shows a recursive arc that records no calls`, () => {
    const md = callGraphToMd(makeCyclicGraph({ pingCalls: 0 }), options)

    expect(totalCallersTables(md, `pong`)).toStrictEqual([
      [
        {
          '%': `—`,
          Instructions: `—`,
          Calls: `0`,
          Caller: `ping`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })

  test(`omits the note on recursive calls when there are none`, () => {
    const graph = makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [10],
        arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
      },
      { name: `work`, selfValues: [90] },
    ])

    const md = callGraphToMd(graph, options)

    expect(paragraphsUnderTitle(md)).toContain(UNRECORDED_CALLS_NOTE)
  })

  test(`shows a recursive call's cost, ranked by it, when the graph records totals`, () => {
    const graph = makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [10],
        totalValues: [100],
        arcs: [{ callee: 1, callCount: 1, totalValues: [20] }],
      },
      {
        name: `ping`,
        selfValues: [30],
        totalValues: [90],
        arcs: [{ callee: 2, callCount: 1, totalValues: [85] }],
      },
      {
        name: `pong`,
        selfValues: [60],
        totalValues: [85],
        arcs: [{ callee: 1, callCount: 1, totalValues: [70] }],
      },
    ])

    const md = callGraphToMd(graph, options)

    expect(paragraphsUnderTitle(md)).toContain(OVERCOUNT_NOTE)
    expect(totalCallersTables(md, `ping`)).toStrictEqual([
      [
        {
          '%': `77.8%`,
          Instructions: `70`,
          Calls: `1`,
          Caller: `pong`,
          Location: `./src/a.c`,
        },
        {
          '%': `22.2%`,
          Instructions: `20`,
          Calls: `1`,
          Caller: `main`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })

  test(`notes that a merged function's total may be overcounted where its functions nest`, () => {
    // `each` runs a block that calls `each` again, recorded as two functions.
    const graph = makeAggregatedCallGraph([
      {
        name: `each`,
        selfValues: [0],
        totalValues: [50],
        arcs: [{ callee: 1, callCount: 1, totalValues: [50] }],
      },
      {
        name: `block`,
        selfValues: [0],
        totalValues: [50],
        arcs: [{ callee: 2, callCount: 1, totalValues: [50] }],
      },
      { name: `each`, selfValues: [50], totalValues: [50] },
      { name: `rest`, selfValues: [50], totalValues: [50] },
    ])

    const md = callGraphToMd(graph, options)

    expect(paragraphsUnderTitle(md)).toContain(OVERCOUNT_NOTE)
  })

  test(`omits the note where the functions that merge run apart`, () => {
    const graph = makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [0],
        totalValues: [100],
        arcs: [
          { callee: 1, callCount: 1, totalValues: [60] },
          { callee: 2, callCount: 1, totalValues: [40] },
        ],
      },
      { name: `each`, selfValues: [60], totalValues: [60] },
      { name: `each`, selfValues: [40], totalValues: [40] },
    ])

    const md = callGraphToMd(graph, options)

    expect(paragraphsUnderTitle(md)).not.toContain(OVERCOUNT_NOTE)
  })

  test(`diffs a recursive call by its call count alone`, () => {
    const diff = diffCallGraphs(
      makeCyclicGraph({ pongCalls: 2, pingSelf: 32 }),
      makeCyclicGraph({ pongCalls: 4, pingSelf: 34 }),
      options,
    )

    const md = mdastToMarkdown(formatCallGraph(diff, options))

    expect(paragraphsUnderTitle(md)).toContain(RECURSION_NOTE)
    expect(totalCallersTables(md, `ping`)).toStrictEqual([
      [
        {
          Change: `+2.2%`,
          Delta: `+2`,
          '%': `100.0%`,
          Instructions: `92 → 94`,
          Calls: `1`,
          Caller: `main`,
          Location: `./src/a.c`,
        },
        {
          Change: `—`,
          Delta: `—`,
          '%': `—`,
          Instructions: `—`,
          Calls: `2 → 4`,
          Caller: `pong`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })

  test(`diffs a call that is recursive on one side by its call count alone`, () => {
    const acyclicGraph = makeAggregatedCallGraph([
      {
        name: `main`,
        selfValues: [10],
        arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
      },
      {
        name: `ping`,
        selfValues: [40],
        arcs: [{ callee: 2, callCount: 4, totalValues: [50] }],
      },
      { name: `pong`, selfValues: [50] },
    ])
    const diff = diffCallGraphs(
      acyclicGraph,
      makeCyclicGraph({ pingCalls: 3 }),
      options,
    )

    const md = mdastToMarkdown(formatCallGraph(diff, options))

    expect(totalCallersTables(md, `pong`)).toStrictEqual([
      [
        {
          Change: `—`,
          Delta: `—`,
          '%': `100.0% → —`,
          Instructions: `50 → —`,
          Calls: `4 → 3`,
          Caller: `ping`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })
})

describe(`a graph whose arcs sum the cost of outermost calls`, () => {
  test(`shows a recursive call's cost and each function's recorded total`, () => {
    // `visit` spent 30 in its 4 calls to itself, which its total of 90 includes.
    const graph = makeAggregatedCallGraph(
      [
        {
          name: `main`,
          selfValues: [10],
          totalValues: [100],
          arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
        },
        {
          name: `visit`,
          selfValues: [90],
          totalValues: [90],
          arcs: [{ callee: 1, callCount: 4, totalValues: [30] }],
        },
      ],
      { arcCosts: `outermost-calls` },
    )

    const md = callGraphToMd(graph, options)

    expect(paragraphsUnderTitle(md)).toContain(UNRECORDED_CALLS_NOTE)
    expect(md).toContain(
      `the function and its callees, counting recursive calls once.`,
    )
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Calls: `—`,
          Mean: `—`,
          Function: `main`,
          Location: `./src/a.c`,
        },
        {
          '%': `90.0%`,
          Instructions: `90`,
          Calls: `5`,
          Mean: `18`,
          Function: `visit`,
          Location: `./src/a.c`,
        },
      ],
    ])
    expect(totalCallersTables(md, `visit`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `90`,
          Calls: `1`,
          Caller: `main`,
          Location: `./src/a.c`,
        },
        {
          '%': `33.3%`,
          Instructions: `30`,
          Calls: `4`,
          Caller: `visit`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })
})

describe(`the description of total values`, () => {
  const makeGraph = ({
    totalValues,
    arcCosts = `outermost-calls`,
  }: {
    totalValues?: number[]
    arcCosts?: ArcCosts
  }) =>
    makeAggregatedCallGraph([{ name: `main`, selfValues: [10], totalValues }], {
      arcCosts,
    })

  const DERIVED = {}
  const RECORDED = { totalValues: [10] }
  const RECORDED_PER_CALL = {
    totalValues: [10],
    arcCosts: `all-calls`,
  } as const

  test.each([
    {
      scenario: `derived totals on both sides`,
      base: DERIVED,
      current: DERIVED,
      clause: `, excluding recursive calls`,
    },
    {
      scenario: `recorded totals on both sides`,
      base: RECORDED,
      current: RECORDED,
      clause: `, counting recursive calls once`,
    },
    {
      scenario: `recorded and derived totals`,
      base: RECORDED,
      current: DERIVED,
      clause: ``,
    },
    {
      scenario: `derived totals and totals that count every recursive call`,
      base: DERIVED,
      current: RECORDED_PER_CALL,
      clause: ``,
    },
  ])(
    `states how a diff of $scenario counts recursive calls`,
    ({ base, current, clause }) => {
      const diff = diffCallGraphs(makeGraph(base), makeGraph(current), options)

      const md = mdastToMarkdown(formatCallGraph(diff, options))

      expect(md).toContain(`within the function and its callees${clause}.`)
    },
  )
})

describe(`a graph that records no arc costs`, () => {
  /** `lex` and `parse` each call `read`. */
  const makeCountedGraph = ({
    lexCalls = 2,
    parseCalls = 5,
    readSelf = 40,
    arcCosts = `unrecorded`,
  }: {
    lexCalls?: number
    parseCalls?: number
    readSelf?: number
    arcCosts?: ArcCosts
  } = {}) =>
    makeAggregatedCallGraph(
      [
        {
          name: `lex`,
          selfValues: [20],
          totalValues: [50],
          arcs: [{ callee: 2, callCount: lexCalls, totalValues: [30] }],
        },
        {
          name: `parse`,
          selfValues: [40],
          totalValues: [50],
          arcs: [{ callee: 2, callCount: parseCalls, totalValues: [10] }],
        },
        { name: `read`, selfValues: [readSelf], totalValues: [readSelf] },
      ],
      { arcCosts },
    )

  test(`ranks a function's callers by their calls alone`, () => {
    const md = callGraphToMd(makeCountedGraph(), options)

    expect(md).toContain(`Callers with the most calls to each function.`)
    expect(md).toContain(`Callees with the most calls from each function.`)
    expect(totalCallersTables(md, `read`)).toStrictEqual([
      [
        { Calls: `5`, Caller: `parse`, Location: `./src/a.c` },
        { Calls: `2`, Caller: `lex`, Location: `./src/a.c` },
      ],
    ])
  })

  test(`diffs with a graph that records them by the calls both record`, () => {
    const diff = diffCallGraphs(
      makeCountedGraph({ lexCalls: 2, parseCalls: 5 }),
      makeCountedGraph({
        lexCalls: 12,
        parseCalls: 6,
        readSelf: 60,
        arcCosts: `outermost-calls`,
      }),
      options,
    )

    const md = mdastToMarkdown(formatCallGraph(diff, options))

    expect(md).toContain(
      `Callers with the largest change in calls to each function.`,
    )
    expect(totalCallersTables(md, `read`)).toStrictEqual([
      [
        {
          Change: `+500.0%`,
          Delta: `+10`,
          Calls: `2 → 12`,
          Caller: `lex`,
          Location: `./src/a.c`,
        },
        {
          Change: `+20.0%`,
          Delta: `+1`,
          Calls: `5 → 6`,
          Caller: `parse`,
          Location: `./src/a.c`,
        },
      ],
    ])
  })
})
