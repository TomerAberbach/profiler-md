import { describe, expect, test } from 'vitest'
import type { SpeedscopeFrame } from '../formats/speedscope/parse.ts'
import {
  makeSampledProfile,
  makeSpeedscopeProfile,
} from '../formats/speedscope/testing.ts'
import { diffProfiles } from '../index.ts'
import { callersTables, categoryTables, rankingTables } from '../testing.ts'
import {
  convertCallStackProfile,
  selfSamplesTables,
  selfTimeTables,
} from './call-stack-profile/testing.ts'
import { MICROSECONDS_METRIC } from './metrics.ts'

test(`frames sharing a name and a definition are one function`, () => {
  const md = convertCallStackProfile({
    frames: [
      {
        name: `parse`,
        definition: {
          type: `file`,
          urlOrPath: `/project/src/parse.ts`,
          position: { line: 1, column: 1 },
        },
      },
      {
        name: `parse`,
        definition: {
          type: `file`,
          urlOrPath: `/project/src/parse.ts`,
          position: { line: 1, column: 1 },
        },
      },
      { name: `load` },
      { name: `reload` },
    ],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [200], frameIndices: [0, 2] },
      { values: [100], frameIndices: [1, 3] },
    ],
  })

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.3ms`,
        Samples: `2`,
        Function: `parse`,
        Location: `./src/parse.ts:1:1`,
      },
    ],
  ])
  expect(callersTables(md, `parse`)).toStrictEqual([
    [
      {
        '%': `66.7%`,
        Time: `0.2ms`,
        Samples: `1`,
        Caller: `load`,
        Location: `<unknown>`,
      },
      {
        '%': `33.3%`,
        Time: `0.1ms`,
        Samples: `1`,
        Caller: `reload`,
        Location: `<unknown>`,
      },
    ],
  ])
})

test(`frames with no name defined at different lines of a file are different anonymous functions`, () => {
  const md = convertCallStackProfile({
    frames: [
      {
        name: ``,
        definition: {
          type: `file`,
          urlOrPath: `/project/src/a.ts`,
          position: { line: 11 },
        },
      },
      {
        name: ``,
        definition: {
          type: `file`,
          urlOrPath: `/project/src/a.ts`,
          position: { line: 21 },
        },
      },
    ],
    metrics: [MICROSECONDS_METRIC],
    observations: [
      { values: [100], frameIndices: [0] },
      { values: [300], frameIndices: [1] },
    ],
  })

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `75.0%`,
        Time: `0.3ms`,
        Samples: `1`,
        Function: `(anonymous)`,
        Location: `./src/a.ts:21`,
      },
      {
        '%': `25.0%`,
        Time: `0.1ms`,
        Samples: `1`,
        Function: `(anonymous)`,
        Location: `./src/a.ts:11`,
      },
    ],
  ])
})

test(`a frame named with its own file reference is an anonymous function`, () => {
  const md = convertCallStackProfile({
    frames: [
      {
        name: `/project/src/a.ts`,
        definition: { type: `file`, urlOrPath: `/project/src/a.ts` },
      },
    ],
    metrics: [MICROSECONDS_METRIC],
    observations: [{ values: [100], frameIndices: [0] }],
  })

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `0.1ms`,
        Samples: `1`,
        Function: `(anonymous)`,
        Location: `./src/a.ts`,
      },
    ],
  ])
})

test(`functions differing only by their distinguisher end their names with it`, () => {
  const md = convertCallStackProfile({
    frames: [
      { name: `run`, distinguisher: `: Object` },
      { name: `run`, distinguisher: `: Map` },
      { name: `close`, distinguisher: `: void` },
    ],
    metrics: [],
    observations: [
      { values: [], count: 5, frameIndices: [0] },
      { values: [], count: 3, frameIndices: [1] },
      { values: [], count: 2, frameIndices: [2] },
    ],
  })

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `50.0%`,
        Samples: `5`,
        Function: `run: Object`,
        Location: `<unknown>`,
      },
      {
        '%': `30.0%`,
        Samples: `3`,
        Function: `run: Map`,
        Location: `<unknown>`,
      },
      { '%': `20.0%`, Samples: `2`, Function: `close`, Location: `<unknown>` },
    ],
  ])
})

describe(`functions with no line on a diff side`, () => {
  const speedscopeInput = (frames: SpeedscopeFrame[]) => ({
    data: JSON.stringify(
      makeSpeedscopeProfile({
        frames,
        profiles: [
          makeSampledProfile({
            samples: frames.map((_, index) => [index]),
            weights: frames.map(() => 5),
          }),
        ],
      }),
    ),
    format: `speedscope` as const,
  })

  test(`merge where they share a match key, taking the entry match's name once`, () => {
    const base = speedscopeInput([{ name: `v4_v2_call` }])
    const current = speedscopeInput([
      { name: `v1_v2_call` },
      { name: `v3_v2_call` },
    ])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: ({ name }) => ({ name: name?.replace(/^v\d+_/u, ``) }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `100.0%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `v2_call`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`merge where only their return types tell them apart and the other side has one of them`, () => {
    const collapsedInput = (data: string) => ({
      data,
      format: `collapsed` as const,
      origin: `async-profiler` as const,
    })
    const base = collapsedInput(`com/app/Task.run()Ljava/lang/Object|_[j] 4\n`)
    const current = collapsedInput(
      `com/app/Task.run()Ljava/lang/Object|_[j] 5\n` +
        `com/app/Task.run()Ljava/util/Map|_[j] 3\n`,
    )

    const md = diffProfiles(base, current, { baseURL: null })

    expect(rankingTables(md, `Self samples`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+4`,
          '%': `100.0%`,
          Samples: `4 → 8`,
          Function: `run()`,
          Location: `com.app.Task`,
        },
      ],
    ])
  })

  test(`merge into one that pairs with the other side's merged function before a function that did not merge`, () => {
    const frames = [
      { name: `v0_call` },
      { name: `v1_call` },
      { name: `v2_call` },
    ]
    const base = {
      data: JSON.stringify(
        makeSpeedscopeProfile({
          frames,
          profiles: [
            makeSampledProfile({ samples: [[1], [2]], weights: [5, 5] }),
          ],
        }),
      ),
      format: `speedscope` as const,
    }
    const current = speedscopeInput([
      { name: `v0_call` },
      { name: `v3_call` },
      { name: `v4_call` },
    ])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: ({ name }) => ({ name: name?.replace(/^v\d+_/u, ``) }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+5.00ms`,
          '%': `0.0% → 33.3%`,
          Time: `0ms → 5.0ms`,
          Samples: `0 → 1`,
          Function: `v0_call`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`merge at the entry match's absolute file path`, () => {
    const base = speedscopeInput([{ name: `call`, file: `/app/chunk.3.js` }])
    const current = speedscopeInput([
      { name: `call`, file: `/app/chunk.1.js` },
      { name: `call`, file: `/app/chunk.2.js` },
    ])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: () => ({ location: `/app/chunk.js` }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `100.0%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `call`,
          Location: `/app/chunk.js`,
        },
      ],
    ])
  })

  test(`merge with no location where the entry match pairs by name alone`, () => {
    const base = speedscopeInput([{ name: `call`, file: `/app/chunk.3.js` }])
    const current = speedscopeInput([
      { name: `call`, file: `/app/chunk.1.js` },
      { name: `call`, file: `/app/chunk.2.js` },
    ])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: () => ({ location: `` }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `100.0%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `call`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`merge where only their module tells them apart and the other side has one of them`, () => {
    const base = speedscopeInput([{ name: `Lib!Shared.Run()` }])
    const current = speedscopeInput([
      { name: `Lib!Shared.Run()` },
      { name: `App!Shared.Run()` },
    ])

    const md = diffProfiles(base, current, { baseURL: null })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `100.0%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `Run()`,
          Location: `Shared`,
        },
      ],
    ])
  })

  test(`merge by a match key built from their module`, () => {
    const base = speedscopeInput([
      { name: `Lib!Lib.A.Run()` },
      { name: `Lib!Lib.B.Run()` },
      { name: `App!App.C.Run()` },
    ])
    const current = speedscopeInput([{ name: `App!App.C.Run()` }])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: entry =>
        entry.type === `function` && entry.module?.name === `lib`
          ? { name: `lib`, location: `` }
          : undefined,
    })

    expect(rankingTables(md, `Self time`, `Improvements`)).toStrictEqual([
      [
        {
          Change: `removed`,
          Delta: `-10.00ms`,
          '%': `66.7% → 0.0%`,
          Time: `10.0ms → 0ms`,
          Samples: `2 → 0`,
          Function: `lib`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`keep their own name when several frames record one function`, () => {
    const base = speedscopeInput([{ name: `call_1` }])
    const current = speedscopeInput([{ name: `call_2` }, { name: `call_2` }])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: ({ name }) => ({ name: name?.replace(/_\d+$/u, ``) }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `100.0%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `call_2`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`pair with themselves where both sides have them, though others share their match key`, () => {
    const base = speedscopeInput([{ name: `call_1` }, { name: `call_2` }])
    const current = speedscopeInput([
      { name: `call_1` },
      { name: `call_1` },
      { name: `call_2` },
    ])

    const md = diffProfiles(base, current, {
      baseURL: null,
      matchEntry: ({ name }) => ({ name: name?.replace(/_\d+$/u, ``) }),
    })

    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+5.00ms`,
          '%': `50.0% → 66.7%`,
          Time: `5.0ms → 10.0ms`,
          Samples: `1 → 2`,
          Function: `call_1`,
          Location: `<unknown>`,
        },
      ],
    ])
  })
})

test(`a caller's options receive the name and the display name of a function`, () => {
  const task = { type: `logical`, name: `java.util.Task` } as const
  const received: [string | undefined, string | undefined][] = []

  convertCallStackProfile(
    {
      frames: [
        { name: `run()`, distinguisher: `: Map`, definition: task },
        { name: `run()`, distinguisher: `: Object`, definition: task },
        { name: `close()`, distinguisher: `: void`, definition: task },
      ],
      metrics: [],
      observations: [{ values: [], count: 1, frameIndices: [0, 1, 2] }],
    },
    {
      categorizeFunctions: entries =>
        entries.map(({ name, displayName }) => {
          received.push([name, displayName])
          return `ours`
        }),
    },
  )

  expect(received).toStrictEqual([
    [`run()`, `run(): Map`],
    [`run()`, `run(): Object`],
    [`close()`, `close()`],
  ])
})

test(`a distinguisher ends the name of only the functions that share a name and a location`, () => {
  const task = { type: `logical`, name: `java.util.Task` } as const
  const other = { type: `logical`, name: `java.util.Other` } as const

  const md = convertCallStackProfile({
    frames: [
      { name: `run()`, distinguisher: `: Map`, definition: task },
      { name: `run()`, distinguisher: `: Object`, definition: task },
      { name: `run()`, distinguisher: `: void`, definition: other },
    ],
    metrics: [],
    observations: [
      { values: [], count: 3, frameIndices: [0] },
      { values: [], count: 2, frameIndices: [1] },
      { values: [], count: 1, frameIndices: [2] },
    ],
  })

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `50.0%`,
        Samples: `3`,
        Function: `run(): Map`,
        Location: `java.util.Task`,
      },
      {
        '%': `33.3%`,
        Samples: `2`,
        Function: `run(): Object`,
        Location: `java.util.Task`,
      },
      {
        '%': `16.7%`,
        Samples: `1`,
        Function: `run()`,
        Location: `java.util.Other`,
      },
    ],
  ])
})

test(`a module ends the name of only the functions that share a name and a location`, () => {
  const strcmp = { type: `file`, urlOrPath: `/glibc/strcmp.S` } as const
  const main = { type: `file`, urlOrPath: `/app/main.c` } as const

  const md = convertCallStackProfile({
    frames: [
      { name: `strcmp`, definition: strcmp, module: `/lib/libc.so.6` },
      { name: `strcmp`, definition: strcmp, module: `/lib/ld-linux.so.1` },
      { name: `main`, definition: main, module: `/app/program` },
    ],
    metrics: [],
    observations: [
      { values: [], count: 3, frameIndices: [0] },
      { values: [], count: 2, frameIndices: [1] },
      { values: [], count: 1, frameIndices: [2] },
    ],
  })

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `50.0%`,
        Samples: `3`,
        Function: `strcmp (libc.so.6)`,
        Location: `/glibc/strcmp.S`,
      },
      {
        '%': `33.3%`,
        Samples: `2`,
        Function: `strcmp (ld-linux.so.1)`,
        Location: `/glibc/strcmp.S`,
      },
      {
        '%': `16.7%`,
        Samples: `1`,
        Function: `main`,
        Location: `/app/main.c`,
      },
    ],
  ])
})

test(`a module that ends a display name does not change the function's category`, () => {
  const definition = {
    type: `file`,
    urlOrPath: `/usr/local/go/src/internal/bytealg/compare_arm64.s`,
  } as const

  const md = convertCallStackProfile(
    {
      frames: [
        { name: `cmpbody`, definition, module: `/tmp/go-build1/b001/app.test` },
        { name: `cmpbody`, definition, module: `/tmp/go-build1/b002/lib.test` },
      ],
      metrics: [],
      observations: [
        { values: [], count: 1, frameIndices: [0] },
        { values: [], count: 1, frameIndices: [1] },
      ],
    },
    { context: { format: `pprof`, origin: `go` } },
  )

  expect(categoryTables(md)).toStrictEqual([
    [{ Category: `Standard library`, '%': `100.0%`, Samples: `2` }],
  ])
})

test(`unnamed functions of several modules are one anonymous function`, () => {
  const definition = { type: `file`, urlOrPath: `/app/inlined.h` } as const

  const md = convertCallStackProfile({
    frames: [
      { definition, module: `/app/a.so` },
      { definition, module: `/app/b.so` },
    ],
    metrics: [],
    observations: [
      { values: [], count: 1, frameIndices: [0] },
      { values: [], count: 1, frameIndices: [1] },
    ],
  })

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Samples: `2`,
        Function: `(anonymous)`,
        Location: `/app/inlined.h`,
      },
    ],
  ])
})

test(`a function of one program at several build paths is one function`, () => {
  const definition = { type: `file`, urlOrPath: `/app/main.go` } as const

  const md = convertCallStackProfile({
    frames: [
      { name: `work`, definition, module: `/tmp/go-build1/b001/app.test` },
      { name: `work`, definition, module: `/tmp/go-build2/b001/app.test` },
    ],
    metrics: [],
    observations: [
      { values: [], count: 1, frameIndices: [0] },
      { values: [], count: 1, frameIndices: [1] },
    ],
  })

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Samples: `2`,
        Function: `work`,
        Location: `/app/main.go`,
      },
    ],
  ])
})
