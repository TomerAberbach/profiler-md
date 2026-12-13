import { describe, expect, test } from 'vitest'
import { streamOf } from '../../helpers/bytes.ts'
import { chunk } from '../../helpers/testing.ts'
import {
  callTreeLines,
  selfSizeTables,
  totalSizeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { tablesAt } from '../../modalities/trace/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  expectWarnings,
  linesTables,
  profileTitles,
  summaryLines,
} from '../../testing.ts'
import { diffProfiles } from '../index.ts'
import { convertBytesToMd, convertToMdAsync } from '../testing.ts'
import { massifFormatSpec } from './index.ts'
import { makeMassif } from './testing.ts'

const options = normalizeProfileToMdOptions({ baseURL: `/app` })

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(massifFormatSpec, bytes, options)

const ROOT = `(heap allocation functions) malloc/new/new[], --alloc-fns, etc.`

const encode = (text: string): Uint8Array => new TextEncoder().encode(text)

describe(`matches`, () => {
  test.each([
    { scenario: `a file with snapshots`, bytes: makeMassif([{}]) },
    { scenario: `a file with no snapshot`, bytes: makeMassif([]) },
    {
      scenario: `a command with a line ending in an argument`,
      bytes: makeMassif([{}], { cmd: `./app first\nsecond` }),
    },
    {
      scenario: `an execution tree the parser rejects`,
      bytes: makeMassif([{}], { desc: `xtree.produce_report` }),
    },
  ])(`accepts $scenario`, ({ bytes }) => {
    expect(massifFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    { scenario: `an empty input`, bytes: new Uint8Array(0) },
    {
      scenario: `headers in another order`,
      bytes: encode(`cmd: a\ndesc: b\n`),
    },
    {
      scenario: `headers without a time unit`,
      bytes: encode(`desc: a\ncmd: b\nevents: Ir\n`),
    },
    {
      scenario: `a leading NUL byte`,
      bytes: encode(`\0desc: a\ncmd: b\ntime_unit: i\n`),
    },
  ])(`rejects $scenario`, ({ bytes }) => {
    expect(massifFormatSpec.matches(bytes)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`converts the peak snapshot, and how much memory each snapshot held`, () => {
    const md = convert(
      makeMassif([
        { time: 0 },
        {
          time: 10,
          heap: 400,
          extraHeap: 16,
          treeType: `peak`,
          tree: [
            `n2: 400 ${ROOT}`,
            ` n1: 300 0x1: parse (/app/parse.c:7)`,
            `  n0: 300 0x2: main (/app/main.c:3)`,
            ` n0: 100 0x3: main (/app/main.c:4)`,
          ],
        },
        { time: 20, heap: 50, extraHeap: 8 },
      ]),
    )

    expect(profileTitles(md)).toStrictEqual([`Retained heap profile`, `Trace`])
    expect(summaryLines(md)).toStrictEqual([
      `Retained 400\u{A0}B.`,
      `Recorded 6 readings.`,
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `300 B`,
          Function: `parse`,
          Location: `./parse.c`,
        },
        {
          '%': `25.0%`,
          Size: `100 B`,
          Function: `main`,
          Location: `./main.c`,
        },
      ],
    ])
    expect(totalSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `400 B`,
          Function: `main`,
          Location: `./main.c`,
        },
        {
          '%': `75.0%`,
          Size: `300 B`,
          Function: `parse`,
          Location: `./parse.c`,
        },
      ],
    ])
    expect(linesTables(md, `parse`)).toStrictEqual([
      [{ '%': `100.0%`, Size: `300 B`, Location: `./parse.c:7` }],
    ])
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          Gauge: `extra heap`,
          Readings: `3`,
          Min: `0 B`,
          Max: `16 B`,
          First: `0 B`,
          Last: `8 B`,
          Trend: `▁█▅`,
        },
        {
          Gauge: `heap`,
          Readings: `3`,
          Min: `0 B`,
          Max: `400 B`,
          First: `0 B`,
          Last: `50 B`,
          Trend: `▁█▂`,
        },
      ],
    ])
  })

  test(`converts the largest detailed snapshot of a file that marks no peak`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 10,
          tree: [`n1: 10 ${ROOT}`, ` n0: 10 0x1: first (/app/a.c:1)`],
        },
        {
          heap: 30,
          tree: [`n1: 30 ${ROOT}`, ` n0: 30 0x2: largest (/app/a.c:2)`],
        },
        {
          heap: 20,
          tree: [`n1: 20 ${ROOT}`, ` n0: 20 0x3: last (/app/a.c:3)`],
        },
      ]),
    )

    expect(profileTitles(md)).toStrictEqual([`Retained heap profile`, `Trace`])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `30 B`,
          Function: `largest`,
          Location: `./a.c`,
        },
      ],
    ])
  })

  test(`converts the marked peak of a file with a larger detailed snapshot`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 10,
          treeType: `peak`,
          tree: [`n1: 10 ${ROOT}`, ` n0: 10 0x1: peak (/app/a.c:1)`],
        },
        {
          heap: 11,
          tree: [`n1: 11 ${ROOT}`, ` n0: 11 0x2: later (/app/a.c:2)`],
        },
      ]),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `10 B`,
          Function: `peak`,
          Location: `./a.c`,
        },
      ],
    ])
  })

  test(`keeps the bytes below the threshold under the node they were left out of`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 100,
          treeType: `peak`,
          tree: [
            `n2: 100 ${ROOT}`,
            ` n2: 90 0x1: parse (/app/parse.c:7)`,
            `  n0: 85 0x2: main (/app/main.c:3)`,
            `  n0: 5 in 3 places, all below massif's threshold (1.00%)`,
            ` n0: 10 in 1 place, below massif's threshold (1.00%)`,
          ],
        },
      ]),
    )

    expect(callTreeLines(md)).toStrictEqual([
      [
        `├── 85\u{A0}B (85.0%) main at ./main.c`,
        `│   └── 85\u{A0}B (85.0%, self 90.0% globally) parse at ./parse.c`,
        `└── 15\u{A0}B (15.0%) truncated`,
        `    ├── 10\u{A0}B (10.0%) (no call stack)`,
        `    └── 5\u{A0}B (5.0%) parse at ./parse.c`,
      ],
    ])
  })

  test(`titles the pages a program mapped as mapped pages`, () => {
    const md = convert(
      makeMassif(
        [
          {
            heap: 4096,
            tree: [
              `n1: 4096 (page allocation syscalls) mmap/mremap/brk, --alloc-fns, etc.`,
              ` n0: 4096 0x1: mmap (/app/mmap.c:1)`,
            ],
          },
        ],
        { desc: `--pages-as-heap=yes` },
      ),
    )

    expect(profileTitles(md)).toStrictEqual([`Mapped pages profile`, `Trace`])
    expect(summaryLines(md)[0]).toBe(`Held 4\u{A0}KiB.`)
  })

  test(`attributes the bytes a node's children leave over to the node`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 100,
          treeType: `peak`,
          tree: [
            `n1: 100 ${ROOT}`,
            ` n1: 100 0x1: parse (/app/parse.c:7)`,
            `  n0: 60 0x2: main (/app/main.c:3)`,
          ],
        },
      ]),
    )

    expect(totalSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Function: `parse`,
          Location: `./parse.c`,
        },
        {
          '%': `60.0%`,
          Size: `60 B`,
          Function: `main`,
          Location: `./main.c`,
        },
      ],
    ])
  })

  test(`shows the stacks and the time of a file that measures both`, () => {
    const md = convert(
      makeMassif(
        [
          { time: 0, stacks: 100 },
          { time: 10, heap: 200, stacks: 300 },
        ],
        { timeUnit: `ms` },
      ),
    )

    expect(summaryLines(md)).toStrictEqual([`Recorded 4 readings over 10.0ms.`])
    expect(
      tablesAt(md, [`Gauges`]).map(rows =>
        rows.map(({ Gauge, Max }) => ({ Gauge, Max })),
      ),
    ).toStrictEqual([
      [
        { Gauge: `heap`, Max: `200 B at 10.0ms` },
        { Gauge: `stacks`, Max: `300 B at 10.0ms` },
      ],
    ])
  })

  test.each([
    { desc: `--pages-as-heap=yes`, gauge: `mapped pages` },
    { desc: `--pages-as-heap=no --threshold=2`, gauge: `heap` },
  ])(`names the gauge of $desc as $gauge`, ({ desc, gauge }) => {
    const md = convert(makeMassif([{ heap: 4096 }, { heap: 0 }], { desc }))

    expect(
      tablesAt(md, [`Gauges`]).map(rows => rows.map(({ Gauge }) => Gauge)),
    ).toStrictEqual([[gauge]])
  })

  test(`parses a stream across chunk boundaries like a buffer`, async () => {
    const bytes = makeMassif([
      { heap: 30, tree: [`n1: 30 ${ROOT}`, ` n0: 30 0x2: main (/app/a.c:2)`] },
    ])

    const md = await convertToMdAsync(
      massifFormatSpec,
      streamOf(...chunk(bytes, 7)),
      options,
    )

    expect(md).toBe(convert(bytes))
  })
})

describe(`malformed files`, () => {
  test(`rejects an execution tree of --xtree-memory`, () => {
    expect(() =>
      convert(makeMassif([{}], { desc: `xtree.produce_report` })),
    ).toThrow(`unsupported execution tree of Valgrind's --xtree-memory`)
  })

  test(`rejects a file with no snapshot`, () => {
    expect(() => convert(makeMassif([]))).toThrow(`no snapshots`)
  })

  test(`skips a line of another shape, a node without a parent, and a snapshot missing a field`, () => {
    const complete = new TextDecoder().decode(
      makeMassif([
        {
          heap: 30,
          tree: [
            `n1: 30 ${ROOT}`,
            ` n0: 30 0x2: main (/app/a.c:2)`,
            `    n0: 30 0x3: orphan (/app/a.c:3)`,
            `damaged`,
          ],
        },
      ]),
    )

    const md = convert(encode(`${complete}snapshot=1\ntime=5\nsnapshot=2\n`))

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `30 B`,
          Function: `main`,
          Location: `./a.c`,
        },
      ],
    ])
    expectWarnings([
      `warn: skipped 1 heap tree node without a parent`,
      `warn: skipped 1 line of another shape`,
      `warn: skipped 1 snapshot missing a field`,
      `warn: the input ends before the end of its last snapshot`,
    ])
  })

  test(`skips the children of a node whose line is unreadable`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 100,
          treeType: `peak`,
          tree: [
            `n2: 100 ${ROOT}`,
            ` n1: 60 0x1: parse (/app/parse.c:7)`,
            `  n0: 60 0x2: main (/app/main.c:3)`,
            ` n1: damaged`,
            `  n0: 40 0x4: orphan (/app/main.c:9)`,
          ],
        },
      ]),
    )

    expect(callTreeLines(md)).toStrictEqual([
      [
        `├── 60\u{A0}B (60.0%) main at ./main.c`,
        `│   └── 60\u{A0}B (60.0%) parse at ./parse.c`,
        `└── 40\u{A0}B (40.0%) truncated`,
        `    └── 40\u{A0}B (40.0%) (no call stack)`,
      ],
    ])
    expectWarnings([
      `warn: skipped 1 line of another shape`,
      `warn: skipped 1 heap tree node without a parent`,
      `warn: the input ends before the end of its last snapshot`,
    ])
  })

  test.each([
    { cut: `before its tree`, tree: [] },
    {
      cut: `inside its tree`,
      tree: [`n2: 300 ${ROOT}`, ` n0: 60 0x2: later (/app/a.c:2)`],
    },
  ])(
    `converts the complete tree before a peak snapshot cut $cut`,
    ({ tree }) => {
      const md = convert(
        makeMassif([
          {
            heap: 200,
            tree: [`n1: 200 ${ROOT}`, ` n0: 200 0x1: main (/app/a.c:1)`],
          },
          { heap: 300, treeType: `peak`, tree },
        ]),
      )

      expect(selfSizeTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Size: `200 B`,
            Function: `main`,
            Location: `./a.c`,
          },
        ],
      ])
      expectWarnings([
        `warn: the input ends before the end of its last snapshot`,
      ])
    },
  )

  test(`reads a line of bytes below the threshold that a cut ends inside`, () => {
    const md = convert(
      makeMassif([
        {
          heap: 100,
          treeType: `peak`,
          tree: [
            `n2: 100 ${ROOT}`,
            ` n0: 60 0x1: main (/app/main.c:3)`,
            ` n0: 40 in 17 places, all bel`,
          ],
        },
      ]),
    )

    expect(callTreeLines(md)).toStrictEqual([
      [
        `├── 60\u{A0}B (60.0%) main at ./main.c`,
        `└── 40\u{A0}B (40.0%) truncated`,
        `    └── 40\u{A0}B (40.0%) (no call stack)`,
      ],
    ])
  })

  test.each([
    {
      cut: `inside a snapshot's fields`,
      end: `snapshot=1\ntime=5\nmem_heap_B=`,
    },
    {
      cut: `inside a tree type`,
      end: `snapshot=1\ntime=5\nmem_heap_B=3\nmem_heap_extra_B=0\nmem_stacks_B=0\nheap_tree=det`,
    },
    {
      cut: `before a tree`,
      end: `snapshot=1\ntime=5\nmem_heap_B=3\nmem_heap_extra_B=0\nmem_stacks_B=0\nheap_tree=detailed\n`,
    },
    {
      cut: `inside a tree`,
      end: `snapshot=1\ntime=5\nmem_heap_B=3\nmem_heap_extra_B=0\nmem_stacks_B=0\nheap_tree=detailed\nn1: 3 ${ROOT}\n`,
    },
  ])(`converts the part of a file cut $cut`, ({ end }) => {
    const complete = new TextDecoder().decode(makeMassif([{ heap: 30 }]))

    const md = convert(encode(`${complete}${end}`))

    expect(profileTitles(md).at(-1)).toBe(`Trace`)
    expectWarnings([`warn: the input ends before the end of its last snapshot`])
  })

  test(`leaves the callers unknown of the bytes a cut tree is missing`, () => {
    const cutTree = makeMassif([
      {
        heap: 100,
        treeType: `peak`,
        tree: [`n2: 100 ${ROOT}`, ` n0: 60 0x2: main (/app/main.c:3)`],
      },
    ])

    const md = convert(cutTree)

    expect(callTreeLines(md)).toStrictEqual([
      [
        `├── 60\u{A0}B (60.0%) main at ./main.c`,
        `└── 40\u{A0}B (40.0%) truncated`,
        `    └── 40\u{A0}B (40.0%) (no call stack)`,
      ],
    ])
    expectWarnings([`warn: the input ends before the end of its last snapshot`])
  })
})

describe(`diff`, () => {
  test(`pairs functions whose addresses and lines moved`, () => {
    const base = makeMassif([
      {
        heap: 100,
        treeType: `peak`,
        tree: [`n1: 100 ${ROOT}`, ` n0: 100 0x1: parse (/app/parse.c:7)`],
      },
    ])
    const current = makeMassif([
      {
        heap: 150,
        treeType: `peak`,
        tree: [`n1: 150 ${ROOT}`, ` n0: 150 0x9: parse (/app/parse.c:9)`],
      },
    ])

    const md = diffProfiles(base, current, { baseURL: `/app` })

    expect(profileTitles(md)).toStrictEqual([
      `Retained heap profile diff`,
      `Trace diff`,
    ])
    expect(summaryLines(md)[0]).toBe(
      `Retained 100\u{A0}B → 150\u{A0}B (+50\u{A0}B, +50.0%).`,
    )
  })

  test(`pairs a marked peak with the largest snapshot of a file without one`, () => {
    const tree = (bytes: number) => [
      `n1: ${bytes} ${ROOT}`,
      ` n0: ${bytes} 0x1: main (/app/main.c:3)`,
    ]
    const base = makeMassif([{ heap: 100, treeType: `peak`, tree: tree(100) }])
    const current = makeMassif([{ heap: 150, tree: tree(150) }])

    const md = diffProfiles(base, current, { baseURL: `/app` })

    expect(profileTitles(md)).toStrictEqual([
      `Retained heap profile diff`,
      `Trace diff`,
    ])
  })
})
