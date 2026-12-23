import { describe, expect, test } from 'vitest'
import { concatUint8Arrays, streamOf } from '../../helpers/bytes.ts'
import { chunk } from '../../helpers/testing.ts'
import {
  callStackTables,
  callTreeLines,
  selfSampledObjectsTables,
  selfSamplesTables,
  selfSizeTables,
  selfTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  callersTables,
  categoryTables,
  expectWarnings,
  linesTables,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { convertBytesToMd, convertToMdAsync } from '../testing.ts'
import { jfrFormatSpec } from './index.ts'
import { makeJfr } from './testing.ts'
import type { JfrTestInput } from './testing.ts'

const options = normalizeProfileToMdOptions({ baseURL: `/project` })

describe(`parse and matches`, () => {
  test(`accepts a synthetic recording with events`, () => {
    const bytes = makeJfr({
      methods: [{ name: `funcA`, className: `com.example.A` }],
      stackTraces: [{ frames: [{ method: 0, line: 5 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })

    expect(jfrFormatSpec.matches(bytes)).toBe(true)
  })

  test(`accepts a recording with the magic but no supported events`, () => {
    const bytes = makeJfr({ methods: [], stackTraces: [], events: [] })

    expect(jfrFormatSpec.matches(bytes)).toBe(true)
  })

  test(`rejects empty data without throwing`, () => {
    expect(jfrFormatSpec.matches(new Uint8Array())).toBe(false)
  })

  test(`rejects non-JFR binary data without throwing`, () => {
    expect(jfrFormatSpec.matches(new Uint8Array([0xff, 0xfe, 0xfd]))).toBe(
      false,
    )
  })
})

describe(`convert`, () => {
  test(`CPU samples are ranked purely by sample count`, () => {
    // CPU samples carry no value, so the profile has no metric column.
    const bytes = makeJfr({
      methods: [
        { name: `funcB`, className: `com.example.B` },
        { name: `funcA`, className: `com.example.A` },
      ],
      stackTraces: [
        {
          frames: [
            { method: 0, line: 10 },
            { method: 1, line: 5 },
          ],
        },
      ],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `2`,
          Function: `funcB`,
          Location: `com.example.B`,
        },
      ],
    ])
    expect(linesTables(md, `funcB`)).toStrictEqual([
      [{ '%': `100.0%`, Samples: `2`, Location: `com.example.B:10` }],
    ])
    expect(callersTables(md, `funcB`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `2`,
          Caller: `funcA`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test.each([
    {
      nativeMemoryInterval: 0,
      noun: `allocations`,
      summary: `Allocated 4\u{A0}KiB over 1 allocation (4\u{A0}KiB per allocation).`,
    },
    {
      nativeMemoryInterval: 1,
      noun: `allocations`,
      summary: `Allocated 4\u{A0}KiB over 1 allocation (4\u{A0}KiB per allocation).`,
    },
    {
      nativeMemoryInterval: 262_144,
      noun: `sampled allocations`,
      summary: `Allocated 4\u{A0}KiB over 1 sampled allocation (4\u{A0}KiB per sampled allocation).`,
    },
    {
      nativeMemoryInterval: undefined,
      noun: `sampled allocations`,
      summary: `Allocated 4\u{A0}KiB over 1 sampled allocation (4\u{A0}KiB per sampled allocation).`,
    },
  ])(
    `native memory counts $noun at an interval of $nativeMemoryInterval`,
    ({ nativeMemoryInterval, summary }) => {
      const bytes = makeJfr({
        methods: [{ name: `malloc`, className: `libc.so` }],
        stackTraces: [{ frames: [{ method: 0 }] }],
        events: [{ type: `nativemem`, stack: 0, value: 4096 }],
        ...(nativeMemoryInterval === undefined ? {} : { nativeMemoryInterval }),
      })

      const md = convertBytesToMd(jfrFormatSpec, bytes, options)

      expect(summaryLines(md)).toStrictEqual([summary])
    },
  )

  test(`a chunk without settings keeps the interval an earlier chunk states`, () => {
    const recording = {
      methods: [{ name: `malloc`, className: `libc.so` }],
      stackTraces: [{ frames: [{ method: 0 }] }],
      events: [{ type: `nativemem` as const, stack: 0, value: 4096 }],
    }

    const md = convertBytesToMd(
      jfrFormatSpec,
      Uint8Array.from([
        ...makeJfr({ ...recording, nativeMemoryInterval: 0 }),
        ...makeJfr(recording),
      ]),
      options,
    )

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 8\u{A0}KiB over 2 allocations (4\u{A0}KiB per allocation).`,
    ])
  })

  test(`each kind of event becomes its own call stack profile, measured and counted in its own units`, () => {
    const bytes = makeJfr({
      methods: [{ name: `run`, className: `com.example.A` }],
      stackTraces: [{ frames: [{ method: 0, line: 3 }] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `alloc`, stack: 0, value: 1024 },
        { type: `liveobject`, stack: 0, value: 512 },
        { type: `nativemem`, stack: 0, value: 256 },
        { type: `lock`, stack: 0, value: 3_000_000 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([
      `Sampling profile`,
      `Allocated heap profile`,
      `Retained heap profile`,
      `Allocated native memory profile`,
      `Lock contention profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Collected 1 sample.`,
      `Allocated 1\u{A0}KiB over 1 sample (1\u{A0}KiB per sample).`,
      `Retained 512\u{A0}B over 1 sampled object (512\u{A0}B per sampled object).`,
      `Allocated 256\u{A0}B over 1 sampled allocation (256\u{A0}B per sampled allocation).`,
      `Blocked 3.0ms over 1 contention (3.0ms per contention).`,
    ])
  })

  test.each([
    { scenario: `consecutive chunks`, secondStart: 12, duration: `3.50s` },
    { scenario: `overlapping chunks`, secondStart: 11, duration: `2.50s` },
    { scenario: `a chunk within another`, secondStart: 10, duration: `2.00s` },
    {
      scenario: `chunks with a gap between`,
      secondStart: 20,
      duration: `3.50s`,
    },
    { scenario: `chunks out of order`, secondStart: 5, duration: `3.50s` },
  ])(
    `states the time $scenario cover on each kind's profile`,
    ({ secondStart, duration }) => {
      const recording = {
        methods: [{ name: `run`, className: `com.example.A` }],
        stackTraces: [{ frames: [{ method: 0 }] }],
        events: [
          { type: `cpu` as const, stack: 0 },
          { type: `alloc` as const, stack: 0, value: 1024 },
        ],
      }

      const md = convertBytesToMd(
        jfrFormatSpec,
        concatUint8Arrays([
          makeJfr({
            ...recording,
            startNanos: 10_000_000_000,
            durationNanos: 2_000_000_000,
          }),
          makeJfr({
            ...recording,
            startNanos: secondStart * 1_000_000_000,
            durationNanos: 1_500_000_000,
          }),
        ]),
        options,
      )

      expect(summaryLines(md)).toStrictEqual([
        `Collected 2 samples in a ${duration} recording.`,
        `Allocated 2\u{A0}KiB over 2 samples (1\u{A0}KiB per sample) in a ${duration} recording.`,
      ])
    },
  )

  test(`live-object samples are measured by retained bytes`, () => {
    const bytes = makeJfr({
      methods: [
        { name: `allocate`, className: `com.example.A` },
        { name: `run`, className: `com.example.A` },
      ],
      stackTraces: [
        {
          frames: [
            { method: 0, line: 7 },
            { method: 1, line: 3 },
          ],
        },
      ],
      events: [
        { type: `live`, stack: 0, value: 2048 },
        { type: `liveobject`, stack: 0, value: 1024 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Retained heap profile`])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `3 KiB`,
          'Sampled objects': `2`,
          Function: `allocate`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test(`live-object samples without a size rank by object count`, () => {
    // `jdk.OldObjectSample` gained `objectSize` in JDK 21. An older recording
    // records which objects were live but not their sizes, so its profile has
    // no size column instead of a byte per object.
    const bytes = makeJfr({
      methods: [
        { name: `allocate`, className: `com.example.A` },
        { name: `run`, className: `com.example.A` },
      ],
      stackTraces: [
        {
          frames: [
            { method: 0, line: 7 },
            { method: 1, line: 3 },
          ],
        },
        { frames: [{ method: 1, line: 3 }] },
      ],
      events: [
        { type: `live`, stack: 0 },
        { type: `live`, stack: 0 },
        { type: `live`, stack: 1 },
      ],
      eventTypesWithoutValueField: [`live`],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Sampled object profile`])
    expect(summaryLines(md)).toStrictEqual([`Recorded 3 sampled objects.`])
    expect(selfSampledObjectsTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          'Sampled objects': `2`,
          Function: `allocate`,
          Location: `com.example.A`,
        },
        {
          '%': `33.3%`,
          'Sampled objects': `1`,
          Function: `run`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test(`counts events with an empty or null call stack as having none`, () => {
    const emptyStack = 1
    const nullStack = -1
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }, { frames: [] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: emptyStack },
        { type: `cpu`, stack: nullStack },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
        { '%': `33.3%`, Samples: `1`, Function: `a`, Location: `C` },
      ],
    ])
  })

  test(`counts every sample an async-profiler wall-clock event coalesces`, () => {
    // `profiler.WallClockSample` batches samples into one event via its
    // `samples` field.
    const bytes = makeJfr({
      methods: [{ name: `work`, className: `com.example.W` }],
      stackTraces: [{ frames: [{ method: 0, line: 4 }] }],
      events: [
        { type: `wallclock`, stack: 0, samples: 3 },
        { type: `wallclock`, stack: 0, samples: 1 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Wall clock sample profile`])
    expect(summaryLines(md)).toStrictEqual([`Collected 4 samples.`])
  })

  test(`keeps native method samples and thread parks out of the CPU and lock contention profiles`, () => {
    const bytes = makeJfr({
      methods: [{ name: `work`, className: `com.example.W` }],
      stackTraces: [{ frames: [{ method: 0, line: 4 }] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `native-method`, stack: 0 },
        { type: `lock`, stack: 0, value: 5_000_000 },
        { type: `park`, stack: 0, value: 7_000_000 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([
      `Sampling profile`,
      `Native method sample profile`,
      `Lock contention profile`,
      `Thread park profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Collected 1 sample.`,
      `Collected 1 sample.`,
      `Blocked 5.0ms over 1 contention (5.0ms per contention).`,
      `Parked 7.0ms over 1 park (7.0ms per park).`,
    ])
  })

  test(`async-profiler native lock samples are measured by blocked time`, () => {
    const bytes = makeJfr({
      methods: [{ name: `park`, className: `com.example.L` }],
      stackTraces: [{ frames: [{ method: 0, line: 8 }] }],
      // 5,000,000 nanoseconds == 5 milliseconds.
      events: [{ type: `nativelock`, stack: 0, value: 5_000_000 }],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Lock contention profile`])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `5.0ms`,
          Contentions: `1`,
          Function: `park`,
          Location: `com.example.L`,
        },
      ],
    ])
  })

  test(`a class of a JDK module is standard library, whatever its package`, () => {
    const bytes = makeJfr({
      methods: [
        {
          name: `startElement`,
          className: `org/xml/sax/helpers/XMLFilterImpl`,
          module: `java.xml`,
        },
        { name: `startElement`, className: `org/example/Handler` },
      ],
      stackTraces: [
        { frames: [{ method: 0, line: 5 }] },
        { frames: [{ method: 1, line: 7 }] },
      ],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 1 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Standard library`, '%': `75.0%`, Samples: `3` },
        { Category: `Ours`, '%': `25.0%`, Samples: `1` },
      ],
    ])
  })

  test(`a method of no class has no location`, () => {
    // Async-profiler writes runtime stubs this way.
    const bytes = makeJfr({
      methods: [{ name: `I2C/C2I adapters(0xbb)`, className: `` }],
      stackTraces: [{ frames: [{ method: 0 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `I2C/C2I adapters(0xbb)`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`overloads stay separate and show their parameter types`, () => {
    const bytes = makeJfr({
      methods: [
        {
          name: `add`,
          className: `com.example.MyList`,
          descriptor: `(Ljava/lang/Object;)Z`,
        },
        {
          name: `add`,
          className: `com.example.MyList`,
          descriptor: `(Ljava/lang/Object;[Ljava/lang/Object;I)V`,
        },
      ],
      stackTraces: [
        { frames: [{ method: 0, line: 1 }] },
        { frames: [{ method: 1, line: 2 }] },
      ],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 1 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Samples: `2`,
          Function: `add(Object)`,
          Location: `com.example.MyList`,
        },
        {
          '%': `33.3%`,
          Samples: `1`,
          Function: `add(Object, Object[], int)`,
          Location: `com.example.MyList`,
        },
      ],
    ])
  })

  const STACK_TRACE_LAYOUTS = [
    { layout: `the flat frame reader`, unrecognizedFrameLayout: false },
    { layout: `the generic field reader`, unrecognizedFrameLayout: true },
  ]

  test.each(STACK_TRACE_LAYOUTS)(
    `draws the stack traces the recorder truncated apart, read by $layout`,
    ({ unrecognizedFrameLayout }) => {
      const bytes = makeJfr({
        methods: [
          { name: `leaf`, className: `com.example.A` },
          { name: `main`, className: `com.example.A` },
        ],
        stackTraces: [
          { frames: [{ method: 0 }, { method: 1 }] },
          { frames: [{ method: 0 }], truncated: true },
        ],
        events: [
          { type: `cpu`, stack: 0 },
          { type: `cpu`, stack: 0 },
          { type: `cpu`, stack: 1 },
        ],
        unrecognizedFrameLayout,
      })

      const md = convertBytesToMd(jfrFormatSpec, bytes, options)

      expect(callTreeLines(md)).toStrictEqual([
        [
          `├── 2 samples (66.7%) main at com.example.A`,
          `│   └── 2 samples (66.7%, self 100.0% globally) leaf`,
          `└── 1 sample (33.3%) truncated`,
          `    └── 1 sample (33.3%) leaf at com.example.A`,
        ],
      ])
    },
  )

  test.each(STACK_TRACE_LAYOUTS)(
    `reads stack traces without a truncated field as complete, read by $layout`,
    ({ unrecognizedFrameLayout }) => {
      const bytes = makeJfr({
        methods: [
          { name: `leaf`, className: `com.example.A` },
          { name: `main`, className: `com.example.A` },
        ],
        stackTraces: [{ frames: [{ method: 0 }, { method: 1 }] }],
        events: [{ type: `cpu`, stack: 0 }],
        unrecognizedFrameLayout,
        untruncatableStackTraces: true,
      })

      const md = convertBytesToMd(jfrFormatSpec, bytes, options)

      expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
      expect(callStackTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Samples: `1`,
            'Call stack': `leaf (com.example.A) ← main`,
          },
        ],
      ])
    },
  )

  test(`a leaf frame without a line does not borrow a caller's line`, () => {
    // `funcB` has no line, like a native frame.
    const bytes = makeJfr({
      methods: [
        { name: `funcB`, className: `com.example.B` },
        { name: `funcA`, className: `com.example.A` },
      ],
      stackTraces: [{ frames: [{ method: 0 }, { method: 1, line: 5 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(linesTables(md, `funcB`)).toStrictEqual([])
  })

  test(`keeps the chunks before one a killed JVM left cut off, with a warning`, async () => {
    const recording = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })
    const bytes = concatUint8Arrays([recording, recording.subarray(0, -5)])

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    await expect(
      convertToMdAsync(jfrFormatSpec, streamOf(bytes), options),
    ).resolves.toBe(md)
    const warning = `warn: skipped 1 chunk cut off by the end of the input`
    expectWarnings([warning, warning])
  })

  test(`rejects a recording whose only chunk is cut off`, async () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    }).subarray(0, -5)

    const message = `no usable records because the parser skipped 1 chunk cut off by the end of the input`
    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      message,
    )
    await expect(
      convertToMdAsync(jfrFormatSpec, streamOf(bytes), options),
    ).rejects.toThrow(message)
  })
})

describe(`allocation event families`, () => {
  test(`the sampled allocation event supersedes the TLAB events`, () => {
    const bytes = makeJfr({
      methods: [{ name: `allocate`, className: `com.example.A` }],
      stackTraces: [{ frames: [{ method: 0, line: 7 }] }],
      events: [
        { type: `alloc`, stack: 0, value: 1024 },
        { type: `alloc-tlab`, stack: 0, value: 9999 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `1 KiB`,
          Samples: `1`,
          Function: `allocate`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test(`TLAB events are valued at the refill they stand for`, () => {
    // Sites allocating small objects rank alongside sites allocating large
    // ones at the same refill rate.
    const bytes = makeJfr({
      methods: [
        { name: `allocateSmall`, className: `com.example.A` },
        { name: `allocateLarge`, className: `com.example.A` },
      ],
      stackTraces: [
        { frames: [{ method: 0, line: 7 }] },
        { frames: [{ method: 1, line: 9 }] },
      ],
      events: [
        { type: `alloc-tlab`, stack: 0, value: 524_288, objectSize: 32 },
        { type: `alloc-tlab`, stack: 1, value: 524_288, objectSize: 4096 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Size: `512 KiB`,
          Samples: `1`,
          Function: `allocateLarge`,
          Location: `com.example.A`,
        },
        {
          '%': `50.0%`,
          Size: `512 KiB`,
          Samples: `1`,
          Function: `allocateSmall`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test(`TLAB events are used when no sampled event is present`, () => {
    const bytes = makeJfr({
      methods: [{ name: `allocate`, className: `com.example.A` }],
      stackTraces: [{ frames: [{ method: 0, line: 7 }] }],
      events: [{ type: `alloc-tlab`, stack: 0, value: 2048 }],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `2 KiB`,
          Samples: `1`,
          Function: `allocate`,
          Location: `com.example.A`,
        },
      ],
    ])
  })
})

describe(`malformed recordings`, () => {
  test(`reads constant pools that follow an empty unknown pool`, () => {
    const bytes = makeJfr({
      methods: [{ name: `funcA`, className: `com.example.A` }],
      stackTraces: [{ frames: [{ method: 0, line: 5 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { emptyUnknownPools: [900] },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `funcA`,
          Location: `com.example.A`,
        },
      ],
    ])
  })

  test(`rejects a recording whose only chunk declares a size smaller than its header`, async () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })
    // Corrupt the chunk header's size field (a big-endian int64 at offset 8) to
    // declare a size smaller than the 68-byte header itself; reading the
    // header's fields from a chunk that short would run past its bounds.
    new DataView(bytes.buffer, bytes.byteOffset).setBigInt64(8, 20n)

    const message = `no usable records because the parser skipped ${bytes.length.toLocaleString(`en-US`)} bytes not forming a chunk`
    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      message,
    )
    await expect(
      convertToMdAsync(jfrFormatSpec, streamOf(bytes), options),
    ).rejects.toThrow(message)
  })

  test(`reads an unrecognized frame layout like the flat one`, () => {
    const input: JfrTestInput = {
      methods: [
        { name: `leaf`, className: `com.example.L` },
        { name: `root`, className: `com.example.R` },
      ],
      stackTraces: [
        {
          frames: [
            { method: 0, line: 7 },
            { method: 1, line: 3 },
          ],
        },
        { frames: [{ method: 1, line: 3 }] },
      ],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 1 },
      ],
    }

    const md = convertBytesToMd(
      jfrFormatSpec,
      makeJfr({ ...input, unrecognizedFrameLayout: true }),
      options,
    )

    expect(md).toBe(convertBytesToMd(jfrFormatSpec, makeJfr(input), options))
  })

  test(`abandons an event with an unreadable field without dropping others, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `lock`, stack: 0, value: 1000 },
        { type: `cpu`, stack: 0 },
      ],
      malformations: { unreadableEventTypes: [`jdk.JavaMonitorEnter`] },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(profileTitles(md)).toStrictEqual([`Sampling profile`])
    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `2`,
          Function: `a`,
          Location: `com.example.C`,
        },
      ],
    ])
    expectWarnings([`warn: skipped 1 event with a field of an unreadable type`])
  })

  test(`skips an event referencing a missing stack trace, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 9 },
      ],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 1 event referencing a missing stack trace`])
  })

  test(`drops a frame referencing a missing method, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [
        {
          frames: [
            { method: 9, line: 5 },
            { method: 0, line: 1 },
          ],
        },
      ],
      events: [{ type: `cpu`, stack: 0 }],
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `a`,
          Location: `com.example.C`,
        },
      ],
    ])
    expectWarnings([`warn: skipped 1 frame referencing a missing method`])
  })

  test(`rejects a recording whose only chunk's metadata offset is outside it`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })
    // The metadata offset is a big-endian int64 at offset 24.
    new DataView(bytes.buffer, bytes.byteOffset).setBigInt64(24, 1n << 40n)

    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      `no usable records because the parser skipped 1 chunk without metadata at its metadata offset`,
    )
  })

  test(`rejects a recording whose only chunk's metadata has a length past its end`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { overlongMetadataStrings: true },
    })

    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      `no usable records because the parser skipped 1 chunk whose metadata has a length past its end`,
    )
  })

  test(`skips an event whose last field runs past its end, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [
        { type: `alloc`, stack: 0, value: 12 },
        { type: `alloc`, stack: 0, value: 12 },
      ],
      malformations: { overlongEvents: [0] },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([
      `Allocated 12\u{A0}B over 1 sample (12\u{A0}B per sample).`,
    ])
    expectWarnings([`warn: skipped 1 event with fields past its end`])
  })

  test(`skips a stack trace whose frame count runs past its event, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [
        { frames: [{ method: 0, line: 1 }] },
        { frames: [{ method: 0, line: 2 }] },
      ],
      // The events after the constant pool event hold more bytes than the
      // extra frame claims.
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 1 },
      ],
      malformations: { overlongStackTraces: [1] },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 2 samples.`])
    expectWarnings([
      `warn: skipped 1 constant pool entry with a length past its end`,
      `warn: skipped 1 event referencing a missing stack trace`,
    ])
  })

  test(`skips the entries a constant pool claims past its event, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { overlongEmptyPool: true },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([
      `warn: skipped 2,147,483,647 constant pool entries with fields past its end`,
    ])
  })

  test.each([
    { leaf: `no fields`, leafFieldCount: 0 },
    { leaf: `a field`, leafFieldCount: 1 },
  ])(
    `skips an entry of doubling types that end in a type with $leaf, with a warning`,
    ({ leafFieldCount }) => {
      const bytes = makeJfr({
        methods: [{ name: `a`, className: `com.example.C` }],
        stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
        events: [{ type: `cpu`, stack: 0 }],
        malformations: { doublingTypes: { depth: 60, leafFieldCount } },
      })

      const md = convertBytesToMd(jfrFormatSpec, bytes, options)

      expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
      expectWarnings([
        `warn: skipped 1 constant pool entry with fields past its end`,
      ])
    },
  )

  test(`skips arrays with more elements of a type with no fields than their event has bytes, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { emptyElementArrays: 20_000 },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([
      `warn: skipped 19,998 constant pool entries with fields past its end`,
    ])
  })

  test(`skips an event whose value is not a number, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `alloc`, stack: 0, value: 0 },
      ],
      malformations: { stringWeights: true },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 1 event with a field that is not a number`])
  })

  test(`skips a constant pool entry whose frames are not an array`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `com.example.C` }],
      stackTraces: [{ frames: [] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { nonArrayFrames: true },
    })

    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      `no usable records because the parser skipped 1 constant pool entry with frames that are not an array and 1 event referencing a missing stack trace`,
    )
  })

  test(`reads the entries beside a string with a character past Unicode's`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { outOfRangeCharacter: true },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
  })

  test(`skips a constant pool entry with a string of an unknown encoding`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      malformations: { unknownStringEncoding: true },
    })

    // The entry is the last symbol, so the constant pool event's later pools
    // are abandoned with it.
    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      `no usable records because the parser skipped 1 constant pool entry with a string of an unknown encoding and 1 event referencing a missing stack trace`,
    )
  })

  test(`skips an event size cut off at the end of its chunk, with a warning`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
      // A varint's first byte, with its continuation bit set.
      malformations: { trailingBytes: [0x80] },
    })

    const md = convertBytesToMd(jfrFormatSpec, bytes, options)

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([
      `warn: skipped 1 byte from an event with an invalid size to the end of its chunk`,
    ])
  })

  test(`rejects a recording whose event after the metadata has a size of 0`, () => {
    const bytes = makeJfr({
      methods: [{ name: `a`, className: `C` }],
      stackTraces: [{ frames: [{ method: 0, line: 1 }] }],
      events: [{ type: `cpu`, stack: 0 }],
    })
    // The metadata event follows the 68-byte chunk header, and its size is a
    // two-byte varint.
    const eventStart = 68 + ((bytes[68]! & 0x7f) | (bytes[69]! << 7))
    bytes[eventStart] = 0

    expect(() => convertBytesToMd(jfrFormatSpec, bytes, options)).toThrow(
      `no usable records because the parser skipped ${(bytes.length - eventStart).toLocaleString(`en-US`)} bytes from an event with an invalid size to the end of its chunk`,
    )
  })
})

describe(`streaming parse`, () => {
  test(`reads a stream of several chunks split anywhere like the bytes`, async () => {
    const chunkOfRecording = makeJfr({
      methods: [
        { name: `funcB`, className: `com.example.B` },
        { name: `funcA`, className: `com.example.A` },
      ],
      stackTraces: [
        {
          frames: [
            { method: 0, line: 10 },
            { method: 1, line: 5 },
          ],
        },
        { frames: [{ method: 1, line: 5 }] },
      ],
      events: [
        { type: `cpu`, stack: 0 },
        { type: `cpu`, stack: 1 },
        { type: `alloc`, stack: 0, value: 4096 },
      ],
    })
    // A recording is a sequence of self-contained chunks.
    const recording = concatUint8Arrays([chunkOfRecording, chunkOfRecording])

    // Reads this small split the chunk headers as well as their bodies.
    const md = await convertToMdAsync(
      jfrFormatSpec,
      streamOf(...chunk(recording, 13)),
      options,
    )

    expect(md).toBe(convertBytesToMd(jfrFormatSpec, recording, options))
    expect(summaryLines(md)).toStrictEqual([
      `Collected 4 samples.`,
      `Allocated 8\u{A0}KiB over 2 samples (4\u{A0}KiB per sample).`,
    ])
  })
})
