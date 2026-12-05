import { describe, expect, test } from 'vitest'
import { chunk, streamOf } from '../../helpers/testing.ts'
import {
  selfTimeTables,
  totalTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  categoryTables,
  expectLogs,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import {
  convertBytesToMd,
  convertToMdAsync,
  noopRecordTally,
} from '../testing.ts'
import { perfFormatSpec } from './index.ts'
import { parsePerf } from './parse/index.ts'
import {
  commRecord,
  CONTEXT_KERNEL,
  CONTEXT_USER,
  eventDescFeature,
  forkRecord,
  KERNEL_MISC,
  makePerf,
  mmapRecord,
  MULTI_EVENT_CPU_SAMPLE_TYPE,
  MULTI_EVENT_SAMPLE_TYPE,
  NO_IP_SAMPLE_TYPE,
  sampleRecord,
  STACK_USER_SAMPLE_TYPE,
  truncatedRecord,
} from './testing.ts'

const workloadMapping = mmapRecord({
  start: 0x40_00_00,
  length: 0x1_00_00,
  path: `/src/workload`,
})
const libcMapping = mmapRecord({
  start: 0x7f_00_00,
  length: 0x1_00_00,
  path: `/usr/lib/libc.so.6`,
})

describe(`matches`, () => {
  test(`accepts a file beginning with the magic`, () => {
    expect(perfFormatSpec.matches(makePerf())).toBe(true)
  })

  test(`rejects anything else`, () => {
    expect(perfFormatSpec.matches(new TextEncoder().encode(`PERFILE`))).toBe(
      false,
    )
    expect(
      perfFormatSpec.matches(new TextEncoder().encode(`{"json": 1}`)),
    ).toBe(false)
    expect(perfFormatSpec.matches(new Uint8Array(0))).toBe(false)
  })

  test(`accepts the versions and byte orders parse rejects, so it states why`, () => {
    const swapped = makePerf({ magic: `2ELIFREP` })
    const version1 = makePerf({ magic: `PERFFILE` })

    expect(perfFormatSpec.matches(swapped)).toBe(true)
    expect(perfFormatSpec.matches(version1)).toBe(true)
    expect(() => parsePerf(swapped, noopRecordTally)).toThrow(
      `opposite byte order`,
    )
    expect(() => parsePerf(version1, noopRecordTally)).toThrow(`PERFFILE`)
  })
})

describe(`parse`, () => {
  test(`rejects a file without the magic`, () => {
    expect(() =>
      parsePerf(new TextEncoder().encode(`not perf.data`), noopRecordTally),
    ).toThrow(`missing the PERFILE2 magic`)
  })

  test(`rejects a recording streamed to a pipe`, () => {
    expect(() =>
      parsePerf(makePerf({ headerSize: 16 }), noopRecordTally),
    ).toThrow(`pipe`)
  })

  test(`rejects a header of an unknown length`, () => {
    expect(() =>
      parsePerf(makePerf({ headerSize: 96 }), noopRecordTally),
    ).toThrow(`got: 96`)
  })

  test(`rejects a compressed recording`, () => {
    expect(() =>
      parsePerf(
        makePerf({ features: [{ bit: 27, payload: new Uint8Array(8) }] }),
        noopRecordTally,
      ),
    ).toThrow(`perf record -z`)
  })

  test(`rejects a recording whose user stacks need unwinding from a stack copy`, () => {
    for (const features of [[], [{ bit: 129, payload: new Uint8Array(8) }]]) {
      expect(() =>
        parsePerf(
          makePerf({
            events: [{ sampleType: 0x127 + STACK_USER_SAMPLE_TYPE }],
            features,
            records: [
              workloadMapping,
              sampleRecord({
                callchain: [0x40_12_34],
                stackCopy: new Uint8Array(16),
              }),
            ],
          }),
          noopRecordTally,
        ),
      ).toThrow(`--call-graph dwarf`)
    }
  })

  test(`reads a recording whose stack copies were unwound before writing`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ sampleType: 0x127 + STACK_USER_SAMPLE_TYPE }],
        features: [{ bit: 129, payload: new Uint8Array(8) }],
        records: [
          workloadMapping,
          sampleRecord({
            callchain: [0x40_12_34, 0x40_10_00],
            stackCopy: new Uint8Array(0),
          }),
        ],
      }),
      normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`rejects a file cut short of the data section it declares`, () => {
    const bytes = makePerf({
      records: [sampleRecord({ callchain: [0x40_10_00] })],
    })

    expect(() => parsePerf(bytes.subarray(0, -8), noopRecordTally)).toThrow(
      `data section runs past the end of the file`,
    )
  })
})

describe(`origin hint`, () => {
  test(`a feature section from simpleperf's own range identifies the writer`, () => {
    const withSimpleperfFeature = makePerf({
      features: [{ bit: 129, payload: new Uint8Array(8) }],
      records: [sampleRecord({ callchain: [0x40_12_34] })],
    })

    expect(
      parsePerf(withSimpleperfFeature, noopRecordTally)[0]?.originHint,
    ).toBe(`simpleperf`)
  })

  test(`a feature bit whose descriptor is past the end of the file still identifies the writer`, () => {
    // Cut off the feature's 16-byte descriptor and its 8-byte payload.
    const bytes = makePerf({
      features: [{ bit: 129, payload: new Uint8Array(8) }],
      records: [sampleRecord({ callchain: [0x40_12_34] })],
    }).subarray(0, -24)

    convertBytesToMd(
      perfFormatSpec,
      bytes,
      normalizeProfileToMdOptions({ baseURL: `/` }),
    )

    expectLogs([
      `debug: origin candidates, in priority order: simpleperf, perf`,
      `info: detected origin: simpleperf`,
      `debug: simpleperf is named by the format's metadata`,
      `warn: skipped 1 feature section running past the end of the input`,
    ])
  })

  test(`a file with only the sections perf writes hints at nothing`, () => {
    const fromPerf = makePerf({
      features: [eventDescFeature([{ name: `cpu-clock`, ids: [] }])],
      records: [sampleRecord({ callchain: [0x40_12_34] })],
    })

    expect(parsePerf(fromPerf, noopRecordTally)[0]?.originHint).toBeUndefined()
  })
})

describe(`convert`, () => {
  const options = () =>
    normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true })

  test(`an address is named by its offset into the file mapped over it`, () => {
    // Leaf first: the sampled address in the workload, called from another
    // address in it. Two samples at 1ms each.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          sampleRecord({
            callchain: [CONTEXT_USER, 0x40_12_34, 0x40_56_78],
            period: 1_000_000,
          }),
          sampleRecord({
            callchain: [CONTEXT_USER, 0x40_12_34, 0x40_56_78],
            period: 1_000_000,
          }),
        ],
      }),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 2 samples (1.0ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `0x5678`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`a mapping recorded after the samples it explains still resolves them`, () => {
    // The kernel fills a buffer per CPU and perf writes them one after
    // another, so a mapping can trail the samples that fall in it.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34] }),
          workloadMapping,
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`mappings from before an execve don't resolve the new program's addresses`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/bin/before-exec`,
            time: 1,
          }),
          commRecord({ exec: true, time: 2 }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34], time: 3 }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x401234`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`the kernel, a system library, and an unmapped address categorize`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          libcMapping,
          mmapRecord({
            start: 0x10_00_00_00,
            length: 0x1_00_00_00,
            pageOffset: 0x10_00_00_00,
            path: `[kernel.kallsyms]_stext`,
            misc: KERNEL_MISC,
          }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34] }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x7f_20_00] }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [
              CONTEXT_KERNEL,
              0x10_00_10_00,
              CONTEXT_USER,
              0x40_12_34,
            ],
          }),
          sampleRecord({ callchain: [CONTEXT_USER, 0xde_ad_00_00] }),
        ],
      }),
      options(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Ours`, '%': `25.0%`, Time: `1.0ms`, Samples: `1` },
        { Category: `Native`, '%': `25.0%`, Time: `1.0ms`, Samples: `1` },
        { Category: `Kernel`, '%': `25.0%`, Time: `1.0ms`, Samples: `1` },
        { Category: `Unknown`, '%': `25.0%`, Time: `1.0ms`, Samples: `1` },
      ],
    ])
  })

  test(`each recorded event becomes its own call stack profile, measured in its own units`, () => {
    // The clock event's period counts nanoseconds; the fault event's counts
    // faults.
    const cpuClock = {
      config: 0,
      ids: [1],
      sampleType: MULTI_EVENT_SAMPLE_TYPE,
    }
    const pageFaults = {
      config: 2,
      ids: [2],
      sampleType: MULTI_EVENT_SAMPLE_TYPE,
    }

    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [cpuClock, pageFaults],
        features: [
          eventDescFeature([
            { name: `cpu-clock`, ids: [1] },
            { name: `page-faults`, ids: [2] },
          ]),
        ],
        records: [
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/src/workload`,
            id: 1,
          }),
          sampleRecord({ id: 1, period: 2_000_000, callchain: [0x40_12_34] }),
          sampleRecord({ id: 2, period: 7, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([
      `CPU profile`,
      `Page fault profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
      `Recorded 7 page faults over 1 sample (7 page faults per sample).`,
    ])
  })

  test(`a mapping made later covers what an earlier one had of its range`, () => {
    // A region is unmapped and a larger library mapped over where it was. The
    // kernel reports no unmapping, so only the later mapping's time states
    // which one an address in the overlap belongs to.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/src/gone`,
            time: 1,
          }),
          mmapRecord({
            start: 0x3f_f0_00,
            length: 0x3_00_00,
            path: `/usr/lib/libnew.so`,
            time: 2,
          }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_10_00], time: 3 }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x2000`,
          Location: `/usr/lib/libnew.so`,
        },
      ],
    ])
  })

  test(`a sample resolves against the mappings its process had when it was taken`, () => {
    // The process maps one program, execs another over the same addresses,
    // and is sampled once under each. The later exec is written first, as a
    // record from another CPU's buffer would be.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          commRecord({ exec: true, time: 4 }),
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/bin/first`,
            time: 1,
          }),
          commRecord({ exec: true, time: 2 }),
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/bin/second`,
            time: 3,
          }),
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/bin/third`,
            time: 5,
          }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34], time: 1 }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34], time: 3 }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x40_12_34], time: 6 }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/bin/first`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/bin/second`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/bin/third`,
        },
      ],
    ])
  })

  test(`processes that fork each other repeatedly do not multiply their mappings`, () => {
    const forks = Array.from({ length: 100 }, (_, index) => [
      forkRecord({ pid: 2, parentPid: 1, time: 2 * index + 1 }),
      forkRecord({ pid: 1, parentPid: 2, time: 2 * index + 2 }),
    ]).flat()

    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          ...forks,
          sampleRecord({
            pid: 2,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 300,
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`a process inherits through a parent with no mappings of its own`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          commRecord({ pid: 1, time: 5, exec: true }),
          forkRecord({ pid: 2, parentPid: 1, time: 2 }),
          forkRecord({ pid: 3, parentPid: 2, time: 3 }),
          forkRecord({ pid: 4, parentPid: 1, time: 6 }),
          sampleRecord({
            pid: 3,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 7,
          }),
          sampleRecord({
            pid: 4,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 7,
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
        {
          '%': `50.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x401234`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`a mapping inherited again covers one made at the same time by the pid's previous process`, () => {
    const mapping = { start: 0x40_00_00, length: 0x1_00_00, time: 1 }

    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({ pid: 1, path: `/src/parent`, ...mapping }),
          forkRecord({ pid: 2, parentPid: 1, time: 1 }),
          mmapRecord({ pid: 2, path: `/src/previous`, ...mapping }),
          forkRecord({ pid: 2, parentPid: 1, time: 2 }),
          sampleRecord({
            pid: 2,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 3,
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/parent`,
        },
      ],
    ])
  })

  test(`a forked process inherits the mappings its parent had when it forked`, () => {
    // The kernel reports the parent's mappings and the fork, and nothing about
    // the child's copy of the address space. A grandchild inherits through its
    // parent, and a fork perf synthesized for an already-running process
    // inherits nothing, since that process's own mappings follow it.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          mmapRecord({
            pid: 1,
            start: 0x50_00_00,
            length: 0x1_00_00,
            path: `/src/after-fork`,
            time: 5,
          }),
          forkRecord({ pid: 2, parentPid: 1, time: 2 }),
          forkRecord({ pid: 3, parentPid: 2, time: 3 }),
          forkRecord({ pid: 4, parentPid: 1, time: 0, synthesized: true }),
          sampleRecord({
            pid: 2,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 6,
          }),
          sampleRecord({
            pid: 2,
            callchain: [CONTEXT_USER, 0x50_12_34],
            time: 6,
          }),
          sampleRecord({
            pid: 3,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 6,
          }),
          sampleRecord({
            pid: 4,
            callchain: [CONTEXT_USER, 0x40_12_34],
            time: 6,
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x501234`,
          Location: `<unknown>`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x401234`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`a kernel address is named by its offset from the start of the kernel`, () => {
    // Perf maps the kernel at the address it booted to and states that same
    // address as the file offset, so the offset from the mapping's start is
    // what stays the same across boots.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({
            start: 0x10_00_00_00,
            length: 0x1_00_00_00,
            pageOffset: 0x10_00_00_00,
            path: `[kernel.kallsyms]_text`,
            misc: KERNEL_MISC,
          }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [CONTEXT_KERNEL, 0x10_00_10_00],
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `[kernel.kallsyms]`,
        },
      ],
    ])
  })

  test(`an address at the end of a kernel mapping resolves to it`, () => {
    // Above 2^53 a number holds every 2048th address, so an address in a
    // mapping's last kilobyte rounds up to its end when compared as one.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({
            start: [0xff_ff_80_00, 0x7a_3c_00_00],
            length: 0x1_d0_00,
            path: `[fakeowner]`,
            misc: KERNEL_MISC,
          }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [CONTEXT_KERNEL, [0xff_ff_80_00, 0x7a_3d_cf_f8]],
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1cff8`,
          Location: `[fakeowner]`,
        },
      ],
    ])
  })

  test(`a sample whose call chain resolved to no frame keeps its executing address`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          sampleRecord({ ip: 0x40_12_34, callchain: [] }),
          sampleRecord({ ip: 0x40_12_34, callchain: [CONTEXT_USER] }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`a sample whose call chain resolved to no frame and that records no address is stackless`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ sampleType: NO_IP_SAMPLE_TYPE }],
        records: [
          workloadMapping,
          sampleRecord({ ip: null, callchain: [CONTEXT_USER, 0x40_12_34] }),
          sampleRecord({ ip: null, callchain: [] }),
          sampleRecord({ ip: null, callchain: [CONTEXT_USER] }),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 3.0ms over 3 samples (1.0ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `2.0ms`,
          Samples: `2`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
        {
          '%': `33.3%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
  })

  test(`a kernel module is kernel code, whether or not its file was found`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({
            start: 0x10_00_00_00,
            length: 0x1_00_00,
            path: `/lib/modules/6.8.0/kernel/fs/ext4/ext4.ko.zst`,
            misc: KERNEL_MISC,
          }),
          mmapRecord({
            start: 0x10_01_00_00,
            length: 0x1_00_00,
            path: `[shiftfs]`,
            misc: KERNEL_MISC,
          }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [CONTEXT_KERNEL, 0x10_00_10_00],
          }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [CONTEXT_KERNEL, 0x10_01_10_00],
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `/lib/modules/6.8.0/kernel/fs/ext4/ext4.ko.zst`,
        },
        {
          '%': `50.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `[shiftfs]`,
        },
      ],
    ])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Kernel`, '%': `100.0%`, Time: `2.0ms`, Samples: `2` }],
    ])
  })

  test(`a hardware event on a hybrid CPU is named by its low bits`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [
          {
            type: 0,
            config: 0x4_00_00_00_00,
            freq: false,
            samplePeriod: 1000,
          },
        ],
        records: [
          workloadMapping,
          sampleRecord({ period: 1000, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU cycles profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 1,000 cycles over 1 sample (1,000 cycles per sample).`,
    ])
  })

  test(`an address in anonymous memory is jit code`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({ start: 0x7f_00_00, length: 0x1_00_00, path: `//anon` }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x7f_10_00] }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `//anon`,
        },
      ],
    ])
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `JIT`, '%': `100.0%`, Time: `1.0ms`, Samples: `1` }],
    ])
  })

  test(`events laying their samples out differently each read with their own layout`, () => {
    // The fault event's samples carry the CPU that took them; the clock
    // event's don't. Their ids sit at the same position, as perf requires of
    // events recorded together.
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [
          { config: 0, ids: [1], sampleType: MULTI_EVENT_SAMPLE_TYPE },
          { config: 2, ids: [2], sampleType: MULTI_EVENT_CPU_SAMPLE_TYPE },
        ],
        features: [
          eventDescFeature([
            { name: `cpu-clock`, ids: [1] },
            { name: `page-faults`, ids: [2] },
          ]),
        ],
        records: [
          mmapRecord({
            start: 0x40_00_00,
            length: 0x1_00_00,
            path: `/src/workload`,
            id: 1,
          }),
          sampleRecord({ id: 1, period: 2_000_000, callchain: [0x40_12_34] }),
          sampleRecord({ id: 2, cpu: 3, period: 7, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 2.0ms over 1 sample (2.0ms per sample).`,
      `Recorded 7 page faults over 1 sample (7 page faults per sample).`,
    ])
  })

  test(`an event's PMU and modifiers don't change what it measures`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ type: 0, config: 0, freq: false, samplePeriod: 1000 }],
        features: [eventDescFeature([{ name: `cpu_core/cycles/P`, ids: [] }])],
        records: [
          workloadMapping,
          sampleRecord({ period: 1000, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`CPU cycles profile`])
    expect(summaryLines(md)).toStrictEqual([
      `Recorded 1,000 cycles over 1 sample (1,000 cycles per sample).`,
    ])
  })

  test(`a tracepoint keeps the event name after its subsystem's colon`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ type: 2, config: 1234, freq: false, samplePeriod: 1 }],
        features: [eventDescFeature([{ name: `kmem:kmalloc`, ids: [] }])],
        records: [
          workloadMapping,
          sampleRecord({ period: 1, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(profileTitles(md)).toStrictEqual([`kmem:kmalloc profile`])
  })

  test(`the streaming parse reads what the whole-file parse does`, async () => {
    const bytes = makePerf({
      records: [workloadMapping, sampleRecord({ callchain: [0x40_12_34] })],
    })

    await expect(
      convertToMdAsync(perfFormatSpec, streamOf(...chunk(bytes, 7)), options()),
    ).resolves.toBe(convertBytesToMd(perfFormatSpec, bytes, options()))
  })
})

describe(`malformed recordings`, () => {
  const options = () =>
    normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true })
  const originLogs = [
    `debug: origin candidates, in priority order: simpleperf, perf`,
    `info: fallback origin: perf`,
    `debug: no entry marked another origin`,
  ]

  test(`rejects a data section of size 0`, () => {
    expect(() => parsePerf(makePerf(), noopRecordTally)).toThrow(
      `data section size is 0, which perf record leaves when it is not properly terminated`,
    )
  })

  test(`rejects a file shorter than its header`, () => {
    expect(() =>
      parsePerf(makePerf().subarray(0, 64), noopRecordTally),
    ).toThrow(`truncated header, got: 64 bytes`)
  })

  const cpuClock = { config: 0, ids: [1], sampleType: MULTI_EVENT_SAMPLE_TYPE }
  const cpuClockAgain = {
    config: 0,
    ids: [2],
    sampleType: MULTI_EVENT_SAMPLE_TYPE,
  }

  test(`skips a sample whose event ID matches none of several events that set sample_id_all, with a warning`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [cpuClock, cpuClockAgain],
        records: [
          workloadMapping,
          sampleRecord({ id: 1, callchain: [0x40_12_34] }),
          sampleRecord({ id: 9, callchain: [0x40_12_34] }),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectLogs([
      ...originLogs,
      `warn: skipped 1 sample with an event ID no attribute lists`,
    ])
  })

  test.each([
    { case: `one event is recorded`, events: [cpuClock], id: 9 },
    { case: `the ID is 0`, events: [cpuClock, cpuClockAgain], id: 0 },
    {
      case: `sample_id_all is unset`,
      events: [cpuClock, cpuClockAgain],
      id: 9,
      sampleIdAll: false,
    },
  ])(
    `attributes a sample whose event ID matches no event to the first event when $case`,
    ({ events, id, sampleIdAll }) => {
      const md = convertBytesToMd(
        perfFormatSpec,
        makePerf({
          events,
          sampleIdAll,
          records: [
            workloadMapping,
            sampleRecord({ id: 1, callchain: [0x40_12_34] }),
            sampleRecord({ id, callchain: [0x40_12_34] }),
          ],
        }),
        options(),
      )

      expect(summaryLines(md)).toStrictEqual([
        `Took 2.0ms over 2 samples (1.0ms per sample).`,
      ])
    },
  )

  const sample = sampleRecord({ callchain: [0x40_12_34] })

  test.each([
    { size: 24, reason: `ending before the fields its event records` },
    { size: 40, reason: `ending before its call chain` },
    { size: 48, reason: `with a call chain running past its record` },
  ])(
    `skips a sample record cut to $size bytes, with a warning`,
    ({ size, reason }) => {
      const md = convertBytesToMd(
        perfFormatSpec,
        makePerf({
          records: [workloadMapping, truncatedRecord(sample, size), sample],
        }),
        options(),
      )

      expect(summaryLines(md)).toStrictEqual([
        `Took 1.0ms over 1 sample (1.0ms per sample).`,
      ])
      expectLogs([...originLogs, `warn: skipped 1 sample ${reason}`])
    },
  )

  test(`skips a sample record ending before its event ID, with a warning`, () => {
    const withId = sampleRecord({ id: 1, callchain: [0x40_12_34] })
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [cpuClock, cpuClockAgain],
        records: [workloadMapping, truncatedRecord(withId, 24), withId],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectLogs([
      ...originLogs,
      `warn: skipped 1 sample ending before its event ID`,
    ])
  })

  test(`skips a sample record ending before its copied user stack, dropping the frames it read`, () => {
    const withStack = sampleRecord({
      callchain: [0x40_56_78],
      stackCopy: new Uint8Array(0),
    })
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ sampleType: 0x127 + STACK_USER_SAMPLE_TYPE }],
        records: [
          workloadMapping,
          truncatedRecord(withStack, withStack.length - 8),
          sampleRecord({
            callchain: [0x40_12_34],
            stackCopy: new Uint8Array(0),
          }),
        ],
      }),
      options(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1234`,
          Location: `/src/workload`,
        },
      ],
    ])
    expectLogs([
      ...originLogs,
      `warn: skipped 1 sample ending before its copied user stack`,
    ])
  })

  test.each([
    {
      case: `a mapping record ending before its filename`,
      record: truncatedRecord(
        mmapRecord({ start: 0x7f_00_00, path: `/usr/lib/libc.so.6` }),
        40,
      ),
      warning: `skipped 1 mapping record ending before its filename`,
    },
    {
      case: `a command record ending before its process ID`,
      record: truncatedRecord(commRecord({ exec: true }), 8),
      warning: `skipped 1 command record ending before its process ID`,
    },
    {
      case: `a fork record ending before its time`,
      record: truncatedRecord(forkRecord({ pid: 2, parentPid: 1 }), 24),
      warning: `skipped 1 fork record ending before its time`,
    },
  ])(`skips $case, with a warning`, ({ record, warning }) => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({ records: [workloadMapping, record, sample] }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectLogs([...originLogs, `warn: ${warning}`])
  })

  test(`rejects a recording whose every sample record is cut short`, () => {
    expect(() =>
      convertBytesToMd(
        perfFormatSpec,
        makePerf({
          records: [workloadMapping, truncatedRecord(sample, 40)],
        }),
        options(),
      ),
    ).toThrow(
      `no usable records because the parser skipped 1 sample ending before its call chain`,
    )
  })

  test(`skips trailing bytes that don't form a record, with a warning`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          sampleRecord({ callchain: [0x40_12_34] }),
          new Uint8Array(4),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectLogs([...originLogs, `warn: skipped 4 bytes after the last record`])
  })
})
