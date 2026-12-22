import { describe, expect, test } from 'vitest'
import {
  summaryTables,
  tablesAt,
  tablesBySubheading,
} from '../../../modalities/trace/testing.ts'
import { expectWarnings } from '../../../testing.ts'
import { encodeLines } from '../../testing.ts'
import { v8TraceOutputFormatSpec } from './index.ts'
import { convertV8TraceOutput } from './testing.ts'

const SCAVENGE = `[41765:0x74b580c000]     1002 ms: Scavenge 20.0 (30.0) -> 18.0 (31.0) MB, 2.00 / 0.00 ms  (average mu = 1.000, current mu = 1.000) allocation failure;`

describe(`matches`, () => {
  test.each([
    [`a garbage collection`, [SCAVENGE]],
    [`a line after the program's own`, [`Listening on port 80`, SCAVENGE]],
    [`a line after text with no line ending`, [`Loading...${SCAVENGE}`]],
    [
      `the isolate address Windows writes`,
      [SCAVENGE.replace(`0x74b580c000`, `000001D5A5C5F5D0`)],
    ],
    [
      `a deoptimization`,
      [
        `[bailout (kind: deopt-lazy, reason: (unknown)): begin. deoptimizing 0x1a <JSFunction run (sfi = 0x2b)>, 0x3c <Code TURBOFAN>, opt id 1, bytecode offset 2, deopt exit 3, FP to SP delta 4, caller SP 0x5, pc 0x6]`,
      ],
    ],
  ])(`accepts %s`, (_, lines) => {
    expect(v8TraceOutputFormatSpec.matches(encodeLines(lines))).toBe(true)
  })

  test.each([
    [`an empty input`, ``],
    [`a bracketed log line`, `[1:0x2] 10 ms: started the server`],
    [`a marked function in prose`, `[marking the function for optimization]`],
  ])(`rejects %s`, (_, line) => {
    expect(v8TraceOutputFormatSpec.matches(encodeLines([line]))).toBe(false)
  })

  test.each([
    [
      `of repeated functions`,
      `[disabled optimization for 0x1 <JSFunction `,
      `a <b> (sfi = 0x1)>, reason: `,
    ],
    [
      `of repeated aborted compilations`,
      `[aborted compiling 0x1 <JSFunction a (sfi = 0x1)> (target T) because: `,
      ` - took 1.0`,
    ],
    [`of repeated isolates`, ``, `[1:0x1] 1 ms: GC: {`],
  ])(`rejects a long line %s in linear time`, (_, start, repeated) => {
    const line = start + repeated.repeat(50_000)

    expect(v8TraceOutputFormatSpec.matches(encodeLines([line]))).toBe(false)
  })
})

test(`rejects an input with no line V8 traced`, () => {
  expect(() => convertV8TraceOutput([`hello`])).toThrow(
    `no line has the layout of one V8 prints`,
  )
})

const INSTANTS = [`Most frequent instants`]

describe(`garbage collections`, () => {
  test.each([
    [
      `printed by older versions of V8`,
      `[1:0x2]     1002 ms: Mark-Compact (reduce) 20.0 (30.0) -> 18.0 (31.0) MB, 2.00 / 0.00 ms  (+ 3.0 ms in 4 steps since start of marking, biggest step 1.0 ms, walltime since start of marking 9 ms) (average mu = 0.990, current mu = 0.980) finalize incremental marking via stack guard; GC in old space requested`,
    ],
    [
      `printed with the size of V8's memory pool`,
      `[1:0x2:0]     1002 ms: Mark-Compact (reduce) 20.0 (30.0) -> 18.0 (31.0) MB, pooled: 1.0 MB, 2.00 / 0.00 ms  (+ 3.0 ms in 4 steps since start of marking, biggest step 1.0 ms, walltime since start of marking 9 ms) (average mu = 0.990, current mu = 0.980) finalize incremental marking via stack guard; GC in old space requested`,
    ],
  ])(`reads a line %s`, (_, line) => {
    const md = convertV8TraceOutput([line])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `0.5%`,
          Category: `Garbage collection pause`,
          Count: `2`,
          Time: `5.0ms`,
        },
      ],
    ])
    expect(tablesBySubheading(md, [`Attribute values`])).toStrictEqual({
      'Mark-Compact': [
        [
          {
            '%': `100.0%`,
            Attribute: `cause`,
            Count: `1`,
            Max: `2.0ms`,
            Mean: `2.0ms`,
            Time: `2.0ms`,
            Value: `finalize incremental marking via stack guard`,
          },
          {
            '%': `100.0%`,
            Attribute: `collector reason`,
            Count: `1`,
            Max: `2.0ms`,
            Mean: `2.0ms`,
            Time: `2.0ms`,
            Value: `GC in old space requested`,
          },
          {
            '%': `100.0%`,
            Attribute: `mode`,
            Count: `1`,
            Max: `2.0ms`,
            Mean: `2.0ms`,
            Time: `2.0ms`,
            Value: `reduce`,
          },
        ],
      ],
    })
    expect(tablesAt(md, [`Gauges`])).toStrictEqual([
      [
        {
          First: `31 MiB`,
          Gauge: `Heap capacity after collection`,
          Last: `31 MiB`,
          Max: `31 MiB at 1.00s`,
          Mean: `31 MiB`,
          Min: `31 MiB at 1.00s`,
          Readings: `1`,
          Trend: `···················▄`,
        },
        {
          First: `18 MiB`,
          Gauge: `Heap used after collection`,
          Last: `18 MiB`,
          Max: `18 MiB at 1.00s`,
          Mean: `18 MiB`,
          Min: `18 MiB at 1.00s`,
          Readings: `1`,
          Trend: `···················▄`,
        },
        {
          First: `20 MiB`,
          Gauge: `Heap used before collection`,
          Last: `20 MiB`,
          Max: `20 MiB at 1.00s`,
          Mean: `20 MiB`,
          Min: `20 MiB at 1.00s`,
          Readings: `1`,
          Trend: `···················▄`,
        },
      ],
    ])
  })

  test.each([
    [
      `key-value pairs`,
      `[1:0x2]     1002 ms: pause=2.0 mutator=5.0 gc=mc reduce_memory=0 mark=1.5 mark.roots=0.5 incremental=3.0 incremental.sweeping=1.0 incremental_steps_count=4 background.mark=6.0 total_size_before=2000 total_size_after=1000 promotion_ratio=87.3%`,
    ],
    [
      `a JSON object`,
      `[1:0x2:0]     1002 ms: GC: {"pause":2,"mutator":5,"gc":"mc","reduce_memory":false,"start_object_size":2000,"end_object_size":1000,"mark":1.5,"mark.roots":0.5,"incremental":3,"incremental.sweeping":1,"incremental_steps_count":4,"background.mark":6}`,
    ],
  ])(`nests the phases in %s`, (_, line) => {
    const md = convertV8TraceOutput([line])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `0.6%`,
          Category: `Garbage collection`,
          Count: `1`,
          Time: `6.0ms`,
        },
        {
          '%': `0.5%`,
          Category: `Garbage collection pause`,
          Count: `5`,
          Time: `5.0ms`,
        },
      ],
    ])
    expect(
      tablesBySubheading(md, [`Longest thread spans`, `Total time`, `Parents`]),
    ).toStrictEqual({
      'incremental.sweeping': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Parent: `Incremental marking`,
            Time: `1.0ms`,
          },
        ],
      ],
      mark: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.5ms`,
            Mean: `1.5ms`,
            Parent: `Mark-Compact`,
            Time: `1.5ms`,
          },
        ],
      ],
      'mark.roots': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `0.5ms`,
            Mean: `0.5ms`,
            Parent: `mark`,
            Time: `0.5ms`,
          },
        ],
      ],
    })
  })

  test(`nests a phase printed before the phase it is part of`, () => {
    const md = convertV8TraceOutput([
      `[1:0x2]     1002 ms: pause=2.0 mutator=5.0 gc=mc mark.roots.stack=0.5 clear=0.5 mark=1.0 clear.maps=0.2`,
    ])

    expect(
      tablesBySubheading(md, [`Longest thread spans`, `Total time`, `Parents`]),
    ).toStrictEqual({
      mark: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Parent: `Mark-Compact`,
            Time: `1.0ms`,
          },
        ],
      ],
      clear: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `0.5ms`,
            Mean: `0.5ms`,
            Parent: `Mark-Compact`,
            Time: `0.5ms`,
          },
        ],
      ],
      'mark.roots.stack': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `0.5ms`,
            Mean: `0.5ms`,
            Parent: `mark`,
            Time: `0.5ms`,
          },
        ],
      ],
      'clear.maps': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `0.2ms`,
            Mean: `0.2ms`,
            Parent: `clear`,
            Time: `0.2ms`,
          },
        ],
      ],
    })
  })

  test(`skips a collection with an amount too large to add to others`, () => {
    const md = convertV8TraceOutput([
      SCAVENGE,
      SCAVENGE.replace(`1002`, `9`.repeat(400)),
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `0.2%`,
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `2.0ms`,
        },
      ],
    ])
    expectWarnings([
      `warn: skipped 1 garbage collection with an amount too large to add to others`,
    ])
  })

  test(`rejects an input whose only collection has an amount too large`, () => {
    expect(() =>
      convertV8TraceOutput([SCAVENGE.replace(`1002`, `9`.repeat(400))]),
    ).toThrow(
      `skipped 1 garbage collection with an amount too large to add to others`,
    )
  })

  test(`skips a line cut short`, () => {
    const md = convertV8TraceOutput([
      SCAVENGE,
      `[1:0x2:0]     1002 ms: GC: {"pause":2,"mut`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        {
          '%': `0.2%`,
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `2.0ms`,
        },
      ],
    ])
  })
})

describe(`compilations`, () => {
  const RUN = `0x1a <JSFunction run </a.js> (sfi = 0x2b)>`

  test(`counts a compilation once, with the time of its steps`, () => {
    const md = convertV8TraceOutput([
      `[compiling method ${RUN} (target TURBOFAN), mode: ConcurrencyMode::kConcurrent]`,
      `[completed compiling ${RUN} (target TURBOFAN) - took 1.000, 2.000, 0.500 ms]`,
      `[completed optimizing ${RUN} (target TURBOFAN)]`,
      `[completed compiling ${RUN} (target MAGLEV) OSR - took 0.000, 0.500, 0.000 ms]`,
    ])

    expect(
      tablesBySubheading(md, [
        `Longest thread spans`,
        `Total time`,
        `Functions`,
      ]),
    ).toStrictEqual({
      'maglev OSR': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `run`,
            Location: `/a.js`,
            Max: `0.5ms`,
            Mean: `0.5ms`,
            Time: `0.5ms`,
          },
        ],
      ],
      turbofan: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `run`,
            Location: `/a.js`,
            Max: `3.5ms`,
            Mean: `3.5ms`,
            Time: `3.5ms`,
          },
        ],
      ],
    })
  })

  test.each([
    [
      `[marking ${RUN} for optimization to TURBOFAN_JS, ConcurrencyMode::kConcurrent, reason: hot and stable]`,
      `marking for optimization`,
      `/a.js`,
    ],
    [
      `[aborted compiling ${RUN} (target MAGLEV) because: Bailed out due to dependency change]`,
      `aborted maglev`,
      `/a.js`,
    ],
    [
      `[found optimized code for ${RUN} (target TURBOFAN) at OSR bytecode offset 12]`,
      `found optimized code`,
      `/a.js`,
    ],
    [
      `[disabled optimization for 0x2b <SharedFunctionInfo run>, reason: Optimization is always disabled]`,
      `disabled optimization`,
      `<unknown>`,
    ],
    [
      `[bailout (kind: deopt-eager, reason: wrong map): begin. deoptimizing ${RUN}, 0x3c <Code TURBOFAN>, opt id 1, bytecode offset 2, deopt exit 3, FP to SP delta 4, caller SP 0x5, pc 0x6]`,
      `deopt-eager`,
      `/a.js`,
    ],
    [
      `[marking dependent code 0x3c <Code TURBOFAN> (0x2b <SharedFunctionInfo run>) (opt id 1) for deoptimization, reason: code dependencies]`,
      `dependency-change`,
      `<unknown>`,
    ],
    [`[OSR - entry. function: run, osr offset: 12]`, `OSR entry`, `<unknown>`],
  ])(`reads the function of %s`, (line, name, location) => {
    const md = convertV8TraceOutput([line])

    expect(tablesBySubheading(md, [...INSTANTS, `Functions`])).toStrictEqual({
      [name]: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `run`,
            Location: location,
          },
        ],
      ],
    })
  })

  test.each([
    [`no name`, `<JSFunction (sfi = 0x2b)>`, `(anonymous)`, `<unknown>`],
    [
      `a class's fields`,
      `<JSFunction <instance_members_initializer> (sfi = 0x2b)>`,
      `<instance_members_initializer>`,
      `<unknown>`,
    ],
    [
      `angle brackets in its name`,
      `<JSFunction GET /<id> </my app/a.js> (sfi = 0x2b)>`,
      `GET /<id>`,
      `/my app/a.js`,
    ],
  ])(`reads a function with %s`, (_, func, name, location) => {
    const md = convertV8TraceOutput([
      `[marking 0x1a ${func} for optimization to MAGLEV, ConcurrencyMode::kConcurrent, reason: hot and stable]`,
    ])

    expect(tablesAt(md, [...INSTANTS, `Functions`])).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Function: name,
          Location: location,
        },
      ],
    ])
  })

  test(`states the reason only where V8 recorded one`, () => {
    const bailout = (kind: string, reason: string): string =>
      `[bailout (kind: ${kind}, reason: ${reason}): begin. deoptimizing ${RUN}, 0x3c <Code TURBOFAN>, opt id 1, bytecode offset 2, deopt exit 3, FP to SP delta 4, caller SP 0x5, pc 0x6]`
    const md = convertV8TraceOutput([
      bailout(`deopt-eager`, `wrong map`),
      bailout(`deopt-lazy`, `(unknown)`),
    ])

    expect(
      tablesBySubheading(md, [...INSTANTS, `Attribute values`]),
    ).toStrictEqual({
      'deopt-eager': [
        [
          {
            '%': `100.0%`,
            Attribute: `reason`,
            Count: `1`,
            Value: `wrong map`,
          },
          {
            '%': `100.0%`,
            Attribute: `tier`,
            Count: `1`,
            Value: `turbofan`,
          },
        ],
      ],
      'deopt-lazy': [
        [
          {
            '%': `100.0%`,
            Attribute: `tier`,
            Count: `1`,
            Value: `turbofan`,
          },
        ],
      ],
    })
  })
})
