import { describe, expect, test } from 'vitest'
import { diffProfiles, profileToMd } from '../../index.ts'
import {
  callStackTables,
  selfSamplesTables,
  selfSizeTables,
  selfTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  categoryTables,
  expectWarnings,
  profileTitles,
  rankingTables,
  summaryLines,
} from '../../testing.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { nettraceFormatSpec } from './index.ts'
import {
  allocationTick,
  contextSwitch,
  cpuSample,
  makeNettrace,
  mapping,
  method,
  module,
  symbol,
  threadSample,
} from './testing.ts'
import type { NettraceTestEvent } from './testing.ts'

const options = () => normalizeProfileToMdOptions({ showEntry: () => true })

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(nettraceFormatSpec, bytes, options())

const MILLISECOND = 1e6

const hotMethod = method({ address: 0x1000, type: `App.Work`, name: `Hot` })
const coldMethod = method({ address: 0x2000, type: `App.Work`, name: `Cold` })

/** One thread in `Hot` for 3 milliseconds, then in `Cold` for 1. */
const hotThenCold = [
  threadSample({ time: 0, stack: [0x1010] }),
  threadSample({ time: 3 * MILLISECOND, stack: [0x2010] }),
  threadSample({ time: 4 * MILLISECOND, stack: [0x2010] }),
  hotMethod,
  coldMethod,
]

const HOT_THEN_COLD_ROWS = [
  {
    '%': `75.0%`,
    Time: `3.0ms`,
    Samples: `1`,
    Function: `Hot()`,
    Location: `App.Work`,
  },
  {
    '%': `25.0%`,
    Time: `1.0ms`,
    Samples: `2`,
    Function: `Cold()`,
    Location: `App.Work`,
  },
]

describe(`matches`, () => {
  test.each([4, 5, 6, 7])(`accepts a version %i trace`, version => {
    const trace = makeNettrace({ version, events: [] })

    expect(nettraceFormatSpec.matches(trace)).toBe(true)
  })

  test.each([``, `Nettrac`, `nettrace`, `{"json": true}`])(
    `rejects bytes that aren't a trace: %j`,
    text => {
      expect(nettraceFormatSpec.matches(new TextEncoder().encode(text))).toBe(
        false,
      )
    },
  )
})

describe(`parse`, () => {
  test.each([
    [
      `bytes without the magic`,
      new TextEncoder().encode(`{}`),
      `missing magic`,
    ],
    [
      `a newer version`,
      makeNettrace({ version: 7, events: hotThenCold }),
      `unsupported version 7, expected 4, 5, or 6`,
    ],
    [
      `a pointer size no process has`,
      makeNettrace({ pointerSize: 5, events: hotThenCold }),
      `unsupported pointer size, got: 5`,
    ],
    [
      `a clock that never ticks`,
      makeNettrace({ ticksPerSecond: 0, events: hotThenCold }),
      `invalid clock frequency, got: 0`,
    ],
    [
      `a trace that records no call stacks of a kind it reads`,
      makeNettrace({ events: [hotMethod] }),
      `no thread samples, CPU samples, context switches, or allocation ticks`,
    ],
  ])(`rejects %s`, (_, bytes, reason) => {
    expect(() => nettraceFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      reason,
    )
  })

  test(`rejects a trace whose every call stack is missing by what it skipped`, () => {
    const bytes = makeNettrace({
      events: [threadSample({ stack: [0x1010], missing: `stack` }), hotMethod],
    })

    expect(() => profileToMd(bytes)).toThrow(
      `thread sample referencing a missing call stack`,
    )
  })

  test.each([5, 6])(
    `converts a version %i trace cut short after its samples, with a warning`,
    version => {
      const trace = makeNettrace({ version, events: hotThenCold })

      const md = convert(trace.subarray(0, -1))

      expect(selfTimeTables(md)).toStrictEqual([HOT_THEN_COLD_ROWS])
      expectWarnings([`warn: the input ends before the end-of-stream marker`])
    },
  )

  test.each([
    [`metadata`, `warn: skipped 1 event referencing missing metadata`],
    [`stack`, `warn: skipped 1 thread sample referencing a missing call stack`],
    [`thread`, `warn: skipped 1 event referencing a missing thread`],
  ] as const)(
    `skips a sample that references missing %s, with a warning`,
    (missing, warning) => {
      const trace = makeNettrace({
        version: 6,
        events: [
          ...hotThenCold,
          threadSample({ time: 5 * MILLISECOND, stack: [0x1010], missing }),
        ],
      })

      const md = convert(trace)

      expect(selfTimeTables(md)).toStrictEqual([HOT_THEN_COLD_ROWS])
      expectWarnings([warning])
    },
  )

  test(`skips an event whose payload lacks fields, with a warning`, () => {
    const trace = makeNettrace({
      events: [...hotThenCold, { ...hotMethod, payload: new Uint8Array(4) }],
    })

    const md = convert(trace)

    expect(selfTimeTables(md)).toStrictEqual([HOT_THEN_COLD_ROWS])
    expectWarnings([`warn: skipped 1 method with missing fields`])
  })
})

describe(`thread samples`, () => {
  test.each([
    { version: 4, compressed: true },
    { version: 5, compressed: true },
    { version: 5, compressed: false },
    { version: 6, compressed: true },
    { version: 6, compressed: false },
  ])(
    `count the time until their thread's next sample in version $version with compressed headers $compressed`,
    ({ version, compressed }) => {
      const md = convert(
        makeNettrace({ version, compressed, events: hotThenCold }),
      )

      expect(profileTitles(md)).toStrictEqual([`Wall time profile`])
      expect(summaryLines(md)).toStrictEqual([
        `Spent 4.0ms over 3 samples (1.3ms per sample).`,
      ])
      expect(selfTimeTables(md)).toStrictEqual([HOT_THEN_COLD_ROWS])
    },
  )

  test(`count ticks of the clock the trace states`, () => {
    const md = convert(
      makeNettrace({ ticksPerSecond: 1e8, events: hotThenCold }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 40.0ms over 3 samples (13.3ms per sample).`,
    ])
  })

  test(`read the call stacks of a 32-bit process`, () => {
    const md = convert(makeNettrace({ pointerSize: 4, events: hotThenCold }))

    expect(selfTimeTables(md)).toStrictEqual([HOT_THEN_COLD_ROWS])
  })

  test(`count the time of each thread apart`, () => {
    const md = convert(
      makeNettrace({
        events: [
          threadSample({ thread: 1, time: 0, stack: [0x1010] }),
          threadSample({ thread: 2, time: 0, stack: [0x2010] }),
          threadSample({ thread: 1, time: 3 * MILLISECOND, stack: [0x1010] }),
          threadSample({ thread: 2, time: MILLISECOND, stack: [0x2010] }),
          hotMethod,
          coldMethod,
        ],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 4.0ms over 4 samples (1.0ms per sample).`,
    ])
  })

  test(`taken outside managed code are unmanaged time below the managed caller`, () => {
    const md = convert(
      makeNettrace({
        events: [
          threadSample({ time: 0, stack: [0x1010], isManaged: false }),
          threadSample({
            time: 2 * MILLISECOND,
            stack: [0x1010],
            isManaged: false,
          }),
          hotMethod,
        ],
      }),
    )

    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          'Call stack': `UNMANAGED_CODE_TIME ← Hot() (App.Work)`,
        },
      ],
    ])
  })
})

describe(`methods`, () => {
  const nameOf = (...events: NettraceTestEvent[]): (string | undefined)[][] =>
    selfTimeTables(
      convert(
        makeNettrace({
          events: [
            threadSample({ time: 0, stack: [0x1010] }),
            threadSample({ time: MILLISECOND, stack: [0x1010] }),
            ...events,
          ],
        }),
      ),
    ).map(table => table.flatMap(row => [row.Function, row.Location]))

  test(`are named by their type and the parameters of their signature`, () => {
    const parse = method({
      address: 0x1000,
      module: 7,
      type: `System.Number`,
      name: `Parse`,
      signature: `int32  (class System.String,value class System.Span\`1<char>)`,
    })

    expect(
      nameOf(parse, module(7, `/dotnet/System.Private.CoreLib.dll`)),
    ).toStrictEqual([[`Parse(String, Span\`1<char>)`, `System.Number`]])
  })

  test(`without a type are located in their assembly`, () => {
    const main = method({ address: 0x1000, module: 7, name: `main` })

    expect(nameOf(main, module(7, `C:\\app\\Profile.dll`))).toStrictEqual([
      [`main()`, `Profile`],
    ])
  })

  test(`that the runtime generated at startup have no location`, () => {
    const helper = method({
      address: 0x1000,
      type: `ignored`,
      name: `JIT_WriteBarrier`,
      isHelper: true,
    })

    expect(nameOf(helper)).toStrictEqual([[`JIT_WriteBarrier`, `<unknown>`]])
  })

  test(`at a reused address are the one last recorded by the sample's time`, () => {
    const unloaded = method({ address: 0x1000, name: `Old` })
    const reused = method({ address: 0x1000, name: `New` })

    expect(
      nameOf({ ...unloaded, time: 0 }, { ...reused, time: MILLISECOND }),
    ).toStrictEqual([[`Old()`, `<unknown>`]])
  })

  test(`that the trace doesn't record are named by their address`, () => {
    expect(nameOf()).toStrictEqual([[`0x1010`, `<unknown>`]])
  })
})

describe(`allocation ticks`, () => {
  test(`rank functions by the bytes allocated since the tick before`, () => {
    const md = convert(
      makeNettrace({
        events: [
          allocationTick(3 * 1024, { stack: [0x1010] }),
          allocationTick(1024, { stack: [0x2010] }),
          hotMethod,
          coldMethod,
        ],
      }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `3 KiB`,
          Samples: `1`,
          Function: `Hot()`,
          Location: `App.Work`,
        },
        {
          '%': `25.0%`,
          Size: `1 KiB`,
          Samples: `1`,
          Function: `Cold()`,
          Location: `App.Work`,
        },
      ],
    ])
  })

  test(`read the 64-bit size of an allocation past 4 GiB`, () => {
    const md = convert(
      makeNettrace({
        events: [allocationTick(5 * 2 ** 30, { stack: [0x1010] }), hotMethod],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 5\u{A0}GiB over 1 sample (5\u{A0}GiB per sample).`,
    ])
  })

  test(`get a profile of their own beside the thread samples`, () => {
    const md = convert(
      makeNettrace({
        events: [...hotThenCold, allocationTick(1024, { stack: [0x1010] })],
      }),
    )

    expect(profileTitles(md)).toStrictEqual([
      `Wall time profile`,
      `Allocated heap profile`,
    ])
  })
})

describe(`Linux perf events`, () => {
  const code = [
    mapping({
      id: 1,
      start: 0x1000,
      end: 0x2000,
      path: `/memfd:doublemapper`,
    }),
    mapping({
      id: 2,
      start: 0x7000,
      end: 0x8000,
      fileOffset: 0x200,
      path: `/usr/lib/libc.so.6`,
    }),
    symbol({
      mapping: 1,
      start: 0x1000,
      lastAddress: 0x10ff,
      name: `int32 [App] App.Work::Hot(class [System.Runtime]System.String)[OptimizedTier1]`,
    }),
  ]

  test(`reference anonymous memory by its name`, () => {
    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          mapping({ id: 1, start: 0x1000, end: 0x2000, path: `//anon` }),
          cpuSample({ stack: [0x1010] }),
        ],
      }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `0x10`,
          Location: `//anon`,
        },
      ],
    ])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `JIT`, '%': `100.0%`, Samples: `1` }],
    ])
  })

  test(`resolve compiled methods by symbol and library code by its offset in the file`, () => {
    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          ...code,
          cpuSample({ stack: [0x10ff] }),
          cpuSample({ stack: [0x10ff] }),
          cpuSample({ stack: [0x7010] }),
        ],
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `Hot(String)`,
          Location: `App.Work`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `0x210`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])
  })

  test(`with one stored call stack resolve it in the process of each`, () => {
    const library = { start: 0x1000, end: 0x2000 }
    const first = { thread: 1, process: 10 }
    const second = { thread: 2, process: 20 }

    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          mapping({ id: 1, ...library, path: `/lib/liba.so`, ...first }),
          mapping({ id: 2, ...library, path: `/lib/libb.so`, ...second }),
          cpuSample({ stack: [0x1010], ...first }),
          cpuSample({ stack: [0x1010], ...first }),
          cpuSample({ stack: [0x1010], ...second }),
        ],
      }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `0x10`,
          Location: `/lib/liba.so`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `0x10`,
          Location: `/lib/libb.so`,
        },
      ],
    ])
  })

  test(`at an address mapped twice are in the file mapped there at the time`, () => {
    const library = { start: 0x7000, end: 0x8000 }

    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          mapping({ id: 1, ...library, path: `/lib/liba.so`, time: 0 }),
          mapping({ id: 2, ...library, path: `/lib/libb.so`, time: 100 }),
          cpuSample({ stack: [0x7010], time: 50 }),
          cpuSample({ stack: [0x7010, 0x9000], time: 150 }),
          cpuSample({ stack: [0x7010, 0x9000], time: 150 }),
        ],
      }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `0x10`,
          Location: `/lib/libb.so`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `0x10`,
          Location: `/lib/liba.so`,
        },
      ],
    ])
  })

  test(`measure the time threads spend off a CPU per context switch`, () => {
    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          ...code,
          contextSwitch(2 * MILLISECOND, { stack: [0x1010] }),
          contextSwitch(4 * MILLISECOND, { stack: [0x1010] }),
        ],
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Off-CPU time profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Waited 6.0ms over 2 context switches (3.0ms per context switch).`,
    ])
  })

  test(`skip a symbol that references a missing mapping, with a warning`, () => {
    const md = convert(
      makeNettrace({
        version: 6,
        events: [
          symbol({ mapping: 9, start: 0x1000, lastAddress: 0x10ff, name: `f` }),
          cpuSample({ stack: [0x1010] }),
        ],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 1 symbol referencing a missing mapping`])
  })
})

test(`a diff pairs methods whose addresses differ between the runs`, () => {
  const traceOf = (address: number, milliseconds: number): Uint8Array =>
    makeNettrace({
      events: [
        threadSample({ time: 0, stack: [address] }),
        threadSample({ time: milliseconds * MILLISECOND, stack: [address] }),
        method({ address, type: `App.Work`, name: `Hot` }),
      ],
    })

  const md = diffProfiles(traceOf(0x1000, 1), traceOf(0x9000, 3))

  expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+200.0%`,
        Delta: `+2.00ms`,
        '%': `100.0%`,
        Time: `1.0ms → 3.0ms`,
        Samples: `2`,
        Function: `Hot()`,
        Location: `App.Work`,
      },
    ],
  ])
})
