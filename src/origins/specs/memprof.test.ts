import { describe, expect, test } from 'vitest'
import { callgrindFormatSpec } from '../../formats/callgrind/index.ts'
import { convertBytesToMd, encodeLines } from '../../formats/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { profileTitles, summaryLines } from '../../testing.ts'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { memprofOriginSpec } from './memprof.ts'

describe(`detection`, () => {
  test(`detects memprof by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `callgrind`,
        hint: `memprof`,
        entries: [relativeEntry(`render_report`, `report.php`)],
      }),
    ).toBe(`memprof`)
  })
})

describe(`metric`, () => {
  test(`reads the sizes and blocks memprof records as retained`, () => {
    const md = convertBytesToMd(
      callgrindFormatSpec,
      encodeLines([
        `events: Memory_Size_(bytes) BlocksCount`,
        `fl=/app/a.php`,
        `fn=render`,
        `1 2048 3`,
      ]),
      normalizeProfileToMdOptions({ showEntry: () => true }),
    )

    expect(profileTitles(md)).toStrictEqual([
      `Retained heap and retained block profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Retained 2\u{A0}KiB and recorded 3 retained blocks.`,
    ])
  })
})

describe(`normalizeStackFrame`, () => {
  test(`locates a built-in method in its class`, () => {
    const frame = memprofOriginSpec.normalizeStackFrame({
      name: `PDO::query`,
      definition: { type: `file`, urlOrPath: `php:internal` },
    })

    expect(frame).toStrictEqual({
      name: `query`,
      definition: { type: `logical`, name: `PDO` },
    })
  })

  test(`names a file's top-level code by the statement that ran it`, () => {
    const definition = {
      type: `file`,
      urlOrPath: `/srv/app/Report.php`,
    } as const

    const frame = memprofOriginSpec.normalizeStackFrame({
      name: `require_once /srv/app/Report.php`,
      definition,
    })

    expect(frame).toStrictEqual({ name: `require_once`, definition })
  })

  test(`moves a closure's line into its definition`, () => {
    const frame = memprofOriginSpec.normalizeStackFrame({
      name: String.raw`{closure:App\Report::rows():12}`,
      definition: { type: `file`, urlOrPath: `/srv/app/Report.php` },
    })

    expect(frame).toStrictEqual({
      name: String.raw`{closure:App\Report::rows()}`,
      definition: {
        type: `file`,
        urlOrPath: `/srv/app/Report.php`,
        position: { line: 12 },
      },
    })
  })
})
