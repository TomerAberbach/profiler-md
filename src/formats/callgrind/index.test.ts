import { describe, expect, test } from 'vitest'
import { streamOf } from '../../helpers/bytes.ts'
import { chunk } from '../../helpers/testing.ts'
import { selfValuesTables } from '../../modalities/call-graph/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  categoryTables,
  expectWarnings,
  linesTables,
  profileTitles,
  rankingTables,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { diffProfiles } from '../index.ts'
import {
  convertBytesToMd,
  convertToMdAsync,
  encodeLines,
  noopRecordTally,
} from '../testing.ts'
import { callgrindFormatSpec } from './index.ts'

const options = normalizeProfileToMdOptions({
  baseURL: `/`,
  showEntry: () => true,
})

describe(`matches`, () => {
  test(`accepts a file with the format marker as its first line`, () => {
    expect(
      callgrindFormatSpec.matches(encodeLines([`# callgrind format`])),
    ).toBe(true)
  })

  test(`accepts a marker-less file with events and position specs`, () => {
    expect(
      callgrindFormatSpec.matches(
        encodeLines([`events: Ir`, `fn=main`, `1 10`]),
      ),
    ).toBe(true)
  })

  test.each([
    {
      scenario: `an events header with no position spec`,
      bytes: encodeLines([`events: Ir`]),
    },
    {
      scenario: `collapsed stack text`,
      bytes: encodeLines([`main;work 1`]),
    },
    { scenario: `empty input`, bytes: new Uint8Array(0) },
    {
      scenario: `callgrind-shaped text containing a NUL byte`,
      bytes: encodeLines([`events: Ir`, `fn=ma\0in`, `1 10`]),
    },
    {
      scenario: `non-UTF-8 bytes`,
      bytes: new Uint8Array([0xff, 0xfe, 0x01]),
    },
  ])(`rejects $scenario`, ({ bytes }) => {
    expect(callgrindFormatSpec.matches(bytes)).toBe(false)
  })
})

describe(`parse`, () => {
  test.each([
    {
      scenario: `prose`,
      lines: [`hello world, not a profile`],
      message: `unrecognized line, got: "hello world, not a profile"`,
    },
    {
      scenario: `a file without an events header`,
      lines: [`fl=/app/a.c`, `fn=main`],
      message: `missing events header`,
    },
    {
      scenario: `a cost line before the events header`,
      lines: [`fn=main`, `1 10`],
      message: `cost line before events header`,
    },
    {
      scenario: `a cost line before any fn=`,
      lines: [`events: Ir`, `1 10`],
      message: `cost line before fn=`,
    },
    {
      scenario: `a compressed name referenced before definition`,
      lines: [`events: Ir`, `fn=(3)`, `1 10`],
      message: `name (3) referenced before definition`,
    },
    {
      scenario: `a relative subposition with no offset after its sign`,
      lines: [`events: Ir`, `fn=main`, `1 10`, `+ 20`],
      message: `invalid number, got: ""`,
    },
  ])(`rejects $scenario`, ({ lines, message }) => {
    expect(() =>
      callgrindFormatSpec.parse(encodeLines(lines), noopRecordTally),
    ).toThrow(message)
  })

  test(`defines a compressed name written with extra spaces after its ID`, () => {
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=(1)  main`,
        `1 10`,
        `fn=(1)`,
        `2 20`,
      ]),
      noopRecordTally,
    )

    expect(graph!.frames).toStrictEqual([
      { name: `main`, definition: { type: `file`, urlOrPath: `/app/a.c` } },
    ])
  })

  test(`reads a calls= count written after spaces`, () => {
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `cfn=work`,
        `calls=  5 1`,
        `1 10`,
      ]),
      noopRecordTally,
    )

    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [],
        callCount: 0,
        lineToValues: new Map(),
        arcs: [{ callee: 1, callCount: 5, totalValues: [10] }],
      },
      { selfValues: [], callCount: 5, lineToValues: new Map(), arcs: [] },
    ])
  })

  test(`reads a relative subposition after one before position 0`, () => {
    // `+4` moves from the skipped line's -2, not from 3.
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `3 10`,
        `-5 20`,
        `+4 30`,
      ]),
      noopRecordTally,
    )

    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [40],
        callCount: 0,
        lineToValues: new Map([
          [3, [10]],
          [2, [30]],
        ]),
        arcs: [],
      },
    ])
  })

  test(`reads a cost line whose last value is followed by a space`, () => {
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([`events: Ir`, `fl=/app/a.c`, `fn=main`, `1 10 `, `2 20 `]),
      noopRecordTally,
    )

    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [30],
        callCount: 0,
        lineToValues: new Map([
          [1, [10]],
          [2, [20]],
        ]),
        arcs: [],
      },
    ])
  })

  test(`defines a compressed name written with spaces before its ID`, () => {
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl= (1) /app/a.c`,
        `fn= (1) main`,
        `1 10`,
        `fl=(1)`,
        `fn=(1)`,
        `2 20`,
      ]),
      noopRecordTally,
    )

    expect(graph!.frames).toStrictEqual([
      { name: `main`, definition: { type: `file`, urlOrPath: `/app/a.c` } },
    ])
  })

  test(`calls the last callee named for a calls= written without a cfn=`, () => {
    // A position spec holds until it is written again, so the second `calls=`
    // targets `work` too rather than needing its own `cfn=`.
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=work`,
        `calls=1 20`,
        `1 300`,
        `calls=2 20`,
        `2 400`,
      ]),
      noopRecordTally,
    )

    expect(graph!.frames).toStrictEqual([
      { name: `main`, definition: { type: `file`, urlOrPath: `/app/a.c` } },
      { name: `work`, definition: { type: `file`, urlOrPath: `/app/a.c` } },
    ])
    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [10],
        callCount: 0,
        lineToValues: new Map([[1, [10]]]),
        arcs: [{ callee: 1, callCount: 3, totalValues: [700] }],
      },
      { selfValues: [], callCount: 3, lineToValues: new Map(), arcs: [] },
    ])
  })

  test(`drops a pending call whose cost line never arrives before the next fn=`, () => {
    // A file truncated between `calls=` and the cost line carrying that call's
    // inclusive cost. `work`'s first cost line is its own self cost, not an
    // arc to the stale `missing` callee.
    const [graph] = callgrindFormatSpec.parse(
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=missing`,
        `calls=1 5`,
        `fn=work`,
        `2 20`,
      ]),
      noopRecordTally,
    )

    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [10],
        callCount: 0,
        lineToValues: new Map([[1, [10]]]),
        arcs: [],
      },
      {
        selfValues: [20],
        callCount: 0,
        lineToValues: new Map([[2, [20]]]),
        arcs: [],
      },
    ])
  })
})

describe(`calls without a cost line`, () => {
  test(`are skipped with a warning`, () => {
    // A `calls=` before `fn=`, before a new part, and at the end of the file.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=missing`,
        `calls=1 5`,
        `fn=work`,
        `2 20`,
        `cfn=missing`,
        `calls=1 5`,
        `part: 2`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=missing`,
        `calls=1 5`,
      ]),
      options,
    )

    // The costs after each skipped call stay self costs, not arcs to `missing`.
    expect(summaryLines(md)).toStrictEqual([`Recorded 40 instructions.`])
    expectWarnings([`warn: skipped 3 calls without a cost line`])
  })

  test(`are skipped with a warning before another calls=`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=missing`,
        `calls=1 5`,
        `cfn=work`,
        `calls=1 6`,
        `1 20`,
      ]),
      options,
    )

    // The dropped call adds no arc to `missing`.
    expect(calleesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Instructions: `20`,
          Calls: `1`,
          Callee: `work`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expectWarnings([`warn: skipped 1 call without a cost line`])
  })
})

describe(`unreadable cost lines and calls`, () => {
  test(`are skipped with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `1 20 30`,
        `1 0x`,
        `cfn=work`,
        `calls=`,
        `1 40`,
        `calls=1 5`,
        `1 50 60`,
        `fn=(1) work`,
        `2 70`,
      ]),
      options,
    )

    // The skipped calls' costs are neither arcs nor self costs.
    expect(summaryLines(md)).toStrictEqual([`Recorded 80 instructions.`])
    expectWarnings([
      `warn: skipped 1 cost line with more values than events`,
      `warn: skipped 1 cost line with an invalid cost`,
      `warn: skipped 1 call with an invalid call count`,
      `warn: skipped 1 call with more values than events`,
    ])
  })

  test(`skip a calls= without a preceding cfn= with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `calls=1 5`,
        `1 10`,
        `1 20`,
      ]),
      options,
    )

    // The skipped call's cost line is not read as a self cost.
    expect(summaryLines(md)).toStrictEqual([`Recorded 20 instructions.`])
    expectWarnings([`warn: skipped 1 call without a preceding cfn= line`])
  })
})

describe(`cost lines with a subposition before position 0`, () => {
  test(`are skipped with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `3 10`,
        `-5 20`,
        `cfn=work`,
        `calls=1 5`,
        `-1 40`,
        `+9 50`,
      ]),
      options,
    )

    // The call whose cost line is skipped adds no arc to `work`.
    expect(summaryLines(md)).toStrictEqual([`Recorded 60 instructions.`])
    expectWarnings([
      `warn: skipped 1 cost line with a subposition before position 0`,
      `warn: skipped 1 call with a subposition before position 0`,
    ])
  })
})

/**
 * A realistic single-object profile: `main` with per-line self costs calling
 * `compress` (in another file, via name compression), which calls libc's
 * `memcpy` (another object, no source info). Exercises headers, comments, name
 * compression, relative subpositions, and calls into another file and object.
 */
const BASIC = [
  `# callgrind format`,
  `version: 1`,
  `creator: callgrind-3.22.0`,
  `pid: 1234`,
  `cmd: ./zstd -3 input`,
  `part: 1`,
  ``,
  `positions: line`,
  `events: Ir`,
  `summary: 850`,
  ``,
  `ob=(1) /usr/bin/zstd`,
  `fl=(1) /src/main.c`,
  `fn=(1) main`,
  `10 100`,
  `+1 50`,
  `cfl=(2) /src/compress.c`,
  `cfn=(2) compress`,
  `calls=2 20`,
  `12 700`,
  ``,
  `fl=(2)`,
  `fn=(2)`,
  `20 300`,
  `+2 250`,
  `cob=(2) /usr/lib/libc.so.6`,
  `cfi=(3) ???`,
  `cfn=(3) memcpy`,
  `calls=10 0`,
  `25 150`,
  ``,
  `ob=(2)`,
  `fl=(3)`,
  `fn=(3)`,
  `0 150`,
  ``,
  `totals: 850`,
]

describe(`convert`, () => {
  test(`locates a function with no source file in its object`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines(BASIC),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `64.7%`,
          Instructions: `550`,
          Calls: `2`,
          Mean: `275`,
          Function: `compress`,
          Location: `/src/compress.c`,
        },
        {
          '%': `17.6%`,
          Instructions: `150`,
          Calls: `—`,
          Mean: `—`,
          Function: `main`,
          Location: `/src/main.c`,
        },
        {
          '%': `17.6%`,
          Instructions: `150`,
          Calls: `10`,
          Mean: `15`,
          Function: `memcpy`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])
  })

  test(`categorizes a source relative to where a system library was built by its object`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `ob=/app/program`,
        `fl=./main.c`,
        `fn=main`,
        `1 100`,
        `ob=/usr/lib/libc.so.6`,
        `fl=./string/strcmp.S`,
        `fn=strcmp`,
        `1 300`,
      ]),
      options,
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Native`, '%': `75.0%`, Instructions: `300` },
        { Category: `Ours`, '%': `25.0%`, Instructions: `100` },
      ],
    ])
  })

  test(`reads a relative subposition from the previous cost line's`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines(BASIC),
      options,
    )

    expect(linesTables(md, `main`)).toStrictEqual([
      [
        { '%': `66.7%`, Instructions: `100`, Location: `/src/main.c:10` },
        { '%': `33.3%`, Instructions: `50`, Location: `/src/main.c:11` },
      ],
    ])
    expect(linesTables(md, `compress`)).toStrictEqual([
      [
        { '%': `54.5%`, Instructions: `300`, Location: `/src/compress.c:20` },
        { '%': `45.5%`, Instructions: `250`, Location: `/src/compress.c:22` },
      ],
    ])
  })

  test(`reads a cost line at line 0 as having no line`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines(BASIC),
      options,
    )

    expect(linesTables(md, `memcpy`)).toStrictEqual([])
  })

  test(`reads a call into another file and into another object`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines(BASIC),
      options,
    )

    expect(calleesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `82.4%`,
          Instructions: `700`,
          Calls: `2`,
          Callee: `compress`,
          Location: `/src/compress.c`,
        },
      ],
    ])
    expect(calleesTables(md, `compress`)).toStrictEqual([
      [
        {
          '%': `21.4%`,
          Instructions: `150`,
          Calls: `10`,
          Callee: `memcpy`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])
  })

  test(`drops a function's calls to itself, whose costs are in its own`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=recur`,
        `1 100`,
        `cfn=recur`,
        `calls=3 1`,
        `1 80`,
      ]),
      options,
    )

    expect(calleesTables(md, `recur`)).toStrictEqual([])
  })

  test(`counts a function's calls to itself`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=recur`,
        `calls=1 5`,
        `1 100`,
        `fn=recur`,
        `5 100`,
        `cfn=recur`,
        `calls=3 5`,
        `5 80`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `90.9%`,
          Instructions: `100`,
          Calls: `4`,
          Mean: `25`,
          Function: `recur`,
          Location: `/app/a.c`,
        },
        {
          '%': `9.1%`,
          Instructions: `10`,
          Calls: `—`,
          Mean: `—`,
          Function: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`reads recursion levels Valgrind separated as one function`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=work`,
        `5 40`,
        `cfn=work'2`,
        `calls=1 5`,
        `5 50`,
        `fn=work'2`,
        `5 50`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `90`,
          Calls: `1`,
          Mean: `90`,
          Function: `work`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`streaming parse across chunk boundaries matches buffered parse`, async () => {
    const bytes = encodeLines(BASIC)

    const buffered = convertBytesToMd(callgrindFormatSpec, bytes, options)
    const streamed = await convertToMdAsync(
      callgrindFormatSpec,
      streamOf(...chunk(bytes, 7)),
      options,
    )

    expect(streamed).toStrictEqual(buffered)
  })

  test(`reads --collect-systime durations as times, not counts`, () => {
    // `sysCpuTime` is recorded only under `--collect-systime=nsec`, which puts
    // `sysTime` in nanoseconds too.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir sysCount sysTime sysCpuTime`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10 2 3000000 1500000`,
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([
      `Recorded 10 instructions, recorded 2 system calls, spent 3.0ms, and ` +
        `spent 1.5ms.`,
    ])
  })

  test(`reads each event as a metric, with 0 for the values a cost line omits`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir Dr`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 100 40`,
        `2 50`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `150`,
          Function: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(selfValuesTables(md, `data reads`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'Data reads': `40`,
          Function: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`parses instr subpositions and hex numbers under positions: instr line`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `positions: instr line`,
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `0x1000 7 100`,
        // `+8` advances the instruction address; `*` repeats line 7.
        `+8 * 50`,
        `+8 +1 25`,
      ]),
      options,
    )

    expect(linesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `85.7%`,
          Instructions: `150`,
          Location: `/app/a.c:7`,
        },
        {
          '%': `14.3%`,
          Instructions: `25`,
          Location: `/app/a.c:8`,
        },
      ],
    ])
  })

  test(`names an unknown event by its event: long name`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `event: Xy : exotic happenings`,
        `events: Xy`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
      ]),
      options,
    )

    expect(profileTitles(md)).toStrictEqual([`Exotic happenings profile`])
  })

  test(`sums the profiles Xdebug appended to one file`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        ``,
        `==== NEW PROFILING FILE ==============================================`,
        `creator: xdebug 3.5.3`,
        `events: Time_(10ns)`,
        `fl=(1) /app/a.php`,
        `fn=(1) render`,
        `1 100000`,
        ``,
        `==== NEW PROFILING FILE ==============================================`,
        `creator: xdebug 3.5.3`,
        `events: Time_(10ns)`,
        `fl=(1) /app/b.php`,
        `fn=(1) query`,
        `2 200000`,
        `fl=(2) /app/a.php`,
        `fn=(2) render`,
        `1 100000`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `time`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `2.0ms`,
          Function: `query`,
          Location: `/app/b.php:2`,
        },
        {
          '%': `50.0%`,
          Time: `2.0ms`,
          Function: `render`,
          Location: `/app/a.php:1`,
        },
      ],
    ])
  })

  test(`reads the bytes and blocks of Valgrind's memory reports as sizes and counts`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `event: totB : total allocated Bytes`,
        `event: totBk : total allocated Blocks`,
        `event: DB : Definitely lost Bytes (direct plus indirect)`,
        `event: iDBk : increase Definitely lost Blocks`,
        `events: totB totBk DB iDBk`,
        `fl=/app/a.c`,
        `fn=make`,
        `4 2048 2 1024 1`,
      ]),
      options,
    )

    expect(profileTitles(md)).toStrictEqual([
      `Allocated bytes, allocated blocks, definitely lost bytes, and newly definitely lost blocks profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Allocated 2\u{A0}KiB, recorded 2 allocated blocks, definitely lost 1\u{A0}KiB, and recorded 1 newly definitely lost block.`,
    ])
  })

  test.each([
    {
      longName: `total allocated Bytes`,
      noun: `allocated bytes`,
      column: `Allocated bytes`,
      ranking: `Regressions`,
    },
    {
      longName: `decrease Definitely lost Bytes`,
      noun: `no longer definitely lost bytes`,
      column: `No longer definitely lost bytes`,
      ranking: `Increases`,
    },
    {
      longName: `total Freed Bytes`,
      noun: `freed bytes`,
      column: `Freed bytes`,
      ranking: `Increases`,
    },
  ])(
    `ranks a function whose $longName grew under $ranking`,
    ({ longName, noun, column, ranking }) => {
      const reportOf = (bytes: number) =>
        encodeLines([
          `event: B : ${longName}`,
          `events: B`,
          `fl=/app/a.c`,
          `fn=make`,
          `4 ${bytes}`,
        ])

      const md = diffProfiles(reportOf(1024), reportOf(2048), {
        baseURL: `/app`,
      })

      expect(rankingTables(md, `Self ${noun}`, ranking)).toStrictEqual([
        [
          {
            Change: `+100.0%`,
            Delta: `+1 KiB`,
            '%': `100.0%`,
            [column]: `1 KiB → 2 KiB`,
            Function: `make`,
            Location: `./a.c`,
          },
        ],
      ])
    },
  )

  test(`names an unknown event that counts bytes by its long name`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `event: B : cc @octocat Bytes`,
        `events: B`,
        `fl=/app/a.c`,
        `fn=send`,
        `4 2048`,
      ]),
      options,
    )

    expect(md).toContain(`Recorded 2,048 \`cc @octocat Bytes\`.`)
  })

  test(`omits the call counts of a report that records 0 for every call`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `cfn=make`,
        `calls=0 4`,
        `5 10`,
        `fn=make`,
        `4 10`,
      ]),
      options,
    )

    expect(totalCallersTables(md, `make`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `10`,
          Caller: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`formats a lone samples event as a count-ranked profile`, () => {
    // Sampling profilers exporting callgrind (e.g. rbspy) count samples.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([`events: Samples`, `fl=/app/foo.rb`, `fn=work`, `3 12`]),
      options,
    )

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(summaryLines(md)).toStrictEqual([`Collected 12 samples.`])
    expect(selfValuesTables(md, `samples`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `12`,
          Function: `work`,
          Location: `/app/foo.rb`,
        },
      ],
    ])
  })

  test(`reads a negative cost`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=grow`,
        `1 10`,
        `fn=shrink`,
        `2 -40`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `-80.0%`,
          Instructions: `-40`,
          Function: `shrink`,
          Location: `/app/a.c`,
        },
        {
          '%': `20.0%`,
          Instructions: `10`,
          Function: `grow`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`locates fi= inlined costs in the file they were inlined from`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 100`,
        `fi=/app/inline.h`,
        `900 50`,
        `fe=/app/a.c`,
        `2 25`,
      ]),
      options,
    )

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `175`,
          Function: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(linesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `57.1%`,
          Instructions: `100`,
          Location: `/app/a.c:1`,
        },
        {
          '%': `28.6%`,
          Instructions: `50`,
          Location: `/app/inline.h:900`,
        },
        {
          '%': `14.3%`,
          Instructions: `25`,
          Location: `/app/a.c:2`,
        },
      ],
    ])
  })
})
