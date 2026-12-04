import { describe, expect, test } from 'vitest'
import {
  selfSizeTables,
  selfTimeTables,
  totalTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  categoryTables,
  expectLogs,
  linesTables,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { convertJsonToMd } from '../testing.ts'
import { speedscopeFormatSpec } from './index.ts'
import {
  makeEventedProfile,
  makeSampledProfile,
  makeSpeedscopeProfile,
} from './testing.ts'

describe(`matches`, () => {
  test(`accepts valid speedscope file`, () => {
    expect(
      speedscopeFormatSpec.matches(
        makeSpeedscopeProfile({
          profiles: [makeSampledProfile({ samples: [[0]], weights: [1] })],
          frames: [{ name: `main` }],
        }),
      ),
    ).toBe(true)
  })

  test(`rejects null`, () => {
    expect(speedscopeFormatSpec.matches(null)).toBe(false)
  })

  test(`rejects non-objects`, () => {
    expect(speedscopeFormatSpec.matches(42)).toBe(false)
  })

  test(`rejects wrong $schema`, () => {
    expect(
      speedscopeFormatSpec.matches({
        $schema: `https://other.app/schema.json`,
        profiles: [],
        shared: { frames: [] },
      }),
    ).toBe(false)
  })

  test(`rejects missing profiles`, () => {
    expect(speedscopeFormatSpec.matches({ nodes: [], timeDeltas: [] })).toBe(
      false,
    )
  })

  test(`rejects null shared`, () => {
    expect(
      speedscopeFormatSpec.matches({
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: [],
        shared: null,
      }),
    ).toBe(false)
  })
})

describe(`convert`, () => {
  test(`sampled profile: basic two-function call stack`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [[0, 1], [0, 1], [0]],
          weights: [10, 20, 5],
        }),
      ],
      frames: [
        { name: `main`, file: `/project/src/index.ts`, line: 1 },
        { name: `work`, file: `/project/src/index.ts`, line: 10 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `85.7%`,
          Time: `30.0ms`,
          Samples: `2`,
          Function: `work`,
          Location: `./src/index.ts:10`,
        },
        {
          '%': `14.3%`,
          Time: `5.0ms`,
          Samples: `1`,
          Function: `main`,
          Location: `./src/index.ts:1`,
        },
      ],
    ])
    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `35.0ms`,
          Samples: `3`,
          Function: `main`,
          Location: `./src/index.ts:1`,
        },
        {
          '%': `85.7%`,
          Time: `30.0ms`,
          Samples: `2`,
          Function: `work`,
          Location: `./src/index.ts:10`,
        },
      ],
    ])
  })

  test(`evented profile: durations computed from open/close events`, () => {
    // Main (0-15): calls work (5-10), then continues (10-15)
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeEventedProfile({
          events: [
            { type: `O`, at: 0, frame: 0 },
            { type: `O`, at: 5, frame: 1 },
            { type: `C`, at: 10, frame: 1 },
            { type: `C`, at: 15, frame: 0 },
          ],
        }),
      ],
      frames: [
        { name: `main`, file: `/project/src/index.ts`, line: 1 },
        { name: `work`, file: `/project/src/index.ts`, line: 10 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(summaryLines(md)).toStrictEqual([`Took 15.0ms.`])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `10.0ms`,
          Function: `main`,
          Location: `./src/index.ts:1`,
        },
        {
          '%': `33.3%`,
          Time: `5.0ms`,
          Function: `work`,
          Location: `./src/index.ts:10`,
        },
      ],
    ])
  })

  test(`multi-profile file concatenates output`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({ samples: [[0]], weights: [100] }),
        makeSampledProfile({ samples: [[1]], weights: [200] }),
      ],
      frames: [
        { name: `funcA`, file: `/project/src/a.ts`, line: 1 },
        { name: `funcB`, file: `/project/src/b.ts`, line: 1 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Function)),
    ).toStrictEqual([[`funcA`], [`funcB`]])
    expect(profileTitles(md)).toStrictEqual([
      `Sampling profile`,
      `Sampling profile`,
    ])
  })

  test.each([
    [`py-spy@0.4.0`, `py-spy`],
    [`rbspy@0.51.0`, `rbspy`],
    [`Excimer`, `excimer`],
    [`Microsoft.Diagnostics.Tracing.TraceEvent@3.0.7.0`, `dotnet-trace`],
    [`pyinstrument`, `pyinstrument`],
  ])(
    `the %s exporter resolves a markerless profile to %s`,
    (exporter, origin) => {
      // The frames carry no origin-level marker, so the exporter's origin hint
      // is the evidence.
      const profile = {
        ...makeSpeedscopeProfile({
          profiles: [makeSampledProfile({ samples: [[0]], weights: [10] })],
          frames: [{ name: `work`, file: `./app/main`, line: 4 }],
        }),
        exporter,
      }

      convertJsonToMd(
        speedscopeFormatSpec,
        profile,
        normalizeProfileToMdOptions({ baseURL: null }),
      )

      expectLogs([
        `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
        `info: detected origin: ${origin}`,
        `debug: ${origin} is named by the format's metadata`,
      ])
    },
  )

  test(`per-executing-line frames merge into one function with a line breakdown under a py-spy origin`, () => {
    // Py-spy emits one frame per executing line. Once its origin is detected,
    // here by the CPython stdlib location, the line feeds the function's line
    // breakdown instead of splitting its identity into a row per line.
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [[0], [1], [2]],
          weights: [10, 20, 10],
        }),
      ],
      frames: [
        { name: `_addtoken`, file: `/project/src/parse.py`, line: 297 },
        { name: `_addtoken`, file: `/project/src/parse.py`, line: 314 },
        { name: `loads`, file: `/usr/lib/python3.11/json/decoder.py`, line: 5 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    // The stdlib marker frame ranks alongside the project's own function.
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `30.0ms`,
          Samples: `2`,
          Function: `_addtoken`,
          Location: `./src/parse.py`,
        },
        {
          '%': `25.0%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `loads`,
          Location: `/usr/lib/python3.11/json/decoder.py`,
        },
      ],
    ])
    expect(linesTables(md, `_addtoken`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `20.0ms`,
          Samples: `1`,
          Location: `./src/parse.py:314`,
        },
        {
          '%': `33.3%`,
          Time: `10.0ms`,
          Samples: `1`,
          Location: `./src/parse.py:297`,
        },
      ],
    ])
  })

  test(`per-line frames stay distinct functions under an unknown origin`, () => {
    // Without an origin marker the file is read faithfully: the frame line is
    // the function's definition line and part of its identity, matching
    // speedscope's own importer.
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [[0], [1]],
          weights: [10, 20],
        }),
      ],
      frames: [
        { name: `_addtoken`, file: `/project/src/parse.py`, line: 297 },
        { name: `_addtoken`, file: `/project/src/parse.py`, line: 314 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `20.0ms`,
          Samples: `1`,
          Function: `_addtoken`,
          Location: `./src/parse.py:314`,
        },
        {
          '%': `33.3%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `_addtoken`,
          Location: `./src/parse.py:297`,
        },
      ],
    ])
    expect(linesTables(md, `_addtoken`)).toStrictEqual([])
  })

  test(`zero-weight samples still count as samples`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [[0], [0], [0]],
          weights: [10, 0, 20],
        }),
      ],
      frames: [{ name: `main`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    // The zero-weight sample counts, so the count agrees with other
    // views of the same recording.
    expect(summaryLines(md)).toStrictEqual([
      expect.stringContaining(`30.0ms over 3 samples`),
    ])
  })

  test(`evented profile: recursive function deduplicates total time`, () => {
    // Factorial calls itself: factorial(0-15) -> factorial(5-10)
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeEventedProfile({
          events: [
            { type: `O`, at: 0, frame: 0 },
            { type: `O`, at: 5, frame: 0 },
            { type: `C`, at: 10, frame: 0 },
            { type: `C`, at: 15, frame: 0 },
          ],
        }),
      ],
      frames: [{ name: `factorial`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `15.0ms`,
          Function: `factorial`,
          Location: `./src/index.ts:1`,
        },
      ],
    ])
  })

  test(`microseconds unit formatted as time`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          unit: `microseconds`,
          samples: [[0]],
          weights: [1000],
        }),
      ],
      frames: [{ name: `main`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Time)),
    ).toStrictEqual([[`1.0ms`]])
  })

  test(`empty-stack samples keep their weight`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [[], [0], []],
          weights: [100, 50, 100],
        }),
      ],
      frames: [{ name: `main`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    // Empty-stack samples keep their time (100ms + 100ms), attributed to the
    // shared anonymous function, so the total matches the recording.
    expect(summaryLines(md)).toStrictEqual([
      expect.stringContaining(`250.0ms over 3 samples`),
    ])
  })

  test(`frame without file location is formatted as unknown`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [makeSampledProfile({ samples: [[0]], weights: [10] })],
      frames: [{ name: `unknownFunc` }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        showEntry: () => true,
      }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Location)),
    ).toStrictEqual([[`<unknown>`]])
  })

  test(`null line and column are dropped from a located frame`, () => {
    // Some origins (rbspy) write `null` instead of omitting an unknown line
    // or column.
    const profile = makeSpeedscopeProfile({
      profiles: [makeSampledProfile({ samples: [[0]], weights: [10] })],
      frames: [
        { name: `main`, file: `/app/lib/foo.rb`, line: null, col: null },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: null,
        showEntry: () => true,
      }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Location)),
    ).toStrictEqual([[`/app/lib/foo.rb`]])
  })

  test(`dotnet-trace pseudo-frames are dropped; self time lands on the sampled methods`, () => {
    // A dotnet-trace export wraps every stack in pseudo-frames and ends it
    // with a CPU_TIME bucket; none of those are functions, so only the managed
    // methods (and the unmanaged-time bucket) should surface.
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          samples: [
            [0, 1, 2, 3, 4, 5, 6],
            [0, 1, 2, 3, 4, 6],
            [0, 1, 2, 3, 4, 5, 7],
          ],
          weights: [30, 10, 20],
        }),
      ],
      frames: [
        { name: `Process64 Process(123) (123) Args: ` },
        { name: `(Non-Activities)` },
        { name: `Threads` },
        { name: `Thread (456)` },
        { name: `Profile!Profile.Program.Main()` },
        { name: `Profile!Profile.Program.Work()` },
        { name: `CPU_TIME` },
        { name: `UNMANAGED_CODE_TIME` },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `30.0ms`,
          Samples: `1`,
          Function: `Work()`,
          Location: `Profile.Program`,
        },
        {
          '%': `33.3%`,
          Time: `20.0ms`,
          Samples: `1`,
          Function: `UNMANAGED_CODE_TIME`,
          Location: `<unknown>`,
        },
        {
          '%': `16.7%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `Main()`,
          Location: `Profile.Program`,
        },
      ],
    ])
    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `60.0ms`,
          Samples: `3`,
          Function: `Main()`,
          Location: `Profile.Program`,
        },
        {
          '%': `83.3%`,
          Time: `50.0ms`,
          Samples: `2`,
          Function: `Work()`,
          Location: `Profile.Program`,
        },
        {
          '%': `33.3%`,
          Time: `20.0ms`,
          Samples: `1`,
          Function: `UNMANAGED_CODE_TIME`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`bytes unit produces heap profile`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({
          unit: `bytes`,
          samples: [[0, 1], [0]],
          weights: [1024, 512],
        }),
      ],
      frames: [
        { name: `allocMain`, file: `/project/src/index.ts`, line: 1 },
        { name: `allocWork`, file: `/project/src/index.ts`, line: 10 },
      ],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Heap profile`])
    expect(summaryLines(md)).toStrictEqual([
      expect.stringContaining(`Allocated`),
    ])
    expect(
      selfSizeTables(md).map(table => table.map(row => row.Size)),
    ).toStrictEqual([[`1 KiB`, `512 B`]])
  })

  test(`none unit falls back to custom metric`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({ unit: `none`, samples: [[0]], weights: [42] }),
      ],
      frames: [{ name: `main`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(profileTitles(md)).toStrictEqual([`Count profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 42 occurrences over 1 sample (42 occurrences per sample).`,
    ])
  })
})

describe(`options`, () => {
  const baseProfile = makeSpeedscopeProfile({
    profiles: [
      makeSampledProfile({
        samples: [[0, 1], [0, 1], [0]],
        weights: [10, 20, 5],
      }),
    ],
    frames: [
      { name: `main`, file: `/project/src/index.ts`, line: 1 },
      { name: `work`, file: `/project/src/index.ts`, line: 10 },
    ],
  })

  test(`categorizeFunctions overrides the detected categories`, () => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      structuredClone(baseProfile),
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
        categorizeFunctions: entries =>
          entries.map(entry =>
            entry.name === `main` ? `ours` : `third-party`,
          ),
      }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Third-party`, '%': `85.7%`, Time: `30.0ms`, Samples: `2` },
        { Category: `Ours`, '%': `14.3%`, Time: `5.0ms`, Samples: `1` },
      ],
    ])
  })
})

describe(`malformed profiles`, () => {
  const frames = [{ name: `a` }, { name: `b` }]
  const convert = (profile: Parameters<typeof makeSpeedscopeProfile>[0]) =>
    convertJsonToMd(
      speedscopeFormatSpec,
      makeSpeedscopeProfile(profile),
      normalizeProfileToMdOptions(),
    )

  test(`skips a sample referencing a missing frame, with a warning`, () => {
    const md = convert({
      profiles: [
        makeSampledProfile({
          samples: [
            [0, 7],
            [0, 0.5],
            [0, 1],
          ],
          weights: [1, 1, 2],
        }),
      ],
      frames,
    })

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 samples referencing a missing frame`,
    ])
  })

  test(`skips samples without a weight, with a warning`, () => {
    const md = convert({
      profiles: [
        makeSampledProfile({ samples: [[0], [0, 1], [0]], weights: [2] }),
      ],
      frames,
    })

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 samples without a weight`,
    ])
  })

  test(`shows a frame of another shape as anonymous, with a warning`, () => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      {
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: [
          makeSampledProfile({ samples: [[0], [1]], weights: [1, 2] }),
        ],
        shared: { frames: [null, { name: `b` }] },
      },
      normalizeProfileToMdOptions(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `2.0ms`,
          Samples: `1`,
          Function: `b`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `(anonymous)`,
          Location: `<unknown>`,
        },
      ],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 frame of another shape`,
    ])
  })

  test.each([
    {
      scenario: `a sample that is not an array`,
      profile: { samples: [null, [0]], weights: [1, 2] },
      warning: `skipped 1 sample of another shape`,
    },
    {
      scenario: `a weight that is not a number`,
      profile: { samples: [[0], [0]], weights: [`1`, 2] },
      warning: `skipped 1 sample without a weight`,
    },
  ])(`skips $scenario, with a warning`, ({ profile, warning }) => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      {
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: [
          { ...makeSampledProfile({ samples: [], weights: [] }), ...profile },
        ],
        shared: { frames },
      },
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: ${warning}`,
    ])
  })

  test(`skips a profile of another shape, with a warning`, () => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      {
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: [
          null,
          { type: `sampled`, unit: `milliseconds`, samples: { length: 1e9 } },
          makeSampledProfile({ samples: [[0]], weights: [2] }),
        ],
        shared: { frames },
      },
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: pyinstrument, py-spy, dotnet-trace, rbspy, excimer`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 profiles of another shape`,
    ])
  })

  test(`rejects a profile whose every sample lacks a weight`, () => {
    expect(() =>
      convert({
        profiles: [makeSampledProfile({ samples: [[0], [0]], weights: [] })],
        frames,
      }),
    ).toThrow(
      `no usable records because the parser skipped 2 samples without a weight`,
    )
  })

  test.each([
    {
      scenario: `a missing frame`,
      events: [{ type: `O` as const, frame: 7, at: 0 }],
      message: `event references a missing frame, got: 7`,
    },
    {
      scenario: `a fractional frame index`,
      events: [{ type: `O` as const, frame: 0.5, at: 0 }],
      message: `event references a missing frame, got: 0.5`,
    },
  ])(`rejects an evented profile with $scenario`, ({ events, message }) => {
    expect(() =>
      convert({ profiles: [makeEventedProfile({ events })], frames }),
    ).toThrow(message)
  })

  test(`rejects an evented profile with an event of another shape`, () => {
    expect(() =>
      convertJsonToMd(
        speedscopeFormatSpec,
        {
          $schema: `https://www.speedscope.app/file-format-schema.json`,
          profiles: [{ ...makeEventedProfile({ events: [] }), events: [null] }],
          shared: { frames },
        },
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(
      `event must have an O or C type, a numeric at, and a numeric frame`,
    )
  })
})
