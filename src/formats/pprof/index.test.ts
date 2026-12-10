import { Profile, StringTable, ValueType } from 'pprof-format'
import { describe, expect, test } from 'vitest'
import { streamOf } from '../../helpers/testing.ts'
import {
  callTreeLines,
  selfSamplesTables,
  selfSizeTables,
  selfTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  callersTables,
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
import { pprofFormatSpec } from './index.ts'
import { makePprof } from './testing.ts'

describe(`parse and matches`, () => {
  test(`accepts a valid pprof`, () => {
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    expect(pprofFormatSpec.matches(data)).toBe(true)
  })

  test.each([
    // `time_nanos` (field 9, varint) set to 1.
    { field: `time_nanos`, fieldBytes: [0x48, 0x01] },
    // Empty `period_type` (field 11, length-delimited).
    { field: `period_type`, fieldBytes: [0x5a, 0x00] },
  ])(
    `accepts a pprof leading with $field instead of sample_type`,
    ({ fieldBytes }) => {
      // Encoders may emit fields in any order. Go's runtime/pprof leads with
      // `time_nanos` or `period_type` rather than `sample_type`.
      const data = makePprof({
        functions: [
          { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
        ],
        locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
        samples: [{ locationIds: [1], values: [100_000] }],
      })
      const reordered = new Uint8Array([...fieldBytes, ...data])

      expect(pprofFormatSpec.matches(reordered)).toBe(true)
    },
  )

  test(`rejects empty data`, () => {
    expect(pprofFormatSpec.matches(new Uint8Array())).toBe(false)
  })

  test(`rejects data not leading with a Profile field tag`, () => {
    expect(pprofFormatSpec.matches(new Uint8Array([0xff, 0xfe, 0xfd]))).toBe(
      false,
    )
  })

  test(`rejects invalid binary data`, () => {
    expect(() =>
      pprofFormatSpec.parse(
        new Uint8Array([0xff, 0xfe, 0xfd]),
        noopRecordTally,
      ),
    ).toThrow(FormatParseError)
  })

  test(`rejects non-pprof binary as invalid protobuf encoding`, () => {
    const bytes = new TextEncoder().encode(
      JSON.stringify({ nodes: [], timeDeltas: [] }),
    )

    expect(() => pprofFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `invalid protobuf encoding`,
    )
  })

  test(`rejects a profile cut off inside a field`, () => {
    const bytes = makePprof({
      functions: [{ id: 1, name: `funcA` }],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    expect(() =>
      pprofFormatSpec.parse(bytes.subarray(0, -3), noopRecordTally),
    ).toThrow(`truncated protobuf encoding`)
  })

  test(`rejects a string index past the end of the string table`, () => {
    const bytes = new Profile({
      stringTable: new StringTable(),
      sampleType: [new ValueType({ type: 99n, unit: 0n })],
    }).encode()

    expect(() => pprofFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `string index is past the end of the string table, got: 99`,
    )
  })

  test(`skips a sample with fewer values than sample types, with a warning`, () => {
    const makeBytes = (
      samples: { locationIds: number[]; values: number[] }[],
    ) =>
      makePprof({
        functions: [{ id: 1, name: `funcA` }],
        locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
        samples,
      })
    const sample = { locationIds: [1], values: [100_000] }

    const md = convertBytesToMd(
      pprofFormatSpec,
      makeBytes([sample, { locationIds: [1], values: [] }]),
      normalizeProfileToMdOptions(),
    )

    expect(md).toBe(
      convertBytesToMd(
        pprofFormatSpec,
        makeBytes([sample]),
        normalizeProfileToMdOptions(),
      ),
    )
    const originLogs = [
      `debug: origin candidates, in priority order: node-pprof, pprof-rs, go, pprof-jl, rbspy, gperftools`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
    ]
    expectLogs([
      ...originLogs,
      `warn: skipped 1 sample with fewer values than the profile has sample types`,
      ...originLogs,
    ])
  })

  test(`rejects a profile whose every sample has fewer values than sample types`, () => {
    const bytes = makePprof({
      functions: [{ id: 1, name: `funcA` }],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [] }],
    })

    expect(() =>
      convertBytesToMd(pprofFormatSpec, bytes, normalizeProfileToMdOptions()),
    ).toThrow(
      `no usable records because the parser skipped 1 sample with fewer values than the profile has sample types`,
    )
  })
})

describe(`convert`, () => {
  test(`basic two-function call stack`, () => {
    // `funcA` calls `funcB`. Both samples hit `funcB`'s body.
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
        { id: 2, name: `funcB`, filename: `/project/src/b.ts`, startLine: 1 },
      ],
      locations: [
        { id: 1, lines: [{ functionId: 1, line: 5 }] },
        { id: 2, lines: [{ functionId: 2, line: 10 }] },
      ],
      samples: [
        { locationIds: [2, 1], values: [100_000] },
        { locationIds: [2, 1], values: [100_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.2ms`,
          Samples: `2`,
          Function: `funcB`,
          Location: `./src/b.ts:1`,
        },
      ],
    ])
    expect(linesTables(md, `funcB`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.2ms`,
          Samples: `2`,
          Location: `./src/b.ts:10`,
        },
      ],
    ])
    expect(callersTables(md, `funcB`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.2ms`,
          Samples: `2`,
          Caller: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test.each([
    { type: `samples`, summary: `Collected 3 samples.` },
    { type: `events`, summary: `Collected 3 samples.` },
    { type: `objects`, summary: `Recorded 3 objects.` },
    { type: `alloc_objects`, summary: `Recorded 3 objects.` },
    { type: `inuse_objects`, summary: `Recorded 3 objects.` },
    { type: `allocs`, summary: `Recorded 3 allocations.` },
    { type: `contentions`, summary: `Recorded 3 contentions.` },
    { type: `goroutine`, summary: `Recorded 3 goroutines.` },
    { type: `goroutineleak`, summary: `Recorded 3 leaked goroutines.` },
    { type: `threadcreate`, summary: `Recorded 3 thread creations.` },
    // An origin names its own count types, so an unknown one counts bare units
    // under that name.
    { type: `widgets`, summary: `Recorded 3 counts.` },
  ])(`names what a $type count counts`, ({ type, summary }) => {
    const data = makePprof({
      valueTypes: [{ type, unit: `count` }],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [3] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([summary])
  })

  test(`splits each count and the metrics it was counted over into a profile`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `alloc_objects`, unit: `count` },
        { type: `alloc_space`, unit: `bytes` },
        { type: `inuse_objects`, unit: `count` },
        { type: `inuse_space`, unit: `bytes` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [8, 4096, 2, 512] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 4\u{A0}KiB over 8 objects (512\u{A0}B per object).`,
      `Retained 512\u{A0}B over 2 objects (256\u{A0}B per object).`,
    ])
    expect(selfSizeTables(md, `Allocated heap profile`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `4 KiB`,
          Objects: `8`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
    expect(selfSizeTables(md, `Retained heap profile`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `512 B`,
          Objects: `2`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test(`heads metrics sharing a column noun and a verb by their titles`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `samples`, unit: `count` },
        { type: `cpu`, unit: `nanoseconds` },
        { type: `wall`, unit: `nanoseconds` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [1, 2_000_000, 3_000_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Ours`,
          '%': `100.0%`,
          CPU: `2.0ms`,
          'Wall time': `3.0ms`,
          Samples: `1`,
        },
      ],
    ])
  })

  test(`omits a line from a metric's Lines breakdown when the metric has no value there`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `samples`, unit: `count` },
        { type: `cpu`, unit: `nanoseconds` },
        { type: `wall`, unit: `nanoseconds` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [
        { id: 1, lines: [{ functionId: 1, line: 5 }] },
        { id: 2, lines: [{ functionId: 1, line: 6 }] },
      ],
      samples: [
        { locationIds: [1], values: [1, 2_000_000, 3_000_000] },
        { locationIds: [2], values: [1, 0, 1_000_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(linesTables(md, `funcA`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `1`,
          Location: `./src/a.ts:5`,
        },
      ],
    ])
  })

  test(`splits a count the prefixes pair with no metric into a profile of its own`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `samples`, unit: `count` },
        { type: `objects`, unit: `count` },
        { type: `space`, unit: `bytes` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [3, 8, 4096] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    // Which count the size was measured over is unknown, so it states no rate.
    expect(summaryLines(md)).toStrictEqual([
      `Collected 3 samples.`,
      `Recorded 8 objects.`,
      `Recorded 4\u{A0}KiB.`,
    ])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `3`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
    expect(selfSizeTables(md, `Heap profile`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `4 KiB`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test(`reports every count as a metric when a prefix groups several`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `alloc_objects`, unit: `count` },
        { type: `alloc_allocs`, unit: `count` },
        { type: `alloc_space`, unit: `bytes` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [8, 3, 4096] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    // Which count each was measured over is unknown, so neither counts records.
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 8 counts, recorded 3 counts, and allocated 4\u{A0}KiB.`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Ours`,
          '%': `100.0%`,
          Alloc_objects: `8`,
          Alloc_allocs: `3`,
          Size: `4 KiB`,
        },
      ],
    ])
  })

  test(`counts records with a recognized count beside an unrecognized one`, () => {
    // `perf_data_converter` writes a hardware event's total beside its sample
    // count.
    const data = makePprof({
      valueTypes: [
        { type: `sample`, unit: `count` },
        { type: `cycles`, unit: `count` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [3, 900_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Recorded 900,000 counts over 3 samples (300,000 counts per sample).`,
    ])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Cycles: `900,000`, Samples: `3` }],
    ])
  })

  test(`keeps a record the count counted none of but a metric measured`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `samples`, unit: `count` },
        { type: `cpu`, unit: `nanoseconds` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [0, 5_000_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 5.0ms over 1 sample (5.0ms per sample).`,
    ])
  })

  test(`drops a record the count counted none of and no metric measured`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `inuse_objects`, unit: `count` },
        { type: `inuse_space`, unit: `bytes` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
        { id: 2, name: `funcB`, filename: `/project/src/b.ts`, startLine: 1 },
      ],
      locations: [
        { id: 1, lines: [{ functionId: 1, line: 5 }] },
        { id: 2, lines: [{ functionId: 2, line: 5 }] },
      ],
      samples: [
        { locationIds: [1], values: [2, 512] },
        { locationIds: [2], values: [0, 0] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Retained 512\u{A0}B over 2 objects (256\u{A0}B per object).`,
    ])
    expect(selfSizeTables(md, `Retained heap profile`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `512 B`,
          Objects: `2`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test(`names an unrecognized count after its sample type`, () => {
    const data = makePprof({
      valueTypes: [{ type: `widgets`, unit: `count` }],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [3] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(profileTitles(md)).toStrictEqual([`Widgets profile`])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Widgets: `3` }],
    ])
  })

  test(`a buffered stream converts like the bytes`, async () => {
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
        { id: 2, name: `funcB`, filename: `/project/src/b.ts`, startLine: 1 },
      ],
      locations: [
        { id: 1, lines: [{ functionId: 1, line: 5 }] },
        { id: 2, lines: [{ functionId: 2, line: 10 }] },
      ],
      samples: [
        { locationIds: [2, 1], values: [100_000] },
        { locationIds: [2, 1], values: [100_000] },
      ],
    })
    const options = normalizeProfileToMdOptions({ baseURL: `/project` })

    const md = await convertToMdAsync(pprofFormatSpec, streamOf(data), options)

    expect(md).toBe(convertBytesToMd(pprofFormatSpec, data, options))
  })

  test(`uses systemName when function name is empty`, () => {
    const data = makePprof({
      functions: [
        {
          id: 1,
          name: ``,
          systemName: `_ZN7myClass6methodEv`,
          filename: `/project/src/a.ts`,
          startLine: 1,
        },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Function)),
    ).toStrictEqual([[`_ZN7myClass6methodEv`]])
  })

  test(`sums a negative value and takes shares of the values' magnitudes`, () => {
    const md = convertBytesToMd(
      pprofFormatSpec,
      makePprof({
        functions: [
          { id: 1, name: `main`, filename: `/a.go`, startLine: 1 },
          { id: 2, name: `grow`, filename: `/a.go`, startLine: 10 },
          { id: 3, name: `shrink`, filename: `/a.go`, startLine: 20 },
        ],
        locations: [
          { id: 1, lines: [{ functionId: 1, line: 2 }] },
          { id: 2, lines: [{ functionId: 2, line: 11 }] },
          { id: 3, lines: [{ functionId: 3, line: 21 }] },
        ],
        samples: [
          { locationIds: [2, 1], values: [10_000_000] },
          { locationIds: [3, 1], values: [-40_000_000] },
        ],
      }),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took -30.0ms over 2 samples (-15.0ms per sample).`,
    ])
    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── -30.0ms (-60.0%) main at /a.go:1`,
        `    ├── -40.0ms (-80.0%) shrink at 20`,
        `    └── 10.0ms (20.0%) grow at 10`,
      ],
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `-80.0%`,
          Time: `-40.0ms`,
          Samples: `1`,
          Function: `shrink`,
          Location: `/a.go:20`,
        },
        {
          '%': `20.0%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `grow`,
          Location: `/a.go:10`,
        },
      ],
    ])
  })

  test(`shows the category of a function whose counts cancel`, () => {
    const md = convertBytesToMd(
      pprofFormatSpec,
      makePprof({
        valueTypes: [
          { type: `inuse_objects`, unit: `count` },
          { type: `inuse_space`, unit: `bytes` },
        ],
        functions: [{ id: 1, name: `leaf`, filename: `/a.go`, startLine: 1 }],
        locations: [{ id: 1, lines: [{ functionId: 1, line: 2 }] }],
        samples: [
          { locationIds: [1], values: [10, 10_240] },
          { locationIds: [1], values: [-10, -4096] },
        ],
      }),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `42.9%`, Size: `6 KiB`, Objects: `0` }],
    ])
  })

  test(`counts a sample with no locations as having no call stack`, () => {
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [
        { locationIds: [1], values: [100_000] },
        { locationIds: [], values: [50_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
        {
          '%': `33.3%`,
          Time: `50.0µs`,
          Samples: `1`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`omits line number when startLine is 0`, () => {
    // Functions with `startLine = 0` have no known definition line.
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 0 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    // Function definition location has no line, but execution lines from
    // samples still do.
    expect(
      selfTimeTables(md).map(table => table.map(row => row.Location)),
    ).toStrictEqual([[`./src/a.ts`]])
    expect(
      linesTables(md, `funcA`).map(table => table.map(row => row.Location)),
    ).toStrictEqual([[`./src/a.ts:5`]])
  })

  test(`omits a negative line`, () => {
    // PProf.jl writes `-1` for a frame Julia reports no line for, which decodes
    // as the unsigned 64-bit value.
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.jl`, startLine: -1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: -1 }] }],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(
      selfTimeTables(md).map(table => table.map(row => row.Location)),
    ).toStrictEqual([[`./src/a.jl`]])
    expect(linesTables(md, `funcA`)).toStrictEqual([])
  })

  test(`handles inlined calls`, () => {
    // A location with two lines means `funcB` is inlined into `funcA`'s frame.
    // The first line (`funcB` at line 12) is the callee. `funcA` is its caller.
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 5 },
        { id: 2, name: `funcB`, filename: `/project/src/b.ts`, startLine: 10 },
      ],
      locations: [
        {
          id: 1,
          lines: [
            { functionId: 2, line: 12 }, // `funcB` (callee, inlined)
            { functionId: 1, line: 7 }, // `funcA` (caller)
          ],
        },
      ],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcB`,
          Location: `./src/b.ts:10`,
        },
      ],
    ])
    expect(callersTables(md, `funcB`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Caller: `funcA`,
          Location: `./src/a.ts:5`,
        },
      ],
    ])
  })

  test(`excludes count unit value types`, () => {
    // Profiles often pair a time metric with a `count` metric (e.g.
    // `wall_time/nanoseconds` alongside `samples/count`).
    const data = makePprof({
      valueTypes: [
        { type: `wall`, unit: `nanoseconds` },
        { type: `samples`, unit: `count` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [100_000, 1] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test(`uses the count value type as the sample count`, () => {
    // Pprof merges identical stacks into one record whose count value states
    // how many sampled occurrences it aggregates.
    const data = makePprof({
      valueTypes: [
        { type: `samples`, unit: `count` },
        { type: `cpu`, unit: `nanoseconds` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [{ locationIds: [1], values: [5, 50_000_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 50.0ms over 5 samples (10.0ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `50.0ms`,
          Samples: `5`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
  })

  test(`resolves uint64 IDs that collide when narrowed to a Number`, () => {
    // Pprof IDs are arbitrary uint64s. These two function and location IDs
    // differ only in the lowest bit and both narrow to the same `Number`, so
    // resolving them numerically would collapse the two functions into one.
    const data = makePprof({
      functions: [
        {
          id: 2n ** 53n,
          name: `funcA`,
          filename: `/project/src/a.ts`,
          startLine: 1,
        },
        {
          id: 2n ** 53n + 1n,
          name: `funcB`,
          filename: `/project/src/b.ts`,
          startLine: 1,
        },
      ],
      locations: [
        { id: 2n ** 53n, lines: [{ functionId: 2n ** 53n, line: 5 }] },
        {
          id: 2n ** 53n + 1n,
          lines: [{ functionId: 2n ** 53n + 1n, line: 10 }],
        },
      ],
      samples: [
        { locationIds: [2n ** 53n], values: [100_000] },
        { locationIds: [2n ** 53n + 1n], values: [100_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcB`,
          Location: `./src/b.ts:1`,
        },
      ],
    ])
  })

  test(`drops location lines referencing absent functions, with a warning`, () => {
    // The first inlined line references a function missing from the table
    // (e.g. an unsymbolized frame).
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 5 },
      ],
      locations: [
        {
          id: 1,
          lines: [
            { functionId: 99, line: 12 }, // Absent function (dropped)
            { functionId: 1, line: 7 }, // FuncA (kept)
          ],
        },
      ],
      samples: [{ locationIds: [1], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcA`,
          Location: `./src/a.ts:5`,
        },
      ],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: node-pprof, pprof-rs, go, pprof-jl, rbspy, gperftools`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 location line referencing a missing function`,
    ])
  })

  test(`names a location referencing an absent mapping by its address, with a warning`, () => {
    const data = makePprof({
      functions: [],
      locations: [
        { id: 1, mappingId: 99, address: 0x10_12_34, lines: [] },
        { id: 2, address: 0x20_12_34, lines: [] },
      ],
      samples: [
        { locationIds: [1], values: [100_000] },
        { locationIds: [2], values: [100_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `0x101234`,
          Location: `<unknown>`,
        },
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `0x201234`,
          Location: `<unknown>`,
        },
      ],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: node-pprof, pprof-rs, go, pprof-jl, rbspy, gperftools`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 location referencing a missing mapping`,
    ])
  })

  test(`names an unsymbolized location by its offset into the mapped file`, () => {
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      mappings: [
        {
          id: 1,
          memoryStart: 0x7f_00_00,
          fileOffset: 0x10_00,
          filename: `/usr/lib/libc.so.6`,
        },
      ],
      locations: [
        { id: 1, mappingId: 1, address: 0x7f_12_34, lines: [] },
        { id: 2, lines: [{ functionId: 1, line: 5 }] },
      ],
      samples: [{ locationIds: [1, 2], values: [100_000] }],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    // 0x7f1234 is 0x1234 past the mapping's start, which maps file offset
    // 0x1000.
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `0x2234`,
          Location: `/usr/lib/libc.so.6`,
        },
      ],
    ])
  })

  test(`names an unsymbolized location in an anonymous mapping by its address`, () => {
    // Both addresses are 0x1234 past their mapping's start.
    const data = makePprof({
      functions: [],
      mappings: [
        { id: 1, memoryStart: 0x10_00_00, filename: `` },
        { id: 2, memoryStart: 0x20_00_00, filename: `` },
      ],
      locations: [
        { id: 1, mappingId: 1, address: 0x10_12_34, lines: [] },
        { id: 2, mappingId: 2, address: 0x20_12_34, lines: [] },
      ],
      samples: [
        { locationIds: [1], values: [100_000] },
        { locationIds: [2], values: [100_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `0x101234`,
          Location: `<unknown>`,
        },
        {
          '%': `50.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `0x201234`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`skips a sample referencing an absent location, with a warning`, () => {
    // The first sample references a location missing from the table alongside
    // a valid one.
    const data = makePprof({
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [
        { locationIds: [99, 1], values: [100_000] },
        { locationIds: [1], values: [100_000] },
      ],
    })

    const md = convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `funcA`,
          Location: `./src/a.ts:1`,
        },
      ],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: node-pprof, pprof-rs, go, pprof-jl, rbspy, gperftools`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 sample referencing a missing location`,
    ])
  })

  test(`warns once for a skipped sample read by several profiles`, () => {
    const data = makePprof({
      valueTypes: [
        { type: `alloc_objects`, unit: `count` },
        { type: `alloc_space`, unit: `bytes` },
        { type: `inuse_objects`, unit: `count` },
        { type: `inuse_space`, unit: `bytes` },
      ],
      functions: [
        { id: 1, name: `funcA`, filename: `/project/src/a.ts`, startLine: 1 },
      ],
      locations: [{ id: 1, lines: [{ functionId: 1, line: 5 }] }],
      samples: [
        { locationIds: [99], values: [1, 512, 1, 512] },
        { locationIds: [1], values: [1, 512, 1, 512] },
      ],
    })

    convertBytesToMd(
      pprofFormatSpec,
      data,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expectLogs([
      `debug: origin candidates, in priority order: node-pprof, pprof-rs, go, pprof-jl, rbspy, gperftools`,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 sample referencing a missing location`,
    ])
  })
})
