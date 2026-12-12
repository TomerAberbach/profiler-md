import { beforeAll, describe, expect, test } from 'vitest'
import {
  allTablesAfterHeading,
  chunk,
  parseMd,
  streamOf,
} from '../../helpers/testing.ts'
import { diffProfiles } from '../../index.ts'
import {
  selfValuesTables,
  totalValuesTables,
} from '../../modalities/call-graph/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  categoryRankingTables,
  categorySubsectionTables,
  categoryTables,
  diffRankingTable,
  expectLogs,
  linesTables,
  profileTitles,
  rankingTable,
  rankingTables,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import {
  convertBytesToMd,
  convertToMdAsync,
  noopRecordTally,
} from '../testing.ts'
import { callgrindFormatSpec } from './index.ts'
import { makeCallgrind } from './testing.ts'

const callgrindOriginLogs = [
  `debug: origin candidates, in priority order: rbspy, valgrind`,
  `info: fallback origin: valgrind`,
  `debug: no entry marked another origin`,
]

const options = normalizeProfileToMdOptions({
  baseURL: `/`,
  showEntry: () => true,
})

describe(`matches`, () => {
  test(`accepts a file with the format marker as its first line`, () => {
    expect(
      callgrindFormatSpec.matches(makeCallgrind([`# callgrind format`])),
    ).toBe(true)
  })

  test(`accepts a marker-less file with events and position specs`, () => {
    expect(
      callgrindFormatSpec.matches(
        makeCallgrind([`events: Ir`, `fn=main`, `1 10`]),
      ),
    ).toBe(true)
  })

  test(`rejects an events header with no position spec`, () => {
    expect(callgrindFormatSpec.matches(makeCallgrind([`events: Ir`]))).toBe(
      false,
    )
  })

  test(`rejects collapsed stack text`, () => {
    expect(callgrindFormatSpec.matches(makeCallgrind([`main;work 1`]))).toBe(
      false,
    )
  })

  test(`rejects empty input`, () => {
    expect(callgrindFormatSpec.matches(new Uint8Array(0))).toBe(false)
  })

  test(`rejects callgrind-shaped text containing a NUL byte`, () => {
    expect(
      callgrindFormatSpec.matches(
        makeCallgrind([`events: Ir`, `fn=ma\0in`, `1 10`]),
      ),
    ).toBe(false)
  })

  test(`rejects non-UTF-8 bytes`, () => {
    expect(
      callgrindFormatSpec.matches(new Uint8Array([0xff, 0xfe, 0x01])),
    ).toBe(false)
  })
})

describe(`parse`, () => {
  test(`rejects prose`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`hello world, not a profile`]),
        noopRecordTally,
      ),
    ).toThrow(`unrecognized line, got: "hello world, not a profile"`)
  })

  test(`rejects a file without an events header`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`fl=/app/a.c`, `fn=main`]),
        noopRecordTally,
      ),
    ).toThrow(`missing events header`)
  })

  test(`rejects a cost line before the events header`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`fn=main`, `1 10`]),
        noopRecordTally,
      ),
    ).toThrow(`cost line before events header`)
  })

  test(`rejects a cost line before any fn=`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`events: Ir`, `1 10`]),
        noopRecordTally,
      ),
    ).toThrow(`cost line before fn=`)
  })

  test(`rejects a compressed name referenced before definition`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`events: Ir`, `fn=(3)`, `1 10`]),
        noopRecordTally,
      ),
    ).toThrow(`name (3) referenced before definition`)
  })

  test(`rejects a relative subposition with no offset after its sign`, () => {
    expect(() =>
      callgrindFormatSpec.parse(
        makeCallgrind([`events: Ir`, `fn=main`, `1 10`, `+ 20`]),
        noopRecordTally,
      ),
    ).toThrow(`invalid number, got: ""`)
  })

  test(`defines a compressed name written with extra spaces after its ID`, () => {
    const [graph] = callgrindFormatSpec.parse(
      makeCallgrind([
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
      makeCallgrind([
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
        lineToValues: new Map(),
        arcs: [{ callee: 1, callCount: 5, totalValues: [10] }],
      },
      { selfValues: [], lineToValues: new Map(), arcs: [] },
    ])
  })

  test(`reads a relative subposition after one before position 0`, () => {
    // `+4` moves from the skipped line's -2, not from 3.
    const [graph] = callgrindFormatSpec.parse(
      makeCallgrind([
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
      makeCallgrind([`events: Ir`, `fl=/app/a.c`, `fn=main`, `1 10 `, `2 20 `]),
      noopRecordTally,
    )

    expect(graph!.functions).toStrictEqual([
      {
        selfValues: [30],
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
      makeCallgrind([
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
      makeCallgrind([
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
        lineToValues: new Map([[1, [10]]]),
        arcs: [{ callee: 1, callCount: 3, totalValues: [700] }],
      },
      { selfValues: [], lineToValues: new Map(), arcs: [] },
    ])
  })

  test(`drops a pending call whose cost line never arrives before the next fn=`, () => {
    // A file truncated between `calls=` and the cost line carrying that call's
    // inclusive cost. `work`'s first cost line is its own self cost, not an
    // arc to the stale `missing` callee.
    const [graph] = callgrindFormatSpec.parse(
      makeCallgrind([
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
      { selfValues: [10], lineToValues: new Map([[1, [10]]]), arcs: [] },
      { selfValues: [20], lineToValues: new Map([[2, [20]]]), arcs: [] },
    ])
  })
})

describe(`calls without a cost line`, () => {
  test(`are skipped with a warning`, () => {
    // A `calls=` before `fn=`, before a new part, and at the end of the file.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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
    expectLogs([
      ...callgrindOriginLogs,
      `warn: skipped 3 calls without a cost line`,
    ])
  })

  test(`are skipped with a warning before another calls=`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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
    expectLogs([
      ...callgrindOriginLogs,
      `warn: skipped 1 call without a cost line`,
    ])
  })
})

describe(`unreadable cost lines and calls`, () => {
  test(`are skipped with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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
    expectLogs([
      ...callgrindOriginLogs,
      `warn: skipped 1 cost line with more values than events`,
      `warn: skipped 1 cost line with an invalid cost`,
      `warn: skipped 1 call with an invalid call count`,
      `warn: skipped 1 call with more values than events`,
    ])
  })

  test(`skip a calls= without a preceding cfn= with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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
    expectLogs([
      ...callgrindOriginLogs,
      `warn: skipped 1 call without a preceding cfn= line`,
    ])
  })
})

describe(`cost lines with a subposition before position 0`, () => {
  test(`are skipped with a warning`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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
    expectLogs([
      ...callgrindOriginLogs,
      `warn: skipped 1 cost line with a subposition before position 0`,
      `warn: skipped 1 call with a subposition before position 0`,
    ])
  })
})

/**
 * A realistic single-object profile: `main` with per-line self costs calling
 * `compress` (in another file, via name compression), which calls libc's
 * `memcpy` (another object, no source info). Exercises headers, comments, name
 * compression, relative subpositions, and cross-file/object calls.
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
  test(`converts a call graph with exact self, total, line, and arc values`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind(BASIC),
      options,
    )

    expect(profileTitles(md)).toStrictEqual([`Instruction profile`])
    expect(summaryLines(md)).toStrictEqual([`Recorded 850 instructions.`])

    // `memcpy` has no source file (`???`), so its location falls back to its
    // ELF object, a shared library, which categorizes it as native. Its self
    // cost line's line 0 means "no line information".
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Ours`,
          '%': `82.4%`,
          Instructions: `700`,
        },
        {
          Category: `Native`,
          '%': `17.6%`,
          Instructions: `150`,
        },
      ],
    ])

    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `64.7%`,
          Instructions: `550`,
          Function: `compress`,
          Location: `/src/compress.c`,
        },
        {
          '%': `17.6%`,
          Instructions: `150`,
          Function: `main`,
          Location: `/src/main.c`,
        },
        {
          '%': `17.6%`,
          Instructions: `150`,
          Function: `memcpy`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])

    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `850`,
          Function: `main`,
          Location: `/src/main.c`,
        },
        {
          '%': `82.4%`,
          Instructions: `700`,
          Function: `compress`,
          Location: `/src/compress.c`,
        },
        {
          '%': `17.6%`,
          Instructions: `150`,
          Function: `memcpy`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])

    // The relative subpositions resolve against the previous cost line:
    // `+1` → line 11, `+2` → line 22.
    expect(linesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Instructions: `100`,
          Location: `/src/main.c:10`,
        },
        {
          '%': `33.3%`,
          Instructions: `50`,
          Location: `/src/main.c:11`,
        },
      ],
    ])
    expect(linesTables(md, `compress`)).toStrictEqual([
      [
        {
          '%': `54.5%`,
          Instructions: `300`,
          Location: `/src/compress.c:20`,
        },
        {
          '%': `45.5%`,
          Instructions: `250`,
          Location: `/src/compress.c:22`,
        },
      ],
    ])

    // The arcs are the file's exact call counts and inclusive costs.
    // Percentages are of the function's total.
    expect(totalCallersTables(md, `compress`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `700`,
          Calls: `2`,
          Caller: `main`,
          Location: `/src/main.c`,
        },
      ],
    ])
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

    // A call graph records no stacks, so none are fabricated.
    expect(
      allTablesAfterHeading(parseMd(md), `Hottest call stacks`),
    ).toStrictEqual([])
  })

  test(`streaming parse across chunk boundaries matches buffered parse`, async () => {
    const bytes = makeCallgrind(BASIC)

    const buffered = convertBytesToMd(callgrindFormatSpec, bytes, options)
    const streamed = await convertToMdAsync(
      callgrindFormatSpec,
      streamOf(...chunk(bytes, 7)),
      options,
    )

    expect(streamed).toStrictEqual(buffered)
  })

  test(`reports a shared callee's exact caller arcs`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `fl=(1) /app/a.c`,
        `fn=(1) rootA`,
        `1 10`,
        `cfn=(2) shared`,
        `calls=1 5`,
        `1 30`,
        `fl=(2) /app/b.c`,
        `fn=(3) rootB`,
        `2 20`,
        `cfi=(1)`,
        `cfn=(2)`,
        `calls=2 5`,
        `2 60`,
        `fl=(1)`,
        `fn=(2)`,
        `5 90`,
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 120 instructions.`])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Instructions: `90`,
          Function: `shared`,
          Location: `/app/a.c`,
        },
        {
          '%': `66.7%`,
          Instructions: `80`,
          Function: `rootB`,
          Location: `/app/b.c`,
        },
        {
          '%': `33.3%`,
          Instructions: `40`,
          Function: `rootA`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(totalCallersTables(md, `shared`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Instructions: `60`,
          Calls: `2`,
          Caller: `rootB`,
          Location: `/app/b.c`,
        },
        {
          '%': `33.3%`,
          Instructions: `30`,
          Calls: `1`,
          Caller: `rootA`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`folds a direct recursive call instead of double counting it`, () => {
    // Callgrind already folds direct recursion into `recur`'s costs, so the
    // self-call arc adds nothing.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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

    expect(summaryLines(md)).toStrictEqual([`Recorded 100 instructions.`])
    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Function: `recur`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Function: `recur`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`shows recursion-cycle arcs without their costs`, () => {
    // `ping` and `pong` call each other, so their arcs' inclusive costs
    // re-count the same work (the back arc counts 25 that's already inside
    // ping's 90). Totals skip the intra-cycle arcs, so `ping`'s is the
    // cost of the call from `main`, and the Callers tables show no cost for them.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=ping`,
        `calls=1 5`,
        `1 90`,
        `fn=ping`,
        `5 30`,
        `cfn=pong`,
        `calls=3 8`,
        `5 60`,
        `fn=pong`,
        `8 60`,
        `cfn=ping`,
        `calls=2 5`,
        `8 25`,
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 100 instructions.`])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Function: `main`,
          Location: `/app/a.c`,
        },
        {
          '%': `90.0%`,
          Instructions: `90`,
          Function: `ping`,
          Location: `/app/a.c`,
        },
        {
          '%': `60.0%`,
          Instructions: `60`,
          Function: `pong`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(md).toContain(
      `\`—\` stands for a recursive call's cost, which may be overcounted.`,
    )
    expect(totalCallersTables(md, `ping`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `90`,
          Calls: `1`,
          Caller: `main`,
          Location: `/app/a.c`,
        },
        {
          '%': `—`,
          Instructions: `—`,
          Calls: `2`,
          Caller: `pong`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`shows a recursion-cycle arc that records no calls`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=ping`,
        `calls=1 5`,
        `1 90`,
        `fn=ping`,
        `5 30`,
        `cfn=pong`,
        `calls=0 8`,
        `5 60`,
        `fn=pong`,
        `8 60`,
        `cfn=ping`,
        `calls=1 5`,
        `8 25`,
      ]),
      options,
    )

    expect(totalCallersTables(md, `pong`)).toStrictEqual([
      [
        {
          '%': `—`,
          Instructions: `—`,
          Calls: `0`,
          Caller: `ping`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`totals the function a cycle is entered through by the calls entering it`, () => {
    // `parse` and `parseExpr` call each other and `parseExpr` also calls
    // `lex`, which is outside the cycle. Only `main` calls into the cycle, so
    // `parse` reports the 90 that call costs.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=parse`,
        `calls=1 5`,
        `1 90`,
        `fn=parse`,
        `5 20`,
        `cfn=parseExpr`,
        `calls=1 8`,
        `5 70`,
        `fn=parseExpr`,
        `8 20`,
        `cfn=lex`,
        `calls=1 9`,
        `8 50`,
        `cfn=parse`,
        `calls=1 5`,
        `8 15`,
        `fn=lex`,
        `9 50`,
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 100 instructions.`])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Function: `main`,
          Location: `/app/a.c`,
        },
        {
          '%': `90.0%`,
          Instructions: `90`,
          Function: `parse`,
          Location: `/app/a.c`,
        },
        {
          '%': `70.0%`,
          Instructions: `70`,
          Function: `parseExpr`,
          Location: `/app/a.c`,
        },
        {
          '%': `50.0%`,
          Instructions: `50`,
          Function: `lex`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`diffs a recursion-cycle arc by its call count alone`, () => {
    const graph = (recursiveCalls: number) =>
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=ping`,
        `calls=1 5`,
        `1 ${90 + recursiveCalls}`,
        `fn=ping`,
        `5 ${30 + recursiveCalls}`,
        `cfn=pong`,
        `calls=3 8`,
        `5 60`,
        `fn=pong`,
        `8 60`,
        `cfn=ping`,
        `calls=${recursiveCalls} 5`,
        `8 25`,
      ])

    const md = diffProfiles(graph(2), graph(4), { baseURL: null })

    expect(md).toContain(
      `\`—\` stands for a recursive call's cost, which may be overcounted.`,
    )
    expect(totalCallersTables(md, `ping`)).toStrictEqual([
      [
        {
          Change: `+2.2%`,
          Delta: `+2`,
          '%': `100.0%`,
          Instructions: `92 → 94`,
          Calls: `1`,
          Caller: `main`,
          Location: `/app/a.c`,
        },
        {
          Change: `—`,
          Delta: `—`,
          '%': `—`,
          Instructions: `—`,
          Calls: `2 → 4`,
          Caller: `pong`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`diffs an arc that is recursive on one side by its call count alone`, () => {
    const graph = (
      pongCallsPing: boolean,
      pongCalls: number,
      pongCost: number,
    ) =>
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=ping`,
        `calls=1 5`,
        `1 ${30 + pongCost}`,
        `fn=ping`,
        `5 30`,
        `cfn=pong`,
        `calls=${pongCalls} 8`,
        `5 ${pongCost}`,
        `fn=pong`,
        `8 ${pongCost}`,
        ...(pongCallsPing ? [`cfn=ping`, `calls=2 5`, `8 25`] : []),
      ])

    const md = diffProfiles(graph(false, 3, 60), graph(true, 4, 70), {
      baseURL: null,
    })

    expect(totalCallersTables(md, `pong`)).toStrictEqual([
      [
        {
          Change: `—`,
          Delta: `—`,
          '%': `100.0% → —`,
          Instructions: `60 → —`,
          Calls: `3 → 4`,
          Caller: `ping`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`leaves a trampoline the cycle calls out of the calls entering it`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `creator: callgrind-3.22.0`,
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=ping`,
        `calls=1 5`,
        `1 90`,
        `fn=ping`,
        `5 30`,
        `cfn=pong`,
        `calls=3 8`,
        `5 60`,
        `fn=pong`,
        `8 55`,
        `cfn=ping`,
        `calls=2 5`,
        `8 25`,
        `cfn=_dl_runtime_resolve_xsave`,
        `calls=1 9`,
        `8 80`,
        `fn=_dl_runtime_resolve_xsave`,
        `9 5`,
        `cfn=ping`,
        `calls=1 5`,
        `9 75`,
      ]),
      options,
    )

    expect(totalValuesTables(md, `instructions`).flat()).toContainEqual({
      '%': `90.0%`,
      Instructions: `90`,
      Function: `ping`,
      Location: `/app/a.c`,
    })
  })

  test(`keeps the lazy-binding trampoline out of the cycle analysis alone`, () => {
    // The dynamic linker resolves each callee on its first call, so the
    // trampoline is between `main` and `work` and again between `work` and
    // `helper`. Walking its outgoing arcs would join it and `work` into one
    // cycle, cutting `work` to its self 200. Skipping them for the cycle
    // analysis alone leaves `work` its real 290, and the arcs still count
    // toward the trampoline's total and fill its callee table.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `creator: callgrind-3.22.0`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 100`,
        `cfn=_dl_runtime_resolve_xsavec`,
        `calls=1 1`,
        `1 300`,
        `fn=_dl_runtime_resolve_xsavec`,
        `1 20`,
        `cfn=work`,
        `calls=1 5`,
        `1 290`,
        `cfn=helper`,
        `calls=1 9`,
        `1 80`,
        `fn=work`,
        `5 200`,
        `cfn=_dl_runtime_resolve_xsavec`,
        `calls=1 1`,
        `5 90`,
        `fn=helper`,
        `9 80`,
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 400 instructions.`])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `400`,
          Function: `main`,
          Location: `/app/a.c`,
        },
        {
          '%': `97.5%`,
          Instructions: `390`,
          Function: `_dl_runtime_resolve_xsavec`,
          Location: `/app/a.c`,
        },
        {
          '%': `72.5%`,
          Instructions: `290`,
          Function: `work`,
          Location: `/app/a.c`,
        },
        {
          '%': `20.0%`,
          Instructions: `80`,
          Function: `helper`,
          Location: `/app/a.c`,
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
          Location: `/app/a.c`,
        },
        {
          '%': `20.5%`,
          Instructions: `80`,
          Calls: `1`,
          Callee: `helper`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(totalCallersTables(md, `helper`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `80`,
          Calls: `1`,
          Caller: `_dl_runtime_resolve_xsavec`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`reads --collect-systime durations as times, not counts`, () => {
    // `sysCpuTime` is recorded only under `--collect-systime=nsec`, which puts
    // `sysTime` in nanoseconds too.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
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

  test(`merges recursion-separated instances without double counting totals`, () => {
    // Valgrind separates recursion levels as fn'2; the levels merge into one
    // function whose self sums but whose total is the outermost level's
    // (deeper levels' costs are already inside its arcs).
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 10`,
        `cfn=work`,
        `calls=1 5`,
        `1 90`,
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

    expect(summaryLines(md)).toStrictEqual([`Recorded 100 instructions.`])
    expect(selfValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `90.0%`,
          Instructions: `90`,
          Function: `work`,
          Location: `/app/a.c`,
        },
        {
          '%': `10.0%`,
          Instructions: `10`,
          Function: `main`,
          Location: `/app/a.c`,
        },
      ],
    ])
    expect(totalValuesTables(md, `instructions`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Instructions: `100`,
          Function: `main`,
          Location: `/app/a.c`,
        },
        {
          '%': `90.0%`,
          Instructions: `90`,
          Function: `work`,
          Location: `/app/a.c`,
        },
      ],
    ])
  })

  test(`converts multiple events into one section per metric`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([
        `events: Ir Dr`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 100 40`,
        // A cost line may omit trailing values, which default to zero.
        `2 50`,
      ]),
      options,
    )

    expect(profileTitles(md)).toStrictEqual([
      `Instruction and data read profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 150 instructions and recorded 40 data reads.`,
    ])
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
      makeCallgrind([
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
      makeCallgrind([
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

  test(`formats a lone samples event as a count-ranked profile`, () => {
    // Sampling profilers exporting callgrind (e.g. rbspy) count samples.
    const md = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([`events: Samples`, `fl=/app/foo.rb`, `fn=work`, `3 12`]),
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
      makeCallgrind([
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
      makeCallgrind([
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

  test(`diffs a function's inlined lines by the file they were inlined from`, () => {
    const graph = (inlinedCost: number, otherInlinedCost: number) =>
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 100`,
        `fi=/app/inline.h`,
        `1 ${inlinedCost}`,
        `fi=/app/other.h`,
        `1 ${otherInlinedCost}`,
      ])

    const md = diffProfiles(graph(50, 10), graph(80, 5), {
      baseURL: null,
    })

    expect(linesTables(md, `main`)).toStrictEqual([
      [
        {
          Change: `+60.0%`,
          Delta: `+30`,
          '%': `31.3% → 43.2%`,
          Instructions: `50 → 80`,
          Location: `/app/inline.h:1`,
        },
        {
          Change: `-50.0%`,
          Delta: `-5`,
          '%': `6.3% → 2.7%`,
          Instructions: `10 → 5`,
          Location: `/app/other.h:1`,
        },
      ],
    ])
  })

  test(`diffs base and current call graphs into regressions and improvements`, () => {
    const graph = (mainSelf: number, compressSelf: number) => [
      `events: Ir`,
      `fl=(1) /src/main.c`,
      `fn=(1) main`,
      `10 ${mainSelf}`,
      `cfl=(2) /src/compress.c`,
      `cfn=(2) compress`,
      `calls=1 20`,
      `12 ${compressSelf}`,
      `fl=(2)`,
      `fn=(2)`,
      `20 ${compressSelf}`,
    ]

    const md = diffProfiles(
      { data: makeCallgrind(graph(100, 200)), format: `callgrind` },
      { data: makeCallgrind(graph(80, 300)), format: `callgrind` },
      { baseURL: `/`, showEntry: () => true },
    )

    expect(profileTitles(md)).toStrictEqual([`Instruction profile diff`])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 300 → 380 instructions (+80 instructions, +26.7%).`,
    ])
    expect(rankingTables(md, `Self instructions`, `Regressions`)).toStrictEqual(
      [
        [
          {
            Change: `+50.0%`,
            Delta: `+100`,
            '%': `66.7% → 78.9%`,
            Instructions: `200 → 300`,
            Function: `compress`,
            Location: `/src/compress.c`,
          },
        ],
      ],
    )
    expect(
      rankingTables(md, `Self instructions`, `Improvements`),
    ).toStrictEqual([
      [
        {
          Change: `-20.0%`,
          Delta: `-20`,
          '%': `33.3% → 21.1%`,
          Instructions: `100 → 80`,
          Function: `main`,
          Location: `/src/main.c`,
        },
      ],
    ])
  })

  test(`sorts a diff's categories by their larger side's share`, () => {
    const graph = (mainSelf: number, memcpySelf: number) => [
      `events: Ir`,
      `ob=(1) /usr/bin/zstd`,
      `fl=(1) /src/main.c`,
      `fn=(1) main`,
      `10 ${mainSelf}`,
      `cob=(2) /usr/lib/libc.so.6`,
      `cfi=(2) ???`,
      `cfn=(2) memcpy`,
      `calls=1 0`,
      `11 ${memcpySelf}`,
      `ob=(2)`,
      `fl=(2)`,
      `fn=(2)`,
      `0 ${memcpySelf}`,
    ]

    const md = diffProfiles(
      { data: makeCallgrind(graph(100, 900)), format: `callgrind` },
      { data: makeCallgrind(graph(300, 100)), format: `callgrind` },
      { baseURL: `/`, showEntry: () => true },
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Native`,
          Change: `-88.9%`,
          Delta: `-800`,
          '%': `90.0% → 25.0%`,
          Instructions: `900 → 100`,
        },
        {
          Category: `Ours`,
          Change: `+200.0%`,
          Delta: `+200`,
          '%': `10.0% → 75.0%`,
          Instructions: `100 → 300`,
        },
      ],
    ])
  })
})

test(`pairs each function's callers and callees in a diff`, () => {
  const graph = (mainSelf: number, compressSelf: number) =>
    makeCallgrind([
      `events: Ir`,
      `fl=(1) /src/main.c`,
      `fn=(1) main`,
      `10 ${mainSelf}`,
      `cfl=(2) /src/compress.c`,
      `cfn=(2) compress`,
      `calls=1 20`,
      `12 ${compressSelf}`,
      `fl=(2)`,
      `fn=(2)`,
      `20 ${compressSelf}`,
    ])

  const md = diffProfiles(
    { data: graph(100, 200), format: `callgrind` },
    { data: graph(80, 300), format: `callgrind` },
    { baseURL: `/`, showEntry: () => true },
  )

  expect(totalCallersTables(md, `compress`)).toStrictEqual([
    [
      {
        Change: `+50.0%`,
        Delta: `+100`,
        '%': `100.0%`,
        Instructions: `200 → 300`,
        Calls: `1`,
        Caller: `main`,
        Location: `/src/main.c`,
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
        Location: `/src/compress.c`,
      },
    ],
  ])
})

test(`pairs the lines of a function an edit moved in a diff`, () => {
  const graph = (lines: [number, number][]) =>
    makeCallgrind([
      `events: Ir`,
      `fl=(1) /src/main.c`,
      `fn=(1) main`,
      ...lines.map(([line, cost]) => `${line} ${cost}`),
    ])

  const md = diffProfiles(
    {
      data: graph([
        [10, 100],
        [11, 50],
        [12, 20],
      ]),
      format: `callgrind`,
    },
    {
      data: graph([
        [15, 100],
        [16, 80],
        [17, 20],
      ]),
      format: `callgrind`,
    },
    { baseURL: `/`, showEntry: () => true },
  )

  expect(linesTables(md, `main`)).toStrictEqual([
    [
      {
        Change: `+60.0%`,
        Delta: `+30`,
        '%': `29.4% → 40.0%`,
        Instructions: `50 → 80`,
        Location: `/src/main.c:11 → 16`,
      },
    ],
  ])
})

describe(`category subsections`, () => {
  // The input resolves to Valgrind, whose generic categorization makes an
  // installed system library path `stdlib` and the rest `ours`.
  const categoryOptions = normalizeProfileToMdOptions({
    baseURL: `/app`,
    showEntry: () => true,
  })

  const md = convertBytesToMd(
    callgrindFormatSpec,
    makeCallgrind([
      `events: Ir`,
      `fl=/app/a.c`,
      `fn=main`,
      `1 600`,
      `fl=/usr/lib/libc.so`,
      `fn=malloc`,
      `1 390`,
      `fl=/usr/include/c++/12/vector`,
      `fn=reserve`,
      `1 10`,
    ]),
    categoryOptions,
  )

  const OURS_ROWS = [
    {
      '%': `60.0%`,
      Instructions: `600`,
      Function: `main`,
      Location: `./a.c`,
    },
  ]
  const NATIVE_ROWS = [
    {
      '%': `39.0%`,
      Instructions: `390`,
      Function: `malloc`,
      Location: `/usr/lib/libc.so`,
    },
  ]
  const STDLIB_ROWS = [
    {
      '%': `1.0%`,
      Instructions: `10`,
      Function: `reserve`,
      Location: `/usr/include/c++/12/vector`,
    },
  ]

  test(`splits the self ranking into a subsection per covered category`, () => {
    expect(rankingTable(md, `Self instructions`)).toStrictEqual([
      ...OURS_ROWS,
      ...NATIVE_ROWS,
      ...STDLIB_ROWS,
    ])
    expect(categorySubsectionTables(md, `Self instructions`)).toStrictEqual({
      Ours: OURS_ROWS,
      Native: NATIVE_ROWS,
      'Standard library': STDLIB_ROWS,
    })
  })

  test(`splits the total ranking into the same categories`, () => {
    expect(rankingTable(md, `Total instructions`)).toStrictEqual([
      ...OURS_ROWS,
      ...NATIVE_ROWS,
      ...STDLIB_ROWS,
    ])
    expect(categorySubsectionTables(md, `Total instructions`)).toStrictEqual({
      Ours: OURS_ROWS,
      Native: NATIVE_ROWS,
      'Standard library': STDLIB_ROWS,
    })
  })

  test(`splits a ranking whose functions all fall in one category`, () => {
    const singleCategoryMd = convertBytesToMd(
      callgrindFormatSpec,
      makeCallgrind([`events: Ir`, `fl=/app/a.c`, `fn=main`, `1 600`]),
      categoryOptions,
    )

    expect(rankingTable(singleCategoryMd, `Self instructions`)).toBeUndefined()
    expect(
      categorySubsectionTables(singleCategoryMd, `Self instructions`),
    ).toStrictEqual({
      Ours: [
        {
          '%': `100.0%`,
          Instructions: `600`,
          Function: `main`,
          Location: `./a.c`,
        },
      ],
    })
  })

  describe(`in a diff`, () => {
    const graph = (mainSelf: number, mallocSelf: number) =>
      makeCallgrind([
        `events: Ir`,
        `fl=/app/a.c`,
        `fn=main`,
        `1 ${mainSelf}`,
        `fl=/usr/lib/libc.so`,
        `fn=malloc`,
        `1 ${mallocSelf}`,
        `fl=/usr/include/c++/12/vector`,
        `fn=reserve`,
        `1 10`,
      ])

    // Converted in a hook rather than at collection time, so the log
    // exemption reaches the first test's log check.
    let diffMd: string
    beforeAll(() => {
      diffMd = diffProfiles(
        { data: graph(600, 390), format: `callgrind` },
        { data: graph(300, 700), format: `callgrind` },
        { baseURL: `/app`, showEntry: () => true },
      )
    })

    test(`splits each ranking into a subsection per covered category`, () => {
      expect(
        categoryRankingTables(diffMd, `Self instructions`, `Regressions`),
      ).toStrictEqual({
        Native: [
          {
            Change: `+79.5%`,
            Delta: `+310`,
            '%': `39.0% → 69.3%`,
            Instructions: `390 → 700`,
            Function: `malloc`,
            Location: `/usr/lib/libc.so`,
          },
        ],
      })
      expect(
        categoryRankingTables(diffMd, `Self instructions`, `Improvements`),
      ).toStrictEqual({
        Ours: [
          {
            Change: `-50.0%`,
            Delta: `-300`,
            '%': `60.0% → 29.7%`,
            Instructions: `600 → 300`,
            Function: `main`,
            Location: `./a.c`,
          },
        ],
      })
    })

    test(`splits a ranking whose functions all fall in one category`, () => {
      const singleCategoryMd = diffProfiles(
        {
          data: makeCallgrind([
            `events: Ir`,
            `fl=/app/a.c`,
            `fn=main`,
            `1 600`,
          ]),
          format: `callgrind`,
        },
        {
          data: makeCallgrind([
            `events: Ir`,
            `fl=/app/a.c`,
            `fn=main`,
            `1 300`,
          ]),
          format: `callgrind`,
        },
        { baseURL: `/app`, showEntry: () => true },
      )

      expect(
        diffRankingTable(singleCategoryMd, `Self instructions`, `Improvements`),
      ).toBeUndefined()
      expect(
        categoryRankingTables(
          singleCategoryMd,
          `Self instructions`,
          `Improvements`,
        ),
      ).toStrictEqual({
        Ours: [
          {
            Change: `-50.0%`,
            Delta: `-300`,
            '%': `100.0%`,
            Instructions: `600 → 300`,
            Function: `main`,
            Location: `./a.c`,
          },
        ],
      })
    })
  })
})
