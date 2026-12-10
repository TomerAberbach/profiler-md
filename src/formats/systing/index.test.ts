import { describe, expect, test } from 'vitest'
import { chunk, streamOf } from '../../helpers/testing.ts'
import { diffProfiles } from '../../index.ts'
import {
  selfSleepsTables,
  selfTimeTables,
  totalSleepsTables,
  totalTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  categoryTables,
  expectLogs,
  linesTables,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { FormatParseError } from '../error.ts'
import {
  convertBytesToMd,
  convertToMdAsync,
  noopRecordTally,
} from '../testing.ts'
import { systingFormatSpec } from './index.ts'
import { makeSysting, systingHeader } from './testing.ts'

describe(`matches`, () => {
  test(`accepts a valid export, including a header-only one`, () => {
    expect(systingFormatSpec.matches(makeSysting([[`f`, 0, `main`]]))).toBe(
      true,
    )
    expect(systingFormatSpec.matches(makeSysting([]))).toBe(true)
  })

  test(`rejects JSON lines lacking the version key`, () => {
    expect(
      systingFormatSpec.matches(makeSysting([], { some: `jsonl`, file: 1 })),
    ).toBe(false)
  })

  test(`rejects a header that is not a JSON object`, () => {
    expect(
      systingFormatSpec.matches(new TextEncoder().encode(`[1, 2]\n`)),
    ).toBe(false)
    expect(
      systingFormatSpec.matches(new TextEncoder().encode(`not json`)),
    ).toBe(false)
    expect(systingFormatSpec.matches(new Uint8Array(0))).toBe(false)
  })

  test(`accepts an unsupported version, leaving parse to reject it`, () => {
    expect(
      systingFormatSpec.matches(
        makeSysting([], { ...systingHeader, systing_profile_export: 2 }),
      ),
    ).toBe(true)
    expect(
      systingFormatSpec.matches(
        makeSysting([], { ...systingHeader, systing_profile_export: 0 }),
      ),
    ).toBe(true)
  })

  test(`parse reports an unsupported or missing version`, () => {
    expect(() =>
      systingFormatSpec.parse(
        makeSysting([], { ...systingHeader, systing_profile_export: 2 }),
        noopRecordTally,
      ),
    ).toThrow(`unsupported systing_profile_export, expected 1, got: 2`)
    expect(() =>
      systingFormatSpec.parse(
        makeSysting([], { ...systingHeader, systing_profile_export: 0 }),
        noopRecordTally,
      ),
    ).toThrow(`unsupported systing_profile_export, expected 1, got: 0`)
    expect(() =>
      systingFormatSpec.parse(
        makeSysting([], {
          ...systingHeader,
          systing_profile_export: undefined,
        }),
        noopRecordTally,
      ),
    ).toThrow(`unsupported systing_profile_export, expected 1, got: undefined`)
  })

  test(`accepts an unsupported stack order, leaving parse to reject it`, () => {
    expect(
      systingFormatSpec.matches(
        makeSysting([], { ...systingHeader, stack_order: `root_first` }),
      ),
    ).toBe(true)
  })

  test(`parse reports the unsupported stack order`, () => {
    expect(() =>
      systingFormatSpec.parse(
        makeSysting([], { ...systingHeader, stack_order: `root_first` }),
        noopRecordTally,
      ),
    ).toThrow(`root_first`)
  })

  test(`parse classifies a truncated header line as invalid JSON`, () => {
    let thrown
    try {
      systingFormatSpec.parse(
        new TextEncoder().encode(
          `{"systing_profile_export": 1, "sample_event": "cpu-clock`,
        ),
        noopRecordTally,
      )
    } catch (error: unknown) {
      thrown = error
    }

    expect(thrown).toBeInstanceOf(FormatParseError)
    expect((thrown as Error).message).toBe(`invalid JSON`)
    expect((thrown as Error).cause).toBeInstanceOf(SyntaxError)
  })
})

describe(`convert`, () => {
  const options = () =>
    normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true })

  test(`cpu-clock samples weight by the sample period`, () => {
    // Stacks are leaf-first: work is the leaf sampled in both stacks, main
    // its caller. 3 + 1 tallies at 1ms per sample = 4ms total, 3ms self in
    // work at its packed executing line.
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
    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `4.0ms`,
          Samples: `4`,
          Function: `main`,
          Location: `main.c`,
        },
        {
          '%': `75.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Function: `work`,
          Location: `work.c`,
        },
      ],
    ])
    // The packed [file:line] is the executing line, feeding the per-line
    // breakdown rather than the function's identity.
    expect(linesTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Location: `work.c:42`,
        },
      ],
    ])
  })

  test(`frame vocabulary categorizes: kernel, jit, native, ours`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `finish_task_switch ([kernel]) <0xffff1>`],
        [`f`, 1, `unknown ([gvisor:runtime]) <0x7f1>`],
        [`f`, 2, `unknown ([jit:node]) <0x7f2>`],
        [`f`, 3, `memcpy (libc.so.6) <0x7f3>`],
        [`f`, 4, `handle (app [handle.c:3]) <0x400>`],
        [`s`, 0, [0]],
        [`s`, 1, [1]],
        [`s`, 2, [2]],
        [`s`, 3, [3]],
        [`s`, 4, [4]],
        [`x`, 1, 0, 1, 1],
        [`x`, 1, 1, 1, 1],
        [`x`, 1, 2, 1, 1],
        [`x`, 1, 3, 1, 1],
        [`x`, 1, 4, 1, 1],
      ]),
      options(),
    )

    // GVisor's Sentry is a userspace kernel, so its frame counts in the kernel
    // row. Equal shares keep first-sample order.
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Kernel`,
          '%': `40.0%`,
          Time: `2.0ms`,
          Samples: `2`,
        },
        {
          Category: `JIT`,
          '%': `20.0%`,
          Time: `1.0ms`,
          Samples: `1`,
        },
        {
          Category: `Native`,
          '%': `20.0%`,
          Time: `1.0ms`,
          Samples: `1`,
        },
        {
          Category: `Ours`,
          '%': `20.0%`,
          Time: `1.0ms`,
          Samples: `1`,
        },
      ],
    ])
  })

  test(`python frames split their location like native ones`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `handle_request (python) [server.py:88]`],
        [`f`, 1, `serve (python) [server.py:20]`],
        [`s`, 0, [0, 1]],
        [`x`, 1, 0, 1, 2],
      ]),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `handle_request`,
          Location: `server.py`,
        },
      ],
    ])
    expect(calleesTables(md, `serve`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Callee: `handle_request`,
          Location: `server.py`,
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
    expect(totalSleepsTables(md)).toStrictEqual([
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

  test(`an export whose every sample references a missing stack is rejected`, () => {
    expect(() =>
      convertBytesToMd(
        systingFormatSpec,
        makeSysting([[`x`, 1, 9, 1, 4]]),
        options(),
      ),
    ).toThrow(
      `systing: no usable records because the parser skipped 4 samples referencing a missing stack`,
    )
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

  test(`a sleep diff names the sleeps it counts`, () => {
    const sleeps = (count: number) => [
      [`f`, 0, `do_nanosleep ([kernel]) <0xffff2>`],
      [`s`, 0, [0]],
      [`x`, 1, 0, 2, count],
    ]

    const md = diffProfiles(
      { data: makeSysting(sleeps(4)), format: `systing` },
      { data: makeSysting(sleeps(6)), format: `systing` },
      { baseURL: `/`, showEntry: () => true },
    )

    expect(profileTitles(md)).toStrictEqual([
      `Interruptible sleep profile diff`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Slept 4 → 6 times (+2 times, +50.0%).`,
    ])
  })

  test(`rejects a diff of the two sleep kinds, naming both`, () => {
    const sleeps = (eventType: number) => [
      [`f`, 0, `do_nanosleep ([kernel]) <0xffff2>`],
      [`s`, 0, [0]],
      [`x`, 1, 0, eventType, 4],
    ]

    expect(() =>
      diffProfiles(
        { data: makeSysting(sleeps(0)), format: `systing` },
        { data: makeSysting(sleeps(2)), format: `systing` },
        { baseURL: `/`, showEntry: () => true },
      ),
    ).toThrow(`got: uninterruptible sleep and interruptible sleep`)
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

  test(`duplicate sample tallies for one triple sum`, () => {
    const md = convertBytesToMd(
      systingFormatSpec,
      makeSysting([
        [`f`, 0, `work (app) <0x1000>`],
        [`s`, 0, [0]],
        [`x`, 1, 0, 1, 2],
        [`x`, 1, 0, 1, 3],
      ]),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 5.0ms over 5 samples (1.0ms per sample).`,
    ])
  })

  test(`streaming conversion matches buffered conversion`, async () => {
    const bytes = makeSysting([
      [`f`, 0, `work (app [work.c:42]) <0x1000>`],
      [`f`, 1, `main (app [main.c:7]) <0x2000>`],
      [`f`, 2, `do_nanosleep ([kernel]) <0xffff2>`],
      [`s`, 0, [0, 1]],
      [`s`, 1, [2, 1]],
      [`x`, 1, 0, 1, 3],
      [`x`, 1, 1, 2, 2],
    ])

    const buffered = convertBytesToMd(systingFormatSpec, bytes, options())
    const streamed = await convertToMdAsync(
      systingFormatSpec,
      streamOf(...chunk(bytes, 7)),
      options(),
    )

    expect(streamed).toStrictEqual(buffered)
  })
})
