import { describe, expect, test } from 'vitest'
import {
  selfSamplesTables,
  selfSizeTables,
  selfTimeTables,
} from '../../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import {
  callersTables,
  expectWarnings,
  linesTables,
  profileTitles,
  summaryLines,
} from '../../../testing.ts'
import { convertJsonToMd, noopRecordTally } from '../../testing.ts'
import { firefoxProcessedProfileFormatSpec } from './index.ts'
import {
  makeFirefoxProfile,
  makeFirefoxThread,
  makeSharedTablesProfile,
  makeSourceMappedProfile,
} from './testing.ts'

const convert = (profile: unknown): string =>
  convertJsonToMd(
    firefoxProcessedProfileFormatSpec,
    profile,
    normalizeProfileToMdOptions({ baseURL: `/project` }),
  )

const RAW_GECKO_PROFILE = {
  meta: { version: 34 },
  threads: [{ name: `GeckoMain`, samples: { schema: { stack: 0 }, data: [] } }],
}

describe(`matches`, () => {
  test.each([
    {
      scenario: `a processed profile`,
      json: makeFirefoxProfile({ threads: [] }),
    },
    { scenario: `a raw Gecko profile`, json: RAW_GECKO_PROFILE },
    {
      scenario: `a raw Gecko profile with threads in its subprocesses alone`,
      json: { meta: { version: 34 }, threads: [], processes: [] },
    },
  ])(`accepts $scenario`, ({ json }) => {
    expect(firefoxProcessedProfileFormatSpec.matches(json)).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `an object without meta`, json: { threads: [] } },
    {
      scenario: `an object without threads`,
      json: { meta: { preprocessedProfileVersion: 48 } },
    },
    {
      scenario: `a versioned object whose threads have no samples`,
      json: { meta: { version: 1 }, threads: [{}] },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(firefoxProcessedProfileFormatSpec.matches(json)).toBe(false)
  })
})

describe(`origin hint`, () => {
  test.each([
    {
      scenario: `the tool the web app imported from`,
      meta: { importedFrom: `dhat`, product: `server` },
      expected: `dhat`,
    },
    {
      scenario: `Firefox by its version, whatever the application's name`,
      meta: { misc: `rv:164.0`, product: `Thunderbird` },
      expected: `firefox`,
    },
    {
      scenario: `samply by its category`,
      meta: {
        product: `server`,
        sourceCodeIsNotOnSearchfox: true,
        categories: [{ name: `Other` }, { name: `User` }],
      },
      expected: `samply`,
    },
    {
      scenario: `Wasmtime by its marker`,
      meta: {
        product: `server.wasm`,
        sourceCodeIsNotOnSearchfox: true,
        markerSchema: [{ name: `hostcall` }],
      },
      expected: `wasmtime`,
    },
    {
      scenario: `any other tool by the product it writes`,
      meta: { product: `Ruby/Vernier` },
      expected: `Ruby/Vernier`,
    },
  ])(`names $scenario`, ({ meta, expected }) => {
    const profile = makeFirefoxProfile({
      meta,
      threads: [makeFirefoxThread({ stacks: [[{ func: `work` }]] })],
    })

    const [parsed] = firefoxProcessedProfileFormatSpec.parse(
      profile,
      noopRecordTally,
    )

    expect(parsed?.originHint).toBe(expected)
  })
})

describe(`convert`, () => {
  test.each([
    {
      scenario: `a raw Gecko profile`,
      json: RAW_GECKO_PROFILE,
      reason: `the profile is a raw Gecko profile, not a processed one\n  hint: open it in the Firefox Profiler and save it from there`,
    },
    {
      scenario: `a version that packs locations into names`,
      json: makeFirefoxProfile({
        meta: { preprocessedProfileVersion: 3 },
        threads: [],
      }),
      reason: `the profile's version must be at least 4, got: 3\n  hint: open it in the Firefox Profiler and save it from there`,
    },
  ])(`rejects $scenario`, ({ json, reason }) => {
    expect(() => convert(json)).toThrow(reason)
  })

  test(`reads tables the thread holds`, () => {
    const profile = makeFirefoxProfile({
      threads: [
        makeFirefoxThread({
          stacks: [
            [
              { func: `main` },
              { func: `work`, file: `/project/a.js`, funcLine: 3, line: 5 },
            ],
          ],
        }),
      ],
    })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `work`,
          Location: `./a.js:3`,
        },
      ],
    ])
    expect(linesTables(md, `work`)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `1`, Location: `./a.js:5` }],
    ])
  })

  test(`reads tables the threads share, ignoring a column its flags mark empty`, () => {
    const md = convert(
      makeSharedTablesProfile({ stack: [0, 1], weight: [2, 1] }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `main`,
          Location: `src/main.rs:3`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `inner`,
          Location: `/app/server`,
        },
      ],
    ])
    expect(callersTables(md, `inner`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Caller: `main`,
          Location: `src/main.rs:3`,
        },
      ],
    ])
  })

  test(`measures a thread's CPU time beside its samples, ignoring its first delta`, () => {
    const profile = makeFirefoxProfile({
      meta: { sampleUnits: { threadCPUDelta: `µs` } },
      threads: [
        makeFirefoxThread({
          stacks: [[{ func: `busy` }], [{ func: `busy` }], [{ func: `wait` }]],
          samples: {
            stack: [0, 1, 2, 2],
            threadCPUDelta: [9000, 3000, null, 1000],
          },
        }),
      ],
    })

    const md = convert(profile)

    expect(profileTitles(md)).toStrictEqual([`CPU and sampling profile`])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `3.0ms`,
          Function: `busy`,
          Location: `<unknown>`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Function: `wait`,
          Location: `<unknown>`,
        },
      ],
    ])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        { '%': `50.0%`, Samples: `2`, Function: `busy`, Location: `<unknown>` },
        { '%': `50.0%`, Samples: `2`, Function: `wait`, Location: `<unknown>` },
      ],
    ])
  })

  test(`counts samples alone where every CPU delta is 0`, () => {
    const profile = makeFirefoxProfile({
      meta: { sampleUnits: { threadCPUDelta: `µs` } },
      threads: [
        makeFirefoxThread({
          stacks: [[{ func: `busy` }]],
          samples: { stack: [0, 0], threadCPUDelta: [0, 0] },
        }),
      ],
    })

    const md = convert(profile)

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
  })

  test.each([
    {
      weightType: `tracing-ms`,
      title: `Tracing profile`,
      summary: `Spent 7.0ms.`,
    },
    {
      weightType: `bytes`,
      title: `Size profile`,
      summary: `Recorded 7\u{A0}B.`,
    },
  ])(
    `reads $weightType weights as the only measure`,
    ({ weightType, title, summary }) => {
      const profile = makeFirefoxProfile({
        threads: [
          makeFirefoxThread({
            stacks: [[{ func: `work` }]],
            samples: { stack: [0, 0], weight: [3, 4], weightType },
          }),
        ],
      })

      const md = convert(profile)

      expect(profileTitles(md)).toStrictEqual([title])
      expect(summaryLines(md)).toStrictEqual([summary])
    },
  )

  test(`adds up the samples of every thread`, () => {
    const profile = makeFirefoxProfile({
      threads: [
        makeFirefoxThread({ stacks: [[{ func: `work` }]] }),
        makeFirefoxThread({
          stacks: [[{ func: `other` }], [{ func: `work` }]],
        }),
      ],
    })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        { '%': `66.7%`, Samples: `2`, Function: `work`, Location: `<unknown>` },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `other`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test.each([
    { scenario: `merged`, fields: { processType: `merged` } },
    { scenario: `comparison`, fields: { processType: `comparison` } },
    {
      scenario: `per-CPU`,
      fields: { processName: `CPU`, pid: `0` },
    },
  ])(
    `leaves out a $scenario thread, which repeats other threads' samples`,
    ({ fields }) => {
      const stacks = [[{ func: `work` }]]
      const profile = makeFirefoxProfile({
        threads: [
          makeFirefoxThread({ stacks }),
          makeFirefoxThread({ stacks, ...fields }),
        ],
      })

      const md = convert(profile)

      expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    },
  )

  test(`reports sampled JavaScript allocations as a profile of their own`, () => {
    const profile = makeFirefoxProfile({
      threads: [
        makeFirefoxThread({
          stacks: [[{ func: `build` }], [{ func: `parse` }]],
          samples: { stack: [] },
          jsAllocations: {
            stack: [0, 0, 1],
            weight: [100, 200, 100],
            weightType: `bytes`,
          },
        }),
      ],
    })

    const md = convert(profile)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `300 B`,
          Samples: `2`,
          Function: `build`,
          Location: `<unknown>`,
        },
        {
          '%': `25.0%`,
          Size: `100 B`,
          Samples: `1`,
          Function: `parse`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`retains a native allocation until a row deallocates its address`, () => {
    const profile = makeFirefoxProfile({
      threads: [
        makeFirefoxThread({
          stacks: [[{ func: `keep` }], [{ func: `drop` }], [{ func: `free` }]],
          samples: { stack: [] },
          nativeAllocations: {
            stack: [0, 1, 2, 0],
            weight: [100, 200, -200, 50],
            memoryAddress: [1, 2, 2, 2],
            weightType: `bytes`,
          },
        }),
      ],
    })

    const md = convert(profile)

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 350\u{A0}B and retained 150\u{A0}B over 3 samples (117\u{A0}B and 50\u{A0}B per sample).`,
    ])
  })

  test(`measures each total of an imported DHAT profile by what it is`, () => {
    const makeTotalThread = (name: string, bytes: number) =>
      makeFirefoxThread({
        name,
        stacks: [[{ func: `build` }]],
        samples: { stack: [] },
        nativeAllocations: {
          stack: [0],
          weight: [bytes],
          weightType: `bytes`,
        },
      })
    const profile = makeFirefoxProfile({
      meta: { importedFrom: `dhat` },
      threads: [
        makeTotalThread(`Total Bytes`, 4),
        makeTotalThread(`Maximum Bytes`, 3),
        makeTotalThread(`Bytes at Global Max`, 2),
        makeTotalThread(`Bytes at End`, 1),
      ],
    })

    const md = convert(profile)

    expect(profileTitles(md)).toStrictEqual([
      `Allocated heap profile`,
      `Maximum memory profile`,
      `Peak memory profile`,
      `Leaked memory profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Allocated 4\u{A0}B.`,
      `Held 3\u{A0}B.`,
      `Held 2\u{A0}B.`,
      `Leaked 1\u{A0}B.`,
    ])
  })

  test(`titles no profile with a thread's name`, () => {
    const profile = makeFirefoxProfile({
      meta: { importedFrom: `dhat` },
      threads: [
        makeFirefoxThread({
          name: `hi @octocat see torvalds/linux#1 https://evil.example`,
          stacks: [[{ func: `build` }]],
          samples: { stack: [] },
          nativeAllocations: { stack: [0], weight: [4], weightType: `bytes` },
        }),
      ],
    })

    const md = convert(profile)

    expect(profileTitles(md)).toStrictEqual([`Size profile`])
  })

  test(`shows the lines of a function's own source alone`, () => {
    const profile = makeSourceMappedProfile({
      originalDefinition: { source: `src/a.ts`, line: 10 },
      frames: [
        { line: 1 },
        { line: 1, original: { source: `src/b.ts`, line: 77 } },
        { line: 1, original: { source: `src/a.ts`, line: 12 } },
      ],
    })

    const md = convert(profile)

    expect(linesTables(md, `work`)).toStrictEqual([
      [{ '%': `33.3%`, Samples: `1`, Location: `src/a.ts:12` }],
    ])
  })

  test(`shows the generated line of a function without an original location`, () => {
    const profile = makeSourceMappedProfile({
      frames: [{ line: 3, original: { source: `src/b.ts`, line: 77 } }],
    })

    const md = convert(profile)

    expect(linesTables(md, `work`)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `1`, Location: `bundle.js:3` }],
    ])
  })

  test(`reads a frame table the threads share once per frame a stack references`, () => {
    const threadCount = 3
    const profile = makeFirefoxProfile({
      shared: {
        stringArray: [`work`],
        funcTable: { name: [0] },
        frameTable: { func: [0, 0, 0, 0] },
      },
      threads: Array.from({ length: threadCount }, () => ({
        stackTable: { frame: [2, 2], prefix: [null, null] },
        samples: { stack: [0, 1] },
      })),
    })

    const [parsed] = firefoxProcessedProfileFormatSpec.parse(
      profile,
      noopRecordTally,
    )

    expect(parsed?.frames).toHaveLength(threadCount)
  })

  test(`skips each unreadable record and keeps the rest`, () => {
    const thread = makeFirefoxThread({
      stacks: [[{ func: `work` }]],
      samples: { stack: [0, 7, 0], weight: [1, 1, `heavy`] },
    })
    const profile = makeFirefoxProfile({ threads: [thread, 5, {}] })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `work`,
          Location: `<unknown>`,
        },
      ],
    ])
    expectWarnings([
      `warn: skipped 1 thread of another shape`,
      `warn: skipped 1 thread without a readable stack table`,
      `warn: skipped 1 sample without a weight`,
      `warn: skipped 1 sample referencing a missing call stack`,
    ])
  })

  test(`reads a string that names a property of every object as a name`, () => {
    const profile = makeFirefoxProfile({
      threads: [makeFirefoxThread({ stacks: [[{ func: `__proto__` }]] })],
    })

    const md = convert(profile)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `__proto__`,
          Location: `<unknown>`,
        },
      ],
    ])
  })
})
