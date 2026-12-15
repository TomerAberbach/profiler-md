import { describe, expect, test } from 'vitest'
import { concatUint8Arrays } from '../../helpers/bytes.ts'
import {
  selfSamplesTables,
  totalSamplesTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  callersTables,
  expectWarnings,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { collapsedFormatSpec } from './index.ts'
import { makeCollapsed } from './testing.ts'

const encodeUtf8 = (text: string): Uint8Array => new TextEncoder().encode(text)

// `py-spy` reads the profiled process's memory while it keeps running, so a
// `--nonblocking` sample can contain invalid bytes.
const invalidByteCollapsed = concatUint8Arrays([
  encodeUtf8(`main (app.py:10);wo`),
  new Uint8Array([0xff]),
  encodeUtf8(`rk (app.py:20) 6\nmain (app.py:10) 4\n`),
])

describe(`matches`, () => {
  test(`accepts a valid collapsed buffer`, () => {
    expect(collapsedFormatSpec.matches(makeCollapsed([`main;work 1`]))).toBe(
      true,
    )
  })

  test(`accepts a buffer whose frame name contains an invalid UTF-8 byte`, () => {
    expect(collapsedFormatSpec.matches(invalidByteCollapsed)).toBe(true)
  })

  test(`rejects a buffer whose first stack line has no count`, () => {
    expect(
      collapsedFormatSpec.matches(makeCollapsed([`name,count`, `a,1`])),
    ).toBe(false)
  })

  test(`rejects collapsed-shaped text containing a NUL byte`, () => {
    // Valid UTF-8, so it parses leniently (a user could force it), but a NUL
    // reveals binary input, so detection rejects it.
    const bytes = makeCollapsed([`main;wo\0rk 1`])

    expect(() =>
      collapsedFormatSpec.parse(bytes, noopRecordTally),
    ).not.toThrow()
    expect(collapsedFormatSpec.matches(bytes)).toBe(false)
  })

  test(`rejects empty input rather than claiming it as an empty profile`, () => {
    expect(collapsedFormatSpec.matches(new Uint8Array(0))).toBe(false)
  })

  test(`rejects a spindump report, whose first line ends in a time zone`, () => {
    const spindump = makeCollapsed([
      `Date/Time:        2024-02-02 12:32:28.938 -0600`,
      `End time:         2024-02-02 12:32:38.942 -0600`,
      `OS Version:       macOS 14.2.1 (Build 23C71)`,
    ])

    expect(collapsedFormatSpec.matches(spindump)).toBe(false)
  })

  test(`rejects comment-only and blank input`, () => {
    expect(
      collapsedFormatSpec.matches(makeCollapsed([`# a comment`, ``])),
    ).toBe(false)
  })
})

describe(`lines without a numeric count`, () => {
  test(`are skipped with a warning`, () => {
    // The last line is cut off by the end of the input.
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`main;work 3`, `main work`, `main 2`, `main;wo`]),
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 5 samples.`])
    expectWarnings([
      `warn: skipped 1 line with an invalid sample count`,
      `warn: skipped 1 line without a sample count`,
    ])
  })
})

describe(`convert`, () => {
  test(`reads a stack from its root frame to its leaf frame`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`main;work 6`, `main;work 4`, `main 5`]),
      normalizeProfileToMdOptions({ showEntry: () => true }),
    )

    // Collapsed stacks state no metric, so the profile ranks by sample count.
    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(summaryLines(md)).toStrictEqual([`Collected 15 samples.`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `10`,
          Function: `work`,
          Location: `<unknown>`,
        },
        { '%': `33.3%`, Samples: `5`, Function: `main`, Location: `<unknown>` },
      ],
    ])
    expect(callersTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `10`,
          Caller: `main`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`tells apart frames in consecutive stacks where one's name begins the other's`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`main;work 3`, `main;worker 2`, `main;wo 1`]),
      normalizeProfileToMdOptions({ showEntry: () => true }),
    )

    expect(totalSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `6`,
          Function: `main`,
          Location: `<unknown>`,
        },
        { '%': `50.0%`, Samples: `3`, Function: `work`, Location: `<unknown>` },
        {
          '%': `33.3%`,
          Samples: `2`,
          Function: `worker`,
          Location: `<unknown>`,
        },
        { '%': `16.7%`, Samples: `1`, Function: `wo`, Location: `<unknown>` },
      ],
    ])
  })

  test(`an invalid UTF-8 byte in a frame name becomes a replacement character`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      invalidByteCollapsed,
      normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Samples: `6`,
          Function: `wo\u{FFFD}rk`,
          Location: `app.py`,
        },
        { '%': `40.0%`, Samples: `4`, Function: `main`, Location: `app.py` },
      ],
    ])
  })

  test(`reads a negative count`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`main;grow 40`, `main;shrink -40`]),
      normalizeProfileToMdOptions(),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Samples: `40`,
          Function: `grow`,
          Location: `<unknown>`,
        },
        {
          '%': `-50.0%`,
          Samples: `-40`,
          Function: `shrink`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`a stackless sample is counted and formatted as having no call stack`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`main;work 6`, ` 4`]),
      normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true }),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 10 samples.`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Samples: `6`,
          Function: `work`,
          Location: `<unknown>`,
        },
        {
          '%': `40.0%`,
          Samples: `4`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`strips extra separator whitespace before the count`, () => {
    // A count padded with multiple spaces must not leave a trailing space on
    // the leaf frame `b`, which would format it as a distinct `b ` function.
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`a;b  42`]),
      normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true }),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `42`,
          Function: `b`,
          Location: `<unknown>`,
        },
      ],
    ])
  })
})
