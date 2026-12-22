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
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { perfFormatSpec } from './index.ts'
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

const options = () =>
  normalizeProfileToMdOptions({ baseURL: `/`, showEntry: () => true })

describe(`matches`, () => {
  test(`accepts a file beginning with the magic`, () => {
    expect(perfFormatSpec.matches(makePerf())).toBe(true)
  })

  test.each([`PERFILE`, `{"json": 1}`, ``])(
    `rejects bytes that don't begin with the magic: %j`,
    text => {
      expect(perfFormatSpec.matches(new TextEncoder().encode(text))).toBe(false)
    },
  )

  test.each([
    { magic: `2ELIFREP`, reason: `opposite byte order` },
    { magic: `PERFFILE`, reason: `PERFFILE` },
  ])(
    `accepts the magic $magic, which parse rejects with the reason`,
    ({ magic, reason }) => {
      const bytes = makePerf({ magic })

      expect(perfFormatSpec.matches(bytes)).toBe(true)
      expect(() => perfFormatSpec.parse(bytes, noopRecordTally)).toThrow(reason)
    },
  )
})

describe(`parse`, () => {
  test(`rejects a file without the magic`, () => {
    expect(() =>
      perfFormatSpec.parse(
        new TextEncoder().encode(`not perf.data`),
        noopRecordTally,
      ),
    ).toThrow(`missing the PERFILE2 magic`)
  })

  test(`rejects a recording streamed to a pipe`, () => {
    expect(() =>
      perfFormatSpec.parse(makePerf({ headerSize: 16 }), noopRecordTally),
    ).toThrow(`pipe`)
  })

  test(`rejects a header of an unknown length`, () => {
    expect(() =>
      perfFormatSpec.parse(makePerf({ headerSize: 96 }), noopRecordTally),
    ).toThrow(`got: 96`)
  })

  test(`rejects a compressed recording`, () => {
    expect(() =>
      perfFormatSpec.parse(
        makePerf({ features: [{ bit: 27, payload: new Uint8Array(8) }] }),
        noopRecordTally,
      ),
    ).toThrow(`perf record -z`)
  })

  test.each([
    { writer: `perf`, features: [] },
    {
      writer: `simpleperf`,
      features: [{ bit: 129, payload: new Uint8Array(8) }],
    },
  ])(
    `rejects a $writer recording whose user stacks need unwinding from a stack copy`,
    ({ features }) => {
      const bytes = makePerf({
        events: [{ sampleType: 0x127 + STACK_USER_SAMPLE_TYPE }],
        features,
        records: [
          workloadMapping,
          sampleRecord({
            callchain: [0x40_12_34],
            stackCopy: new Uint8Array(16),
          }),
        ],
      })

      expect(() => perfFormatSpec.parse(bytes, noopRecordTally)).toThrow(
        `--call-graph dwarf`,
      )
    },
  )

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

    expect(() =>
      perfFormatSpec.parse(bytes.subarray(0, -8), noopRecordTally),
    ).toThrow(`data section runs past the end of the file`)
  })
})

describe(`origin hint`, () => {
  test(`a feature section from simpleperf's own range identifies the writer`, () => {
    const withSimpleperfFeature = makePerf({
      features: [{ bit: 129, payload: new Uint8Array(8) }],
      records: [sampleRecord({ callchain: [0x40_12_34] })],
    })

    expect(
      perfFormatSpec.parse(withSimpleperfFeature, noopRecordTally)[0]
        ?.originHint,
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
      ORIGIN_CANDIDATES_LOG,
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

    expect(
      perfFormatSpec.parse(fromPerf, noopRecordTally)[0]?.originHint,
    ).toBeUndefined()
  })
})

describe(`convert`, () => {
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
      `Spent 2.0ms over 2 samples (1.0ms per sample).`,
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

  test(`a call chain resolves each address in the mappings of the context above it`, () => {
    // The process maps a file over the same addresses as the kernel.
    const range = { start: 0x40_00_00, length: 0x1_00_00 }

    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          mmapRecord({ ...range, path: `/src/workload` }),
          mmapRecord({ ...range, path: `[shiftfs]`, misc: KERNEL_MISC }),
          sampleRecord({
            misc: KERNEL_MISC,
            callchain: [CONTEXT_KERNEL, 0x40_10_00, CONTEXT_USER, 0x40_12_34],
          }),
        ],
      }),
      options(),
    )

    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `[shiftfs]`,
        },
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

  test(`an address between two mappings resolves to neither`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        records: [
          workloadMapping,
          mmapRecord({
            start: 0x7f_00_00,
            length: 0x1_00_00,
            path: `/usr/lib/libc.so.6`,
          }),
          sampleRecord({ callchain: [CONTEXT_USER, 0x60_00_00] }),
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
          Function: `0x600000`,
          Location: `<unknown>`,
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
          Function: `0x401234`,
          Location: `<unknown>`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x501234`,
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
      `Spent 3.0ms over 3 samples (1.0ms per sample).`,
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

  test(`an address in a kernel module is named by its offset into it, whether or not its file was found`, () => {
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
          Location: `[shiftfs]`,
        },
        {
          '%': `50.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `0x1000`,
          Location: `/lib/modules/6.8.0/kernel/fs/ext4/ext4.ko.zst`,
        },
      ],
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

  test(`each recorded event becomes its own call stack profile, read with its own sample layout and units`, () => {
    // The clock event's period counts nanoseconds, and the fault event's counts
    // faults. The fault event's samples carry the CPU that took them, and the clock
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

    expect(profileTitles(md)).toStrictEqual([
      `CPU profile`,
      `Page fault profile`,
    ])
    expect(summaryLines(md)).toStrictEqual([
      `Spent 2.0ms over 1 sample (2.0ms per sample).`,
      `Recorded 7 page faults over 1 sample (7 page faults per sample).`,
    ])
  })

  test(`states the time from the first sample to the last of any event on each profile`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [
          { config: 0, ids: [1], sampleType: MULTI_EVENT_SAMPLE_TYPE },
          { config: 2, ids: [2], sampleType: MULTI_EVENT_SAMPLE_TYPE },
        ],
        records: [
          sampleRecord({ id: 1, time: 3_000_000_000, period: 500_000_000 }),
          sampleRecord({ id: 2, time: 5_000_000_000, period: 7 }),
          sampleRecord({ id: 1, time: 1_000_000_000, period: 500_000_000 }),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 1.00s over 2 samples (500.0ms per sample) in a 4.00s recording (0.25 cores busy on average).`,
      `Recorded 7 page faults over 1 sample (7 page faults per sample) in a 4.00s recording.`,
    ])
  })

  test(`states no busy cores for clock samples of an idle CPU`, () => {
    const md = convertBytesToMd(
      perfFormatSpec,
      makePerf({
        events: [{ config: 0 }],
        records: [
          sampleRecord({ time: 1_000_000_000, period: 500_000_000 }),
          sampleRecord({ pid: 0, time: 3_000_000_000, period: 500_000_000 }),
        ],
      }),
      options(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 1.00s over 2 samples (500.0ms per sample) in a 2.00s recording.`,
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
})

describe(`malformed recordings`, () => {
  test(`rejects a data section of size 0`, () => {
    expect(() => perfFormatSpec.parse(makePerf(), noopRecordTally)).toThrow(
      `data section size is 0, which perf record leaves when it is not properly terminated`,
    )
  })

  test(`rejects a file shorter than its header`, () => {
    expect(() =>
      perfFormatSpec.parse(makePerf().subarray(0, 64), noopRecordTally),
    ).toThrow(`truncated header, got: 64 bytes`)
  })

  test(`rejects a file shorter than its header whose sections are empty`, () => {
    const bytes = new Uint8Array(103)
    bytes.set(new TextEncoder().encode(`PERFILE2`))
    bytes[8] = 104

    expect(() => perfFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `truncated header, got: 103 bytes`,
    )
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
      `Spent 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectWarnings([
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
        `Spent 2.0ms over 2 samples (1.0ms per sample).`,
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
        `Spent 1.0ms over 1 sample (1.0ms per sample).`,
      ])
      expectWarnings([`warn: skipped 1 sample ${reason}`])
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
      `Spent 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 1 sample ending before its event ID`])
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
    expectWarnings([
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
      `Spent 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectWarnings([`warn: ${warning}`])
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
      `Spent 1.0ms over 1 sample (1.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 4 bytes after the last record`])
  })
})
