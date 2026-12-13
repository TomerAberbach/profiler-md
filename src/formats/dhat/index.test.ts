import { describe, expect, test } from 'vitest'
import {
  selfSizeTables,
  totalSizeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  expectWarnings,
  linesTables,
  profileTitles,
  rankingTables,
  summaryLines,
} from '../../testing.ts'
import { diffProfiles, profileToMd } from '../index.ts'
import { convertJsonToMd } from '../testing.ts'
import { dhatFormatSpec } from './index.ts'
import { makeDhatProfile, makeProgramPoint } from './testing.ts'

const options = normalizeProfileToMdOptions({ baseURL: `/app` })

const convert = (profile: unknown): string =>
  convertJsonToMd(dhatFormatSpec, profile, options)

describe(`matches`, () => {
  test.each([
    { scenario: `a heap profile`, json: makeDhatProfile() },
    {
      scenario: `a version the parser rejects`,
      json: makeDhatProfile({ dhatFileVersion: 3 }),
    },
  ])(`accepts $scenario`, ({ json }) => {
    expect(dhatFormatSpec.matches(json)).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `an array`, json: [] },
    { scenario: `a missing version`, json: { pps: [], ftbl: [] } },
    { scenario: `missing program points`, json: { dhatFileVersion: 2 } },
  ])(`rejects $scenario`, ({ json }) => {
    expect(dhatFormatSpec.matches(json)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`converts a heap profile to its allocated, peak, and leaked memory`, () => {
    const md = convert(
      makeDhatProfile({
        pps: [
          makeProgramPoint({
            tb: 300,
            tbk: 3,
            gb: 200,
            gbk: 2,
            eb: 100,
            ebk: 1,
            fs: [1, 2],
          }),
          makeProgramPoint({ tb: 100, tbk: 1, fs: [2] }),
        ],
        ftbl: [`0x1: parse (/app/parse.c:7)`, `0x2: main (/app/main.c:3)`],
      }),
    )

    expect(profileTitles(md)).toStrictEqual([
      `Allocated heap profile`,
      `Peak memory profile`,
      `Leaked memory profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Allocated 400\u{A0}B over 4 blocks (100\u{A0}B per block).`,
      `Held 200\u{A0}B over 2 blocks (100\u{A0}B per block).`,
      `Leaked 100\u{A0}B over 1 block (100\u{A0}B per block).`,
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `300 B`,
          Blocks: `3`,
          Function: `parse`,
          Location: `./parse.c`,
        },
        {
          '%': `25.0%`,
          Size: `100 B`,
          Blocks: `1`,
          Function: `main`,
          Location: `./main.c`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Size: `200 B`,
          Blocks: `2`,
          Function: `parse`,
          Location: `./parse.c`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Blocks: `1`,
          Function: `parse`,
          Location: `./parse.c`,
        },
      ],
    ])
  })

  test(`reads a program point's frames from callee to caller`, () => {
    const md = convert(
      makeDhatProfile({
        bklt: false,
        pps: [{ tb: 8, tbk: 1, fs: [1, 2] }],
        ftbl: [`0x1: parse (/app/parse.c:7)`, `0x2: main (/app/main.c:3)`],
      }),
    )

    expect(totalSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `8 B`,
          Blocks: `1`,
          Function: `main`,
          Location: `./main.c`,
        },
        {
          '%': `100.0%`,
          Size: `8 B`,
          Blocks: `1`,
          Function: `parse`,
          Location: `./parse.c`,
        },
      ],
    ])
  })

  test(`splits a function's allocations by the line that made each`, () => {
    const md = convert(
      makeDhatProfile({
        bklt: false,
        pps: [
          { tb: 30, tbk: 3, fs: [1] },
          { tb: 10, tbk: 1, fs: [2] },
        ],
        ftbl: [`0x1: main (/app/main.c:3)`, `0x2: main (/app/main.c:9)`],
      }),
    )

    expect(linesTables(md, `main`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `30 B`,
          Blocks: `3`,
          Location: `./main.c:3`,
        },
        {
          '%': `25.0%`,
          Size: `10 B`,
          Blocks: `1`,
          Location: `./main.c:9`,
        },
      ],
    ])
  })

  test(`counts blocks of no size`, () => {
    const md = convert(
      makeDhatProfile({
        bklt: false,
        pps: [{ tb: 0, tbk: 2, fs: [1] }],
        ftbl: [`0x1: main (/app/main.c:3)`],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 0\u{A0}B over 2 blocks (0\u{A0}B per block).`,
    ])
  })

  test(`converts a copy profile to the bytes copied`, () => {
    const md = convert(
      makeDhatProfile({
        mode: `copy`,
        verb: `Copied`,
        bklt: false,
        pps: [{ tb: 64, tbk: 2, fs: [1] }],
        ftbl: [`0x1: main (/app/main.c:3)`],
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Copied memory profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Copied 64\u{A0}B over 2 copies (32\u{A0}B per copy).`,
    ])
  })

  test.each([
    { mode: `ad-hoc`, verb: `Occurred` },
    { mode: `rust-ad-hoc`, verb: `Allocated` },
  ])(
    `counts the units and events of a profile in mode $mode`,
    ({ mode, verb }) => {
      const md = convert(
        makeDhatProfile({
          mode,
          verb,
          bklt: false,
          bu: `unit`,
          bsu: `units`,
          bksu: `events`,
          pps: [{ tb: 50, tbk: 2, fs: [1] }],
          ftbl: [`0x1: main (/app/main.c:3)`],
        }),
      )

      expect(summaryLines(md)).toStrictEqual([
        `Recorded 50 units over 2 events (25 units per event).`,
      ])
      expect(
        rankingTables(md, `Hottest functions`, `Self units`),
      ).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Units: `50`,
            Events: `2`,
            Function: `main`,
            Location: `./main.c`,
          },
        ],
      ])
    },
  )

  test(`reads the default unit names written out as the defaults`, () => {
    const profile = {
      pps: [makeProgramPoint({ tb: 300, tbk: 3, fs: [1] })],
      ftbl: [`0x1: main (/app/main.c:3)`],
    }

    const md = convert(
      makeDhatProfile({
        ...profile,
        bu: `byte`,
        bsu: `bytes`,
        bksu: `blocks`,
      }),
    )

    expect(summaryLines(md)[0]).toBe(
      `Allocated 300\u{A0}B over 3 blocks (100\u{A0}B per block).`,
    )
    expect(md).toBe(convert(makeDhatProfile(profile)))
  })

  test.each([
    {
      names: { bu: `ms`, bsu: `ms`, bksu: `requests` },
      expected: `Recorded 50 ms over 2 requests (25 ms per request).`,
    },
    {
      names: { bu: `index`, bsu: `indices`, bksu: `queries` },
      expected: `Recorded 50 indices over 2 queries (25 indices per query).`,
    },
    {
      names: { bu: `unit`, bksu: `batches` },
      expected: `Recorded 50 units over 2 batches (25 units per batch).`,
    },
  ])(
    `names units and blocks as the profile does: $names`,
    ({ names, expected }) => {
      const md = convert(
        makeDhatProfile({
          mode: `ad-hoc`,
          bklt: false,
          ...names,
          pps: [{ tb: 50, tbk: 2, fs: [1] }],
          ftbl: [`0x1: main (/app/main.c:3)`],
        }),
      )

      expect(summaryLines(md)).toStrictEqual([expected])
    },
  )

  test(`states how long the program ran where the profiler measured time`, () => {
    const md = convert(
      makeDhatProfile({
        mode: `rust-heap`,
        bklt: false,
        tu: `µs`,
        te: 2500,
        pps: [{ tb: 8, tbk: 1, fs: [1] }],
        ftbl: [`0x1: app::main (app/src/main.rs:3:5)`],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 8\u{A0}B over 1 block (8\u{A0}B per block) in a 2.5ms recording.`,
    ])
  })

  test.each([
    { mode: `heap`, origin: `valgrind` },
    { mode: `copy`, origin: `valgrind` },
    { mode: `rust-heap`, origin: `dhat-rs` },
  ])(`detects mode $mode as written by $origin`, ({ mode, origin }) => {
    const origins: string[] = []

    profileToMd(
      new TextEncoder().encode(
        JSON.stringify(
          makeDhatProfile({
            mode,
            pps: [makeProgramPoint({ tb: 8, tbk: 1, fs: [1] })],
            ftbl: [`0x1: main (/app/main.c:3)`],
          }),
        ),
      ),
      {
        showEntry: (_entry, { origin }) => {
          origins.push(origin)
          return true
        },
      },
    )

    expect(new Set(origins)).toStrictEqual(new Set([origin]))
  })
})

describe(`malformed profiles`, () => {
  test(`rejects an unsupported version`, () => {
    expect(() => convert(makeDhatProfile({ dhatFileVersion: 3 }))).toThrow(
      `unsupported version 3, expected 2`,
    )
  })

  test.each([`mode`, `verb`, `tu`, `te`, `ftbl`])(
    `rejects a profile without %s`,
    field => {
      expect(() => convert({ ...makeDhatProfile(), [field]: null })).toThrow(
        `a header field, the program points, or the frame table is missing`,
      )
    },
  )

  test.each([
    {
      scenario: `referencing a missing frame`,
      programPoint: makeProgramPoint({ tb: 8, tbk: 1, fs: [1, 9] }),
      warning: `skipped 1 program point referencing a missing frame`,
    },
    {
      scenario: `referencing a frame that is not text`,
      programPoint: makeProgramPoint({ tb: 8, tbk: 1, fs: [2] }),
      warning: `skipped 1 program point referencing a missing frame`,
    },
    {
      scenario: `referencing a frame by an inherited array property`,
      programPoint: makeProgramPoint({ tb: 8, tbk: 1, fs: [`length`] }),
      warning: `skipped 1 program point referencing a missing frame`,
    },
    {
      scenario: `without frames`,
      programPoint: makeProgramPoint({ tb: 8, tbk: 1, fs: null }),
      warning: `skipped 1 program point of another shape`,
    },
    {
      scenario: `without its peak in a profile of block lifetimes`,
      programPoint: makeProgramPoint({ tb: 8, tbk: 1, gb: null, fs: [1] }),
      warning: `skipped 1 program point of another shape`,
    },
  ])(
    `skips a program point $scenario, with a warning`,
    ({ programPoint, warning }) => {
      const md = convert(
        makeDhatProfile({
          pps: [
            makeProgramPoint({
              tb: 100,
              tbk: 1,
              gb: 100,
              gbk: 1,
              eb: 100,
              ebk: 1,
              fs: [1],
            }),
            programPoint,
          ],
          ftbl: [`0x1: main (/app/main.c:3)`, 7],
        }),
      )

      expect(summaryLines(md)).toStrictEqual([
        `Allocated 100\u{A0}B over 1 block (100\u{A0}B per block).`,
        `Held 100\u{A0}B over 1 block (100\u{A0}B per block).`,
        `Leaked 100\u{A0}B over 1 block (100\u{A0}B per block).`,
      ])
      expectWarnings([`warn: ${warning}`])
    },
  )
})

describe(`diff`, () => {
  test(`pairs program points whose addresses and lines moved`, () => {
    const encode = (tb: number, frame: string) =>
      new TextEncoder().encode(
        JSON.stringify(
          makeDhatProfile({
            bklt: false,
            pps: [{ tb, tbk: 1, fs: [1] }],
            ftbl: [frame],
          }),
        ),
      )

    const md = diffProfiles(
      encode(100, `0x1: main (/app/main.c:3)`),
      encode(150, `0x2: main (/app/main.c:5)`),
      { baseURL: `/app` },
    )

    expect(rankingTables(md, `Self size`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+50.0%`,
          Delta: `+50 B`,
          '%': `100.0%`,
          Size: `100 B → 150 B`,
          Blocks: `1`,
          Function: `main`,
          Location: `./main.c`,
        },
      ],
    ])
  })
})
