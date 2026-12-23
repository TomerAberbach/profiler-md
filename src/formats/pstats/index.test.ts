import { describe, expect, test } from 'vitest'
import { diffProfiles, profileToMd } from '../../index.ts'
import {
  selfValuesTables,
  totalValuesTables,
} from '../../modalities/call-graph/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  expectWarnings,
  linesTables,
  profileTitles,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { pstatsFormatSpec } from './index.ts'
import { bytesOfHex, makePstats, marshalOf } from './testing.ts'
import type { PstatsFunctionValue, PythonValue } from './testing.ts'

const options = normalizeProfileToMdOptions({
  baseURL: `/`,
  showEntry: () => true,
})

const MAIN = [`/app/main.py`, 1, `main`]
const VISIT = [`/app/tree.py`, 10, `visit`]
const LEN = [`~`, 0, `<built-in method builtins.len>`]

/**
 * A file cProfile writes. `main` calls `visit` once, `visit` calls itself 4
 * times, and `visit` calls `len` 5 times.
 */
const CPROFILE_FUNCTIONS: PstatsFunctionValue[] = [
  { key: MAIN, stats: [1, 1, 0.5, 4] },
  {
    key: VISIT,
    stats: [1, 5, 2.5, 3.5],
    callers: [
      [MAIN, [1, 1, 0.5, 3.5]],
      [VISIT, [4, 1, 2, 2.5]],
    ],
  },
  { key: LEN, stats: [5, 5, 1, 1], callers: [[VISIT, [5, 5, 1, 1]]] },
]

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(pstatsFormatSpec, bytes, options)

describe(`matches`, () => {
  test.each([
    {
      scenario: `a file opening with a function`,
      bytes: makePstats(CPROFILE_FUNCTIONS),
    },
    {
      scenario: `a file opening with the marker of sampled values`,
      bytes: makePstats([], { isSampled: true }),
    },
    {
      scenario: `a file cut short inside its first function's stats`,
      bytes: makePstats(CPROFILE_FUNCTIONS).subarray(0, 45),
    },
  ])(`accepts $scenario`, ({ bytes }) => {
    expect(pstatsFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    { scenario: `empty input`, bytes: new Uint8Array(0) },
    { scenario: `an empty dictionary`, bytes: marshalOf(new Map()) },
    { scenario: `a marshaled tuple`, bytes: marshalOf(MAIN) },
    {
      scenario: `a dictionary keyed by strings`,
      bytes: marshalOf(new Map([[`main`, 1]])),
    },
    {
      scenario: `a dictionary of something other than stats`,
      bytes: marshalOf(new Map<PythonValue, PythonValue>([[MAIN, 1]])),
    },
    { scenario: `JSON`, bytes: new TextEncoder().encode(`{"nodes": []}`) },
    {
      scenario: `text opening with a brace`,
      bytes: new TextEncoder().encode(`{)`),
    },
  ])(`rejects $scenario`, ({ bytes }) => {
    expect(pstatsFormatSpec.matches(bytes)).toBe(false)
  })
})

describe(`a file of cProfile's`, () => {
  test(`states each function's recorded times, location, and callers`, () => {
    const md = convert(makePstats(CPROFILE_FUNCTIONS))

    expect(profileTitles(md)).toStrictEqual([`Execution time profile`])
    expect(summaryLines(md)).toStrictEqual([`Spent 4.00s.`])
    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `62.5%`,
          Time: `2.50s`,
          Calls: `5`,
          Mean: `500.0ms`,
          Function: `visit`,
          Location: `/app/tree.py:10`,
        },
        {
          '%': `25.0%`,
          Time: `1.00s`,
          Calls: `5`,
          Mean: `200.0ms`,
          Function: `<built-in method builtins.len>`,
          Location: `<unknown>`,
        },
        {
          '%': `12.5%`,
          Time: `500.0ms`,
          Calls: `1`,
          Mean: `500.0ms`,
          Function: `main`,
          Location: `/app/main.py:1`,
        },
      ],
    ])
    expect(totalValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `4.00s`,
          Calls: `1`,
          Mean: `4.00s`,
          Function: `main`,
          Location: `/app/main.py:1`,
        },
        {
          '%': `87.5%`,
          Time: `3.50s`,
          Calls: `5`,
          Mean: `700.0ms`,
          Function: `visit`,
          Location: `/app/tree.py:10`,
        },
        {
          '%': `25.0%`,
          Time: `1.00s`,
          Calls: `5`,
          Mean: `200.0ms`,
          Function: `<built-in method builtins.len>`,
          Location: `<unknown>`,
        },
      ],
    ])
    expect(totalCallersTables(md, `visit`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.50s`,
          Calls: `1`,
          Caller: `main`,
          Location: `/app/main.py:1`,
        },
        {
          '%': `71.4%`,
          Time: `2.50s`,
          Calls: `4`,
          Caller: `visit`,
          Location: `/app/tree.py:10`,
        },
      ],
    ])
  })

  test(`reads the byte strings of a Python 2 file`, () => {
    const bytesOf = (text: string) =>
      new Uint8Array([
        0x73, // The type code of bytes
        text.length,
        0,
        0,
        0,
        ...new TextEncoder().encode(text),
      ])

    const md = convert(
      makePstats([
        {
          key: [bytesOf(`/app/main.py`), 1, bytesOf(`main`)],
          stats: [1, 1, 0.5, 0.5],
        },
      ]),
    )

    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `500.0ms`,
          Calls: `1`,
          Mean: `500.0ms`,
          Function: `main`,
          Location: `/app/main.py:1`,
        },
      ],
    ])
  })
})

test(`shows the calls alone of the callers of a file of profile's`, () => {
  const md = convert(
    makePstats([
      { key: MAIN, stats: [1, 1, 0.5, 4] },
      {
        key: VISIT,
        stats: [1, 5, 3.5, 3.5],
        callers: [
          [MAIN, 1],
          [VISIT, 4],
        ],
      },
    ]),
  )

  expect(totalCallersTables(md, `visit`)).toStrictEqual([
    [
      { Calls: `4`, Caller: `visit`, Location: `/app/tree.py:10` },
      { Calls: `1`, Caller: `main`, Location: `/app/main.py:1` },
    ],
  ])
})

test(`names the statement profile runs by its code object`, () => {
  // `compile('x', 'a.py', 'exec')` in Python 3.12
  const code = bytesOfHex(
    `e30000000000000000000000000100000000000000f308000000970065000100790029014e2901da0178a900f300000000fa04612e7079da083c6d6f64756c653e7206000000010000007308000000f003010101da00017204000000`,
  )
  const statement = [`profile`, 0, code]

  const md = convert(
    makePstats([
      { key: statement, stats: [1, 1, 0.5, 0.5], callers: [[MAIN, 1]] },
      { key: MAIN, stats: [1, 1, 0.5, 1] },
    ]),
  )

  expect(calleesTables(md, `main`)).toStrictEqual([
    [
      {
        Calls: `1`,
        Callee: `<code object <module>>`,
        Location: `<unknown>`,
      },
    ],
  ])
})

test(`locates a C function of a yappi file in its module, which can share its name`, () => {
  const time = [`time`, 0, `time`]

  const md = convert(
    makePstats([
      { key: time, stats: [1, 1, 0.5, 2] },
      {
        key: [`/app/tree.py`, 10, `Tree.visit`],
        stats: [5, 1, 1.5, 1.5],
        callers: [[time, [1, 1, 1.5, 1.5]]],
      },
    ]),
  )

  expect(selfValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `75.0%`,
        Time: `1.50s`,
        Calls: `5`,
        Mean: `300.0ms`,
        Function: `Tree.visit`,
        Location: `/app/tree.py:10`,
      },
      {
        '%': `25.0%`,
        Time: `500.0ms`,
        Calls: `1`,
        Mean: `500.0ms`,
        Function: `time`,
        Location: `time`,
      },
    ],
  ])
})

test(`derives the totals of a pyinstrument file, which count recursive calls twice`, () => {
  const md = convert(
    makePstats([
      { key: MAIN, stats: [-1, -1, 0.5, 4] },
      {
        key: VISIT,
        stats: [-1, -1, 3.5, 6],
        callers: [
          [MAIN, [-1, -1, 1, 3.5]],
          [VISIT, [-1, -1, 2.5, 2.5]],
        ],
      },
    ]),
  )

  expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
  expect(totalValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `4.00s`,
        Function: `main`,
        Location: `/app/main.py:1`,
      },
      {
        '%': `87.5%`,
        Time: `3.50s`,
        Function: `visit`,
        Location: `/app/tree.py:10`,
      },
    ],
  ])
  expect(totalCallersTables(md, `visit`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `3.50s`,
        Caller: `main`,
        Location: `/app/main.py:1`,
      },
      { '%': `—`, Time: `—`, Caller: `visit`, Location: `/app/tree.py:10` },
    ],
  ])
})

test(`combines the lines of each function in a file of samples`, () => {
  // 10 samples, 0.25 s apart, of `main` calling `parse` from line 2 and then
  // executing line 3.
  const mainCall = [`/app/main.py`, 2, `main`]
  const mainExit = [`/app/main.py`, 3, `main`]
  const collection = [`~`, 0, `<GC>`]

  const md = convert(
    makePstats(
      [
        { key: mainCall, stats: [0, 7, 0, 1.75] },
        { key: mainExit, stats: [3, 3, 0.75, 0.75] },
        {
          key: [`/app/parse.py`, 20, `parse`],
          stats: [2, 4, 0.5, 1],
          callers: [[mainCall, 4]],
        },
        {
          key: [`/app/parse.py`, 21, `parse`],
          stats: [3, 3, 0.75, 0.75],
          callers: [[mainCall, 3]],
        },
        {
          key: collection,
          stats: [2, 2, 0.5, 0.5],
          callers: [[[`/app/parse.py`, 20, `parse`], 2]],
        },
      ],
      { isSampled: true },
    ),
  )

  expect(totalValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `2.50s`,
        Function: `main`,
        Location: `/app/main.py`,
      },
      {
        '%': `70.0%`,
        Time: `1.75s`,
        Function: `parse`,
        Location: `/app/parse.py`,
      },
      {
        '%': `20.0%`,
        Time: `500.0ms`,
        Function: `(garbage collector)`,
        Location: `<unknown>`,
      },
    ],
  ])
  expect(linesTables(md, `parse`)).toStrictEqual([
    [
      { '%': `60.0%`, Time: `750.0ms`, Location: `/app/parse.py:21` },
      { '%': `40.0%`, Time: `500.0ms`, Location: `/app/parse.py:20` },
    ],
  ])
  expect(totalCallersTables(md, `parse`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `1.75s`,
        Samples: `7`,
        Caller: `main`,
        Location: `/app/main.py`,
      },
    ],
  ])
})

describe(`skipped records`, () => {
  const callers: [PythonValue, PythonValue][] = [[MAIN, [1, 1, 1, 1]]]

  test.each<{
    scenario: string
    functions: [PythonValue, PythonValue][]
    warning: string
  }>([
    {
      scenario: `a function with a malformed key`,
      functions: [
        [
          [`/app/a.py`, `main`],
          [1, 1, 1, 1, new Map()],
        ],
      ],
      warning: `warn: skipped 1 function with a malformed key`,
    },
    {
      scenario: `a function with malformed stats`,
      functions: [[VISIT, [1, 1, 1]]],
      warning: `warn: skipped 1 function with malformed stats`,
    },
    {
      scenario: `a caller with malformed stats`,
      functions: [[VISIT, [1, 1, 1, 1, new Map([[MAIN, [1, 1]]])]]],
      warning: `warn: skipped 1 caller with malformed stats`,
    },
    {
      scenario: `a caller with no function of its own`,
      functions: [[MAIN, [1, 1, 1, 1, new Map([[VISIT, [1, 1, 1, 1]]])]]],
      warning: `warn: skipped 1 caller missing from the functions`,
    },
  ])(`warns of $scenario`, ({ functions, warning }) => {
    profileToMd(
      marshalOf(
        new Map<PythonValue, PythonValue>([
          [LEN, [1, 1, 0.5, 0.5, new Map()]],
          [MAIN, [1, 1, 0.5, 2, new Map()]],
          ...functions,
        ]),
      ),
    )

    expectWarnings([warning])
  })

  test(`reads a dictionary of callers two functions reference once`, () => {
    // Python never shares one. Reading it per function would take memory
    // quadratic in the input's size.
    const shared = new Uint8Array([
      ...marshalOf(new Map(callers)).with(0, 0xfb),
    ])
    const reference = new Uint8Array([0x72, 0, 0, 0, 0])

    profileToMd(
      marshalOf(
        new Map<PythonValue, PythonValue>([
          [MAIN, [1, 1, 0.5, 2, new Map()]],
          [VISIT, [1, 1, 1, 1, shared]],
          [LEN, [1, 1, 1, 1, reference]],
        ]),
      ),
    )

    expectWarnings([
      `warn: skipped 1 caller in a dictionary another function references`,
    ])
  })
})

test(`keeps the functions before the end of a file cut short`, () => {
  const bytes = makePstats([
    { key: MAIN, stats: [1, 1, 0.5, 0.5] },
    { key: VISIT, stats: [1, 1, 0.5, 0.5] },
  ])

  const md = profileToMd(bytes.subarray(0, -20), { baseURL: `/` })

  expectWarnings([`warn: the input ends before the end of its dictionary`])
  expect(selfValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `500.0ms`,
        Calls: `1`,
        Mean: `500.0ms`,
        Function: `main`,
        Location: `/app/main.py:1`,
      },
    ],
  ])
})

test.each([
  {
    evidence: `a method named with its class`,
    parseName: `Parser.parse`,
    caller: MAIN,
  },
  {
    evidence: `a frame with no file`,
    parseName: `parse`,
    caller: [`~`, 0, `<GC>`],
  },
])(
  `reads a file of samples cut short before its marker by $evidence`,
  ({ parseName, caller }) => {
    const bytes = makePstats(
      [
        { key: caller, stats: [0, 4, 0, 1] },
        {
          key: [`/app/parse.py`, 20, parseName],
          stats: [1, 1, 0.25, 0.25],
          callers: [[caller, 1]],
        },
        {
          key: [`/app/parse.py`, 21, parseName],
          stats: [3, 3, 0.75, 0.75],
          callers: [[caller, 3]],
        },
      ],
      { isSampled: true },
    )

    const md = profileToMd(bytes.subarray(0, -5), { baseURL: `/` })

    expectWarnings([`warn: the input ends before the end of its dictionary`])
    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.00s`,
          Function: parseName,
          Location: `/app/parse.py`,
        },
      ],
    ])
  },
)

test(`rejects a marshaled value other than a dictionary`, () => {
  expect(() => pstatsFormatSpec.parse(marshalOf([1]), noopRecordTally)).toThrow(
    `expected a marshaled dictionary`,
  )
})

test(`diffs a function whose name contains an address that differs per run`, () => {
  const makeSide = (address: string, seconds: number) =>
    makePstats([
      {
        key: [`~`, 0, `<function Random.seed at ${address}>`],
        stats: [1, 1, seconds, seconds],
      },
    ])

  const md = diffProfiles(
    makeSide(`0xffff8593b240`, 0.5),
    makeSide(`0xffff86edb2e0`, 1.5),
  )

  expect(selfValuesTables(md, `time`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Change: `+200.0%`,
        Delta: `+1.000s`,
        Time: `500.0ms → 1.50s`,
        Calls: `1`,
        Mean: `500.0ms → 1.50s`,
        Function: `<function Random.seed at 0xffff86edb2e0>`,
        Location: `<unknown>`,
      },
    ],
  ])
})
