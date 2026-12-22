import { describe, expect, test } from 'vitest'
import {
  selfSamplesTables,
  selfTimeTables,
} from '../../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import {
  callersTables,
  expectWarnings,
  linesTables,
  summaryLines,
} from '../../../testing.ts'
import { convertJsonToMd, noopRecordTally } from '../../testing.ts'
import { geckoProfileFormatSpec } from './index.ts'
import { makeGeckoProfile, makeGeckoThread } from './testing.ts'

const convert = (profile: unknown): string =>
  convertJsonToMd(
    geckoProfileFormatSpec,
    profile,
    normalizeProfileToMdOptions({ baseURL: `https://example.com/` }),
  )

describe(`matches`, () => {
  test.each([
    {
      scenario: `a profile with a thread`,
      json: makeGeckoProfile({ threads: [makeGeckoThread({ stacks: [] })] }),
    },
    {
      scenario: `a profile with threads in its child processes alone`,
      json: makeGeckoProfile({ threads: [] }),
    },
    {
      scenario: `a version the parser rejects`,
      json: makeGeckoProfile({
        meta: { version: 4 },
        threads: [makeGeckoThread({ stacks: [] })],
      }),
    },
  ])(`accepts $scenario`, ({ json }) => {
    expect(geckoProfileFormatSpec.matches(json)).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `an object without meta`, json: { threads: [] } },
    {
      scenario: `a versioned object whose threads have no samples`,
      json: { meta: { version: 1 }, threads: [{}] },
    },
    {
      scenario: `a processed profile`,
      json: {
        meta: { version: 38, preprocessedProfileVersion: 48 },
        threads: [{ samples: { stack: [] } }],
      },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(geckoProfileFormatSpec.matches(json)).toBe(false)
  })
})

describe(`origin hint`, () => {
  test.each([
    {
      scenario: `perf, by the categories its script writes`,
      categories: [{ name: `User` }, { name: `Kernel` }],
      expected: `perf`,
    },
    {
      scenario: `simpleperf, by the categories its script writes`,
      categories: [
        { name: `User` },
        { name: `Kernel` },
        { name: `Native` },
        { name: `DEX` },
        { name: `OAT` },
        { name: `Off-CPU` },
        { name: `Other` },
        { name: `JIT` },
      ],
      expected: `simpleperf`,
    },
    {
      scenario: `nothing for the categories of another profiler`,
      categories: [{ name: `User` }, { name: `Kernel` }, { name: `Native` }],
      expected: undefined,
    },
    {
      scenario: `nothing for a profile without categories`,
      categories: undefined,
      expected: undefined,
    },
  ])(`names $scenario`, ({ categories, expected }) => {
    const profile = makeGeckoProfile({ meta: { categories }, threads: [] })

    const [parsed] = geckoProfileFormatSpec.parse(profile, noopRecordTally)

    expect(parsed?.originHint).toBe(expected)
  })
})

describe(`convert`, () => {
  test(`rejects a version that stores child processes as strings`, () => {
    const profile = makeGeckoProfile({ meta: { version: 4 }, threads: [] })

    expect(() => convert(profile)).toThrow(
      `the profile's version must be at least 5, got: 4\n  hint: open it in the Firefox Profiler and save it from there`,
    )
  })

  test.each([
    {
      scenario: `a function with the position it is defined at`,
      location: `draw (https://example.com/a.js:12:3)`,
      expected: { Function: `draw`, Location: `./a.js:12:3` },
    },
    {
      scenario: `a function without a column`,
      location: `draw (https://example.com/a.js:12)`,
      expected: { Function: `draw`, Location: `./a.js:12` },
    },
    {
      scenario: `a function whose name contains parentheses`,
      location: `get (a) (https://example.com/a.js:12:3)`,
      expected: { Function: `get (a)`, Location: `./a.js:12:3` },
    },
    {
      scenario: `an anonymous function`,
      location: `https://example.com/a.js:12:3`,
      expected: { Function: `(anonymous)`, Location: `./a.js:12:3` },
    },
    {
      scenario: `a script by the URL in the sources rather than one cut short`,
      location: `draw (https://example.com/lo:12:3)[0]`,
      expected: { Function: `draw`, Location: `./long.js:12:3` },
    },
    {
      scenario: `the top-level code of a script`,
      location: `https://example.com/long.js[0]`,
      expected: { Function: `(anonymous)`, Location: `./long.js` },
    },
    {
      scenario: `a script another script loaded`,
      location: `draw (chrome://a.js -> https://example.com/b.js:12:3)`,
      expected: { Function: `draw`, Location: `./b.js:12:3` },
    },
    {
      scenario: `a function of a script whose URL contains parentheses`,
      location: `draw (https://example.com/a (1).js:12:3)`,
      expected: { Function: `draw`, Location: `./a (1).js:12:3` },
    },
    {
      scenario: `a function whose name contains a URL's start, by the URL in the sources`,
      location: `get (a:b) (https://example.com/long.js:12:3)[0]`,
      expected: { Function: `get (a:b)`, Location: `./long.js:12:3` },
    },
    {
      scenario: `the top-level code of a script without an index`,
      location: `https://example.com/a.js`,
      expected: { Function: `(anonymous)`, Location: `./a.js` },
    },
    {
      scenario: `the top-level code of an eval`,
      location: `https://example.com/a.js line 4 > eval`,
      expected: { Function: `(anonymous)`, Location: `./a.js line 4 > eval` },
    },
    {
      scenario: `the top-level code of a script another script loaded`,
      location: `chrome://a.js -> https://example.com/b.js`,
      expected: { Function: `(anonymous)`, Location: `./b.js` },
    },
    {
      scenario: `the top-level code of a script the sources lack`,
      location: `https://example.com/a.js[7]`,
      expected: { Function: `(anonymous)`, Location: `./a.js` },
    },
    {
      scenario: `the top-level code of a script without a URL`,
      location: `debugger eval[1]`,
      expected: { Function: `(anonymous)`, Location: `debugger eval code` },
    },
    {
      scenario: `a label ending in the index of a source`,
      location: `HTMLElement.click div[0]`,
      expected: {
        Function: `HTMLElement.click div[0]`,
        Location: `<unknown>`,
      },
    },
    {
      scenario: `a label ending in a URL with a port`,
      location: `Task http://localhost:8080`,
      expected: {
        Function: `Task http://localhost:8080`,
        Location: `<unknown>`,
      },
    },
    {
      scenario: `a function of a library something resolved`,
      location: `operator()(int) (in /usr/lib/libc.so.6)`,
      expected: {
        Function: `operator()(int)`,
        Location: `file:///usr/lib/libc.so.6`,
      },
    },
    {
      scenario: `a function of a library whose path contains parentheses`,
      location: `run (in /memfd:jit (deleted))`,
      expected: {
        Function: `run`,
        Location: `file:///memfd:jit%20(deleted)`,
      },
    },
    {
      scenario: `a function of a mapping no file backs`,
      location: `vfs_read (in [kernel.kallsyms])`,
      expected: { Function: `vfs_read`, Location: `[kernel.kallsyms]` },
    },
    {
      scenario: `a function nothing resolved, of an unknown library`,
      location: `[unknown] (in [unknown])`,
      expected: { Function: `(anonymous)`, Location: `<unknown>` },
    },
    {
      scenario: `an address by its offset from its library's base`,
      location: `0x7f0000001234`,
      expected: { Function: `0x2234`, Location: `file:///usr/lib/libxul.so` },
    },
    {
      scenario: `an address in the innermost of two libraries`,
      location: `0x7f0000008010`,
      expected: { Function: `0x10`, Location: `linux-vdso.so.1` },
    },
    {
      scenario: `an address outside every library`,
      location: `0x2df1de635008`,
      expected: { Function: `0x2df1de635008`, Location: `<unknown>` },
    },
    {
      scenario: `an address too large for a number to represent exactly`,
      location: `0xffffffff81234567`,
      expected: { Function: `0xffffffff81234567`, Location: `<unknown>` },
    },
    {
      scenario: `a label`,
      location: `Node.appendChild`,
      expected: { Function: `Node.appendChild`, Location: `<unknown>` },
    },
  ])(`reads $scenario`, ({ location, expected }) => {
    const profile = makeGeckoProfile({
      libs: [
        {
          start: 0x7f_00_00_00_00_00,
          end: 0x7f_00_00_01_00_00,
          offset: 0x10_00,
          name: `libxul.so`,
          path: `/usr/lib/libxul.so`,
        },
        {
          start: 0x7f_00_00_00_80_00,
          end: 0x7f_00_00_00_90_00,
          offset: 0,
          name: `linux-vdso.so.1`,
          path: ``,
        },
      ],
      sources: {
        schema: { id: 0, filename: 1 },
        data: [
          [`0c55d897`, `https://example.com/long.js`],
          [`41f0a2be`, `debugger eval code`],
        ],
      },
      threads: [makeGeckoThread({ stacks: [[{ location }]] })],
    })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `1`, ...expected }],
    ])
  })

  test(`reads the line a function was at, and its caller`, () => {
    const profile = makeGeckoProfile({
      threads: [
        makeGeckoThread({
          stacks: [
            [
              { location: `main (https://example.com/a.js:1:1)`, line: 9 },
              { location: `draw (https://example.com/a.js:3:1)`, line: 5 },
            ],
          ],
        }),
      ],
    })

    const md = convert(profile)

    expect(linesTables(md, `draw`)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `1`, Location: `./a.js:5` }],
    ])
    expect(callersTables(md, `draw`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Caller: `main`,
          Location: `./a.js:1:1`,
        },
      ],
    ])
  })

  test(`reads each column from where the schema places it`, () => {
    const profile = makeGeckoProfile({
      threads: [
        makeGeckoThread({
          stacks: [
            [{ location: `draw (https://example.com/a.js:3:1)`, line: 5 }],
          ],
          frameSchema: { line: 0, column: 1, location: 2, relevantForJS: 3 },
        }),
      ],
    })

    const md = convert(profile)

    expect(linesTables(md, `draw`)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `1`, Location: `./a.js:5` }],
    ])
  })

  test(`adds up the samples of every process, at any depth`, () => {
    const makeProcess = (location: string, processes: unknown[]) =>
      makeGeckoProfile({
        threads: [makeGeckoThread({ stacks: [[{ location }]] })],
        processes,
      })
    const profile = makeProcess(`parent`, [
      makeProcess(`child`, [makeProcess(`child`, [])]),
    ])

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `child`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `parent`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`finds an address in the libraries of its own process`, () => {
    const makeProcess = (start: number, processes: unknown[]) =>
      makeGeckoProfile({
        libs: [{ start, end: start + 0x1000, offset: 0, path: `/libxul.so` }],
        threads: [makeGeckoThread({ stacks: [[{ location: `0x5010` }]] })],
        processes,
      })
    const profile = makeProcess(0x5000, [makeProcess(0x4800, [])])

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Samples: `1`,
          Function: `0x10`,
          Location: `file:///libxul.so`,
        },
        {
          '%': `50.0%`,
          Samples: `1`,
          Function: `0x810`,
          Location: `file:///libxul.so`,
        },
      ],
    ])
  })

  test(`measures a thread's CPU time beside its samples`, () => {
    const profile = makeGeckoProfile({
      meta: {
        sampleUnits: { threadCPUDelta: `ns` },
        profilingStartTime: 100,
        profilingEndTime: 2100,
      },
      threads: [
        makeGeckoThread({
          stacks: [[{ location: `busy` }]],
          samples: {
            schema: { stack: 0, time: 1, threadCPUDelta: 2 },
            data: [
              [0, 1],
              [0, 2, 3_000_000],
              [0, 3],
            ],
          },
        }),
      ],
    })

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([
      `Spent 3.0ms and collected 3 samples in a 2.00s recording (<0.01 cores busy on average).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.0ms`,
          Function: `busy`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`measures a recording without a stated start and end by its samples, each counted from its process's start`, () => {
    const makeProcess = (startTime: number, processes: unknown[]) =>
      makeGeckoProfile({
        meta: { startTime },
        threads: [makeGeckoThread({ stacks: [[{ location: `work` }]] })],
        processes,
      })
    const profile = makeProcess(1000, [makeProcess(3000, [])])

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([
      `Collected 2 samples in a 2.00s recording.`,
    ])
  })

  test(`keeps the line of each frame that shares a location`, () => {
    const location = `draw (https://example.com/a.js:3:1)`
    const profile = makeGeckoProfile({
      threads: [
        makeGeckoThread({
          stacks: [[{ location, line: 5 }], [{ location, line: 6 }]],
          stringTable: [location, location],
        }),
      ],
    })

    const md = convert(profile)

    expect(linesTables(md, `draw`)).toStrictEqual([
      [
        { '%': `50.0%`, Samples: `1`, Location: `./a.js:5` },
        { '%': `50.0%`, Samples: `1`, Location: `./a.js:6` },
      ],
    ])
  })

  test(`counts a sample with a null call stack, and skips one that is not a row`, () => {
    const profile = makeGeckoProfile({
      threads: [
        makeGeckoThread({
          stacks: [[{ location: `work` }]],
          samples: {
            schema: { stack: 0, time: 1 },
            data: [[0, 1], null, `x`, {}, [null, 5]],
          },
        }),
      ],
    })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Samples: `1`,
          Function: `work`,
          Location: `<unknown>`,
        },
        {
          '%': `50.0%`,
          Samples: `1`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
      ],
    ])
    expectWarnings([`warn: skipped 3 samples of another shape`])
  })

  test(`skips a table without a required column`, () => {
    const stacks = [[{ location: `work` }]]
    const profile = makeGeckoProfile({
      threads: [
        makeGeckoThread({ stacks }),
        makeGeckoThread({
          stacks,
          samples: { schema: { time: 0 }, data: [[1]] },
        }),
        makeGeckoThread({
          stacks,
          stackTable: { schema: { frame: 0 }, data: [[0]] },
        }),
      ],
    })

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 2 threads without readable tables`])
  })

  test(`warns about allocation samples`, () => {
    const profile = makeGeckoProfile({
      meta: {
        configuration: {
          features: [`js`, `jsallocations`, `nativeallocations`],
        },
      },
      threads: [makeGeckoThread({ stacks: [[{ location: `work` }]] })],
    })

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 2 allocation types sampled as markers`])
  })

  test(`skips what it cannot read`, () => {
    const profile = makeGeckoProfile({
      threads: [
        {},
        makeGeckoThread({
          stacks: [[{ location: `work` }]],
          samples: { schema: { stack: 0 }, data: [[0], [7]] },
        }),
        makeGeckoThread({
          stacks: [[{ location: `lost` }]],
          stringTable: [],
        }),
      ],
      processes: [{}],
    })

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([`Collected 2 samples.`])
    expectWarnings([
      `warn: skipped 1 process of another shape`,
      `warn: skipped 1 thread without readable tables`,
      `warn: skipped 1 frame referencing a missing location`,
      `warn: skipped 1 sample referencing a missing call stack`,
    ])
  })
})
