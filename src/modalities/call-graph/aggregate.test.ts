import { expect, test } from 'vitest'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  linesTables,
  totalCallersTables,
} from '../../testing.ts'
import {
  callGraphToMd,
  makeAggregatedCallGraph,
  selfValuesTables,
  totalValuesTables,
} from './testing.ts'

const options = resolveProfileToMdOptions({ baseURL: `/project` })

test(`attributes to each caller of a shared callee the calls it made`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `rootA`,
      selfValues: [10],
      arcs: [{ callee: 2, callCount: 1, totalValues: [30] }],
    },
    {
      name: `rootB`,
      url: `file:///project/src/b.c`,
      selfValues: [20],
      arcs: [{ callee: 2, callCount: 2, totalValues: [60] }],
    },
    { name: `shared`, selfValues: [90] },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalCallersTables(md, `shared`)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Instructions: `60`,
        Calls: `2`,
        Caller: `rootB`,
        Location: `./src/b.c`,
      },
      {
        '%': `33.3%`,
        Instructions: `30`,
        Calls: `1`,
        Caller: `rootA`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`leaves a function's calls to itself out of its total`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `recur`,
      selfValues: [100],
      arcs: [{ callee: 0, callCount: 3, totalValues: [80] }],
    },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `100`,
        Calls: `3`,
        Mean: `33.333`,
        Function: `recur`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`totals the function a recursion cycle is entered through by the calls entering it`, () => {
  // `parse` and `parseExpr` call each other, and `parseExpr` also calls `lex`,
  // which is outside the cycle. Without the call entering the cycle, `parse`
  // would total its self 20.
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [10],
      arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
    },
    {
      name: `parse`,
      selfValues: [20],
      arcs: [{ callee: 2, callCount: 1, totalValues: [70] }],
    },
    {
      name: `parseExpr`,
      selfValues: [20],
      arcs: [
        { callee: 3, callCount: 1, totalValues: [50] },
        { callee: 1, callCount: 1, totalValues: [15] },
      ],
    },
    { name: `lex`, selfValues: [50] },
  ])

  const md = callGraphToMd(graph, options)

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
        Calls: `2`,
        Mean: `45`,
        Function: `parse`,
        Location: `./src/a.c`,
      },
      {
        '%': `70.0%`,
        Instructions: `70`,
        Calls: `1`,
        Mean: `70`,
        Function: `parseExpr`,
        Location: `./src/a.c`,
      },
      {
        '%': `50.0%`,
        Instructions: `50`,
        Calls: `1`,
        Mean: `50`,
        Function: `lex`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`leaves the calls of a runtime-inserted arc out of those entering a recursion cycle`, () => {
  // The trampoline's 75 is nested in the 90 `main` spent in the cycle.
  const graph = makeAggregatedCallGraph(
    [
      {
        name: `main`,
        selfValues: [10],
        arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
      },
      {
        name: `ping`,
        selfValues: [30],
        arcs: [{ callee: 2, callCount: 3, totalValues: [60] }],
      },
      {
        name: `pong`,
        selfValues: [55],
        arcs: [
          { callee: 1, callCount: 2, totalValues: [25] },
          { callee: 3, callCount: 1, totalValues: [80] },
        ],
      },
      {
        name: `_dl_runtime_resolve_xsave`,
        selfValues: [5],
        arcs: [{ callee: 1, callCount: 1, totalValues: [75] }],
      },
    ],
    { origin: `valgrind` },
  )

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `135.0%`,
        Instructions: `135`,
        Calls: `3`,
        Mean: `45`,
        Function: `pong`,
        Location: `./src/a.c`,
      },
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
        Calls: `4`,
        Mean: `22.5`,
        Function: `ping`,
        Location: `./src/a.c`,
      },
      {
        '%': `80.0%`,
        Instructions: `80`,
        Calls: `1`,
        Mean: `80`,
        Function: `_dl_runtime_resolve_xsave`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`joins no functions into a recursion cycle through a runtime-inserted arc`, () => {
  // The dynamic linker resolves each callee on its first call, so the
  // trampoline is between `main` and `work` and again between `work` and
  // `helper`. Walking its arcs would join it and `work` into one cycle, cutting
  // `work` to its self 200.
  const graph = makeAggregatedCallGraph(
    [
      {
        name: `main`,
        selfValues: [100],
        arcs: [{ callee: 1, callCount: 1, totalValues: [300] }],
      },
      {
        name: `_dl_runtime_resolve_xsavec`,
        selfValues: [20],
        arcs: [
          { callee: 2, callCount: 1, totalValues: [290] },
          { callee: 3, callCount: 1, totalValues: [80] },
        ],
      },
      {
        name: `work`,
        selfValues: [200],
        arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
      },
      { name: `helper`, selfValues: [80] },
    ],
    { origin: `valgrind` },
  )

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `400`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
      {
        '%': `97.5%`,
        Instructions: `390`,
        Calls: `2`,
        Mean: `195`,
        Function: `_dl_runtime_resolve_xsavec`,
        Location: `./src/a.c`,
      },
      {
        '%': `72.5%`,
        Instructions: `290`,
        Calls: `1`,
        Mean: `290`,
        Function: `work`,
        Location: `./src/a.c`,
      },
      {
        '%': `20.0%`,
        Instructions: `80`,
        Calls: `1`,
        Mean: `80`,
        Function: `helper`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(calleesTables(md, `_dl_runtime_resolve_xsavec`)).toStrictEqual([
    [
      {
        '%': `74.4%`,
        Instructions: `290`,
        Calls: `1`,
        Callee: `work`,
        Location: `./src/a.c`,
      },
      {
        '%': `20.5%`,
        Instructions: `80`,
        Calls: `1`,
        Callee: `helper`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`merges functions sharing a name and a location, totalling the largest one's total`, () => {
  // The inner `work` is a recursion level whose 50 is already in the outer
  // one's arc.
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [10],
      arcs: [{ callee: 1, callCount: 1, totalValues: [90] }],
    },
    {
      name: `work`,
      selfValues: [40],
      arcs: [{ callee: 2, callCount: 1, totalValues: [50] }],
    },
    { name: `work`, selfValues: [50] },
  ])

  const md = callGraphToMd(graph, options)

  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `90.0%`,
        Instructions: `90`,
        Calls: `2`,
        Mean: `45`,
        Function: `work`,
        Location: `./src/a.c`,
      },
      {
        '%': `10.0%`,
        Instructions: `10`,
        Calls: `—`,
        Mean: `—`,
        Function: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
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
        Calls: `2`,
        Mean: `45`,
        Function: `work`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`sums the calls to merged functions, totalling them at least their summed self values`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [10],
      arcs: [
        { callee: 1, callCount: 1, totalValues: [60] },
        { callee: 2, callCount: 2, totalValues: [30] },
      ],
    },
    { name: `work`, selfValues: [60] },
    { name: `work`, selfValues: [30] },
  ])

  const md = callGraphToMd(graph, options)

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
        Calls: `3`,
        Mean: `30`,
        Function: `work`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(totalCallersTables(md, `work`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `90`,
        Calls: `3`,
        Caller: `main`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`totals a function in a recursion cycle by its recorded total`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `ping`,
      selfValues: [30],
      totalValues: [90],
      arcs: [{ callee: 1, callCount: 1, totalValues: [80] }],
    },
    {
      name: `pong`,
      selfValues: [60],
      totalValues: [80],
      arcs: [{ callee: 0, callCount: 1, totalValues: [25] }],
    },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `90`,
        Calls: `1`,
        Mean: `90`,
        Function: `ping`,
        Location: `./src/a.c`,
      },
      {
        '%': `88.9%`,
        Instructions: `80`,
        Calls: `1`,
        Mean: `80`,
        Function: `pong`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test.each([
  {
    scenario: `sums the recorded totals of merged functions`,
    totals: [35, 30],
    expectedRow: { '%': `65.0%`, Instructions: `65` },
  },
  {
    scenario: `limits the summed recorded totals of merged functions to the profile's`,
    totals: [80, 70],
    expectedRow: { '%': `100.0%`, Instructions: `100` },
  },
])(`$scenario`, ({ totals: [first, second], expectedRow }) => {
  const graph = makeAggregatedCallGraph([
    { name: `work`, selfValues: [30], totalValues: [first!] },
    { name: `work`, selfValues: [30], totalValues: [second!] },
    { name: `helper`, selfValues: [40], totalValues: [40] },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        ...expectedRow,
        Function: `work`,
        Location: `./src/a.c`,
      },
      {
        '%': `40.0%`,
        Instructions: `40`,
        Function: `helper`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`keeps a recorded total that a callee's negative cost puts below the self cost`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `work`,
      selfValues: [100],
      totalValues: [70],
      arcs: [{ callee: 1, callCount: 1, totalValues: [-30] }],
    },
    { name: `free`, selfValues: [-30], totalValues: [-30] },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `53.8%`,
        Instructions: `70`,
        Calls: `—`,
        Mean: `—`,
        Function: `work`,
        Location: `./src/a.c`,
      },
      {
        '%': `-23.1%`,
        Instructions: `-30`,
        Calls: `1`,
        Mean: `-30`,
        Function: `free`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`derives a total below the self cost from a callee's negative cost`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `load`,
      selfValues: [100],
      arcs: [{ callee: 1, callCount: 1, totalValues: [-40] }],
    },
    { name: `release`, selfValues: [-40] },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `42.9%`,
        Instructions: `60`,
        Calls: `—`,
        Mean: `—`,
        Function: `load`,
        Location: `./src/a.c`,
      },
      {
        '%': `-28.6%`,
        Instructions: `-40`,
        Calls: `1`,
        Mean: `-40`,
        Function: `release`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`keeps a recorded total that exceeds the profile's cost`, () => {
  const graph = makeAggregatedCallGraph([
    { name: `run`, selfValues: [100], totalValues: [103] },
  ])

  const md = callGraphToMd(graph, options)

  expect(totalValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `103.0%`,
        Instructions: `103`,
        Function: `run`,
        Location: `./src/a.c`,
      },
    ],
  ])
})

test(`takes the shares of negative values from the values' summed magnitudes`, () => {
  const graph = makeAggregatedCallGraph([
    { name: `grow`, selfValues: [10] },
    { name: `shrink`, selfValues: [-40] },
  ])

  const md = callGraphToMd(graph, options)

  const rows = [
    {
      '%': `-80.0%`,
      Instructions: `-40`,
      Function: `shrink`,
      Location: `./src/a.c`,
    },
    {
      '%': `20.0%`,
      Instructions: `10`,
      Function: `grow`,
      Location: `./src/a.c`,
    },
  ]
  expect(selfValuesTables(md, `instructions`)).toStrictEqual([rows])
  expect(totalValuesTables(md, `instructions`)).toStrictEqual([rows])
})

test(`locates a function at its self cost's line where the origin records definition lines`, () => {
  const graph = makeAggregatedCallGraph(
    [
      {
        name: `render`,
        selfValues: [100],
        lineToValues: new Map([[12, [100]]]),
      },
    ],
    { origin: `xdebug` },
  )

  const md = callGraphToMd(graph, options)

  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `100`,
        Function: `render`,
        Location: `./src/a.c:12`,
      },
    ],
  ])
  expect(linesTables(md, `render`)).toStrictEqual([])
})

test(`tells apart two closures that start on one line by where they end`, () => {
  const graph = makeAggregatedCallGraph(
    [
      {
        name: `{closure:/project/src/a.c:12-12}`,
        selfValues: [100],
        lineToValues: new Map([[12, [100]]]),
      },
      {
        name: `{closure:/project/src/a.c:12-15}`,
        selfValues: [300],
        lineToValues: new Map([[12, [300]]]),
      },
    ],
    { origin: `xdebug` },
  )

  const md = callGraphToMd(graph, options)

  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `75.0%`,
        Instructions: `300`,
        Function: `(anonymous) (/project/src/a.c:12-15)`,
        Location: `./src/a.c:12`,
      },
      {
        '%': `25.0%`,
        Instructions: `100`,
        Function: `(anonymous) (/project/src/a.c:12-12)`,
        Location: `./src/a.c:12`,
      },
    ],
  ])
})

test(`drops the line of a self cost where the origin records none`, () => {
  const graph = makeAggregatedCallGraph(
    [
      {
        name: `render`,
        selfValues: [100],
        lineToValues: new Map([[1, [100]]]),
      },
    ],
    { origin: `memprof` },
  )

  const md = callGraphToMd(graph, options)

  expect(selfValuesTables(md, `instructions`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Instructions: `100`,
        Function: `render`,
        Location: `./src/a.c`,
      },
    ],
  ])
  expect(linesTables(md, `render`)).toStrictEqual([])
})

test(`locates inlined lines in the file they were inlined from`, () => {
  const graph = makeAggregatedCallGraph([
    {
      name: `main`,
      selfValues: [175],
      lineToValues: new Map([
        [1, [100]],
        [2, [25]],
      ]),
      inlinedLines: [
        {
          source: { type: `file`, urlOrPath: `file:///project/src/inline.h` },
          lineToValues: new Map([[900, [50]]]),
        },
      ],
    },
  ])

  const md = callGraphToMd(graph, options)

  expect(linesTables(md, `main`)).toStrictEqual([
    [
      { '%': `57.1%`, Instructions: `100`, Location: `./src/a.c:1` },
      { '%': `28.6%`, Instructions: `50`, Location: `./src/inline.h:900` },
      { '%': `14.3%`, Instructions: `25`, Location: `./src/a.c:2` },
    ],
  ])
})
