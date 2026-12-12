import { describe, expect, test } from 'vitest'
import {
  selfTimeTables,
  totalTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  expectLogs,
  expectWarnings,
  ORIGIN_CANDIDATES_LOG,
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

  test.each([
    { scenario: `null`, json: null },
    { scenario: `a non-object`, json: 42 },
    {
      scenario: `another $schema`,
      json: {
        $schema: `https://other.app/schema.json`,
        profiles: [],
        shared: { frames: [] },
      },
    },
    {
      scenario: `missing profiles`,
      json: {
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        shared: { frames: [] },
      },
    },
    {
      scenario: `a null shared`,
      json: {
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: [],
        shared: null,
      },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(speedscopeFormatSpec.matches(json)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`reads a sample's frames from the root to the leaf, defined at their lines`, () => {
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

  test(`times an evented profile's frames by the events opening and closing them`, () => {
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

    expect(summaryLines(md)).toStrictEqual([`Spent 15.0ms.`])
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

  test(`converts each of several profiles`, () => {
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

  test(`the exporter hints at the origin`, () => {
    const profile = {
      ...makeSpeedscopeProfile({
        profiles: [makeSampledProfile({ samples: [[0]], weights: [10] })],
        frames: [{ name: `work`, file: `./app/main`, line: 4 }],
      }),
      exporter: `py-spy@0.4.0`,
    }

    convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expectLogs([
      ORIGIN_CANDIDATES_LOG,
      `info: detected origin: py-spy`,
      `debug: py-spy is named by the format's metadata`,
    ])
  })

  test.each([
    {
      scenario: `a weight of 0`,
      samples: [[0], [0]],
      weights: [30, 0],
    },
    { scenario: `an empty call stack`, samples: [[0], []], weights: [10, 20] },
  ])(`counts a sample with $scenario`, ({ samples, weights }) => {
    const profile = makeSpeedscopeProfile({
      profiles: [makeSampledProfile({ samples, weights })],
      frames: [{ name: `main`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 30.0ms over 2 samples (15.0ms per sample).`,
    ])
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

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `main`,
          Location: `/app/lib/foo.rb`,
        },
      ],
    ])
  })

  test(`measures a profile by its unit`, () => {
    const profile = makeSpeedscopeProfile({
      profiles: [
        makeSampledProfile({ unit: `bytes`, samples: [[0]], weights: [1024] }),
      ],
      frames: [{ name: `allocate`, file: `/project/src/index.ts`, line: 1 }],
    })

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(profileTitles(md)).toStrictEqual([`Heap profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Allocated 1\u{A0}KiB over 1 sample (1\u{A0}KiB per sample).`,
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
      `Spent 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 2 samples referencing a missing frame`])
  })

  test(`skips samples without a weight, with a warning`, () => {
    const md = convert({
      profiles: [
        makeSampledProfile({ samples: [[0], [0, 1], [0]], weights: [2] }),
      ],
      frames,
    })

    expect(summaryLines(md)).toStrictEqual([
      `Spent 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 2 samples without a weight`])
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
    expectWarnings([`warn: skipped 1 frame of another shape`])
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
      `Spent 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectWarnings([`warn: ${warning}`])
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
      `Spent 2.0ms over 1 sample (2.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 2 profiles of another shape`])
  })

  test.each([
    {
      scenario: `a missing frame`,
      events: [
        { type: `O` as const, frame: 7, at: 0 },
        { type: `C` as const, frame: 7, at: 1 },
      ],
      message: `event references a missing frame, got: 7`,
    },
    {
      scenario: `a fractional frame index`,
      events: [
        { type: `O` as const, frame: 0.5, at: 0 },
        { type: `C` as const, frame: 0.5, at: 1 },
      ],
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
          profiles: [
            {
              ...makeEventedProfile({ events: [] }),
              events: [null, { type: `O`, frame: 0, at: 0 }],
            },
          ],
          shared: { frames },
        },
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(
      `event must have an O or C type, a numeric at, and a numeric frame`,
    )
  })

  test.each([
    {
      scenario: `of another shape`,
      lastEvent: { type: `C`, at: 9 },
      warning: `warn: skipped 1 event of another shape`,
    },
    {
      scenario: `referencing a missing frame`,
      lastEvent: { type: `C`, at: 9, frame: 7 },
      warning: `warn: skipped 1 event referencing a missing frame`,
    },
  ])(
    `skips an evented profile's last event $scenario, with a warning`,
    ({ lastEvent, warning }) => {
      const md = convertJsonToMd(
        speedscopeFormatSpec,
        {
          $schema: `https://www.speedscope.app/file-format-schema.json`,
          profiles: [
            {
              ...makeEventedProfile({ events: [] }),
              events: [
                { type: `O`, frame: 0, at: 0 },
                { type: `O`, frame: 1, at: 2 },
                { type: `C`, frame: 1, at: 5 },
                lastEvent,
              ],
            },
          ],
          shared: { frames },
        },
        normalizeProfileToMdOptions(),
      )

      expect(summaryLines(md)).toStrictEqual([`Spent 5.0ms.`])
      expectWarnings([warning])
    },
  )
})
