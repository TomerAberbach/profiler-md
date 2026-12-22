import { describe, expect, test } from 'vitest'
import {
  callTreeLines,
  selfSamplesTables,
} from '../../../modalities/call-stack-profile/testing.ts'
import {
  summaryTables,
  tablesAt,
  tablesBySubheading,
} from '../../../modalities/trace/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import { expectWarnings, summaryLines } from '../../../testing.ts'
import { convertBytesToMd, encodeLines } from '../../testing.ts'
import { v8LogFormatSpec } from './index.ts'
import { convertV8Log, NODE_HEADER } from './testing.ts'

describe(`matches`, () => {
  test.each([
    [`of an embedder that names itself`, NODE_HEADER],
    [`of an embedder that does not`, `v8-version,14,6,202,34,0`],
  ])(`accepts a log %s`, (_, header) => {
    expect(v8LogFormatSpec.matches(encodeLines([header]))).toBe(true)
  })

  test.each([
    [`an empty input`, ``],
    [`another comma-separated file`, `tick,0x1,10,0,0x0,6`],
    [`prose that names the record`, `v8-version is the first record`],
    [`a NUL byte`, `\0${NODE_HEADER}`],
  ])(`rejects %s`, (_, line) => {
    expect(v8LogFormatSpec.matches(encodeLines([line]))).toBe(false)
  })
})

/** A code record of the 256 bytes at {@link address}. */
const functionCode = (address: string, name: string, marker = `~`): string =>
  `code-creation,JS,9,1000,${address},256,${name},0xf00,${marker}`

describe(`ticks`, () => {
  test(`resolves a call stack's addresses to functions, builtins, and libraries`, () => {
    const md = convertV8Log([
      `shared-library,/usr/lib/libc.so.6,0x9000,0xa000,0`,
      `code-creation,Builtin,2,900,0x1000,256,ArrayMap`,
      functionCode(`0x2000`, `run file:///app/my dir/run.js:3:14`),
      functionCode(`0x3000`, ` node:internal/main:1:1`),
      `tick,0x1010,2000,0,0x0,0,0x2010,0x3010`,
      `tick,0x9010,3000,0,0x0,6,0x2020,0x3010`,
    ])

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 2 samples (100.0%) (anonymous) at node:internal/main:1:1`,
        `    └── 2 samples (100.0%) run at /app/my dir/run.js:3:14`,
        `        ├── 1 sample (50.0%) ArrayMap`,
        `        └── 1 sample (50.0%) libc.so.6`,
      ],
    ])
  })

  test.each([
    [`an offset from the address before it`, `+0xff0`],
    [`an offset back from it`, `-0xf10`],
    [`an address after an overflow`, `overflow,0x2000`],
  ])(`reads a frame written as %s`, (_, frames) => {
    const md = convertV8Log([
      functionCode(`0x1000`, `callee /a.js:1:1`),
      functionCode(`0x2000`, `caller /a.js:2:1`),
      functionCode(`0x100`, `caller /a.js:2:1`),
      `tick,0x1010,2000,0,0x0,0,${frames}`,
    ])

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 1 sample (100.0%) caller at /a.js:2:1`,
        `    └── 1 sample (100.0%) callee at 1:1`,
      ],
    ])
  })

  test(`adds the function at the top of the stack as the leaf's caller`, () => {
    const md = convertV8Log([
      `code-creation,Builtin,2,900,0x1000,256,ArrayMap`,
      functionCode(`0x2000`, `run /app/run.js:3:14`),
      `tick,0x1010,2000,0,0x2010,0`,
      `tick,0x1010,2000,0,0x1020,0`,
    ])

    expect(callTreeLines(md)).toStrictEqual([
      [
        `├── 1 sample (50.0%) run at /app/run.js:3:14`,
        `│   └── 1 sample (50.0%) ArrayMap`,
        `└── 1 sample (50.0%, self 100.0% globally) ArrayMap`,
      ],
    ])
  })

  test(`attributes a tick in an embedder's callback to the callback`, () => {
    const md = convertV8Log([
      `code-creation,Callback,-2,900,0x5000,1,readFile`,
      functionCode(`0x2000`, `run /app/run.js:3:14`),
      `tick,0x9999,2000,1,0x5000,6,0x2010`,
    ])

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 1 sample (100.0%) run at /app/run.js:3:14`,
        `    └── 1 sample (100.0%) readFile`,
      ],
    ])
  })

  test(`attributes a tick in a bytecode handler to the interpreted function`, () => {
    const md = convertV8Log([
      `code-creation,BytecodeHandler,0,900,0x1000,256,LdaNamedProperty`,
      functionCode(`0x2000`, `run /app/run.js:3:14`),
      `tick,0x1010,2000,0,0x0,0,0x2010`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Function: `run`,
          Location: `/app/run.js:3:14`,
          Samples: `1`,
        },
      ],
    ])
  })

  test.each([
    [1, `(garbage collector)`, `Garbage collector`],
    [2, `(compiler)`, `Compiler`],
    [3, `(compiler)`, `Compiler`],
    [4, `(compiler)`, `Compiler`],
    [7, `(idle)`, `Idle`],
    [8, `(idle)`, `Idle`],
    [0, `node`, `Native`],
    [5, `node`, `Native`],
    [6, `node`, `Native`],
  ])(
    `names a tick in native code during VM state %d %s`,
    (state, name, category) => {
      const md = convertV8Log([
        `shared-library,/usr/bin/node,0x9000,0xa000,0`,
        `tick,0x9010,2000,0,0x0,${state}`,
      ])

      expect(selfSamplesTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Function: name,
            Location: `<unknown>`,
            Samples: `1`,
          },
        ],
      ])
      expect(summaryTables(md)).toStrictEqual([
        [{ '%': `100.0%`, Category: category, Samples: `1` }],
      ])
    },
  )

  test(`resolves an address to the code that was there at the tick's time`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `first /a.js:1:1`),
      `tick,0x1010,2000,0,0x0,0`,
      `code-move,0x1000,0x4000`,
      functionCode(`0x1080`, `second /a.js:2:1`),
      `tick,0x4010,3000,0,0x0,0`,
      `tick,0x1090,4000,0,0x0,0`,
      `tick,0x1010,5000,0,0x0,0`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Function: `first`,
          Location: `/a.js:1:1`,
          Samples: `2`,
        },
        {
          '%': `25.0%`,
          Function: `second`,
          Location: `/a.js:2:1`,
          Samples: `1`,
        },
        {
          '%': `25.0%`,
          Function: `(unknown)`,
          Location: `<unknown>`,
          Samples: `1`,
        },
      ],
    ])
  })

  test(`counts every tier of a function as one function`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `hot /a.js:1:1`, `~`),
      functionCode(`0x2000`, `hot /a.js:1:1`, `*`),
      `tick,0x1010,2000,0,0x0,0`,
      `tick,0x2010,3000,0,0x0,0`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Function: `hot`, Location: `/a.js:1:1`, Samples: `2` }],
    ])
  })

  test(`reports a call stack of as many frames as V8 records as truncated`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `recurse /a.js:1:1`),
      `tick,0x1010,2000,0,0x0,0${`,0x1010`.repeat(255)}`,
    ])

    expect(md).toContain(
      `Call stacks missing their outermost callers account for 100.0% of the samples collected.`,
    )
  })
})

describe(`function names`, () => {
  test.each([
    [`an accessor`, `get size /a.js:1:2`, `get size`, `/a.js:1:2`],
    [
      `a script with a space in its path`,
      `run /my dir/a b.js:1:2`,
      `run`,
      `/my dir/a b.js:1:2`,
    ],
    [
      `a slash after a space`,
      `GET /users /app/server.js:1:2`,
      `GET /users`,
      `/app/server.js:1:2`,
    ],
    [`no name`, ` node:fs:1:2`, `(anonymous)`, `node:fs:1:2`],
    [`no script`, `run :1:2`, `run`, `<unknown>`],
    [
      `an escaped comma and backslash`,
      String.raw`a\x2Cb\\c C:\\dir\\a.js:1:2`,
      String.raw`a,b\c`,
      `C:/dir/a.js:1:2`,
    ],
    [
      `a name outside ASCII, whose UTF-8 bytes V8 escapes`,
      String.raw`caf\xc3\xa9 /\u4e2d.js:1:2`,
      `café`,
      `/中.js:1:2`,
    ],
    [
      `a name outside ASCII, whose UTF-8 bytes V8 leaves as they are`,
      `Café /a.js:1:2`,
      `Café`,
      `/a.js:1:2`,
    ],
  ])(`reads a name with %s`, (_, codeName, name, location) => {
    const md = convertV8Log([
      functionCode(`0x1000`, codeName),
      `tick,0x1010,2000,0,0x0,0`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Function: name, Location: location, Samples: `1` }],
    ])
  })

  test(`splits a name from a script with spaces that the log states later`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `GET /users my app/server.js:1:2`),
      `tick,0x1010,2000,0,0x0,0`,
      `script-source,7,my app/server.js,f()`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Function: `GET /users`,
          Location: `my app/server.js:1:2`,
          Samples: `1`,
        },
      ],
    ])
  })

  test(`reads a name of many spaces and slashes in linear time`, () => {
    const name = ` a`.repeat(50_000)

    const md = convertV8Log([
      functionCode(`0x1000`, `${name} b:1:2`),
      `tick,0x1010,2000,0,0x0,0`,
    ])

    expect(summaryLines(md)).toStrictEqual([
      `Collected 1 sample in a 2.0ms recording.`,
    ])
  })

  test(`names a library by its file on Windows`, () => {
    const md = convertV8Log([
      String.raw`shared-library,C:\\Windows\\ntdll.dll,0x9000,0xa000,0`,
      `tick,0x9010,2000,0,0x0,0`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Function: `ntdll.dll`,
          Location: `<unknown>`,
          Samples: `1`,
        },
      ],
    ])
  })

  test(`categorizes a regular expression's code`, () => {
    const md = convertV8Log([
      String.raw`code-creation,RegExp,3,900,0x1000,256,^a\x2Cb$`,
      `tick,0x1010,2000,0,0x0,0`,
    ])

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Function: `RegExp: ^a,b$`,
          Location: `<unknown>`,
          Samples: `1`,
        },
      ],
    ])
    expect(summaryTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Category: `Regular expression`, Samples: `1` }],
    ])
  })
})

const INSTANTS = [`Most frequent instants`, `Count`]
const SPANS = [`Longest thread spans`, `Total time`]

describe(`instants`, () => {
  test(`names a deoptimization by its kind, with its reason and function`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `hot /a.js:1:1`, `*`),
      `code-deopt,2000,900,0x1000,-1,40,deopt-eager,</a.js:2:3>,wrong map`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [{ Category: `Compilation`, Count: `1` }],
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
        ],
      ],
    })
    expect(tablesBySubheading(md, [...INSTANTS, `Functions`])).toStrictEqual({
      'deopt-eager': [
        [{ '%': `100.0%`, Count: `1`, Function: `hot`, Location: `/a.js:1:1` }],
      ],
    })
  })

  test(`attributes a deoptimization in an inlined function to that function`, () => {
    const md = convertV8Log([
      String.raw`script-source,7,evalmachine.<anonymous>,outer(() => {\n  inner(\n)`,
      functionCode(`0x1000`, `outer /a.js:1:1`, `*`),
      `function,full-parse,7,5,24,1,1000,wrapper`,
      `function,full-parse,7,15,22,1,1000,inner`,
      `function,full-parse,7,16,18,1,1000,sibling`,
      `code-deopt,2000,900,0x1000,0,20,deopt-eager,<evalmachine.<anonymous>:2:6> inlined at </a.js:2:3>,wrong map`,
    ])

    expect(tablesBySubheading(md, [...INSTANTS, `Functions`])).toStrictEqual({
      'deopt-eager': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `inner`,
            Location: `evalmachine.<anonymous>:2:2`,
          },
        ],
      ],
    })
  })

  test.each([
    { log: `states no function there`, records: [] },
    {
      log: `states two scripts of that name`,
      records: [
        `script-details,7,/b.js,0,0,`,
        `script-details,8,/b.js,0,0,`,
        `function,full-parse,7,0,90,1,1000,inner`,
      ],
    },
  ])(
    `shows the position of a deoptimization in an inlined function where the log $log`,
    ({ records }) => {
      const md = convertV8Log([
        ...records,
        functionCode(`0x1000`, `outer /a.js:1:1`, `*`),
        `code-deopt,2000,900,0x1000,0,40,deopt-eager,</b.js:4:5> inlined at </a.js:2:3>,(unknown)`,
      ])

      expect(
        tablesBySubheading(md, [...INSTANTS, `Attribute values`]),
      ).toStrictEqual({
        'deopt-eager': [
          [
            {
              '%': `100.0%`,
              Attribute: `inlined position`,
              Count: `1`,
              Value: `/b.js:4:5`,
            },
          ],
        ],
      })
      expect(tablesBySubheading(md, [...INSTANTS, `Functions`])).toStrictEqual({
        'deopt-eager': [
          [
            {
              '%': `100.0%`,
              Count: `1`,
              Function: `outer`,
              Location: `/a.js:1:1`,
            },
          ],
        ],
      })
    },
  )

  test(`names an inline cache change by its type and new state`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `hot /a.js:1:1`),
      `LoadIC,0x1010,2000,2,3,0,1,0xabc,length,,`,
      `LoadIC,0x1010,2000,2,3,P,N,0xabc,length,,`,
      `LoadIC,0x1010,2000,2,3,P,N,0xabc,symbol("kState" hash 33c1668),,`,
      `KeyedStoreIC,0x1010,2000,2,3,X,G,0xabc,symbol(hash 1f),.STORE+COW,non-smi-like key`,
    ])

    expect(
      tablesBySubheading(md, [...INSTANTS, `Attribute values`]),
    ).toStrictEqual({
      'LoadIC megamorphic': [
        [
          {
            '%': `100.0%`,
            Attribute: `previous state`,
            Count: `2`,
            Value: `polymorphic`,
          },
          { '%': `50.0%`, Attribute: `key`, Count: `1`, Value: `length` },
          {
            '%': `50.0%`,
            Attribute: `key`,
            Count: `1`,
            Value: `Symbol(kState)`,
          },
        ],
      ],
      'LoadIC monomorphic': [
        [
          {
            '%': `100.0%`,
            Attribute: `previous state`,
            Count: `1`,
            Value: `uninitialized`,
          },
          { '%': `100.0%`, Attribute: `key`, Count: `1`, Value: `length` },
        ],
      ],
      'KeyedStoreIC generic': [
        [
          {
            '%': `100.0%`,
            Attribute: `previous state`,
            Count: `1`,
            Value: `no feedback`,
          },
          { '%': `100.0%`, Attribute: `key`, Count: `1`, Value: `Symbol()` },
          {
            '%': `100.0%`,
            Attribute: `modifier`,
            Count: `1`,
            Value: `.STORE+COW`,
          },
          {
            '%': `100.0%`,
            Attribute: `slow reason`,
            Count: `1`,
            Value: `non-smi-like key`,
          },
        ],
      ],
    })
  })

  test(`names a map change by its type`, () => {
    const md = convertV8Log([
      functionCode(`0x1000`, `hot /a.js:1:1`),
      String.raw`map,InitialMap,2000,0x0,0xabc,0x1010,2,3,,Caf\xc3\xa9 1234`,
      `map,Transition,2000,0xabc,0xabd,0x1010,2,3,,x`,
      `map,Normalize,2000,0xabd,0xabe,0x0,-1,-1,NormalizeAsPrototype,`,
    ])

    expect(
      tablesBySubheading(md, [...INSTANTS, `Attribute values`]),
    ).toStrictEqual({
      InitialMap: [
        [
          {
            '%': `100.0%`,
            Attribute: `constructor`,
            Count: `1`,
            Value: `Café`,
          },
        ],
      ],
      Transition: [
        [{ '%': `100.0%`, Attribute: `key`, Count: `1`, Value: `x` }],
      ],
      Normalize: [
        [
          {
            '%': `100.0%`,
            Attribute: `reason`,
            Count: `1`,
            Value: `NormalizeAsPrototype`,
          },
        ],
      ],
    })
    expect(tablesBySubheading(md, [...INSTANTS, `Functions`])).toStrictEqual({
      InitialMap: [
        [{ '%': `100.0%`, Count: `1`, Function: `hot`, Location: `/a.js:1:1` }],
      ],
      Transition: [
        [{ '%': `100.0%`, Count: `1`, Function: `hot`, Location: `/a.js:1:1` }],
      ],
    })
  })

  test(`warns about map contents, which it skips`, () => {
    convertV8Log([
      `map-create,2000,0xabc`,
      `map-details,2000,0xabc,details`,
      `map,Transition,2000,0xabc,0xabd,0x0,-1,-1,,x`,
    ])

    expectWarnings([
      `warn: skipped 1 map-create record of an unsupported type`,
      `warn: skipped 1 map-details record of an unsupported type`,
    ])
  })
})

describe(`function records`, () => {
  test(`nests a function parsed inside another`, () => {
    const md = convertV8Log([
      `function,preparse-resolution,7,20,40,1,3000,inner`,
      `function,full-parse,7,10,50,3,4000,outer`,
      `function,full-parse,7,60,70,1,5000,next`,
      `function,parse-eval,7,-1,-1,5,6000,`,
    ])

    expect(tablesBySubheading(md, [...SPANS, `Parents`])).toStrictEqual({
      'full-parse': [
        [
          {
            '%': `100.0%`,
            Count: `2`,
            Max: `3.0ms`,
            Mean: `2.0ms`,
            Parent: `parse-eval`,
            Time: `4.0ms`,
          },
        ],
      ],
      'preparse-resolution': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Parent: `full-parse`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
  })

  test(`keeps a function parsed at the same time in another script apart`, () => {
    const md = convertV8Log([
      `function,preparse-resolution,8,20,40,1,3000,inner`,
      `function,full-parse,7,10,50,3,4000,outer`,
    ])

    expect(tablesBySubheading(md, [...SPANS, `Parents`])).toStrictEqual({})
  })

  test(`adds no start to a compilation, whose steps other work separates`, () => {
    const md = convertV8Log([
      `function,interpreter,7,10,50,0.5,4000,run`,
      `function,turbofan,7,10,50,2.5,9000,run`,
      `function,first-execution,7,10,50,0,9500,run`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        { '%': `31.6%`, Category: `Compilation`, Count: `2`, Time: `3.0ms` },
        { '%': `0.0%`, Category: `Script`, Count: `1`, Time: `0ms` },
      ],
    ])
    expect(tablesAt(md, [...SPANS, `Longest instances`])).toStrictEqual([
      [{ '%': `100.0%`, Time: `2.5ms` }],
      [{ '%': `100.0%`, Time: `0.5ms` }],
    ])
  })

  test(`locates a function by its offset into the script's source`, () => {
    const md = convertV8Log([
      String.raw`script-source,7,/a.js,\x2C\\\n\x0d\n\u2028ab(`,
      `script-details,7,/a.js,0,0,`,
      `function,full-parse,7,0,10,1,3000,comma`,
      `function,baseline,7,8,10,1,3000,open`,
    ])

    expect(tablesBySubheading(md, [...SPANS, `Functions`])).toStrictEqual({
      'full-parse': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `comma`,
            Location: `/a.js:1:1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
      baseline: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `open`,
            Location: `/a.js:4:3`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
  })

  test(`offsets a position by where the script starts in its file`, () => {
    const md = convertV8Log([
      String.raw`script-source,7,/a.html,f()\ng()`,
      `script-details,7,/a.html,10,4,`,
      `function,full-parse,7,1,3,1,3000,f`,
      `function,baseline,7,5,7,1,3000,g`,
    ])

    expect(tablesBySubheading(md, [...SPANS, `Functions`])).toStrictEqual({
      'full-parse': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `f`,
            Location: `/a.html:11:6`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
      baseline: [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Function: `g`,
            Location: `/a.html:12:2`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
  })

  test(`takes the name V8 gave the function's code over the parser's`, () => {
    const md = convertV8Log([
      `script-source,7,/a.js,const add = (a) => a`,
      functionCode(`0x1000`, `add /a.js:1:13`),
      `function,parse,7,12,20,1,3000,arrow function`,
    ])

    expect(tablesAt(md, [...SPANS, `Functions`])).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Function: `add`,
          Location: `/a.js:1:13`,
          Max: `1.0ms`,
          Mean: `1.0ms`,
          Time: `1.0ms`,
        },
      ],
    ])
  })

  test(`leaves out the location of a function in a script with no name`, () => {
    const md = convertV8Log([
      `script-source,7,<unknown>,function run() {}`,
      `function,full-parse,7,12,17,1,3000,run`,
    ])

    expect(tablesAt(md, [...SPANS, `Functions`])).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Function: `run`,
          Location: `<unknown>`,
          Max: `1.0ms`,
          Mean: `1.0ms`,
          Time: `1.0ms`,
        },
      ],
    ])
  })

  test(`leaves out the position of a function in a script with no source`, () => {
    const md = convertV8Log([
      `script-details,7,/a.js,0,0,`,
      `function,parse,7,12,20,1,3000,arrow function`,
    ])

    expect(tablesAt(md, [...SPANS, `Functions`])).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Count: `1`,
          Function: `(anonymous)`,
          Location: `/a.js`,
          Max: `1.0ms`,
          Mean: `1.0ms`,
          Time: `1.0ms`,
        },
      ],
    ])
  })
})

describe(`timers`, () => {
  test(`nests the main thread's timers and leaves a background one outside`, () => {
    const md = convertV8Log([
      `timer-event-start,V8.Execute,1000`,
      `timer-event-start,V8.RecompileConcurrent,2000`,
      `timer-event-start,V8.CompileCode,3000`,
      `timer-event-end,V8.CompileCode,4000`,
      `timer-event-end,V8.RecompileConcurrent,6000`,
      `timer-event-start,V8.GCScavenger,7000`,
      `timer-event-end,V8.GCScavenger,8000`,
      `timer-event-end,V8.Execute,11000`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [
        { '%': `72.7%`, Category: `Script`, Count: `1`, Time: `8.0ms` },
        { '%': `45.5%`, Category: `Compilation`, Count: `2`, Time: `5.0ms` },
        {
          '%': `9.1%`,
          Category: `Garbage collection pause`,
          Count: `1`,
          Time: `1.0ms`,
        },
      ],
    ])
    expect(tablesBySubheading(md, [...SPANS, `Parents`])).toStrictEqual({
      'V8.CompileCode': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Parent: `V8.Execute`,
            Time: `1.0ms`,
          },
        ],
      ],
      'V8.GCScavenger': [
        [
          {
            '%': `100.0%`,
            Count: `1`,
            Max: `1.0ms`,
            Mean: `1.0ms`,
            Parent: `V8.Execute`,
            Time: `1.0ms`,
          },
        ],
      ],
    })
  })

  test.each([
    [`V8.GC.Event.MainThread.Full.Finalize`, `Garbage collection pause`],
    [`V8.GCBackgroundScavenger`, `Garbage collection`],
    [`V8.DeoptimizeCode`, `Compilation`],
    [`V8.MaglevOptimizeExecute`, `Compilation`],
    [`V8.ExecuteMicroSeconds`, `Script`],
    [`V8.SnapshotDeserializeIsolateMicroSeconds`, `Other`],
  ])(`categorizes %s as %s`, (name, category) => {
    const md = convertV8Log([
      `timer-event-start,${name},0`,
      `timer-event-end,${name},1000`,
    ])

    expect(summaryTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Category: category, Count: `1`, Time: `1.0ms` }],
    ])
  })

  test(`nests nothing in a timer left open when the one around it ends`, () => {
    const md = convertV8Log([
      `timer-event-start,V8.Execute,0`,
      `timer-event-start,V8.CompileLazy,1000`,
      `timer-event-end,V8.Execute,2000`,
      `timer-event-start,V8.GCScavenger,3000`,
      `timer-event-end,V8.GCScavenger,4000`,
    ])

    expect(tablesBySubheading(md, [...SPANS, `Parents`])).toStrictEqual({})
  })

  test(`warns about an end without a start`, () => {
    convertV8Log([
      `timer-event-end,V8.Execute,1000`,
      `timer-event,V8.Stamp,2000`,
    ])

    expectWarnings([`warn: skipped 1 timer end without a start`])
  })
})

test(`converts a log with ticks and timers to a profile and a trace`, () => {
  const md = convertV8Log([
    functionCode(`0x1000`, `run /a.js:1:1`),
    `timer-event-start,V8.Execute,1000`,
    `tick,0x1010,2000,0,0x0,0`,
    `timer-event-end,V8.Execute,4000`,
  ])

  expect(summaryLines(md)).toStrictEqual([
    `Collected 1 sample in a 4.0ms recording.`,
    `Recorded 1 event over 4.0ms.`,
  ])
})

test(`infers the base URL from the functions of a trace`, () => {
  const md = convertV8Log(
    [
      functionCode(`0x1000`, `run file:///app/src/a.js:1:1`),
      functionCode(`0x2000`, `stop file:///app/src/b.js:1:1`),
      `LoadIC,0x1010,2000,2,3,P,N,0xabc,length,,`,
      `LoadIC,0x2010,2000,2,3,P,N,0xabc,length,,`,
    ],
    { baseURL: `auto` },
  )

  expect(tablesAt(md, [...INSTANTS, `Functions`])).toStrictEqual([
    [
      { '%': `50.0%`, Count: `1`, Function: `run`, Location: `./a.js:1:1` },
      { '%': `50.0%`, Count: `1`, Function: `stop`, Location: `./b.js:1:1` },
    ],
  ])
})

test(`skips a record of another shape`, () => {
  const md = convertV8Log([
    `code-creation,JS,9`,
    `tick,0x1010`,
    `tick,0x1010,2000,0,0x0,0`,
    `code-deopt,2000`,
  ])

  expect(summaryLines(md)).toStrictEqual([
    `Collected 1 sample in a 2.0ms recording.`,
  ])
  expectWarnings([
    `warn: skipped 1 code-creation record of another shape`,
    `warn: skipped 1 tick record of another shape`,
    `warn: skipped 1 code-deopt record of another shape`,
  ])
})

test(`skips a record whose time is too large to add to another`, () => {
  const md = convertV8Log([
    `timer-event,V8.Stamp,1000`,
    `timer-event,V8.Stamp,1e308`,
    `function,full-parse,7,12,17,1e306,1000,run`,
  ])

  expect(summaryLines(md)).toStrictEqual([`Recorded 1 event over 1.0ms.`])
  expectWarnings([
    `warn: skipped 1 timer-event record of another shape`,
    `warn: skipped 1 function record of another shape`,
  ])
})

test(`leaves out the record a log cut short ends in`, () => {
  const bytes = new TextEncoder().encode(
    `${NODE_HEADER}\ntick,0x1010,2000,0,0x0,0\ntick,0x1010,30`,
  )

  const md = convertBytesToMd(
    v8LogFormatSpec,
    bytes,
    normalizeProfileToMdOptions(),
  )

  expect(summaryLines(md)).toStrictEqual([
    `Collected 1 sample in a 2.0ms recording.`,
  ])
  expectWarnings([`warn: the input ends before the end of its last record`])
})

test(`rejects an input without V8's header`, () => {
  expect(() =>
    v8LogFormatSpec.parse(encodeLines([`tick,0x1010,2000,0,0x0,0`]), {
      isCutShort: false,
      skipped: () => {},
      endsBefore: () => {},
    }),
  ).toThrow(`the input contains no v8-version record`)
})
