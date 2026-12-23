import { describe, expect, test } from 'vitest'
import { diffProfiles, profileToMd } from '../../index.ts'
import {
  selfValuesTables,
  totalValuesTables,
} from '../../modalities/call-graph/testing.ts'
import {
  callTreeLines,
  selfSamplesTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  expectWarnings,
  profileTitles,
  rankingTables,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { convertBytesToMd } from '../testing.ts'
import { xhprofFormatSpec } from './index.ts'
import {
  makeXhprofProfile,
  makeXhprofSamples,
  serializePhp,
} from './testing.ts'

const bytesOf = (text: string): Uint8Array => new TextEncoder().encode(text)

describe(`matches`, () => {
  test.each([
    {
      scenario: `a profile`,
      bytes: makeXhprofProfile({ 'main()==>render': { ct: 1, wt: 5 } }),
    },
    {
      scenario: `a profile whose statistics start with another one`,
      bytes: makeXhprofProfile({ 'main()': { wt: 5 } }),
    },
    { scenario: `samples`, bytes: makeXhprofSamples([`main()==>render`]) },
    {
      scenario: `a profile cut short after its first statistic's name`,
      bytes: bytesOf(`a:9:{s:6:"main()";a:2:{s:2:"ct";`),
    },
  ])(`accepts $scenario`, ({ bytes }) => {
    expect(xhprofFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    { scenario: `an empty input`, bytes: bytesOf(``) },
    { scenario: `an empty array`, bytes: serializePhp([]) },
    { scenario: `a list`, bytes: serializePhp([[0, `main()`]]) },
    {
      scenario: `an array of other arrays`,
      bytes: serializePhp([[`user`, [[`name`, `Ada`]]]]),
    },
    {
      scenario: `an array of strings without sample times`,
      bytes: serializePhp([[`name`, `Ada`]]),
    },
    { scenario: `a scalar`, bytes: serializePhp(`main()`) },
    { scenario: `text starting like an array`, bytes: bytesOf(`a:b;c 5`) },
  ])(`rejects $scenario`, ({ bytes }) => {
    expect(xhprofFormatSpec.matches(bytes)).toBe(false)
  })
})

const options = () => normalizeProfileToMdOptions({ baseURL: `/project` })

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(xhprofFormatSpec, bytes, options())

describe(`convert`, () => {
  test(`subtracts the calls a function made from its own cost`, () => {
    const md = convert(
      makeXhprofProfile({
        'render==>strlen': { ct: 4, wt: 1000 },
        'main()==>render': { ct: 2, wt: 6000 },
        'main()': { ct: 1, wt: 10_000 },
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Wall time profile`])
    expect(summaryLines(md)).toStrictEqual([`Spent 10.0ms.`])
    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `5.0ms`,
          Calls: `2`,
          Mean: `2.5ms`,
          Function: `render`,
          Location: `<unknown>`,
        },
        {
          '%': `40.0%`,
          Time: `4.0ms`,
          Calls: `1`,
          Mean: `4.0ms`,
          Function: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `10.0%`,
          Time: `1.0ms`,
          Calls: `4`,
          Mean: `0.3ms`,
          Function: `strlen`,
          Location: `<unknown>`,
        },
      ],
    ])
    expect(totalCallersTables(md, `strlen`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Calls: `4`,
          Caller: `render`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`merges a function's recursion depths and counts its outermost calls' cost`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()==>visit': { ct: 1, wt: 8000 },
        'visit==>visit@1': { ct: 1, wt: 6000 },
        'visit@1==>visit@2': { ct: 1, wt: 1000 },
        'main()': { ct: 1, wt: 10_000 },
      }),
    )

    expect(totalValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Calls: `1`,
          Mean: `10.0ms`,
          Function: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `80.0%`,
          Time: `8.0ms`,
          Calls: `3`,
          Mean: `2.7ms`,
          Function: `visit`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`shows the cost of a recursive function's outermost calls per caller`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()==>visit': { ct: 1, wt: 8000 },
        'visit==>visit@1': { ct: 1, wt: 6000 },
        'visit@1==>visit@2': { ct: 2, wt: 1000 },
        'main()': { ct: 1, wt: 10_000 },
      }),
    )

    expect(totalCallersTables(md, `visit`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `8.0ms`,
          Calls: `1`,
          Caller: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `75.0%`,
          Time: `6.0ms`,
          Calls: `3`,
          Caller: `visit`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`shows the cost of calls between nested calls that are in no other such call`, () => {
    // `visit` calls `log` only in their second calls on the stack, so no outer
    // call of `log` by `visit` includes the cost.
    const md = convert(
      makeXhprofProfile({
        'visit@1==>log@1': { ct: 1, wt: 1000 },
        'log==>visit@1': { ct: 1, wt: 2000 },
        'render==>log': { ct: 1, wt: 3000 },
        'visit==>render': { ct: 1, wt: 3000 },
        'main()==>visit': { ct: 1, wt: 4000 },
        'main()': { ct: 1, wt: 4000 },
      }),
    )

    expect(totalCallersTables(md, `log`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.0ms`,
          Calls: `1`,
          Caller: `render`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Calls: `1`,
          Caller: `visit`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`keeps a total below the self cost where a callee freed memory`, () => {
    const md = convert(
      makeXhprofProfile({
        'load==>fclose': { ct: 1, mu: -2048 },
        'main()==>load': { ct: 1, mu: 1024 },
        'main()': { ct: 1, mu: 4096 },
      }),
    )

    expect(totalValuesTables(md, `memory growth`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          'Memory growth': `4 KiB`,
          Calls: `1`,
          Mean: `4 KiB`,
          Function: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `-25.0%`,
          'Memory growth': `-2 KiB`,
          Calls: `1`,
          Mean: `-2 KiB`,
          Function: `fclose`,
          Location: `<unknown>`,
        },
        {
          '%': `12.5%`,
          'Memory growth': `1 KiB`,
          Calls: `1`,
          Mean: `1 KiB`,
          Function: `load`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`shows every statistic, and memory that calls freed as negative`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()==>fclose': { ct: 1, wt: 1000, cpu: 500, mu: -2048, pmu: 0 },
        'main()': { ct: 1, wt: 3000, cpu: 1500, mu: 1024, pmu: 4096 },
      }),
    )

    expect(profileTitles(md)).toStrictEqual([
      `Wall time, CPU, memory growth, and peak memory growth profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Spent 3.0ms, kept the CPU busy for 1.5ms, raised memory use by 1\u{A0}KiB, and raised peak memory use by 4\u{A0}KiB.`,
    ])
    expect(selfValuesTables(md, `memory growth`)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          'Memory growth': `3 KiB`,
          Calls: `1`,
          Mean: `3 KiB`,
          Function: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `-40.0%`,
          'Memory growth': `-2 KiB`,
          Calls: `1`,
          Mean: `-2 KiB`,
          Function: `fclose`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`reads the statistics of a profile recorded with memory allocations`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()': { ct: 1, wt: 3000, 'mem.na': 3, 'mem.nf': 2, 'mem.aa': 512 },
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 3.0ms, allocated 512\u{A0}B, recorded 3 allocations, and recorded 2 deallocations.`,
    ])
  })

  test(`gives no self cost to a function whose calls the profile lacks`, () => {
    const md = convert(
      makeXhprofProfile({
        'handler==>render': { ct: 1, wt: 2000 },
        'main()': { ct: 1, wt: 3000 },
      }),
    )

    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Time: `3.0ms`,
          Calls: `1`,
          Mean: `3.0ms`,
          Function: `main()`,
          Location: `<unknown>`,
        },
        {
          '%': `40.0%`,
          Time: `2.0ms`,
          Calls: `1`,
          Mean: `2.0ms`,
          Function: `render`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`counts each sample toward its innermost function`, () => {
    const md = convert(
      makeXhprofSamples([
        `main()==>visit==>visit@1`,
        `main()==>visit`,
        `main()`,
      ]),
    )

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `visit`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `main()`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`marks samples limited to their innermost functions as truncated`, () => {
    const md = convert(makeXhprofSamples([`render==>strlen`]))

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 1 sample (100.0%) truncated`,
        `    └── 1 sample (100.0%) render`,
        `        └── 1 sample (100.0%) strlen`,
      ],
    ])
  })

  test(`keeps names that a plain object inherits`, () => {
    const md = convert(
      makeXhprofProfile({
        '__proto__==>constructor': { ct: 1, wt: 1000 },
        'main()==>__proto__': { ct: 1, wt: 3000 },
      }),
    )

    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `2.0ms`,
          Calls: `1`,
          Mean: `2.0ms`,
          Function: `__proto__`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Calls: `1`,
          Mean: `1.0ms`,
          Function: `constructor`,
          Location: `<unknown>`,
        },
      ],
    ])
  })
})

describe(`skipped records`, () => {
  test(`skips an entry that is neither statistics nor a call stack`, () => {
    const md = convert(
      serializePhp([
        [`version`, 3],
        [`meta`, [[`host`, `web1`]]],
        [`main()`, [[`wt`, 1000]]],
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Spent 1.0ms.`])
    expectWarnings([
      `warn: skipped 2 entries without statistics or a call stack`,
      `warn: skipped 1 statistic with an unknown name`,
    ])
  })

  test(`skips an entry with a statistic that is not a finite number`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()==>render': { ct: 1, wt: Number.NaN },
        'main()==>parse': { ct: 1, wt: `fast` },
        'main()': { ct: 1, wt: 1000 },
      }),
    )

    expect(summaryLines(md)).toStrictEqual([`Spent 1.0ms.`])
    expectWarnings([
      `warn: skipped 2 entries with a statistic that is not a finite number`,
    ])
  })

  test(`skips a statistic that holds an array`, () => {
    const md = convert(
      makeXhprofProfile({
        'main()': { ct: 1, wt: 1000, tags: [[`host`, `web1`]] },
      }),
    )

    expect(summaryLines(md)).toStrictEqual([`Spent 1.0ms.`])
    expectWarnings([`warn: skipped 1 statistic with an unknown name`])
  })

  test(`keeps the samples before the end of an input cut short`, () => {
    const samples = makeXhprofSamples([`main()`, `main()==>render`])

    const md = convert(samples.subarray(0, -10))

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: the input ends before the end of the array`])
  })
})

describe(`an array with both statistics and samples`, () => {
  test(`converts to a profile of each`, () => {
    const md = convert(
      serializePhp([
        [`main()`, [[`wt`, 1000]]],
        [`1700000000.000000`, `main()`],
      ]),
    )

    expect(profileTitles(md)).toStrictEqual([
      `Wall time profile`,
      `Sampling profile`,
    ])
  })
})

describe(`rejections`, () => {
  test.each([
    {
      scenario: `the null the profiler returns when it did not run`,
      bytes: serializePhp(null),
      reason: `the serialized PHP data must be an array, as the profiler returns once it has profiled something`,
    },
    {
      scenario: `a profile cut short`,
      bytes: makeXhprofProfile({
        'main()==>render': { ct: 1, wt: 5 },
        'main()': { ct: 1, wt: 9 },
      }).subarray(0, -3),
      reason: `the serialized PHP data ends early`,
    },
    {
      scenario: `an object`,
      bytes: bytesOf(`a:1:{s:6:"main()";O:8:"stdClass":0:{}}`),
      reason: `the serialized PHP data must have an array or a scalar at byte 18`,
    },
  ])(`rejects $scenario`, ({ bytes, reason }) => {
    expect(() => profileToMd({ data: bytes, format: `xhprof` })).toThrow(
      `xhprof: ${reason}`,
    )
  })
})

test(`diffs two profiles by the functions both contain`, () => {
  const base = makeXhprofProfile({
    'main()==>render': { ct: 1, wt: 2000 },
    'main()': { ct: 1, wt: 3000 },
  })
  const current = makeXhprofProfile({
    'main()==>render': { ct: 1, wt: 5000 },
    'main()': { ct: 1, wt: 6000 },
  })

  const md = diffProfiles(base, current, { baseURL: `/project` })

  expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+150.0%`,
        Delta: `+3.00ms`,
        '%': `66.7% → 83.3%`,
        Time: `2.0ms → 5.0ms`,
        Calls: `1`,
        Mean: `2.0ms → 5.0ms`,
        Function: `render`,
        Location: `<unknown>`,
      },
    ],
  ])
})
