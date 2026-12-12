import { describe, expect, test } from 'vitest'
import {
  selfSleepsTables,
  selfTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  callersTables,
  expectLogs,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { FormatParseError } from '../error.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { systingFormatSpec } from './index.ts'
import { makeSysting, systingHeader } from './testing.ts'

describe(`matches`, () => {
  test.each([
    { scenario: `an export with records`, bytes: makeSysting([[`f`, 0, `a`]]) },
    { scenario: `an export with only a header`, bytes: makeSysting([]) },
    {
      scenario: `a version later than parse supports`,
      bytes: makeSysting([], { ...systingHeader, systing_profile_export: 2 }),
    },
    {
      scenario: `a version earlier than parse supports`,
      bytes: makeSysting([], { ...systingHeader, systing_profile_export: 0 }),
    },
    {
      scenario: `a stack order parse rejects`,
      bytes: makeSysting([], { ...systingHeader, stack_order: `root_first` }),
    },
  ])(`accepts $scenario`, ({ bytes }) => {
    expect(systingFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    {
      scenario: `JSON lines without the version key`,
      text: `{"some": "jsonl", "file": 1}`,
    },
    { scenario: `a header that is not a JSON object`, text: `[1, 2]\n` },
    { scenario: `a header that is not JSON`, text: `not json` },
    { scenario: `empty input`, text: `` },
  ])(`rejects $scenario`, ({ text }) => {
    expect(systingFormatSpec.matches(new TextEncoder().encode(text))).toBe(
      false,
    )
  })
})

describe(`parse`, () => {
  test.each([
    {
      scenario: `a version later than 1`,
      header: { systing_profile_export: 2 },
      message: `unsupported systing_profile_export, expected 1, got: 2`,
    },
    {
      scenario: `a version earlier than 1`,
      header: { systing_profile_export: 0 },
      message: `unsupported systing_profile_export, expected 1, got: 0`,
    },
    {
      scenario: `no version`,
      header: { systing_profile_export: undefined },
      message: `unsupported systing_profile_export, expected 1, got: undefined`,
    },
    {
      scenario: `a root-first stack order`,
      header: { stack_order: `root_first` },
      message: `unsupported stack order root_first, expected leaf_first`,
    },
  ])(`rejects $scenario`, ({ header, message }) => {
    const bytes = makeSysting([], { ...systingHeader, ...header })

    expect(() => systingFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      new FormatParseError(message),
    )
  })

  test(`rejects a truncated header line as invalid JSON`, () => {
    const bytes = new TextEncoder().encode(
      `{"systing_profile_export": 1, "sample_event": "cpu-clock`,
    )

    expect(() => systingFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      expect.objectContaining({
        name: `FormatParseError`,
        message: `invalid JSON`,
        cause: expect.any(SyntaxError) as unknown,
      }),
    )
  })
})

describe(`convert`, () => {
  const options = () =>
    normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true })

  test(`times cpu-clock samples by the sample period, reading stacks from the leaf to the root`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `work (app [work.c:42]) <0x1000>`],
        [`f`, 1, `main (app [main.c:7]) <0x2000>`],
        [`s`, 0, [0, 1]],
        [`s`, 1, [1]],
        [`x`, 1, 0, 1, 3],
        [`x`, 1, 1, 1, 1],
      ]),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Took 4.0ms over 4 samples (1.0ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Function: `work`,
          Location: `work.c`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `main`,
          Location: `main.c`,
        },
      ],
    ])
    expect(callersTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Caller: `main`,
          Location: `main.c`,
        },
      ],
    ])
  })

  test(`sleep events become their own occurrence-counted profiles`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `spin (app [spin.c:5]) <0x1>`],
        [`f`, 1, `do_nanosleep ([kernel]) <0xffff2>`],
        [`s`, 0, [0]],
        [`s`, 1, [1]],
        [`x`, 1, 0, 1, 6],
        [`x`, 1, 1, 0, 2],
        [`x`, 1, 1, 2, 5],
      ]),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([
      `CPU profile`,
      `Uninterruptible sleep profile`,
      `Interruptible sleep profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Took 6.0ms over 6 samples (1.0ms per sample).`,
      `Slept 2 times.`,
      `Slept 5 times.`,
    ])
    expect(selfSleepsTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Sleeps: `2`,
          Function: `do_nanosleep ([kernel])`,
          Location: `<unknown>`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Sleeps: `5`,
          Function: `do_nanosleep ([kernel])`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`cpu-cycles samples weight by cycles instead of time`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting(
        [
          [`f`, 0, `work (app [work.c:42]) <0x1000>`],
          [`s`, 0, [0]],
          [`x`, 1, 0, 1, 2],
        ],
        {
          ...systingHeader,
          sample_event: `cpu-cycles`,
          sample_period: 1_000_000,
        },
      ),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU cycles profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 2,000,000 cycles over 2 samples (1,000,000 cycles per sample).`,
    ])
  })

  test(`event type ids resolve through the header's legend`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting(
        [
          [`f`, 0, `work (app) <0x1000>`],
          [`s`, 0, [0]],
          [`x`, 1, 0, 7, 2],
          [`x`, 1, 0, 5, 3],
        ],
        {
          ...systingHeader,
          event_types: { '5': `uninterruptible_sleep`, '7': `cpu` },
        },
      ),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([
      `CPU profile`,
      `Uninterruptible sleep profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
      `Slept 3 times.`,
    ])
  })

  test(`unknown record tags are skipped per the format's versioning rules, with a warning`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`z`, `future record`],
        [`f`, 0, `work (app) <0x1000>`],
        [`z`, `future record`],
        [`s`, 0, [0]],
        [`x`, 1, 0, 1, 2],
      ]),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: systing`,
      `info: fallback origin: systing`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 records with an unknown tag`,
    ])
  })

  test.each([
    {
      scenario: `a record line of invalid JSON`,
      lines: [`["f", 1, "main`],
      warning: `warn: skipped 1 record of invalid JSON`,
    },
    {
      scenario: `a record that is not an array`,
      lines: [`{"frame": 1}`, `null`],
      warning: `warn: skipped 2 records other than an array`,
    },
    {
      scenario: `a stack of another shape`,
      lines: [`["s", 99, {"length": 1e15}]`],
      warning: `warn: skipped 1 stack of another shape`,
    },
    {
      scenario: `a frame of another shape`,
      lines: [`["f", 1, 5]`, `["f", "1", "main"]`],
      warning: `warn: skipped 2 frames of another shape`,
    },
    {
      scenario: `a sample of another shape`,
      lines: [`["x", 1, 0, 1, "4"]`, `["x", 1, 0]`],
      warning: `warn: skipped 2 samples of another shape`,
    },
    {
      scenario: `a sample referencing a missing stack`,
      lines: [`["x", 1, 9, 1, 4]`],
      warning: `warn: skipped 4 samples referencing a missing stack`,
    },
  ])(`$scenario is skipped, with a warning`, ({ lines, warning }) => {
    const md = convertBytesToMd(
      systingFormatSpec,
      new TextEncoder().encode(
        [
          JSON.stringify(systingHeader),
          JSON.stringify([`f`, 0, `work (app) <0x1000>`]),
          JSON.stringify([`s`, 0, [0]]),
          ...lines,
          JSON.stringify([`x`, 1, 0, 1, 2]),
          ``,
        ].join(`\n`),
      ),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: systing`,
      `info: fallback origin: systing`,
      `debug: no entry marked another origin`,
      warning,
    ])
  })

  test(`skips the samples of a stack referencing a missing frame, with one warning`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `work (app) <0x1000>`],
        [`s`, 0, [0]],
        [`s`, 1, [0, 7]],
        [`s`, 2, [9]],
        [`x`, 1, 0, 1, 2],
        [`x`, 1, 1, 1, 3],
      ]),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: systing`,
      `info: fallback origin: systing`,
      `debug: no entry marked another origin`,
      `warn: skipped 3 samples of a stack referencing a missing frame`,
    ])
  })

  test(`reads a stack by its last definition`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `work (app) <0x1000>`],
        [`s`, 0, [0]],
        [`s`, 1, [0]],
        [`s`, 1, [0, 7]],
        [`x`, 1, 0, 1, 2],
        [`x`, 1, 1, 1, 3],
      ]),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: systing`,
      `info: fallback origin: systing`,
      `debug: no entry marked another origin`,
      `warn: skipped 3 samples of a stack referencing a missing frame`,
    ])
  })

  test(`samples of unrecognized event types are skipped, with a warning`, () => {
    // A future event type in the legend follows the format's versioning
    // rules for unknown record tags.
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting(
        [
          [`f`, 0, `work (app) <0x1000>`],
          [`s`, 0, [0]],
          [`x`, 1, 0, 1, 2],
          [`x`, 1, 0, 9, 5],
        ],
        {
          ...systingHeader,
          event_types: { ...systingHeader.event_types, '9': `preempted` },
        },
      ),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: systing`,
      `info: fallback origin: systing`,
      `debug: no entry marked another origin`,
      `warn: skipped 5 samples of an unknown event type`,
    ])
  })

  test(`a header without a legend uses systing's own event type ids`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting(
        [
          [`f`, 0, `spin (app) <0x1>`],
          [`s`, 0, [0]],
          [`x`, 1, 0, 2, 4],
        ],
        { ...systingHeader, event_types: undefined },
      ),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`Interruptible sleep profile`])
    expect(summaryLines(md)).toStrictEqual([`Slept 4 times.`])
  })

  test(`a recording without sampling provenance ranks by sample count alone`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting(
        [
          [`f`, 0, `work (app) <0x1000>`],
          [`s`, 0, [0]],
          [`x`, 1, 0, 1, 3],
        ],
        {
          ...systingHeader,
          sample_event: null,
          sample_period: null,
        },
      ),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(summaryLines(md)).toStrictEqual([`Collected 3 samples.`])
  })
})
