import { describe, expect, test } from 'vitest'
import {
  makeV8CallFrame,
  makeV8CpuProfileRoot,
} from './formats/v8/cpu-profile/testing.ts'
import { diffProfiles, profileToMd } from './index.ts'
import type { SourceLocation } from './location.ts'
import { selfTimeTables } from './modalities/call-stack-profile/testing.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdOptions,
} from './options.ts'
import { resolveProfileToMdOptions } from './options.ts'
import type { SourceMap } from './source-map.ts'
import { expectLogs } from './testing.ts'

const LOCATION = {
  type: `absolute`,
  url: new URL(`file:///project/dist/app.js`),
  line: 1,
  column: 1,
} as const

const MAPPED_LOCATION = {
  type: `absolute`,
  url: new URL(`file:///project/src/original.ts`),
  line: 1,
  column: 1,
} as const

const resolveLocation = (
  location: SourceLocation,
  { baseURL, sourceMaps }: FormattingProfileToMdOptions,
): SourceLocation => sourceMaps.resolve(location, baseURL)

const mapping = (sourceMap: Partial<SourceMap> = {}): SourceMap =>
  makeSourceMap({
    sources: [`/project/src/original.ts`],
    mappings: L1_C0_TO_SOURCE_0_L1_C0,
    ...sourceMap,
  })

const makeSourceMap = (sourceMap: Partial<SourceMap> = {}): SourceMap => ({
  version: `3`,
  sources: [],
  names: [],
  mappings: ``,
  ...sourceMap,
})

const L1_C0_TO_SOURCE_0_L1_C0 = `AAAA`

const makeNormalizedOptions = ({
  baseURL = `/`,
  sourceMaps,
}: Pick<
  ProfileToMdOptions,
  `sourceMaps` | `baseURL`
>): FormattingProfileToMdOptions =>
  resolveProfileToMdOptions({ baseURL, sourceMaps })

test(`sourceMaps drops and warns about a list entry with no file field`, () => {
  const mappedLocation = resolveLocation(
    LOCATION,
    resolveProfileToMdOptions({ sourceMaps: [mapping()] }),
  )

  expect(mappedLocation).toStrictEqual(LOCATION)
  expectLogs([
    `warn: source map ignored: the entry at index 0 has no "file" field naming the generated file it maps`,
  ])
})

test.each([`null`, `5`, `[]`, `{"file":5}`, `{"file":null}`])(
  `sourceMaps drops and warns about a list entry that is %s`,
  json => {
    const mappedLocation = resolveLocation(
      LOCATION,
      resolveProfileToMdOptions({
        sourceMaps: [JSON.parse(json) as SourceMap],
      }),
    )

    expect(mappedLocation).toStrictEqual(LOCATION)
    expectLogs([
      `warn: source map ignored: the entry at index 0 has no "file" field naming the generated file it maps`,
    ])
  },
)

test(`sourceMaps drops and warns about a record entry with the placeholder unknown key`, () => {
  const mappedLocation = resolveLocation(
    LOCATION,
    resolveProfileToMdOptions({ sourceMaps: { unknown: mapping() } }),
  )

  expect(mappedLocation).toStrictEqual(LOCATION)
  expectLogs([
    `warn: source map ignored: its key is the placeholder a compiler writes when given no file name, got: unknown`,
  ])
})

test(`sourceMaps drops and warns about a list entry with the placeholder unknown file field`, () => {
  const mappedLocation = resolveLocation(
    LOCATION,
    resolveProfileToMdOptions({ sourceMaps: [mapping({ file: `unknown` })] }),
  )

  expect(mappedLocation).toStrictEqual(LOCATION)
  expectLogs([
    `warn: source map ignored: the "file" field of the entry at index 0 is the placeholder a compiler writes when given no file name, got: unknown`,
  ])
})

test(`sourceMaps drops and warns about a list entry whose file field names the same generated file as an earlier entry`, () => {
  const mappedLocation = resolveLocation(
    LOCATION,
    makeNormalizedOptions({
      sourceMaps: [
        mapping({ file: `/project/dist/app.js` }),
        mapping({
          file: `file:///project/dist/app.js`,
          sources: [`/project/src/other.ts`],
        }),
      ],
    }),
  )

  expect(mappedLocation).toStrictEqual(MAPPED_LOCATION)
  expectLogs([
    `warn: source map ignored: the "file" field of the entry at index 1 names the same generated file as an earlier entry, got: file:///project/dist/app.js`,
  ])
})

test(`states a duplicate source map's file on one line`, () => {
  const sourceMap = mapping({ file: `/a.js\nerror: x` })

  resolveLocation(
    LOCATION,
    resolveProfileToMdOptions({ sourceMaps: [sourceMap, sourceMap] }),
  )

  expectLogs([
    `warn: source map ignored: the "file" field of the entry at index 1 names the same generated file as an earlier entry, got: /a.js error: x`,
  ])
})

test(`sourceMaps drops and warns about a record entry whose key names the same generated file as an earlier entry`, () => {
  const mappedLocation = resolveLocation(
    LOCATION,
    makeNormalizedOptions({
      sourceMaps: {
        '/project/dist/app.js': mapping(),
        'file:///project/dist/app.js': mapping({
          sources: [`/project/src/other.ts`],
        }),
      },
    }),
  )

  expect(mappedLocation).toStrictEqual(MAPPED_LOCATION)
  expectLogs([
    `warn: source map ignored: its key names the same generated file as an earlier entry, got: file:///project/dist/app.js`,
  ])
})

test(`sourceMaps throws for an invalid source map`, () => {
  expect(() =>
    resolveProfileToMdOptions({
      sourceMaps: [mapping({ file: `/app.js`, version: `2` })],
    }),
  ).toThrow(`sourceMaps entry for /app.js is an invalid source map`)
})

test.each([
  [`absolute file path`, `/project/dist/app.js`],
  [`file URL`, `file:///project/dist/app.js`],
  [`relative file`, `dist/app.js`],
])(`sourceMaps matches a list entry's %s file field`, (_, file) => {
  const mappedLocation = resolveLocation(
    LOCATION,
    makeNormalizedOptions({ sourceMaps: [mapping({ file })] }),
  )

  expect(mappedLocation).toStrictEqual(MAPPED_LOCATION)
})

test(`sourceMaps applies the section of an indexed source map a location is in`, () => {
  const sectionAt = (line: number, source: string) => ({
    offset: { line, column: 0 },
    map: makeSourceMap({
      sources: [source],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  })
  const options = makeNormalizedOptions({
    sourceMaps: [
      {
        version: 3,
        file: `/project/dist/app.js`,
        sections: [
          sectionAt(0, `/project/src/original.ts`),
          sectionAt(5, `/project/src/other.ts`),
        ],
      },
    ],
  })

  expect(resolveLocation(LOCATION, options)).toStrictEqual(MAPPED_LOCATION)
  expect(resolveLocation({ ...LOCATION, line: 6 }, options)).toStrictEqual({
    ...MAPPED_LOCATION,
    url: new URL(`file:///project/src/other.ts`),
  })
})

test(`sourceMaps applies a nested section of an indexed source map`, () => {
  const options = makeNormalizedOptions({
    sourceMaps: [
      {
        version: 3,
        file: `/project/dist/app.js`,
        sections: [
          {
            offset: { line: 2, column: 4 },
            map: {
              version: 3,
              sections: [
                { offset: { line: 0, column: 3 }, map: mapping() },
                {
                  offset: { line: 1, column: 5 },
                  map: mapping({ sources: [`/project/src/other.ts`] }),
                },
              ],
            },
          },
        ],
      },
    ],
  })

  const before = { ...LOCATION, line: 3, column: 7 }
  expect(resolveLocation(before, options)).toStrictEqual(before)
  expect(
    resolveLocation({ ...LOCATION, line: 3, column: 8 }, options),
  ).toStrictEqual(MAPPED_LOCATION)
  expect(
    resolveLocation({ ...LOCATION, line: 4, column: 6 }, options),
  ).toStrictEqual({
    ...MAPPED_LOCATION,
    url: new URL(`file:///project/src/other.ts`),
  })
})

test(`sourceMaps ignores sourceRoot when resolving the file field`, () => {
  // `sourceRoot` applies to `sources` (original), not to `file` (generated).
  const mappedLocation = resolveLocation(
    LOCATION,
    makeNormalizedOptions({
      sourceMaps: [
        mapping({
          file: `app.js`,
          sourceRoot: `file:///project/src/`,
          sources: [`original.ts`],
        }),
      ],
    }),
  )

  expect(mappedLocation).toStrictEqual(MAPPED_LOCATION)
})

test.each([
  [`absolute path`, `/project/dist/app.js`],
  [`URL`, `file:///project/dist/app.js`],
  [`relative path`, `dist/app.js`],
])(`sourceMaps matches a record entry's %s key`, (_, key) => {
  const mappedLocation = resolveLocation(
    LOCATION,
    makeNormalizedOptions({ sourceMaps: { [key]: mapping() } }),
  )

  expect(mappedLocation).toStrictEqual(MAPPED_LOCATION)
})

test(`resolving matches by absolute location`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`/project/src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving matches by relative location`, () => {
  const sourceMaps = [
    makeSourceMap({
      sources: [`/project/src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
      file: `dist/app.js`,
    }),
  ]

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(`file:///project/dist/app.js`),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving returns input when mapped source is the placeholder unknown`, () => {
  const url = `file:///project/dist/app.js`
  const location = {
    type: `absolute` as const,
    url: new URL(url),
    line: 1,
    column: 1,
  }
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`unknown`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    location,
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual(location)
})

test(`resolving returns original location when no entry matches`, () => {
  const location = {
    type: `absolute` as const,
    url: new URL(`file:///project/dist/app.js`),
    line: 1,
    column: 1,
  }
  const sourceMaps = {
    'file:///project/dist/other.js': makeSourceMap(),
  }

  const mappedLocation = resolveLocation(
    location,
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual(location)
})

test(`resolving returns input when location has no mapping`, () => {
  const url = `file:///project/dist/app.js`
  const location = {
    type: `absolute` as const,
    url: new URL(url),
    line: 99,
    column: 1,
  }
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`/project/src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    location,
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual(location)
})

test(`resolving uses absolute path source directly`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`/project/src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving uses absolute URL source directly`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`file:///project/src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving resolves relative source against baseURL`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`src/original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps, baseURL: `/project` }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving returns input when source is relative and baseURL is absent`, () => {
  const url = `file:///project/dist/app.js`
  const location = {
    type: `absolute` as const,
    url: new URL(url),
    line: 1,
    column: 1,
  }
  const sourceMaps = { [url]: makeSourceMap() }

  const mappedLocation = resolveLocation(
    location,
    makeNormalizedOptions({ sourceMaps, baseURL: null }),
  )

  expect(mappedLocation).toStrictEqual(location)
})

test(`resolving resolves relative source via absolute sourceRoot`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`original.ts`],
      mappings: L1_C0_TO_SOURCE_0_L1_C0,
      sourceRoot: `file:///project/src/`,
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 1,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

test(`resolving converts result column from 0-based to 1-based`, () => {
  const url = `file:///project/dist/app.js`
  const sourceMaps = {
    [url]: makeSourceMap({
      sources: [`/project/src/original.ts`],
      mappings: Array.from({ length: 10 }, () => L1_C0_TO_SOURCE_0_L1_C0).join(
        `;`,
      ),
    }),
  }

  const mappedLocation = resolveLocation(
    {
      type: `absolute`,
      url: new URL(url),
      line: 3,
      column: 1,
    },
    makeNormalizedOptions({ sourceMaps }),
  )

  // AAAA maps to source col 0 (0-based) -> should appear as col 1 (1-based).
  expect(mappedLocation).toStrictEqual({
    type: `absolute`,
    url: new URL(`file:///project/src/original.ts`),
    line: 1,
    column: 1,
  })
})

const cpuProfile = JSON.stringify({
  nodes: [
    makeV8CpuProfileRoot([2, 3]),
    {
      id: 2,
      hitCount: 5,
      callFrame: makeV8CallFrame(`funcA`, `file:///project/dist/a.js`),
    },
    {
      id: 3,
      hitCount: 3,
      callFrame: makeV8CallFrame(`funcB`, `file:///project/dist/b.js`),
    },
  ],
  startTime: 0,
  endTime: 160,
  samples: [2, 2, 2, 2, 2, 3, 3, 3],
  timeDeltas: Array.from({ length: 8 }, () => 20),
})

const DETECTION_LOGS = [
  `info: detected format: v8-cpu-profile`,
  `debug: origin candidates, in priority order: deno, bun, node, chrome`,
  `info: fallback origin: chrome`,
  `debug: no entry marked another origin`,
]

test(`sourceMaps reports each generated file and warns about a map matching none`, () => {
  profileToMd(cpuProfile, {
    baseURL: null,
    sourceMaps: {
      'file:///project/dist/a.js': mapping(),
      'file:///project/dist/c.js': mapping(),
    },
  })

  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `warn: source map for file:///project/dist/c.js matched none of the profile's generated files: file:///project/dist/a.js, file:///project/dist/b.js`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js`,
    `debug: file:///project/dist/b.js has no source map`,
  ])
})

test(`sourceMaps warns about relative sources with no base URL`, () => {
  profileToMd(cpuProfile, {
    baseURL: null,
    sourceMaps: {
      'file:///project/dist/a.js': mapping({ sources: [`../src/a.ts`] }),
    },
  })

  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `warn: source map sources are relative paths, so their locations stay unmapped\n  hint: pass baseURL to resolve them`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js, whose sources are relative paths and stay unmapped without a base URL`,
    `debug: file:///project/dist/b.js has no source map`,
  ])
})

test(`sourceMaps resolves relative sources against an inferred base URL without warning`, () => {
  const markdown = profileToMd(cpuProfile, {
    baseURL: `auto`,
    sourceMaps: {
      'file:///project/dist/a.js': mapping({ sources: [`../src/a.ts`] }),
    },
  })

  expect(markdown).toContain(`../src/a.ts:1:1`)
  expectLogs([
    ...DETECTION_LOGS,
    `info: inferred base URL: file:///project/dist/`,
    `debug: the base URL is the common directory of 2 of the 2 absolute locations categorized as ours, the most that share a top-level directory`,
    `info: source maps matched 1 of 2 generated files`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js`,
    `debug: file:///project/dist/b.js has no source map`,
  ])
})

test(`sourceMaps counts and matches generated files formatting does not show`, () => {
  profileToMd(cpuProfile, {
    baseURL: null,
    // Shows only the hotter function, in `a.js`.
    topN: 1,
    sourceMaps: { 'file:///project/dist/b.js': mapping() },
  })

  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `debug: file:///project/dist/a.js has no source map`,
    `debug: file:///project/dist/b.js is mapped by the source map for file:///project/dist/b.js`,
  ])
})

test(`sourceMaps reports each conversion's generated files when options are shared`, () => {
  const options: ProfileToMdOptions = {
    baseURL: null,
    sourceMaps: { 'file:///project/dist/a.js': mapping() },
  }
  const otherCpuProfile = JSON.stringify({
    nodes: [
      makeV8CpuProfileRoot([2]),
      {
        id: 2,
        hitCount: 1,
        callFrame: makeV8CallFrame(`funcC`, `file:///project/dist/c.js`),
      },
    ],
    startTime: 0,
    endTime: 20,
    samples: [2],
    timeDeltas: [20],
  })

  profileToMd(cpuProfile, options)
  profileToMd(otherCpuProfile, options)

  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js`,
    `debug: file:///project/dist/b.js has no source map`,
    ...DETECTION_LOGS,
    `info: source maps matched 0 of 1 generated files`,
    `warn: source map for file:///project/dist/a.js matched none of the profile's generated files: file:///project/dist/c.js`,
    `debug: file:///project/dist/c.js has no source map`,
  ])
})

test(`sourceMaps reports the positions a source map has no mapping for`, () => {
  profileToMd(cpuProfile, {
    baseURL: null,
    // Maps only generated line 2, so line 1 has no mapping.
    sourceMaps: { 'file:///project/dist/a.js': mapping({ mappings: `;AAAA` }) },
  })

  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js, which has no mapping for 1 position such as 1:1`,
    `debug: file:///project/dist/b.js has no source map`,
  ])
})

test(`sourceMaps leaves locations unmapped and warns when a source map's mappings are invalid`, () => {
  const markdown = profileToMd(cpuProfile, {
    baseURL: null,
    sourceMaps: {
      'file:///project/dist/a.js': mapping({ mappings: `AAAA;!` }),
    },
  })

  expect(markdown).toContain(`/project/dist/a.js:1:1`)
  expect(markdown).not.toContain(`original.ts`)
  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 2 generated files`,
    `warn: source map for file:///project/dist/a.js ignored because its mappings are invalid: Invalid base64 digit: !`,
    `debug: file:///project/dist/a.js matches the source map for file:///project/dist/a.js, whose mappings are invalid`,
    `debug: file:///project/dist/b.js has no source map`,
  ])
})

test(`sourceMaps applies an indexed source map whose other mapping is to a missing source`, () => {
  const options = makeNormalizedOptions({
    sourceMaps: [
      {
        version: 3,
        file: `/project/dist/app.js`,
        sections: [
          {
            offset: { line: 0, column: 0 },
            map: mapping({ mappings: `AAAA;ACAA` }),
          },
        ],
      },
    ],
  })

  expect(resolveLocation({ ...LOCATION, line: 2 }, options)).toStrictEqual({
    ...LOCATION,
    line: 2,
  })
  expect(resolveLocation(LOCATION, options)).toStrictEqual(MAPPED_LOCATION)
})

test(`sourceMaps applies the other sections and warns when a section's mappings are invalid`, () => {
  const sectionedCpuProfile = JSON.stringify({
    nodes: [
      makeV8CpuProfileRoot([2, 3]),
      {
        id: 2,
        hitCount: 1,
        callFrame: makeV8CallFrame(`funcA`, `file:///project/dist/a.js`),
      },
      {
        id: 3,
        hitCount: 1,
        callFrame: {
          ...makeV8CallFrame(`funcB`, `file:///project/dist/a.js`),
          lineNumber: 5,
        },
      },
    ],
    startTime: 0,
    endTime: 20,
    samples: [2, 3],
    timeDeltas: [10, 10],
  })

  const markdown = profileToMd(sectionedCpuProfile, {
    baseURL: null,
    sourceMaps: {
      'file:///project/dist/a.js': {
        version: 3,
        sections: [
          {
            offset: { line: 0, column: 0 },
            map: mapping({ mappings: `AAAA;!` }),
          },
          { offset: { line: 5, column: 0 }, map: mapping() },
        ],
      },
    },
  })

  expect(markdown).toContain(`/project/dist/a.js:1:1`)
  expect(markdown).toContain(`/project/src/original.ts:1:1`)
  expectLogs([
    ...DETECTION_LOGS,
    `info: source maps matched 1 of 1 generated files`,
    `warn: 1 section of the source map for file:///project/dist/a.js ignored because of invalid mappings: Invalid base64 digit: !`,
    `debug: file:///project/dist/a.js is mapped by the source map for file:///project/dist/a.js, which has no mapping for 1 position such as 1:1`,
  ])
})

describe(`diffs`, () => {
  /** A profile of same-named functions, one at each column of a generated line. */
  const bundledCpuProfile = (
    url: string,
    hits: [column: number, us: number][],
  ) =>
    JSON.stringify({
      nodes: [
        makeV8CpuProfileRoot(hits.map((_, index) => index + 2)),
        ...hits.map(([columnNumber, us], index) => ({
          id: index + 2,
          hitCount: us,
          callFrame: { ...makeV8CallFrame(`render`, url), columnNumber },
        })),
      ],
      startTime: 0,
      endTime: hits.reduce((sum, [, us]) => sum + us, 0),
    })

  test(`pair a function whose generated file was renamed`, () => {
    const md = diffProfiles(
      bundledCpuProfile(`file:///project/dist/app-abc.js`, [[0, 10_000]]),
      bundledCpuProfile(`file:///project/dist/app-def.js`, [[0, 12_000]]),
      {
        baseURL: null,
        sourceMaps: {
          'file:///project/dist/app-abc.js': mapping(),
          'file:///project/dist/app-def.js': mapping(),
        },
      },
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          Change: `+20.0%`,
          Delta: `+2.00ms`,
          '%': `100.0%`,
          Time: `10.0ms → 12.0ms`,
          Samples: `10,000 → 12,000`,
          Function: `render`,
          Location: `/project/src/original.ts:1:1`,
        },
      ],
    ])
  })

  test(`pass matchEntry the source-mapped location`, () => {
    const locations = new Set<string>()

    diffProfiles(
      bundledCpuProfile(`file:///project/dist/app-abc.js`, [[0, 10_000]]),
      bundledCpuProfile(`file:///project/dist/app-def.js`, [[0, 12_000]]),
      {
        baseURL: null,
        sourceMaps: {
          'file:///project/dist/app-abc.js': mapping(),
          'file:///project/dist/app-def.js': mapping(),
        },
        matchEntry: ({ location }) => {
          if (location?.type === `absolute`) {
            locations.add(location.url.href)
          }
          return undefined
        },
      },
    )

    expect([...locations]).toStrictEqual([`file:///project/src/original.ts`])
  })

  test(`pair same-named functions by their source-mapped positions`, () => {
    // The base maps columns 0 and 10 to lines 1 and 2, and the current swaps
    // them.
    const md = diffProfiles(
      bundledCpuProfile(`file:///project/dist/app-abc.js`, [
        [0, 10_000],
        [10, 20_000],
      ]),
      bundledCpuProfile(`file:///project/dist/app-def.js`, [
        [0, 25_000],
        [10, 10_000],
      ]),
      {
        baseURL: null,
        sourceMaps: {
          'file:///project/dist/app-abc.js': mapping({ mappings: `AAAA,UACA` }),
          'file:///project/dist/app-def.js': mapping({ mappings: `AACA,UADA` }),
        },
      },
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          Change: `+25.0%`,
          Delta: `+5.00ms`,
          '%': `66.7% → 71.4%`,
          Time: `20.0ms → 25.0ms`,
          Samples: `20,000 → 25,000`,
          Function: `render`,
          Location: `/project/src/original.ts:2:1`,
        },
      ],
    ])
  })

  test(`pair a function by its generated location when both builds share a file name`, () => {
    // The map is the current build's, so it maps the base's column wrongly.
    const url = `file:///project/dist/app.js`
    const md = diffProfiles(
      bundledCpuProfile(url, [[0, 10_000]]),
      bundledCpuProfile(url, [[10, 12_000]]),
      {
        baseURL: null,
        sourceMaps: {
          [url]: mapping({
            sources: [`/project/src/other.ts`, `/project/src/original.ts`],
            mappings: `AAAA,UCAA`,
          }),
        },
      },
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          Change: `+20.0%`,
          Delta: `+2.00ms`,
          '%': `100.0%`,
          Time: `10.0ms → 12.0ms`,
          Samples: `10,000 → 12,000`,
          Function: `render`,
          Location: `/project/src/other.ts:1:1 → /project/src/original.ts:1:1`,
        },
      ],
    ])
  })
})

test(`sourceMaps logs nothing without source maps`, () => {
  profileToMd(cpuProfile, { baseURL: null })

  expectLogs(DETECTION_LOGS)
})
