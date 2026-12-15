import { describe, expect, test } from 'vitest'
import {
  callTreeLines,
  selfWallClockSamplesTables,
  totalWallClockSamplesTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  categoryTables,
  expectWarnings,
  linesTables,
  profileTitles,
  rankingTables,
  summaryLines,
} from '../../testing.ts'
import { diffProfiles } from '../index.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { sampleFormatSpec } from './index.ts'
import { encodeLines, makeSampleReport } from './testing.ts'

const toMd = (bytes: Uint8Array): string =>
  convertBytesToMd(sampleFormatSpec, bytes, normalizeProfileToMdOptions())

describe(`matches`, () => {
  const title = `Analysis of sampling program (pid 42) every 1 millisecond`

  test.each([
    [`a report`, [title]],
    [`a report written to stdout, which opens with a blank line`, [``, title]],
    [
      `a report after the progress messages`,
      [
        `Sampling process 42 for 3 seconds with 1 millisecond of run time between samples`,
        `Sampling completed, processing symbols...`,
        title,
      ],
    ],
    [
      `a report after every message of a run that waits for its process`,
      [
        `Waiting for 'program' to appear...  program appeared.`,
        `Sampling process 42 for 1 second with 1 millisecond of run time between samples`,
        `Couldn't find _sigtramp symbol in expected dylibs`,
        `Found _sigtramp symbol after 5 tries`,
        `Sampling completed, processing symbols...`,
        `Sample analysis of process 42 written to file /tmp/program_2026-12-15_031138_ogV6.sample.txt`,
        ``,
        title,
      ],
    ],
    [
      `a Mac OS X 10.5 report`,
      [`Analysis of sampling pid 23077 every 10.000000 milliseconds`],
    ],
  ])(`accepts %s`, (_, lines) => {
    expect(sampleFormatSpec.matches(encodeLines(lines))).toBe(true)
  })

  test.each([
    [`empty input`, []],
    [`a title after other text`, [`Notes on a hang`, title]],
    [
      `progress messages with no report`,
      [
        `Sampling process 42 for 1 second with 1 millisecond of run time between samples`,
        `Sampling completed, processing symbols...`,
      ],
    ],
    [
      `a spindump report`,
      [`Date/Time:        2024-02-02 12:32:28.938 -0600`, `Steps: 1001`],
    ],
    [
      `a malloc_history report`,
      [`malloc_history Report Version:  2.0`, `Process: program [42]`],
    ],
  ])(`rejects %s`, (_, lines) => {
    expect(sampleFormatSpec.matches(encodeLines(lines))).toBe(false)
  })
})

describe(`rejections`, () => {
  test(`a report with no call graph is rejected`, () => {
    const report = encodeLines([
      `Analysis of sampling program (pid 42) every 1 millisecond`,
    ])

    expect(() => sampleFormatSpec.parse(report, noopRecordTally)).toThrow(
      `the input contains no call graph`,
    )
  })

  test(`a call graph inverted by filtercalltree is rejected`, () => {
    const report = makeSampleReport([
      `    7 work  (in program) + 8  [0x1010]`,
      `      7 main  (in program) + 8  [0x1020]`,
      `        7 Thread_1`,
    ])

    expect(() => sampleFormatSpec.parse(report, noopRecordTally)).toThrow(
      `the call graph lists no thread before its first function, as in a report inverted by filtercalltree`,
    )
  })
})

describe(`conversion`, () => {
  test(`attributes to each function the samples its callees do not account for`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1   DispatchQueue_1: com.apple.main-thread  (serial)`,
          `    + 10 main  (in program) + 8  [0x1020]`,
          `    +   6 work  (in program) + 8  [0x1010]`,
          `    +   ! 4 memmove  (in libc.dylib) + 4  [0x2004]`,
          `    +   1 idle  (in program) + 8  [0x1030]`,
          `    5 Thread_2: worker`,
          `      5 work  (in program) + 8  [0x1010]`,
        ],
        [`/app/program`, `/usr/lib/libc.dylib`],
      ),
    )

    expect(profileTitles(md)).toStrictEqual([`Wall clock sample profile`])
    expect(summaryLines(md)).toStrictEqual([`Collected 15 samples.`])
    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `46.7%`,
          'Wall clock samples': `7`,
          Function: `work`,
          Location: `/app/program`,
        },
        {
          '%': `26.7%`,
          'Wall clock samples': `4`,
          Function: `memmove`,
          Location: `/usr/lib/libc.dylib`,
        },
        {
          '%': `20.0%`,
          'Wall clock samples': `3`,
          Function: `main`,
          Location: `/app/program`,
        },
        {
          '%': `6.7%`,
          'Wall clock samples': `1`,
          Function: `idle`,
          Location: `/app/program`,
        },
      ],
    ])
    expect(totalWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `73.3%`,
          'Wall clock samples': `11`,
          Function: `work`,
          Location: `/app/program`,
        },
        {
          '%': `66.7%`,
          'Wall clock samples': `10`,
          Function: `main`,
          Location: `/app/program`,
        },
        {
          '%': `26.7%`,
          'Wall clock samples': `4`,
          Function: `memmove`,
          Location: `/usr/lib/libc.dylib`,
        },
        {
          '%': `6.7%`,
          'Wall clock samples': `1`,
          Function: `idle`,
          Location: `/app/program`,
        },
      ],
    ])
  })

  test(`sums a function's executing lines across the report's lines`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      10 outer(int volatile*)  (in program) + 8  [0x1020]  /src/a b.cpp:20`,
          `        7 work  (in program) + 24,28  [0x1010,0x1014]  /src/a b.cpp:9`,
          `        2 work  (in program) + 56  [0x1018]  /src/a b.cpp:11`,
          `        1 work  (in program) + 60  [0x101c]  /src/a b.cpp:0`,
        ],
        [`/app/program`],
      ),
    )

    expect(linesTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `70.0%`,
          'Wall clock samples': `7`,
          Location: `/src/a b.cpp:9`,
        },
        {
          '%': `20.0%`,
          'Wall clock samples': `2`,
          Location: `/src/a b.cpp:11`,
        },
      ],
    ])
  })

  test.each([`/<compiler-generated>`, `/<stdin>`])(
    `locates a Swift function's code at %s in its source file`,
    placeholder => {
      const md = toMd(
        makeSampleReport(
          [
            `    10 Thread_1`,
            `      7 work(_:)  (in program) + 24  [0x1010]  /src/main.swift:9`,
            `      3 work(_:)  (in program) + 56  [0x1030]  ${placeholder}:0`,
          ],
          [`/app/program`],
        ),
      )

      expect(selfWallClockSamplesTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            'Wall clock samples': `10`,
            Function: `work(_:)`,
            Location: `/src/main.swift`,
          },
        ],
      ])
    },
  )

  test.each([
    [
      `a C++ name containing "(in "`,
      `f((in namespace)::T)  (in program) + 8  [0x1020]`,
      `f((in namespace)::T)`,
      `/app/program`,
    ],
    [
      `an image whose name contains parentheses`,
      `work  (in Helper (Renderer)) + 8  [0x2020]`,
      `work`,
      `/app/Helper (Renderer)`,
    ],
    [
      `an unsymbolized function in an image`,
      `???  (in program)  load address 0x1000 + 0x20  [0x1020]`,
      `0x20`,
      `/app/program`,
    ],
    [
      `an address outside every image`,
      `???  (in <unknown binary>)  [0x9020]`,
      `0x9020`,
      `<unknown>`,
    ],
    [
      `an image the report lists no path for`,
      `work  (in Rosetta Runtime Routines)  [0x9020]`,
      `work`,
      `Rosetta Runtime Routines`,
    ],
    [
      `a Mac OS X 10.5 function`,
      `-[NSView draw]`,
      `-[NSView draw]`,
      `<unknown>`,
    ],
    [
      `a Mac OS X 10.6 unsymbolized function`,
      `0x1017009bf`,
      `0x1017009bf`,
      `<unknown>`,
    ],
  ])(`reads %s`, (_, frame, name, location) => {
    const md = toMd(
      makeSampleReport(
        [`    10 Thread_1`, `      10 ${frame}`],
        [`/app/program`, `/app/Helper (Renderer)`],
      ),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'Wall clock samples': `10`,
          Function: name,
          Location: location,
        },
      ],
    ])
  })

  test(`locates a function in the image that contains its address when several share a name`, () => {
    const md = toMd(
      makeSampleReport(
        [`    10 Thread_1`, `      10 work  (in Python) + 8  [0x2020]`],
        [`/app/bin/Python`, `/app/Frameworks/Python`],
      ),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'Wall clock samples': `10`,
          Function: `work`,
          Location: `/app/Frameworks/Python`,
        },
      ],
    ])
  })

  const row = (
    count: string,
    name: string,
    share: string,
    location: string,
  ) => ({
    '%': share,
    'Wall clock samples': count,
    Function: name,
    Location: location,
  })

  test(`locates only the functions of the image that has debug info when several share a name`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      6 init  (in Python) + 8  [0x1010]  /src/a.c:5`,
          `      4 init  (in Python) + 8  [0x2010]`,
        ],
        [`/app/bin/Python`, `/app/Frameworks/Python`],
      ),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        row(`6`, `init`, `60.0%`, `/src/a.c`),
        row(`4`, `init`, `40.0%`, `/app/Frameworks/Python`),
      ],
    ])
  })

  test(`locates only the group of merged functions that has debug info when an image has several`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      6 <deduplicated_symbol>  (in program) + 8  [0x1010]  /src/a.c:5`,
          `      4 <deduplicated_symbol>  (in program) + 8  [0x1110]`,
        ],
        [`/app/program`],
      ),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        row(`6`, `<deduplicated_symbol>`, `60.0%`, `/src/a.c`),
        row(`4`, `<deduplicated_symbol>`, `40.0%`, `/app/program`),
      ],
    ])
  })

  test(`distinguishes the groups of functions the linker merged by their offset in the image`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      7 <deduplicated_symbol>  (in program) + 16,20  [0x1110,0x1114]`,
          `      1 <deduplicated_symbol>  (in program) + 4  [0x1104]`,
          `      2 <deduplicated_symbol>  (in program) + 4  [0x1204]`,
        ],
        [`/app/program`],
      ),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `80.0%`,
          'Wall clock samples': `8`,
          Function: `<deduplicated_symbol> at 0x100`,
          Location: `/app/program`,
        },
        {
          '%': `20.0%`,
          'Wall clock samples': `2`,
          Function: `<deduplicated_symbol> at 0x200`,
          Location: `/app/program`,
        },
      ],
    ])
  })

  test(`counts a thread with no functions as having no call stack`, () => {
    const md = toMd(makeSampleReport([`    10 Thread_1`]))

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Unknown`, '%': `100.0%`, 'Wall clock samples': `10` }],
    ])
  })

  test(`reads past a thread name that contains a line break`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1: first`,
          `second`,
          `      10 work  (in program) + 8  [0x1010]`,
        ],
        [`/app/program`],
      ),
    )

    expect(callTreeLines(md)).toStrictEqual([
      [`└── 10 samples (100.0%) work at /app/program`],
    ])
  })
})

test(`a diff pairs the groups of merged functions of an image loaded at another address`, () => {
  const base = makeSampleReport(
    [
      `    10 Thread_1`,
      `      7 <deduplicated_symbol>  (in program) + 16  [0x1110]`,
      `      3 <deduplicated_symbol>  (in program) + 4  [0x1204]`,
    ],
    [`/app/program`],
  )
  const current = makeSampleReport(
    [
      `    10 Thread_1`,
      `      6 <deduplicated_symbol>  (in program) + 4  [0x2204]`,
      `      4 <deduplicated_symbol>  (in program) + 16  [0x2110]`,
    ],
    [`/usr/lib/dyld`, `/app/program`],
  )

  const md = diffProfiles(
    { data: base, format: `sample` },
    { data: current, format: `sample` },
    { baseURL: null },
  )

  expect(
    rankingTables(md, `Self wall clock samples`, `Regressions`),
  ).toStrictEqual([
    [
      {
        Change: `+100.0%`,
        Delta: `+3`,
        '%': `30.0% → 60.0%`,
        'Wall clock samples': `3 → 6`,
        Function: `<deduplicated_symbol> at 0x200`,
        Location: `/app/program`,
      },
    ],
  ])
  expect(
    rankingTables(md, `Self wall clock samples`, `Improvements`),
  ).toStrictEqual([
    [
      {
        Change: `-42.9%`,
        Delta: `-3`,
        '%': `70.0% → 40.0%`,
        'Wall clock samples': `7 → 4`,
        Function: `<deduplicated_symbol> at 0x100`,
        Location: `/app/program`,
      },
    ],
  ])
})

describe(`unreadable input`, () => {
  test(`a line with no sample count is skipped with a warning`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      10 main  (in program) + 8  [0x1010]`,
          `        work  (in program) + 8  [0x1020]`,
          `        4 work  (in program) + 8  [0x1020]`,
        ],
        [`/app/program`],
      ),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 10 samples.`])
    expectWarnings([`warn: skipped 1 line without a sample count`])
  })

  test(`a skipped line's callees are attributed to its caller`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      10 main  (in program) + 8  [0x1010]`,
          `        work  (in program) + 8  [0x1020]`,
          `          6 first  (in program) + 8  [0x1030]`,
          `          4 second  (in program) + 8  [0x1040]`,
        ],
        [`/app/program`],
      ),
    )

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 10 samples (100.0%) main at /app/program`,
        `    ├── 6 samples (60.0%) first`,
        `    └── 4 samples (40.0%) second`,
      ],
    ])
    expectWarnings([`warn: skipped 1 line without a sample count`])
  })

  test(`a function with no sample count under a thread is skipped with a warning`, () => {
    const md = toMd(
      makeSampleReport(
        [
          `    10 Thread_1`,
          `      main  (in program) + 8  [0x1010]`,
          `        10 work  (in program) + 8  [0x1020]`,
        ],
        [`/app/program`],
      ),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 10 samples.`])
    expectWarnings([`warn: skipped 1 line without a sample count`])
  })

  test(`a report whose binary images sample could not read converts without a warning`, () => {
    const md = toMd(
      encodeLines([
        `Analysis of sampling program (pid 42) every 1 millisecond`,
        `Call graph:`,
        `    10 Thread_1`,
        `      10 nanosleep  (in libsystem_c.dylib) + 220  [0x1010]`,
        ``,
        `Total number in stack (recursive counted multiple, when >=5):`,
        ``,
        `Binary images description not available`,
      ]),
    )

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Unknown`, '%': `100.0%`, 'Wall clock samples': `10` }],
    ])
  })

  test(`a report cut inside a binary image's line converts with a warning`, () => {
    const md = toMd(
      encodeLines([
        `Analysis of sampling program (pid 42) every 1 millisecond`,
        `Call graph:`,
        `    10 Thread_1`,
        `      10 work  (in program) + 8  [0x1010]`,
        ``,
        `Binary Images:`,
        `       0x1000 -        0x1fff +program (0) <699392FF-CC71-37BD-8415-9D81679B1E24> /app/program`,
        `       0x2000 -        0x2f`,
      ]),
    )

    expect(summaryLines(md)).toStrictEqual([`Collected 10 samples.`])
    expectWarnings([`warn: the input ends before the end of the binary images`])
  })

  // A match that rescans the line from each parenthesis or slash takes minutes.
  test.each([
    [`a function`, [`      10 f  (in ${`)  a`.repeat(40_000)}`], []],
    [`addresses`, [`      10 f  (in ${`)  [0x1,`.repeat(20_000)}`], []],
    [`a binary image`, [], [`${`/ `.repeat(100_000)}\u{2028}`]],
  ])(`a long line of %s converts in linear time`, (_, functions, images) => {
    const md = toMd(makeSampleReport([`    10 Thread_1`, ...functions], images))

    expect(md).toContain(`Collected 10 samples.`)
  })

  test(`a report cut inside its call graph keeps the branches before the cut`, () => {
    const md = toMd(
      encodeLines([
        `Analysis of sampling program (pid 42) every 1 millisecond`,
        `Call graph:`,
        `    10 Thread_1`,
        `      10 main  (in program) + 8  [0x1010]`,
        `        4 work  (in program) + 8  [0x1020]`,
        `        3 rest  (in program) + 8  [0x1030]`,
      ]),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'Wall clock samples': `4`,
          Function: `work`,
          Location: `program`,
        },
      ],
    ])
    expectWarnings([`warn: the input ends before the end of the call graph`])
  })

  test(`a report cut before its binary images locates functions by image name`, () => {
    const md = toMd(
      encodeLines([
        `Analysis of sampling program (pid 42) every 1 millisecond`,
        `Call graph:`,
        `    10 Thread_1`,
        `      10 main  (in program) + 8  [0x1010]`,
        ``,
        `Total number in stack (recursive counted multiple, when >=5):`,
      ]),
    )

    expect(selfWallClockSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'Wall clock samples': `10`,
          Function: `main`,
          Location: `program`,
        },
      ],
    ])
    expectWarnings([`warn: the input ends before the binary images`])
  })
})
