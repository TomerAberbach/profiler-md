import { brotliCompressSync, gzipSync } from 'node:zlib'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { causeChainOf, messageOf, ProfilerMdError } from '../error.ts'
import { streamOf } from '../helpers/bytes.ts'
import { selfTimeTables } from '../modalities/call-stack-profile/testing.ts'
import type { ProfileToMdOptions } from '../options.ts'
import {
  expectLogs,
  expectWarnings,
  ORIGIN_CANDIDATES_LOG,
} from '../testing.ts'
import { unclassifiedParseFailures } from './error.ts'
import {
  diffProfiles,
  diffProfilesAsync,
  profileToMd,
  profileToMdAsync,
} from './index.ts'
import type { Format } from './index.ts'
import { makeJfr } from './jfr/testing.ts'
import { makePprof } from './pprof/testing.ts'
import { encodeMarshal, makeStackprofDump } from './stackprof/testing.ts'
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

const jfrProfile = makeJfr({
  methods: [{ name: `work`, className: `App` }],
  stackTraces: [{ frames: [{ method: 0 }] }],
  events: [{ type: `cpu`, stack: 0 }],
})

const pprofProfile = (value: number): Uint8Array =>
  makePprof({
    functions: [{ id: 1, name: `work` }],
    locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
    samples: [{ locationIds: [1], values: [value] }],
  })

const stackprofProfile = (samples: number): Uint8Array =>
  encodeMarshal(
    makeStackprofDump({
      samples,
      frames: { 1: { total_samples: samples, samples } },
    }),
  )

type InputCase = {
  scenario: string
  format: Format
  base: Uint8Array
  current: Uint8Array
}

// The pipeline reads JSON, a JSON format's binary encoding, a format that
// parses a stream, and a format that parses only whole bytes in separate code.
const INPUTS: InputCase[] = [
  {
    scenario: `JSON`,
    format: `speedscope`,
    base: new TextEncoder().encode(speedscopeProfile(5)),
    current: new TextEncoder().encode(speedscopeProfile(8)),
  },
  {
    scenario: `JSON format's binary encoding`,
    format: `stackprof`,
    base: stackprofProfile(5),
    current: stackprofProfile(8),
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
      ORIGIN_CANDIDATES_LOG,
      expect.stringContaining(`info: fallback origin`),
      `debug: no entry marked another origin`,
      `info: specified format: ${format}`,
      ORIGIN_CANDIDATES_LOG,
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

  test.each([
    {
      scenario: `profileToMd`,
      convert: (data: Uint8Array<ArrayBuffer>) => profileToMd(data),
    },
    {
      scenario: `profileToMdAsync`,
      convert: (data: Uint8Array<ArrayBuffer>) =>
        profileToMdAsync(new Blob([data])),
    },
  ])(
    `$scenario strips one codec from an input compressed twice`,
    async ({ convert }) => {
      const gzippedTwice = new Uint8Array(gzipSync(gzipped))

      await expect(Promise.resolve(gzippedTwice).then(convert)).rejects.toThrow(
        `could not detect the profile format`,
      )
    },
  )

  // Each format's parser skips the compressed bytes as malformed records
  // instead of throwing.
  test.each([
    {
      format: `collapsed` as const,
      data: new TextEncoder().encode(profile.repeat(100)),
    },
    {
      format: `jfr` as const,
      data: jfrProfile,
    },
  ])(
    `brotli is stripped from a specified $format input`,
    async ({ format, data }) => {
      const brotlied = new Uint8Array(brotliCompressSync(data))

      const md = profileToMd({ data: brotlied, format })
      const asyncMd = await profileToMdAsync({
        data: new Blob([brotlied]),
        format,
      })

      const expected = profileToMd(data)
      expect(md).toBe(expected)
      expect(asyncMd).toBe(expected)
    },
  )

  // Detection reads the data several times, so it buffers a stream, which
  // identifying brotli requires too.
  test(`profileToMdAsync strips brotli from a stream of a detected format`, async () => {
    const json = speedscopeProfile(5)
    const brotlied = new Uint8Array(brotliCompressSync(json))

    const md = await profileToMdAsync(streamOf(brotlied))

    expect(md).toBe(profileToMd(json))
  })
})

/** Passes the format's `matches` and fails its `parse`. */
const almostV8CpuProfile = { nodes: [], timeDeltas: [] }
const V8_CPU_PROFILE_REASON = `nodes must be an array and startTime and endTime must be numbers`

const thrownMessages = (convert: () => unknown): string[] => {
  try {
    convert()
    return []
  } catch (error: unknown) {
    return causeChainOf(error).map(messageOf)
  }
}

describe(`JSON inputs cut short`, () => {
  const CUT_SHORT_WARNING = `warn: the input ends before the end of its JSON document`

  // The specification makes the array's closing bracket optional.
  const unclosedTrace = `[{"ph":"X","name":"task","ts":0,"dur":5000},\n`
  const closedTrace = `[{"ph":"X","name":"task","ts":0,"dur":5000}]`
  const unclosedBytes = new TextEncoder().encode(unclosedTrace)

  describe.each([
    { scenario: `detected`, format: undefined },
    { scenario: `specified`, format: `trace-event` as const },
  ])(`with their format $scenario`, ({ format }) => {
    test.each([
      { scenario: `a string`, data: () => unclosedTrace },
      { scenario: `bytes`, data: () => unclosedBytes },
      {
        scenario: `a one-shot iterable`,
        data: () => [unclosedBytes].values(),
      },
    ])(`convert from $scenario, with a warning`, ({ data }) => {
      const md = profileToMd({ data: data(), format })

      expect(md).toBe(profileToMd(closedTrace))
      expectWarnings([CUT_SHORT_WARNING])
    })

    test.each([
      { scenario: `a Blob`, data: () => new Blob([unclosedTrace]) },
      {
        scenario: `a ReadableStream`,
        data: () => new Blob([unclosedTrace]).stream(),
      },
    ])(`convert from $scenario, with a warning`, async ({ data }) => {
      const md = await profileToMdAsync({ data: data(), format })

      expect(md).toBe(profileToMd(closedTrace))
      expectWarnings([CUT_SHORT_WARNING])
    })
  })

  test.each([
    {
      scenario: `before the fields its parser requires`,
      format: `v8-cpu-profile` as const,
      data: `{"nodes": [`,
      cause: `nodes must be an array and startTime and endTime must be numbers`,
    },
    {
      scenario: `before the frames its records reference`,
      format: `speedscope` as const,
      data: `{"profiles":[{"type":"evented","unit":"none","events":[{"type":"O","at":0,"frame":1},{"type":"C","at":1,"frame":1}]}],"shared":{"frames":[{"name":"a"},`,
      cause: `event references a missing frame, got: 1`,
    },
  ])(
    `are rejected for ending early when they end $scenario`,
    ({ format, data, cause }) => {
      const causes = [
        `${format}: the input ends before the end of its JSON document`,
        `the input ends before the end of its JSON document`,
        cause,
      ]

      expect(thrownMessages(() => profileToMd({ data, format }))).toStrictEqual(
        causes,
      )
    },
  )

  const spanA = `{"ph":"X","name":"a","ts":0,"dur":5,"pid":1,"tid":1}`
  const speedscopeStart = `{"$schema":"https://www.speedscope.app/file-format-schema.json","shared":{"frames":[{"name":"a"}]},"profiles":[{"type":"evented","name":"p","unit":"milliseconds","startValue":0,"endValue":5,"events":[{"type":"O","at":0,"frame":0},{"type":"C","at":5,"frame":0}`

  test.each([
    {
      scenario: `a trace event of the object form`,
      format: `trace-event` as const,
      cut: `{"traceEvents":[${spanA},{"ph":"X","name":"b","ts":2`,
      whole: `{"traceEvents":[${spanA}]}`,
    },
    {
      scenario: `a trace event of the array form`,
      format: `trace-event` as const,
      cut: `[${spanA},{"ph":"X","name":"b","args":{"data":[`,
      whole: `[${spanA}]`,
    },
    {
      scenario: `an evented speedscope profile's event`,
      format: `speedscope` as const,
      cut: `${speedscopeStart},{"type":"O","at":5`,
      whole: `${speedscopeStart}]}]}`,
    },
    {
      scenario: `a sampled speedscope profile's sample`,
      format: `speedscope` as const,
      cut: `{"$schema":"https://www.speedscope.app/file-format-schema.json","shared":{"frames":[{"name":"a"},{"name":"b"}]},"profiles":[{"type":"sampled","name":"p","unit":"milliseconds","startValue":0,"endValue":2,"weights":[1,1],"samples":[[0],[0,1`,
      whole: `{"$schema":"https://www.speedscope.app/file-format-schema.json","shared":{"frames":[{"name":"a"},{"name":"b"}]},"profiles":[{"type":"sampled","name":"p","unit":"milliseconds","startValue":0,"endValue":2,"weights":[1,1],"samples":[[0]]}]}`,
    },
    {
      scenario: `a V8 CPU profile's node`,
      format: `v8-cpu-profile` as const,
      cut: `{"startTime":0,"endTime":10,"nodes":[{"id":1,"hitCount":1,"callFrame":{"functionName":"a","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"children":[]},{"id":2,"hitCount":5,"callFrame":{"functionName":"b","url":"/s`,
      whole: `{"startTime":0,"endTime":10,"nodes":[{"id":1,"hitCount":1,"callFrame":{"functionName":"a","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"children":[]}]}`,
    },
    {
      scenario: `a V8 heap profile's sample`,
      format: `v8-heap-profile` as const,
      cut: `{"head":{"callFrame":{"functionName":"(root)","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"selfSize":0,"id":1,"children":[{"callFrame":{"functionName":"a","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"selfSize":150,"id":2,"children":[]}]},"samples":[{"size":100,"nodeId":2,"ordinal":1},{"size":50,"nodeId":2`,
      whole: `{"head":{"callFrame":{"functionName":"(root)","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"selfSize":0,"id":1,"children":[{"callFrame":{"functionName":"a","scriptId":"0","url":"","lineNumber":0,"columnNumber":0},"selfSize":150,"id":2,"children":[]}]},"samples":[{"size":100,"nodeId":2,"ordinal":1}]}`,
    },
    {
      scenario: `a GHC JSON profile's cost centre`,
      format: `ghc-json-profile` as const,
      cut: `{"program":"p","arguments":[],"rts_arguments":[],"total_time":0.01,"total_ticks":1,"tick_interval":10000,"total_alloc":0,"profile":{"id":1,"entries":1,"ticks":1,"alloc":0,"children":[]},"cost_centres":[{"id":1,"label":"main","module":"Main","src_loc":"Main.hs:1:1","is_caf":false},{"id":2,"label":"f","module":"Main"`,
      whole: `{"program":"p","arguments":[],"rts_arguments":[],"total_time":0.01,"total_ticks":1,"tick_interval":10000,"total_alloc":0,"profile":{"id":1,"entries":1,"ticks":1,"alloc":0,"children":[]},"cost_centres":[{"id":1,"label":"main","module":"Main","src_loc":"Main.hs:1:1","is_caf":false}]}`,
    },
    {
      scenario: `a WebKit recording's stack trace`,
      format: `webkit-timeline-recording` as const,
      cut: `{"version":1,"recording":{"sampleDurations":[0.001,0.001],"sampleStackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]},{"stackFrames":[{"sourceID":"1","name":"b","line":1,"column":1,"url":"https://a.test/a.js"},{"sourceID":"1","name":"c"`,
      whole: `{"version":1,"recording":{"sampleDurations":[0.001,0.001],"sampleStackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]}]}}`,
    },
    {
      scenario: `a WebKit target's stack trace`,
      format: `webkit-timeline-recording` as const,
      cut: `{"version":1,"recording":{"samples":[{"durations":[0.001,0.001],"stackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]},{"stackFrames":[{"sourceID":"1","name":"b","line":1,"column":1,"url":"https://a.test/a.js"},{"sourceID":"1","name":"c"`,
      whole: `{"version":1,"recording":{"samples":[{"durations":[0.001,0.001],"stackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]}]}]}}`,
    },
    {
      scenario: `a WebKit recording's discontinuity`,
      format: `webkit-timeline-recording` as const,
      cut: `{"version":1,"recording":{"startTime":0,"endTime":1,"sampleDurations":[0.001],"sampleStackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]}],"discontinuities":[{"startTime":0.1,"endTime":0.2},{"startTime":0.5`,
      whole: `{"version":1,"recording":{"startTime":0,"endTime":1,"sampleDurations":[0.001],"sampleStackTraces":[{"stackFrames":[{"sourceID":"1","name":"a","line":1,"column":1,"url":"https://a.test/a.js"}]}],"discontinuities":[{"startTime":0.1,"endTime":0.2}]}}`,
    },
  ])(
    `drop the record they end inside, when it is $scenario`,
    ({ format, cut, whole }) => {
      const md = profileToMd({ data: cut, format })

      expect(md).toBe(profileToMd({ data: whole, format }))
      expectWarnings([
        `warn: the input ends before the end of its JSON document`,
      ])
    },
  )

  test(`keep a speedscope frame they end inside, because events reference it by index`, () => {
    const start = `{"$schema":"https://www.speedscope.app/file-format-schema.json","profiles":[{"type":"evented","name":"p","unit":"milliseconds","startValue":0,"endValue":5,"events":[{"type":"O","at":0,"frame":0},{"type":"C","at":5,"frame":0}]}],"shared":{"frames":[{"name":"a"`

    const md = profileToMd({
      data: `${start},"file":"/s`,
      format: `speedscope`,
    })

    expect(md).toBe(profileToMd({ data: `${start}}]}}`, format: `speedscope` }))
    expectWarnings([`warn: the input ends before the end of its JSON document`])
  })

  test.each([``, ` \n`])(
    `are rejected when they end before any value: %j`,
    data => {
      const convert = () => profileToMd({ data, format: `trace-event` })

      expect(thrownMessages(convert)).toStrictEqual([
        `trace-event: the input ends before its JSON document starts`,
        `the input ends before its JSON document starts`,
      ])
    },
  )
})

describe(`inputs no format accepts`, () => {
  // Each passes a format's cheap `matches` and fails its `parse`.
  const almostSpeedscope = {
    $schema: `https://www.speedscope.app/file-format-schema.json`,
    shared: {},
    profiles: [],
  }
  const SPEEDSCOPE_REASON = `profiles and shared.frames must be arrays`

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

  test(`from a stream named like a format's files`, async () => {
    await expect(
      profileToMdAsync({ data: failingStream(), name: `example.pprof` }),
    ).rejects.toThrow(readError)
  })
})

test.each(INPUTS)(
  `detection of $scenario data propagates a throwing categorizeFunction`,
  ({ base }) => {
    // An error after a format is detected is no detection miss, so it
    // surfaces instead of becoming an unknown-format error.
    const categorizeFunction = () => {
      throw new Error(`categorize failed`)
    }

    expect(() => profileToMd(base, { categorizeFunction })).toThrow(
      new Error(`categorize failed`),
    )
  },
)

describe(`named inputs`, () => {
  const valid = `main 1\n`
  const unusable = `{"nodes": [`

  test(`report their name with a failure they cause`, () => {
    expect(() => profileToMd({ data: unusable, name: `example` })).toThrow(
      /^example: could not detect the profile format, /u,
    )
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

describe(`inputs named like a format's files`, () => {
  const name = `/tmp/profile.collapsed`
  // Detection recognizes collapsed stacks by their first line.
  const undetectable = `Sampling the process\nmain;work 5\n`
  const bytes = new TextEncoder().encode(undetectable)
  const SKIPPED_LINE_LOG = `warn: skipped 1 line with an invalid sample count`

  test.each([
    {
      scenario: `a string`,
      convert: () => profileToMd({ data: undetectable, name }),
    },
    {
      scenario: `a one-shot iterable`,
      convert: () =>
        profileToMd({
          data: [bytes.subarray(0, 9), bytes.subarray(9)].values(),
          name,
        }),
    },
    {
      scenario: `a Blob`,
      convert: () => profileToMdAsync({ data: new Blob([bytes]), name }),
    },
    {
      scenario: `a ReadableStream`,
      convert: () =>
        profileToMdAsync({
          data: streamOf(bytes.subarray(0, 9), bytes.subarray(9)),
          name,
        }),
    },
    {
      scenario: `gzipped bytes`,
      convert: () => profileToMd({ data: gzipSync(bytes), name: `${name}.gz` }),
    },
    {
      scenario: `a brotlied Blob`,
      convert: () =>
        profileToMdAsync({
          data: new Blob([new Uint8Array(brotliCompressSync(bytes))]),
          name: `${name}.br`,
        }),
    },
    {
      scenario: `a gzipped Blob`,
      convert: () =>
        profileToMdAsync({
          data: new Blob([gzipSync(bytes)]),
          name: `${name}.gz`,
        }),
    },
  ])(
    `convert from $scenario as that format when no format accepts them`,
    async ({ convert }) => {
      const md = await convert()

      expectLogs([
        `info: fallback format: collapsed`,
        ORIGIN_CANDIDATES_LOG,
        `info: fallback origin: unknown`,
        `debug: no entry marked another origin`,
        SKIPPED_LINE_LOG,
      ])
      expect(md).toBe(profileToMd({ data: undetectable, format: `collapsed` }))
      expectWarnings([SKIPPED_LINE_LOG])
    },
  )

  test(`convert as the format their content identifies when it is another`, () => {
    const data = speedscopeProfile(5)

    const md = profileToMd({ data, name })

    expect(md).toBe(profileToMd(data))
  })

  test.each([
    {
      scenario: `a brotlied string of another format`,
      data: speedscopeProfile(5),
    },
    {
      scenario: `brotlied collapsed stacks`,
      data: `main;work 5\n`.repeat(100),
    },
  ])(`convert $scenario as its decompressed content`, ({ data }) => {
    const md = profileToMd({ data: brotliCompressSync(data), name })

    expect(md).toBe(profileToMd(data))
  })

  test(`report that format's reason for rejecting them`, async () => {
    const data = `{"nodes": ]`
    const name = `example.cpuprofile`
    const message = `example.cpuprofile: v8-cpu-profile: invalid JSON`

    expect(() => profileToMd({ data, name })).toThrow(message)
    await expect(
      profileToMdAsync({ data: new Blob([data]), name }),
    ).rejects.toThrow(message)
  })

  test.each([
    {
      scenario: `parsing`,
      format: `v8-heap-profile`,
      extension: `heapprofile`,
    },
    {
      scenario: `reading their records`,
      format: `collapsed`,
      extension: `collapsed`,
    },
  ])(
    `report that format beside the one that recognized them when $scenario fails`,
    ({ format, extension }) => {
      const data = JSON.stringify(almostV8CpuProfile)

      expect(() => profileToMd({ data, name: `example.${extension}` })).toThrow(
        `could not detect the profile format, rejected by v8-cpu-profile and ${format}`,
      )
    },
  )

  test(`report the reason of a format that recognized them and found no records`, () => {
    const data = jfrProfile.subarray(0, -1)

    expect(() => profileToMd({ data, name })).toThrow(
      `jfr: no usable records because the parser skipped 1 chunk cut off by the end of the input`,
    )
  })

  test(`report that format once when it recognized them`, () => {
    const data = JSON.stringify(almostV8CpuProfile)

    expect(() => profileToMd({ data, name: `example.cpuprofile` })).toThrow(
      `example.cpuprofile: v8-cpu-profile: ${V8_CPU_PROFILE_REASON}`,
    )
  })

  test.each([`example.pprof`, `example.collapsed`])(
    `report invalid JSON named %s as invalid JSON`,
    name => {
      expect(() => profileToMd({ data: `{"nodes": [`, name })).toThrow(
        `the input reads as JSON but is invalid JSON`,
      )
    },
  )

  test(`are not detected when they are empty`, async () => {
    const message = /could not detect the profile format, expected one of: /u

    expect(() => profileToMd({ data: ``, name })).toThrow(message)
    await expect(
      profileToMdAsync({ data: new Blob([]), name }),
    ).rejects.toThrow(message)
  })

  test(`convert from the rest of a partly read stream`, async () => {
    const stream = streamOf(
      new TextEncoder().encode(`# read\n`),
      new TextEncoder().encode(`main;work 5\n`),
    )
    const reader = stream.getReader()
    await reader.read()
    reader.releaseLock()

    const md = await profileToMdAsync({ data: stream, name })

    expect(md).toBe(profileToMd(`main;work 5\n`))
  })

  test(`stop reading a compressed stream past maxDecompressedSize`, async () => {
    const endless = new ReadableStream<Uint8Array>({
      start: controller => controller.enqueue(gzipSync(new Uint8Array(1e6))),
      pull: controller => controller.enqueue(new Uint8Array(1000)),
    })

    await expect(
      profileToMdAsync({ data: endless, name }, { maxDecompressedSize: 1000 }),
    ).rejects.toThrow(`must be at most maxDecompressedSize bytes`)
  })

  test(`report decompressing past maxDecompressedSize`, () => {
    const data = gzipSync(bytes)

    expect(() =>
      profileToMd({ data, name }, { maxDecompressedSize: 5 }),
    ).toThrow(
      `the decompressed input must be at most maxDecompressedSize bytes`,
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
    ORIGIN_CANDIDATES_LOG,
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
