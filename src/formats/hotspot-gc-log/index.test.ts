import { describe, expect, test } from 'vitest'
import {
  summaryTables,
  tablesAt,
  tablesBySubheading,
} from '../../modalities/trace/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { expectWarnings, summaryLines } from '../../testing.ts'
import { convertBytesToMd, encodeLines } from '../testing.ts'
import { hotspotGcLogFormatSpec } from './index.ts'
import { convertGcLog } from './testing.ts'

describe(`matches`, () => {
  const pause = `GC(0) Pause Young (Normal) (G1 Evacuation Pause) 24M->3M(400M) 1.500ms`

  test.each([
    [`the default decorators`, `[0.007s][info][gc,init] CPUs: 10 total`],
    [
      `every decorator`,
      `[2026-12-15T06:14:26.292+0000][2026-12-15T06:14:26.292+0000][0.002s][1797315266292ms][2ms][222700970267ns][2214333ns][my-host][7][8][info][gc,init    ] CPUs: 10`,
    ],
    [`an uptime alone`, `[0.007s] ${pause}`],
    [`an uptime with a decimal comma`, `[0,007s] ${pause}`],
    [`a date alone`, `[2026-12-15T06:14:26.292+0000] ${pause}`],
    [`a level alone`, `[info] ${pause}`],
    [`the tags alone`, `[gc,start] GC(0) Pause Full (System.gc())`],
    [`one tag alone`, `[gc] Using G1`],
    [`a process ID and a thread ID`, `[7][8] ${pause}`],
    [`no decorators`, pause],
    [`a safepoint`, `[0.4s][info][safepoint] Leaving safepoint region`],
    [
      `GraalVM Native Image's layout`,
      `[0.824s] GC(0) Pause Full GC (Collect on allocation) 48.86M->26.77M 91.429ms`,
    ],
    [
      `GraalVM Native Image's layout before GraalVM for JDK 22`,
      `[0.802s] GC(0) Full GC (Collect on allocation) 48.62M->13.62M 211.635ms`,
    ],
  ])(`accepts a log with %s`, (_, line) => {
    expect(hotspotGcLogFormatSpec.matches(encodeLines([line]))).toBe(true)
  })

  test(`accepts a log whose first lines are about another subsystem`, () => {
    const bytes = encodeLines([
      `[0.001s][info][os,thread] Thread attached`,
      `[0.002s][info][gc       ] Using G1`,
    ])

    expect(hotspotGcLogFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    [`an empty input`, ``],
    [
      `a JDK 8 log`,
      `[GC (Allocation Failure)  512K->432K(1024K), 0.0011 secs]`,
    ],
    [
      `a dated JDK 8 log`,
      `2026-12-15T06:14:26.292+0000: 0.123: [Full GC (System.gc())  1M->1M(2M), 0.1 secs]`,
    ],
    [`another JVM subsystem's log`, `[0.001s][info][class,load] java.lang.A`],
    [`another program's log`, `[2026-12-15 06:14:26] [info] Pause Young 1.5ms`],
    [`another program's leveled log`, `[info] starting up`],
    [`a collapsed stack`, `[main tid=1];java/lang/Thread.run 12`],
    [`a NUL byte`, `[0.007s][info][gc] Using\0G1`],
  ])(`rejects %s`, (_, line) => {
    expect(hotspotGcLogFormatSpec.matches(encodeLines([line]))).toBe(false)
  })

  test(`rejects a long JSON array of numbers on one line`, () => {
    const bytes = encodeLines([`[${`1,`.repeat(5_000_000)}1]`])

    expect(hotspotGcLogFormatSpec.matches(bytes)).toBe(false)
  })

  test(`rejects prose that quotes a log`, () => {
    const bytes = encodeLines([
      `The log contains:`,
      `[0.1s][info][gc] ${pause}`,
    ])

    expect(hotspotGcLogFormatSpec.matches(bytes)).toBe(false)
  })
})

describe(`convert`, () => {
  const THREAD_SPANS = `Longest thread spans`
  const ASYNC_SPANS = `Longest async spans`

  test(`nests a pause's phases in it and reads the heap and its cause`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,start    ] GC(0) Pause Young (Normal) (G1 Evacuation Pause)`,
      `[0.110s][info][gc,phases   ] GC(0)   Pre Evacuate Collection Set: 2.00ms`,
      `[0.110s][info][gc,phases   ] GC(0)   Evacuate Collection Set: 5.00ms`,
      `[0.110s][info][gc,phases   ] GC(0)   Other: 1.00ms`,
      `[0.110s][info][gc,heap     ] GC(0) Eden regions: 23->0(41)`,
      `[0.110s][info][gc,metaspace] GC(0) Metaspace: 2048K(4096K)->1024K(4096K) NonClass: 1K(2K)->1K(2K)`,
      `[0.110s][info][gc          ] GC(0) Pause Young (Normal) (G1 Evacuation Pause) 24M->4M(400M) 10.000ms`,
      `[0.110s][info][gc,cpu      ] GC(0) User=0.03s Sys=0.01s Real=0.01s`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Category: `Garbage collection pause`,
          Count: `3`,
          Time: `10.0ms`,
        },
      ],
    ])
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Children`]),
    ).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Child: `Evacuate Collection Set`,
          Count: `1`,
          Max: `5.0ms`,
          Mean: `5.0ms`,
          Time: `5.0ms`,
        },
        {
          '%': `20.0%`,
          Child: `Pre Evacuate Collection Set`,
          Count: `1`,
          Max: `2.0ms`,
          Mean: `2.0ms`,
          Time: `2.0ms`,
        },
      ],
    ])
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute values`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Value: `G1 Evacuation Pause`,
        },
      ],
    ])
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute amounts`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Attribute: `user CPU time`,
          Count: `1`,
          Max: `30.0ms`,
          Mean: `30.0ms`,
          Time: `10.0ms`,
          Total: `30.0ms`,
        },
        {
          '%': `100.0%`,
          Attribute: `system CPU time`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Total: `10.0ms`,
        },
        {
          '%': `100.0%`,
          Attribute: `reclaimed`,
          Count: `1`,
          Max: `20 MiB`,
          Mean: `20 MiB`,
          Time: `10.0ms`,
          Total: `20 MiB`,
        },
      ],
    ])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          First: `1 MiB`,
          Gauge: `Metaspace used after collection`,
          Last: `1 MiB`,
          Max: `1 MiB at 10.0ms`,
          Mean: `1 MiB`,
          Min: `1 MiB at 10.0ms`,
          Readings: `1`,
          Trend: `···················▄`,
        },
        {
          First: `24 MiB`,
          Gauge: `Heap used before collection`,
          Last: `24 MiB`,
          Max: `24 MiB at 0ms`,
          Mean: `24 MiB`,
          Min: `24 MiB at 0ms`,
          Readings: `1`,
          Trend: `▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄`,
        },
        {
          First: `4 MiB`,
          Gauge: `Heap used after collection`,
          Last: `4 MiB`,
          Max: `4 MiB at 10.0ms`,
          Mean: `4 MiB`,
          Min: `4 MiB at 10.0ms`,
          Readings: `1`,
          Trend: `···················▄`,
        },
        {
          First: `400 MiB`,
          Gauge: `Heap capacity after collection`,
          Last: `400 MiB`,
          Max: `400 MiB at 10.0ms`,
          Mean: `400 MiB`,
          Min: `400 MiB at 10.0ms`,
          Readings: `1`,
          Trend: `···················▄`,
        },
      ],
    ])
  })

  test(`counts a pause once in the safepoint it ran in`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,start ] GC(0) Pause Full (System.gc())`,
      `[0.110s][info][gc       ] GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
      `[0.111s][info][safepoint] Safepoint "G1CollectFull", Time since last: 5000000 ns, Reaching safepoint: 3000000 ns, Cleanup: 1000000 ns, At safepoint: 11000000 ns, Leaving safepoint: 1000000 ns, Total: 16000000 ns, Threads: 1 runnable, 9 total`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `62.5%`,
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `10.0ms`,
        },
        {
          '%': `37.5%`,
          Category: `Other`,
          Count: `5`,
          Time: `6.0ms`,
        },
      ],
    ])
    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Total time`, `Children`]),
    ).toStrictEqual({
      'At safepoint': [
        [
          {
            '%': `90.9%`,
            Child: `Pause Full`,
            Count: `1`,
            Max: `10.0ms`,
            Mean: `10.0ms`,
            Time: `10.0ms`,
          },
        ],
      ],
      Safepoint: [
        [
          {
            '%': `68.8%`,
            Child: `At safepoint`,
            Count: `1`,
            Max: `11.0ms`,
            Mean: `11.0ms`,
            Time: `11.0ms`,
          },
          {
            '%': `18.8%`,
            Child: `Reaching safepoint`,
            Count: `1`,
            Max: `3.0ms`,
            Mean: `3.0ms`,
            Time: `3.0ms`,
          },
          {
            '%': `6.3%`,
            Child: `Safepoint cleanup`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
          {
            '%': `6.3%`,
            Child: `Leaving safepoint`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute values`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Attribute: `operation`,
          Count: `1`,
          Max: `16.0ms`,
          Mean: `16.0ms`,
          Time: `16.0ms`,
          Value: `G1CollectFull`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Value: `System.gc()`,
        },
      ],
    ])
  })

  test(`gives no self time to a span whose parts take all of its time`, () => {
    const md = convertGcLog([
      `[0.110s][info][gc,phases] GC(0)   Pre Evacuate Collection Set: 0.60ms`,
      `[0.110s][info][gc,phases] GC(0)   Evacuate Collection Set: 0.70ms`,
      `[0.110s][info][gc       ] GC(0) Pause Young (Normal) (G1 Evacuation Pause) 24M->4M(400M) 1.300ms`,
      `[0.110s][info][safepoint] Safepoint "G1CollectForAllocation", Time since last: 1 ns, Reaching safepoint: 1300000 ns, At safepoint: 1300000 ns, Total: 2600000 ns`,
    ])

    expect(
      tablesAt(md, [THREAD_SPANS, `Self time`, `Categories`]),
    ).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `1.3ms`,
          Count: `1`,
          Mean: `1.3ms`,
          Max: `1.3ms`,
          Span: `Reaching safepoint`,
        },
      ],
      [
        {
          '%': `26.9%`,
          Time: `0.7ms`,
          Count: `1`,
          Mean: `0.7ms`,
          Max: `0.7ms`,
          Span: `Evacuate Collection Set`,
        },
        {
          '%': `23.1%`,
          Time: `0.6ms`,
          Count: `1`,
          Mean: `0.6ms`,
          Max: `0.6ms`,
          Span: `Pre Evacuate Collection Set`,
        },
      ],
    ])
  })

  test(`places a span on a clock that counts nanoseconds since 1970`, () => {
    const md = convertGcLog([
      `[1797315266000000001ns] Using G1`,
      `[1797315266000003001ns] GC(0) Pause Full (System.gc()) 24M->4M(400M) 0.001ms`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 3.0µs.`])
  })

  test(`reads the safepoints of a JVM before JDK 13`, () => {
    const md = convertGcLog([
      `[0.100s][info][safepoint] Application time: 0.0500000 seconds`,
      `[0.100s][info][safepoint] Entering safepoint region: G1CollectFull`,
      `[0.110s][info][gc       ] GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
      `[0.111s][info][safepoint] Leaving safepoint region`,
      `[0.111s][info][safepoint] Total time for which application threads were stopped: 0.0120000 seconds, Stopping threads took: 0.0010000 seconds`,
    ])

    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Total time`, `Children`]),
    ).toStrictEqual({
      Safepoint: [
        [
          {
            '%': `83.3%`,
            Child: `Pause Full`,
            Count: `1`,
            Max: `10.0ms`,
            Mean: `10.0ms`,
            Time: `10.0ms`,
          },
          {
            '%': `8.3%`,
            Child: `Reaching safepoint`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute values`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Attribute: `operation`,
          Count: `1`,
          Max: `12.0ms`,
          Mean: `12.0ms`,
          Time: `12.0ms`,
          Value: `G1CollectFull`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Value: `System.gc()`,
        },
      ],
    ])
  })

  test(`nests the phases and pauses of a concurrent cycle in an async span`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc          ] GC(1) Concurrent Mark Cycle`,
      `[0.100s][info][gc,marking  ] GC(1) Concurrent Mark`,
      `[0.100s][info][gc,marking  ] GC(1) Concurrent Mark From Roots`,
      `[0.120s][info][gc,marking  ] GC(1) Concurrent Mark From Roots 20.000ms`,
      `[0.130s][info][gc,marking  ] GC(1) Concurrent Mark 30.000ms`,
      `[0.130s][info][gc,start    ] GC(1) Pause Remark`,
      `[0.135s][info][gc          ] GC(1) Pause Remark 24M->20M(400M) 5.000ms`,
      `[0.150s][info][gc          ] GC(1) Concurrent Mark Cycle 50.000ms`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Category: `Garbage collection`,
          Count: `3`,
          Time: `30.0ms`,
        },
        {
          '%': `10.0%`,
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `5.0ms`,
        },
      ],
    ])
    expect(
      tablesBySubheading(md, [ASYNC_SPANS, `Elapsed time`, `Children`]),
    ).toStrictEqual({
      'Concurrent Mark Cycle': [
        [
          {
            '%': `60.0%`,
            Child: `Concurrent Mark`,
            Count: `1`,
            Max: `30.0ms`,
            Mean: `30.0ms`,
            Time: `30.0ms`,
          },
          {
            '%': `10.0%`,
            Child: `Pause Remark`,
            Count: `1`,
            Max: `5.0ms`,
            Mean: `5.0ms`,
            Time: `5.0ms`,
          },
        ],
      ],
    })
    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Total time`, `Children`]),
    ).toStrictEqual({
      'Concurrent Mark': [
        [
          {
            '%': `66.7%`,
            Child: `Concurrent Mark From Roots`,
            Count: `1`,
            Max: `20.0ms`,
            Mean: `20.0ms`,
            Time: `20.0ms`,
          },
        ],
      ],
    })
  })

  test(`times a marking phase whose title states its start and end`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,marking] GC(1) Concurrent Mark (0.100s)`,
      `[0.130s][info][gc,marking] GC(1) Concurrent Mark (0.100s, 0.130s) 30.000ms`,
    ])

    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Categories`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Max: `30.0ms`,
          Mean: `30.0ms`,
          Span: `Concurrent Mark`,
          Time: `30.0ms`,
        },
      ],
    ])
  })

  test(`times a ZGC collection whose last line states no duration`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,start ] GC(0) Garbage Collection (Warmup)`,
      `[0.101s][info][gc,phases] GC(0) Pause Mark Start 0.500ms`,
      `[0.140s][info][gc,phases] GC(0) Concurrent Mark 39.000ms`,
      `[0.150s][info][gc       ] GC(0) Garbage Collection (Warmup) 40M(10%)->8M(2%)`,
    ])

    expect(tablesAt(md, [ASYNC_SPANS, `Elapsed time`])).toStrictEqual([
      [
        {
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Span: `Garbage Collection`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Time: `50.0ms`,
          Value: `Warmup`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `reclaimed`,
          Count: `1`,
          Max: `32 MiB`,
          Mean: `32 MiB`,
          Time: `50.0ms`,
          Total: `32 MiB`,
        },
      ],
      [
        {
          '%': `78.0%`,
          Child: `Concurrent Mark`,
          Count: `1`,
          Max: `39.0ms`,
          Mean: `39.0ms`,
          Time: `39.0ms`,
        },
        {
          '%': `1.0%`,
          Child: `Pause Mark Start`,
          Count: `1`,
          Max: `0.5ms`,
          Mean: `0.5ms`,
          Time: `0.5ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attributes: `cause=Warmup, reclaimed=32 MiB`,
          Start: `0ms`,
          Time: `50.0ms`,
        },
      ],
    ])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          First: `40 MiB`,
          Gauge: `Heap used before collection`,
          Last: `40 MiB`,
          Max: `40 MiB at 0ms`,
          Mean: `40 MiB`,
          Min: `40 MiB at 0ms`,
          Readings: `1`,
          Trend: `▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄`,
        },
        {
          First: `8 MiB`,
          Gauge: `Heap used after collection`,
          Last: `8 MiB`,
          Max: `8 MiB at 50.0ms`,
          Mean: `8 MiB`,
          Min: `8 MiB at 50.0ms`,
          Readings: `1`,
          Trend: `···················▄`,
        },
      ],
    ])
  })

  test(`reads a major collection's heap once, from its own line`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc       ] GC(0) Major Collection (Warmup)`,
      `[0.100s][info][gc,phases] GC(0) Y: Young Generation`,
      `[0.140s][info][gc,phases] GC(0) Y: Concurrent Mark 30.000ms`,
      `[0.150s][info][gc,phases] GC(0) Y: Young Generation 40M(10%)->20M(5%) 0.050s`,
      `[0.150s][info][gc,phases] GC(0) O: Old Generation`,
      `[0.180s][info][gc,phases] GC(0) O: Concurrent Mark 20.000ms`,
      `[0.200s][info][gc,phases] GC(0) O: Old Generation 20M(5%)->8M(2%) 0.050s`,
      `[0.200s][info][gc       ] GC(0) Major Collection (Warmup) 40M(10%)->8M(2%) 0.100s`,
    ])

    expect(tablesAt(md, [ASYNC_SPANS, `Elapsed time`])).toStrictEqual([
      [
        {
          Count: `1`,
          Max: `100.0ms`,
          Mean: `100.0ms`,
          Span: `Major Collection`,
          Time: `100.0ms`,
        },
        {
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Span: `Young Generation`,
          Time: `50.0ms`,
        },
        {
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Span: `Old Generation`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `100.0ms`,
          Mean: `100.0ms`,
          Time: `100.0ms`,
          Value: `Warmup`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `generation`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Time: `50.0ms`,
          Value: `young`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `generation`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Time: `50.0ms`,
          Value: `old`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attribute: `reclaimed`,
          Count: `1`,
          Max: `32 MiB`,
          Mean: `32 MiB`,
          Time: `100.0ms`,
          Total: `32 MiB`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Parent: `Major Collection`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Parent: `Major Collection`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `50.0%`,
          Child: `Young Generation`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Time: `50.0ms`,
        },
        {
          '%': `50.0%`,
          Child: `Old Generation`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `60.0%`,
          Child: `Concurrent Mark`,
          Count: `1`,
          Max: `30.0ms`,
          Mean: `30.0ms`,
          Time: `30.0ms`,
        },
      ],
      [
        {
          '%': `40.0%`,
          Child: `Concurrent Mark`,
          Count: `1`,
          Max: `20.0ms`,
          Mean: `20.0ms`,
          Time: `20.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attributes: `cause=Warmup, reclaimed=32 MiB`,
          Start: `0ms`,
          Time: `100.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attributes: `generation=young`,
          Start: `0ms`,
          Time: `50.0ms`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Attributes: `generation=old`,
          Start: `50.0ms`,
          Time: `50.0ms`,
        },
      ],
    ])
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute values`]),
    ).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Attribute: `generation`,
          Count: `1`,
          Max: `30.0ms`,
          Mean: `30.0ms`,
          Time: `30.0ms`,
          Value: `young`,
        },
        {
          '%': `40.0%`,
          Attribute: `generation`,
          Count: `1`,
          Max: `20.0ms`,
          Mean: `20.0ms`,
          Time: `20.0ms`,
          Value: `old`,
        },
      ],
    ])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          First: `40 MiB`,
          Gauge: `Heap used before collection`,
          Last: `40 MiB`,
          Max: `40 MiB at 0ms`,
          Mean: `40 MiB`,
          Min: `40 MiB at 0ms`,
          Readings: `1`,
          Trend: `▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄`,
        },
        {
          First: `8 MiB`,
          Gauge: `Heap used after collection`,
          Last: `8 MiB`,
          Max: `8 MiB at 100.0ms`,
          Mean: `8 MiB`,
          Min: `8 MiB at 100.0ms`,
          Readings: `1`,
          Trend: `···················▄`,
        },
      ],
    ])
  })

  test(`records the thread that stalled on an allocation`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc] Using The Z Garbage Collector`,
      `[0.200s][info][gc] Allocation Stall (worker (1)) 50.000ms`,
    ])

    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Categories`]),
    ).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Count: `1`,
          Max: `50.0ms`,
          Mean: `50.0ms`,
          Span: `Allocation Stall`,
          Time: `50.0ms`,
        },
      ],
    ])
    expect(tablesAt(md, [THREAD_SPANS, `Total time`, `Threads`])).toStrictEqual(
      [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `50.0ms`,
            Mean: `50.0ms`,
            Thread: `worker (1)`,
            Time: `50.0ms`,
          },
        ],
      ],
    )
  })

  test(`nests what a collection without a start line logged before its end`, () => {
    const md = convertGcLog([
      `[0.101s][info][gc,phases] GC(0) Pause Mark Start 0.500ms`,
      `[0.140s][info][gc,phases] GC(0) Concurrent Mark 39.000ms`,
      `[0.150s][info][gc       ] GC(0) Minor Collection (Timer) 40M(10%)->8M(2%) 0.050s`,
    ])

    expect(
      tablesBySubheading(md, [ASYNC_SPANS, `Elapsed time`, `Children`]),
    ).toStrictEqual({
      'Minor Collection': [
        [
          {
            '%': `78.0%`,
            Child: `Concurrent Mark`,
            Count: `1`,
            Max: `39.0ms`,
            Mean: `39.0ms`,
            Time: `39.0ms`,
          },
          {
            '%': `1.0%`,
            Child: `Pause Mark Start`,
            Count: `1`,
            Max: `0.5ms`,
            Mean: `0.5ms`,
            Time: `0.5ms`,
          },
        ],
      ],
    })
  })

  test(`nests the phases a pause without a start line logged before its end`, () => {
    const md = convertGcLog([
      `[0.110s][info][gc,phases] GC(0)   Evacuate Collection Set: 5.00ms`,
      `[0.110s][info][gc       ] GC(0) Pause Young (Normal) (G1 Evacuation Pause) 24M->4M(400M) 10.000ms`,
    ])

    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Total time`, `Children`]),
    ).toStrictEqual({
      'Pause Young (Normal)': [
        [
          {
            '%': `50.0%`,
            Time: `5.0ms`,
            Count: `1`,
            Mean: `5.0ms`,
            Max: `5.0ms`,
            Child: `Evacuate Collection Set`,
          },
        ],
      ],
    })
  })

  test.each([`Pause Full GC`, `Full GC`])(
    `reads a collection GraalVM Native Image titles %s among its verbose lines`,
    title => {
      const md = convertGcLog([
        `[0.395s] GC(0) Using Serial GC`,
        `[0.399s] GC(0)   Memory: 19969M`,
        `[0.403s] GC(0)   GC policy: adaptive`,
        `[0.424s] GC(0) Collect on allocation`,
        `[0.515s] GC(0)   Eden: 48.50M->0.00M`,
        `[0.530s] GC(0)   Old: 0.00M->25.25M`,
        `[0.545s] GC(0) ${title} (Collect on allocation) 48.50M->25.25M 88.269ms`,
      ])

      expect(summaryTables(md)).toStrictEqual([
        [
          {
            '%': `58.8%`,
            Category: `Garbage collection pause`,
            Count: `1`,
            Time: `88.3ms`,
          },
        ],
      ])
      expect(
        tablesBySubheading(md, [
          THREAD_SPANS,
          `Total time`,
          `Longest instances`,
        ]),
      ).toStrictEqual({
        'Pause Full GC': [
          [
            {
              '%': `100.0%`,
              Attributes: `cause=Collect on allocation, reclaimed=23.3 MiB`,
              Start: `61.7ms`,
              Time: `88.3ms`,
            },
          ],
        ],
      })
      expect(tablesAt(md, [`Gauges`])).toStrictEqual([
        [
          {
            First: `48.5 MiB`,
            Gauge: `Heap used before collection`,
            Last: `48.5 MiB`,
            Max: `48.5 MiB at 61.7ms`,
            Mean: `48.5 MiB`,
            Min: `48.5 MiB at 61.7ms`,
            Readings: `1`,
            Trend: `········▄▄▄▄▄▄▄▄▄▄▄▄`,
          },
          {
            First: `25.3 MiB`,
            Gauge: `Heap used after collection`,
            Last: `25.3 MiB`,
            Max: `25.3 MiB at 150.0ms`,
            Mean: `25.3 MiB`,
            Min: `25.3 MiB at 150.0ms`,
            Readings: `1`,
            Trend: `···················▄`,
          },
        ],
      ])
    },
  )

  test(`reads a cause GraalVM Native Image ends with a space`, () => {
    const md = convertGcLog([
      `[0.545s] GC(0) Full GC (Heap Dump Initiated GC ) 48.50M->25.25M 88.269ms`,
    ])

    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Total time`, `Longest instances`]),
    ).toStrictEqual({
      'Pause Full GC': [
        [
          {
            '%': `100.0%`,
            Attributes: `cause=Heap Dump Initiated GC, reclaimed=23.3 MiB`,
            Start: `0ms`,
            Time: `88.3ms`,
          },
        ],
      ],
    })
  })

  test(`states no start for a log without a clock`, () => {
    const md = convertGcLog([
      `Using G1`,
      `GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event.`])
    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Categories`]),
    ).toStrictEqual([
      [
        {
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Span: `Pause Full`,
          Time: `10.0ms`,
        },
      ],
    ])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          First: `24 MiB`,
          Gauge: `Heap used before collection`,
          Last: `24 MiB`,
          Max: `24 MiB`,
          Min: `24 MiB`,
          Readings: `1`,
          Trend: `▄`,
        },
        {
          First: `4 MiB`,
          Gauge: `Heap used after collection`,
          Last: `4 MiB`,
          Max: `4 MiB`,
          Min: `4 MiB`,
          Readings: `1`,
          Trend: `▄`,
        },
        {
          First: `400 MiB`,
          Gauge: `Heap capacity after collection`,
          Last: `400 MiB`,
          Max: `400 MiB`,
          Min: `400 MiB`,
          Readings: `1`,
          Trend: `▄`,
        },
      ],
    ])
  })

  test.each([
    [
      `a date`,
      `[2026-12-15T06:14:26.100+0000]`,
      `[2026-12-15T06:14:26.300+0000]`,
    ],
    [`an uptime`, `[0,100s]`, `[0,300s]`],
    [`milliseconds`, `[1797315266100ms]`, `[1797315266300ms]`],
    [`nanoseconds`, `[100000000ns]`, `[300000000ns]`],
    [`two clocks`, `[5.000s][100000000ns]`, `[5.000s][300000000ns]`],
  ])(
    `measures the recording from the first line to the last by %s`,
    (_, first, last) => {
      const md = convertGcLog([
        `${first} GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
        `${last} Using G1`,
      ])

      expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 210.0ms.`])
    },
  )

  test(`counts a pause the log ends in`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,start] GC(0) Pause Full (System.gc())`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `0ms`,
        },
      ],
    ])
  })

  test(`leaves out the workers' shares of a phase`, () => {
    const md = convertGcLog([
      `[0.100s][debug][gc,phases] GC(0) Concurrent Mark (ZWorker#1) 9.000ms`,
      `[0.100s][gc,phases] GC(0) Concurrent Mark (ZWorker#1) 9.000ms`,
      `[0.100s][info ][gc,phases] GC(0) Concurrent Mark 10.000ms`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 10.0ms.`])
  })

  test(`leaves out Shenandoah's statistics of its phases`, () => {
    const md = convertGcLog([
      `[0.110s][info][gc      ] GC(0) Pause Init Mark (unload classes) 10.000ms`,
      `[0.110s][info][gc,stats] GC(0) Pause Init Mark (G)                 696 us`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 10.0ms.`])
  })

  test(`ends an aborted marking phase where G1 reports the abort`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc        ] GC(1) Concurrent Mark Cycle`,
      `[0.100s][info][gc,marking] GC(1) Concurrent Mark`,
      `[0.100s][info][gc,marking] GC(1) Concurrent Mark From Roots`,
      `[0.150s][info][gc,marking] GC(1) Concurrent Mark From Roots 50.000ms`,
      `[0.150s][info][gc,start  ] GC(1) Pause Remark`,
      `[0.155s][info][gc        ] GC(1) Pause Remark 24M->24M(400M) 5.000ms`,
      `[0.160s][info][gc,marking] GC(1) Concurrent Mark Abort`,
      `[0.160s][info][gc        ] GC(1) Concurrent Mark Cycle 60.000ms`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          Category: `Garbage collection`,
          '%': `91.7%`,
          Time: `55.0ms`,
          Count: `4`,
        },
        {
          Category: `Garbage collection pause`,
          '%': `8.3%`,
          Time: `5.0ms`,
          Count: `1`,
        },
      ],
    ])
    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Self time`, `Parents`]),
    ).toStrictEqual({
      'Concurrent Mark': [
        [
          {
            '%': `100.0%`,
            Time: `5.0ms`,
            Count: `1`,
            Mean: `5.0ms`,
            Max: `5.0ms`,
            Parent: `Concurrent Mark Cycle`,
          },
        ],
      ],
      'Concurrent Mark From Roots': [
        [
          {
            '%': `100.0%`,
            Time: `50.0ms`,
            Count: `1`,
            Mean: `50.0ms`,
            Max: `50.0ms`,
            Parent: `Concurrent Mark`,
          },
        ],
      ],
      'Pause Remark': [
        [
          {
            '%': `100.0%`,
            Time: `5.0ms`,
            Count: `1`,
            Mean: `5.0ms`,
            Max: `5.0ms`,
            Parent: `Concurrent Mark`,
          },
        ],
      ],
    })
  })

  test(`reads a message about a phase's workers as no start`, () => {
    const md = convertGcLog([
      `[0.100s][info][gc,task] GC(1) Concurrent Mark Using 2 of 2 Workers`,
      `[0.110s][info][gc     ] GC(1) Pause Remark 24M->24M(400M) 10.000ms`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 10.0ms.`])
  })

  test(`leaves a pause from before the log had safepoint lines out of a later safepoint`, () => {
    const md = convertGcLog([
      `[1.010s][info][gc       ] GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
      `[3.000s][info][safepoint] Safepoint "ICBufferFull", Time since last: 1 ns, Reaching safepoint: 1000000 ns, At safepoint: 2000000 ns, Total: 3000000 ns`,
    ])

    expect(
      tablesBySubheading(md, [THREAD_SPANS, `Self time`, `Parents`]),
    ).toStrictEqual({
      'At safepoint': [
        [
          {
            '%': `100.0%`,
            Time: `2.0ms`,
            Count: `1`,
            Mean: `2.0ms`,
            Max: `2.0ms`,
            Parent: `Safepoint`,
          },
        ],
      ],
      'Reaching safepoint': [
        [
          {
            '%': `100.0%`,
            Time: `1.0ms`,
            Count: `1`,
            Mean: `1.0ms`,
            Max: `1.0ms`,
            Parent: `Safepoint`,
          },
        ],
      ],
    })
  })

  test(`reads durations with the decimal comma of the JVM's locale`, () => {
    const md = convertGcLog([
      `[0,100s][info][gc,start ] GC(0) Pause Young (Normal) (G1 Evacuation Pause)`,
      `[0,110s][info][gc,phases] GC(0)   Evacuate Collection Set: 4,00ms`,
      `[0,110s][info][gc       ] GC(0) Pause Young (Normal) (G1 Evacuation Pause) 24M->4M(400M) 10,000ms`,
      `[0,120s][info][gc       ] Allocation Stall (main) 5,000ms`,
    ])

    expect(
      tablesAt(md, [THREAD_SPANS, `Self time`, `Categories`]),
    ).toStrictEqual([
      [
        {
          '%': `30.0%`,
          Time: `6.0ms`,
          Count: `1`,
          Mean: `6.0ms`,
          Max: `6.0ms`,
          Span: `Pause Young (Normal)`,
        },
        {
          '%': `25.0%`,
          Time: `5.0ms`,
          Count: `1`,
          Mean: `5.0ms`,
          Max: `5.0ms`,
          Span: `Allocation Stall`,
        },
        {
          '%': `20.0%`,
          Time: `4.0ms`,
          Count: `1`,
          Mean: `4.0ms`,
          Max: `4.0ms`,
          Span: `Evacuate Collection Set`,
        },
      ],
    ])
  })

  test.each([
    [`with its reason`, `(Evacuation Failure: Allocation)`, `Allocation`],
    [
      `of a JVM that states no reason`,
      `(Evacuation Failure)`,
      `(no reason stated)`,
    ],
  ])(`shows an evacuation failure %s`, (_, suffix, reason) => {
    const md = convertGcLog([
      `[0.100s][info][gc,start] GC(0) Pause Young (Normal) (G1 Evacuation Pause)`,
      `[0.110s][info][gc      ] GC(0) To-space exhausted`,
      `[0.110s][info][gc      ] GC(0) Pause Young (Normal) (G1 Evacuation Pause) ${suffix} 24M->24M(400M) 10.000ms`,
    ])

    expect(
      tablesAt(md, [THREAD_SPANS, `Total time`, `Attribute values`]),
    ).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Attribute: `evacuation failure`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Value: reason,
        },
        {
          '%': `100.0%`,
          Attribute: `cause`,
          Count: `1`,
          Max: `10.0ms`,
          Mean: `10.0ms`,
          Time: `10.0ms`,
          Value: `G1 Evacuation Pause`,
        },
      ],
    ])
    expect(tablesAt(md, [`Most frequent instants`])).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Instant: `To-space exhausted`,
        },
      ],
    ])
  })

  test(`warns of a last line cut short and leaves out the span it would start`, () => {
    const bytes = encodeLines([
      `[0.110s][info][gc] GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
      `[0.210s][info][gc] GC(1) Pause Young (Normal) (G1 Evac`,
    ])

    const md = convertBytesToMd(
      hotspotGcLogFormatSpec,
      bytes.subarray(0, -1),
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 110.0ms.`])
    expectWarnings([`warn: the input ends before the end of its last line`])
  })

  test(`warns of lines another writer added`, () => {
    const md = convertGcLog([
      `[0.110s][info][gc] GC(0) Pause Full (System.gc()) 24M->4M(400M) 10.000ms`,
      `Server started`,
      `[                 ] a continued message`,
    ])

    expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 10.0ms.`])
    expectWarnings([`warn: skipped 1 line without the log's decorators`])
  })

  test(`rejects an input with no line in the layout`, () => {
    expect(() =>
      convertGcLog([`0.123: [GC (Allocation Failure)  512K->432K(1024K)]`]),
    ).toThrow(`no line has the layout of the JVM's unified logging`)
  })
})
