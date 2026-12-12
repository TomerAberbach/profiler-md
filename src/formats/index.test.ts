import { brotliCompressSync, gzipSync } from 'node:zlib'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { ProfilerMdError } from '../error.ts'
import { streamOf } from '../helpers/testing.ts'
import { selfTimeTables } from '../modalities/call-stack-profile/testing.ts'
import type { ProfileToMdOptions } from '../options.ts'
import { expectLogs } from '../testing.ts'
import { unclassifiedParseFailures } from './error.ts'
import {
  diffProfiles,
  diffProfilesAsync,
  profileToMd,
  profileToMdAsync,
} from './index.ts'
import type { Format } from './index.ts'
import { makePprof } from './pprof/testing.ts'
import { parserCrashes } from './testing.ts'
import { v8CpuProfileFormatSpec } from './v8/cpu-profile/index.ts'

afterEach(() => {
  vi.restoreAllMocks()
})

const speedscopeProfile = (weight: number): string =>
  JSON.stringify({
    $schema: `https://www.speedscope.app/file-format-schema.json`,
    shared: { frames: [{ name: `work`, file: `/project/src/a.ts` }] },
    profiles: [
      {
        type: `sampled`,
        name: `profile`,
        unit: `milliseconds`,
        samples: [[0]],
        weights: [weight],
      },
    ],
  })

const pprofProfile = (value: number): Uint8Array =>
  makePprof({
    functions: [{ id: 1, name: `work` }],
    locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
    samples: [{ locationIds: [1], values: [value] }],
  })

type InputCase = {
  scenario: string
  format: Format
  base: Uint8Array
  current: Uint8Array
}

// The pipeline reads JSON, a format that parses a stream, and a format that
// parses only whole bytes in separate code.
const INPUTS: InputCase[] = [
  {
    scenario: `JSON`,
    format: `speedscope`,
    base: new TextEncoder().encode(speedscopeProfile(5)),
    current: new TextEncoder().encode(speedscopeProfile(8)),
  },
  {
    scenario: `streamable binary`,
    format: `collapsed`,
    base: new TextEncoder().encode(`main;work 5\n`),
    current: new TextEncoder().encode(`main;work 8\n`),
  },
  {
    scenario: `unstreamable binary`,
    format: `pprof`,
    base: pprofProfile(100_000),
    current: pprofProfile(200_000),
  },
]

describe.each(INPUTS)(`$scenario data`, ({ format, base, current }) => {
  test(`converts the same with its format specified as detected`, () => {
    const detected = profileToMd(base)
    const specified = profileToMd({ data: base, format })

    expect(specified).toBe(detected)
    expectLogs([
      `info: detected format: ${format}`,
      expect.stringContaining(`debug: origin candidates`),
      expect.stringContaining(`info: fallback origin`),
      `debug: no entry marked another origin`,
      `info: specified format: ${format}`,
      expect.stringContaining(`debug: origin candidates`),
      expect.stringContaining(`info: fallback origin`),
      `debug: no entry marked another origin`,
    ])
  })

  describe.each([
    { evidence: `detected`, format: undefined },
    { evidence: `specified`, format },
  ])(`of a $evidence format`, ({ format }) => {
    test(`converts from a one-shot iterable like its bytes`, () => {
      const iterable = [base.subarray(0, 9), base.subarray(9)].values()

      const md = profileToMd({ data: iterable, format })

      expect(md).toBe(profileToMd(base))
    })

    test(`converts from a Blob like its bytes`, async () => {
      const md = await profileToMdAsync({ data: new Blob([base]), format })

      expect(md).toBe(profileToMd(base))
    })

    test(`converts from a ReadableStream like its bytes`, async () => {
      const stream = streamOf(base.subarray(0, 9), base.subarray(9))

      const md = await profileToMdAsync({ data: stream, format })

      expect(md).toBe(profileToMd(base))
    })
  })

  test(`diffs from Blobs like its bytes`, async () => {
    const md = await diffProfilesAsync(new Blob([base]), new Blob([current]))

    expect(md).toBe(diffProfiles(base, current))
  })
})

// `compression.test.ts` covers each codec.
describe(`compressed inputs`, () => {
  const profile = `main;work 5\n`
  const gzipped = new Uint8Array(gzipSync(profile))

  const conversions = [
    {
      scenario: `profileToMd of a detected format`,
      convert: (options?: ProfileToMdOptions) => profileToMd(gzipped, options),
    },
    {
      scenario: `profileToMd of a specified format`,
      convert: (options?: ProfileToMdOptions) =>
        profileToMd({ data: gzipped, format: `collapsed` }, options),
    },
    {
      scenario: `profileToMdAsync of a detected format`,
      convert: (options?: ProfileToMdOptions) =>
        profileToMdAsync(new Blob([gzipped]), options),
    },
    {
      scenario: `profileToMdAsync of a specified format`,
      convert: (options?: ProfileToMdOptions) =>
        profileToMdAsync(
          { data: new Blob([gzipped]), format: `collapsed` },
          options,
        ),
    },
  ]

  test.each(conversions)(
    `$scenario strips compression`,
    async ({ convert }) => {
      const md = await convert()

      expect(md).toBe(profileToMd(profile))
    },
  )

  test.each(conversions)(
    `$scenario rejects an input that decompresses past maxDecompressedSize`,
    async ({ convert }) => {
      const maxDecompressedSize = profile.length - 1

      await expect(
        Promise.resolve({ maxDecompressedSize }).then(convert),
      ).rejects.toThrow(
        new ProfilerMdError(
          `the decompressed input must be at most maxDecompressedSize bytes, got: more than ${maxDecompressedSize} bytes`,
        ),
      )
    },
  )

  // Detection reads the data several times, so it buffers a stream and can
  // retry the bytes as brotli, which has no magic bytes.
  test(`profileToMdAsync strips brotli from a stream of a detected format`, async () => {
    const json = speedscopeProfile(5)
    const brotlied = new Uint8Array(brotliCompressSync(json))

    const md = await profileToMdAsync(streamOf(brotlied))

    expect(md).toBe(profileToMd(json))
  })
})

describe(`inputs no format accepts`, () => {
  // Each passes a format's cheap `matches` and fails its `parse`.
  const almostSpeedscope = {
    $schema: `https://www.speedscope.app/file-format-schema.json`,
    shared: {},
    profiles: [],
  }
  const almostV8CpuProfile = { nodes: [], timeDeltas: [] }
  const SPEEDSCOPE_REASON = `profiles and shared.frames must be arrays`
  const V8_CPU_PROFILE_REASON = `nodes must be an array and startTime and endTime must be numbers`

  test.each([
    { scenario: `JSON`, data: `{}` },
    { scenario: `text`, data: `this is not a profile` },
  ])(`detection rejects $scenario no format recognizes`, async ({ data }) => {
    const message = /^could not detect the profile format, expected one of: /u

    expect(() => profileToMd(data)).toThrow(message)
    await expect(profileToMdAsync(new Blob([data]))).rejects.toThrow(message)
  })

  test(`detection reports the rejection when one format recognized the input`, () => {
    expect(() => profileToMd(JSON.stringify(almostSpeedscope))).toThrow(
      expect.objectContaining({
        name: `FormatDetectError`,
        message: `speedscope: ${SPEEDSCOPE_REASON}`,
        rejections: [expect.objectContaining({ format: `speedscope` })],
      }),
    )
    expectLogs([
      `debug: speedscope recognized the input but rejected it: ${SPEEDSCOPE_REASON}`,
    ])
  })

  test(`detection names every format that rejected the input`, () => {
    const data = JSON.stringify({ ...almostSpeedscope, ...almostV8CpuProfile })

    expect(() => profileToMd(data)).toThrow(
      expect.objectContaining({
        message: `could not detect the profile format, rejected by speedscope and v8-cpu-profile`,
        rejections: [
          expect.objectContaining({ format: `speedscope` }),
          expect.objectContaining({ format: `v8-cpu-profile` }),
        ],
      }),
    )
    expectLogs([
      `debug: speedscope recognized the input but rejected it: ${SPEEDSCOPE_REASON}`,
      `debug: v8-cpu-profile recognized the input but rejected it: ${V8_CPU_PROFILE_REASON}`,
    ])
  })

  test.each([
    { scenario: `ends within an array`, data: `{"nodes": [` },
    { scenario: `ends like a collapsed line`, data: `{"name": "Thread 3` },
    {
      scenario: `is an array that ends like a collapsed line`,
      data: `[{"name": "Thread 3`,
    },
    {
      scenario: `starts with a newline, like a pprof`,
      data: `\n{"nodes":[{"id":1,"callFrame":{"functionName":"(root)"`,
    },
  ])(
    `detection reports a malformed JSON document that $scenario as invalid JSON`,
    ({ data }) => {
      expect(() => profileToMd(data)).toThrow(
        `could not detect the profile format, the input reads as JSON but is invalid JSON`,
      )
    },
  )

  test.each([
    {
      scenario: `a violation its parser identified`,
      format: `collapsed` as const,
      message: `collapsed: no usable records because the parser skipped 1 line without a sample count`,
    },
    {
      scenario: `invalid JSON`,
      format: `v8-cpu-profile` as const,
      message: `v8-cpu-profile: invalid JSON`,
    },
    {
      scenario: `its binary decoder's failure`,
      format: `pprof` as const,
      message: `pprof: invalid protobuf encoding`,
    },
  ])(
    `a specified format reports $scenario as its rejection`,
    async ({ format, message }) => {
      const data = `garbage\n`

      expect(() => profileToMd({ data, format })).toThrow(message)
      await expect(
        profileToMdAsync({ data: new Blob([data]), format }),
      ).rejects.toThrow(message)
    },
  )

  test.each([
    { scenario: `under auto-detection`, format: undefined },
    { scenario: `under a specified format`, format: `hprof` as const },
  ])(
    `a rejection's message collapses the whitespace of the value it reports, $scenario`,
    ({ format }) => {
      const data = new TextEncoder().encode(
        `JAVA PROFILE \nfoo\n  1.0\tbar\0${`\0`.repeat(20)}`,
      )

      expect(() => profileToMd({ data, format })).toThrow(
        `hprof: unsupported format name, got: JAVA PROFILE foo 1.0 bar`,
      )
    },
  )
})

describe.each(parserCrashes)(
  `an error a parser did not classify, thrown $scenario`,
  ({ parse }) => {
    const data = JSON.stringify({ nodes: [], startTime: 0, endTime: 1 })

    test.each([
      {
        scenario: `detection`,
        convert: () => profileToMd(data),
      },
      {
        scenario: `a specified format`,
        convert: () => profileToMd({ data, format: `v8-cpu-profile` }),
      },
      {
        scenario: `a specified format when async`,
        convert: () =>
          profileToMdAsync({
            data: new Blob([data]),
            format: `v8-cpu-profile`,
          }),
      },
    ])(
      `$scenario reports as a failure to parse that wraps the error`,
      async ({ convert }) => {
        vi.spyOn(v8CpuProfileFormatSpec, `parse`).mockImplementation(parse)

        const error: unknown = await Promise.resolve()
          .then(convert)
          .catch((error: unknown) => error)

        expect(error).toBeInstanceOf(ProfilerMdError)
        expect(error).toHaveProperty(
          `message`,
          `v8-cpu-profile: failed to parse the input`,
        )
        expect(unclassifiedParseFailures(error)).toStrictEqual([
          new TypeError(`parser crash`),
        ])
      },
    )
  },
)

describe(`a failure to read the data escapes unwrapped`, () => {
  const readError = new Error(`EIO`)
  // Long enough that the first read of the data, which looks for a compression
  // format's magic bytes, succeeds and a later one fails.
  const firstChunk = new TextEncoder().encode(`{"nodes": [`.padEnd(1000))
  function* failingIterable(): Iterable<Uint8Array> {
    yield firstChunk
    throw readError
  }
  const failingStream = (): ReadableStream<Uint8Array> =>
    new ReadableStream(
      {
        start: controller => controller.enqueue(firstChunk),
        pull: () => {
          throw readError
        },
      },
      { highWaterMark: 0 },
    )

  const scenarios = [
    { scenario: `under a specified JSON format`, format: `v8-cpu-profile` },
    { scenario: `under a specified binary format`, format: `pprof` },
    { scenario: `under auto-detection`, format: undefined },
  ] as const

  test.each(scenarios)(`from an iterable $scenario`, ({ format }) => {
    expect(() => profileToMd({ data: failingIterable(), format })).toThrow(
      readError,
    )
  })

  test.each(scenarios)(`from a stream $scenario`, async ({ format }) => {
    await expect(
      profileToMdAsync({ data: failingStream(), format }),
    ).rejects.toThrow(readError)
  })
})

test.each(INPUTS)(
  `detection of $scenario data propagates a throwing categorizeFunctions`,
  ({ base }) => {
    // An error after a format is detected is no detection miss, so it
    // surfaces instead of becoming an unknown-format error.
    const categorizeFunctions = () => {
      throw new Error(`categorize failed`)
    }

    expect(() => profileToMd(base, { categorizeFunctions })).toThrow(
      new Error(`categorize failed`),
    )
  },
)

describe(`named inputs`, () => {
  const valid = `main 1\n`
  const unusable = `{"nodes": [`

  test(`report their name with a failure they cause`, () => {
    expect(() =>
      profileToMd({ data: unusable, name: `example.cpuprofile` }),
    ).toThrow(/^example\.cpuprofile: could not detect the profile format, /u)
  })

  test.each([
    { side: `base`, base: unusable, current: valid },
    { side: `current`, base: valid, current: unusable },
  ])(`name the $side side of a diff`, ({ side, base, current }) => {
    expect(() =>
      diffProfiles(
        { data: base, name: `base` },
        { data: current, name: `current` },
      ),
    ).toThrow(
      new RegExp(`^${side}: could not detect the profile format, `, `u`),
    )
  })

  test(`leave an unnamed input's failure alone`, () => {
    expect(() => profileToMd(unusable)).toThrow(
      /^could not detect the profile format, /u,
    )
  })
})

test(`a diff reports a side's parse failure before its failure to pair`, () => {
  // The base has no records, and a call stack profile pairs with no trace.
  const base = {
    name: `base`,
    data: `garbage\n`,
    format: `collapsed` as const,
  }
  const current = JSON.stringify([{ ph: `X`, name: `task`, ts: 0, dur: 1 }])

  expect(() => diffProfiles(base, current)).toThrow(
    `base: collapsed: no usable records because the parser skipped 1 line without a sample count`,
  )
})

test.each([
  {
    name: `profileToMd`,
    convert: (options: ProfileToMdOptions) => profileToMd(`main 1\n`, options),
  },
  {
    name: `profileToMdAsync`,
    convert: (options: ProfileToMdOptions) =>
      profileToMdAsync(new Blob([`main 1\n`]), options),
  },
])(`$name warns that matchEntry is ignored`, async ({ convert }) => {
  await convert({ matchEntry: () => ({}) })

  expectLogs([
    `info: detected format: collapsed`,
    expect.stringContaining(`debug: origin candidates`),
    `info: fallback origin: unknown`,
    `debug: no entry marked another origin`,
    `warn: matchEntry ignored because it pairs entries only across a diff\n  hint: call diffProfiles to compare two profiles`,
  ])
})

test(`shows an input's names and paths as they are, whatever Markdown they contain`, () => {
  const name = `[a](b) *c* | \`d\` <img src=x> # e`
  const file = `path/with_underscores*and*stars.py`
  const data = JSON.stringify({
    $schema: `https://www.speedscope.app/file-format-schema.json`,
    shared: { frames: [{ name, file }] },
    profiles: [
      {
        type: `sampled`,
        name: `profile`,
        unit: `milliseconds`,
        samples: [[0]],
        weights: [10],
      },
    ],
  })

  const md = profileToMd(data)

  expect(selfTimeTables(md)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Time: `10.0ms`,
        Samples: `1`,
        Function: name,
        Location: file,
      },
    ],
  ])
})
