import { describe, expect, test } from 'vitest'
import {
  selfValuesTables,
  totalValuesTables,
} from '../../modalities/call-graph/testing.ts'
import {
  callTreeLines,
  selfTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import {
  calleesTables,
  categoryTables,
  expectWarnings,
  linesTables,
  profileTitles,
  summaryLines,
  totalCallersTables,
} from '../../testing.ts'
import { diffProfiles, profileToMd } from '../index.ts'
import { convertJsonToMd } from '../testing.ts'
import { stackprofFormatSpec } from './index.ts'
import { encodeMarshal, makeStackprofDump } from './testing.ts'

const options = normalizeProfileToMdOptions({ baseURL: `/project` })

const toMd = (dump: Parameters<typeof makeStackprofDump>[0]): string =>
  convertJsonToMd(stackprofFormatSpec, makeStackprofDump(dump), options)

const FRAMES = {
  1: {
    name: `<main>`,
    file: `/project/app.rb`,
    line: 1,
    total_samples: 4,
    samples: 1,
    edges: { 2: 3 },
    lines: { 9: [4, 1] as [number, number] },
  },
  2: {
    name: `App#work`,
    file: `/project/lib/work.rb`,
    line: 3,
    total_samples: 3,
    samples: 3,
    lines: { 4: [2, 2] as [number, number], 5: [1, 1] as [number, number] },
  },
}

const RAW = {
  samples: 4,
  frames: FRAMES,
  raw: [2, 1, 2, 2, 1, 1, 1, 2, 1, 2, 1],
  raw_lines: [2, 9, 4, 2, 1, 9, 1, 2, 9, 5, 1],
  raw_timestamp_deltas: [1000, 2000, 500, 1500],
}

describe(`matches`, () => {
  const dump = makeStackprofDump({ samples: 4, frames: FRAMES })

  test(`accepts a dump`, () => {
    expect(stackprofFormatSpec.matches(dump)).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `a dump without a mode`, json: { ...dump, mode: undefined } },
    { scenario: `a dump without frames`, json: { ...dump, frames: undefined } },
    {
      scenario: `a dump whose frames are an array`,
      json: { ...dump, frames: [] },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(stackprofFormatSpec.matches(json)).toBe(false)
  })

  test(`accepts the Marshal encoding of a dump`, () => {
    expect(
      stackprofFormatSpec.binaryEncoding.matches(encodeMarshal(dump)),
    ).toBe(true)
  })

  test.each([
    { scenario: `a hash with another first key`, value: { mode: `cpu` } },
    { scenario: `an array`, value: [`version`] },
  ])(`rejects the Marshal encoding of $scenario`, ({ value }) => {
    expect(
      stackprofFormatSpec.binaryEncoding.matches(encodeMarshal(value)),
    ).toBe(false)
  })
})

describe(`a dump with its call stacks`, () => {
  test(`measures wall mode's samples by the time between them`, () => {
    const md = toMd({ ...RAW, mode: `wall` })

    expect(summaryLines(md)).toStrictEqual([
      `Spent 5.0ms over 4 samples (1.3ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `90.0%`,
          Time: `4.5ms`,
          'Wall clock samples': `3`,
          Function: `App#work`,
          Location: `./lib/work.rb:3`,
        },
        {
          '%': `10.0%`,
          Time: `0.5ms`,
          'Wall clock samples': `1`,
          Function: `<main>`,
          Location: `./app.rb:1`,
        },
      ],
    ])
    expect(linesTables(md, `App#work`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `3.0ms`,
          'Wall clock samples': `2`,
          Location: `./lib/work.rb:4`,
        },
        {
          '%': `33.3%`,
          Time: `1.5ms`,
          'Wall clock samples': `1`,
          Location: `./lib/work.rb:5`,
        },
      ],
    ])
  })

  test(`counts cpu mode's samples, because the time between them is not CPU time`, () => {
    const md = toMd(RAW)

    expect(profileTitles(md)).toStrictEqual([`CPU sample profile`])
    expect(selfValuesTables(md, `CPU samples`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          'CPU samples': `3`,
          Function: `App#work`,
          Location: `./lib/work.rb:3`,
        },
        {
          '%': `25.0%`,
          'CPU samples': `1`,
          Function: `<main>`,
          Location: `./app.rb:1`,
        },
      ],
    ])
  })

  test.each([
    { mode: `object`, interval: 1, title: `Allocated object profile` },
    { mode: `object`, interval: 100, title: `Sampled object profile` },
    { mode: `custom`, interval: null, title: `Sampling profile` },
  ])(
    `titles $mode mode at an interval of $interval "$title"`,
    ({ mode, interval, title }) => {
      expect(profileTitles(toMd({ ...RAW, mode, interval }))).toStrictEqual([
        title,
      ])
    },
  )

  test(`takes the lines from the frames of a version that records no line per call stack`, () => {
    const md = toMd({
      ...RAW,
      raw_lines: undefined,
      raw_timestamp_deltas: undefined,
    })

    expect(linesTables(md, `App#work`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          'CPU samples': `2`,
          Location: `./lib/work.rb:4`,
        },
        {
          '%': `33.3%`,
          'CPU samples': `1`,
          Location: `./lib/work.rb:5`,
        },
      ],
    ])
  })

  test(`omits a leaf frame's line where Ruby knew none`, () => {
    const md = toMd({ ...RAW, raw_lines: RAW.raw.map(() => 0) })

    expect(linesTables(md, `App#work`)).toStrictEqual([])
  })

  test(`draws the root-first call stacks from the root, collapsing recursion`, () => {
    const md = toMd({
      samples: 2,
      frames: FRAMES,
      raw: [3, 1, 2, 2, 2],
      raw_timestamp_deltas: [1, 1],
    })

    expect(callTreeLines(md)).toStrictEqual([
      [
        `└── 2 samples (100.0%) <main> at ./app.rb:1`,
        `    └── 2 samples (100.0%) App#work at ./lib/work.rb:3`,
      ],
    ])
  })

  test(`skips samples referencing a missing frame, with a warning`, () => {
    const md = toMd({
      samples: 4,
      frames: FRAMES,
      raw: [1, 1, 1, 2, 1, 9, 3],
    })

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([`warn: skipped 3 samples referencing a missing frame`])
  })

  test(`skips a call stack missing its end, with a warning`, () => {
    const md = toMd({ samples: 4, frames: FRAMES, raw: [1, 1, 4, 3, 1, 2] })

    expect(summaryLines(md)).toStrictEqual([`Collected 4 samples.`])
    expectWarnings([`warn: skipped 1 call stack missing its end`])
  })

  test(`leaves out the samples after a call stack missing its end`, () => {
    const md = toMd({ samples: 10, frames: FRAMES, raw: [1, 1, 4, 3, 1] })

    expect(summaryLines(md)).toStrictEqual([`Collected 4 samples.`])
    expectWarnings([`warn: skipped 1 call stack missing its end`])
  })

  test(`attributes the samples Ruby reported no frames for to no call stack`, () => {
    const md = toMd({ ...RAW, samples: 6 })

    expect(selfValuesTables(md, `CPU samples`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          'CPU samples': `3`,
          Function: `App#work`,
          Location: `./lib/work.rb:3`,
        },
        {
          '%': `33.3%`,
          'CPU samples': `2`,
          Function: `(no call stack)`,
          Location: `<unknown>`,
        },
        {
          '%': `16.7%`,
          'CPU samples': `1`,
          Function: `<main>`,
          Location: `./app.rb:1`,
        },
      ],
    ])
  })

  test(`is rejected when a call stack has a negative length`, () => {
    expect(() => toMd({ samples: 1, frames: FRAMES, raw: [-2, 1] })).toThrow(
      `raw call stack with an invalid length, got: -2`,
    )
  })
})

describe(`a dump without call stacks`, () => {
  const dump = {
    samples: 4,
    frames: {
      ...FRAMES,
      2: { ...FRAMES[2], edges: { 1: 2 } },
    },
  }

  test(`converts to the samples StackProf recorded per frame, edge, and line`, () => {
    const md = toMd(dump)

    expect(profileTitles(md)).toStrictEqual([`CPU sample profile`])
    expect(selfValuesTables(md, `CPU samples`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          'CPU samples': `3`,
          Function: `App#work`,
          Location: `./lib/work.rb:3`,
        },
        {
          '%': `25.0%`,
          'CPU samples': `1`,
          Function: `<main>`,
          Location: `./app.rb:1`,
        },
      ],
    ])
    expect(totalValuesTables(md, `CPU samples`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          'CPU samples': `4`,
          Function: `<main>`,
          Location: `./app.rb:1`,
        },
        {
          '%': `75.0%`,
          'CPU samples': `3`,
          Function: `App#work`,
          Location: `./lib/work.rb:3`,
        },
      ],
    ])
    expect(linesTables(md, `App#work`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          'CPU samples': `2`,
          Location: `./lib/work.rb:4`,
        },
        {
          '%': `33.3%`,
          'CPU samples': `1`,
          Location: `./lib/work.rb:5`,
        },
      ],
    ])
    expect(totalCallersTables(md, `<main>`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          'CPU samples': `2`,
          Caller: `App#work`,
          Location: `./lib/work.rb:3`,
        },
      ],
    ])
    expect(calleesTables(md, `<main>`)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          'CPU samples': `3`,
          Callee: `App#work`,
          Location: `./lib/work.rb:3`,
        },
      ],
    ])
  })

  test.each([
    { encoding: `JSON`, encode: JSON.stringify },
    { encoding: `Marshal`, encode: encodeMarshal },
  ])(
    `reads the edges of a combined dump, whose frame IDs are hashes, in $encoding`,
    ({ encode }) => {
      const combined = makeStackprofDump({
        samples: 90,
        frames: {
          '5af1c0': {
            name: `main`,
            total_samples: 90,
            edges: { '9be2d3': 60, c04e77: 30 },
          },
          '9be2d3': { name: `parse`, total_samples: 60, samples: 60 },
          c04e77: { name: `render`, total_samples: 30, samples: 30 },
        },
      })

      const md = profileToMd(encode(combined))

      expect(calleesTables(md, `main`)).toStrictEqual([
        [
          {
            '%': `66.7%`,
            'CPU samples': `60`,
            Callee: `parse`,
            Location: `<unknown>`,
          },
          {
            '%': `33.3%`,
            'CPU samples': `30`,
            Callee: `render`,
            Location: `<unknown>`,
          },
        ],
      ])
    },
  )

  test(`leaves out the samples of a frame it cannot read`, () => {
    const md = toMd({
      samples: 100,
      frames: {
        1: { name: `work`, total_samples: 60, samples: 60 },
        2: { total_samples: undefined, samples: 40 },
      },
    })

    expect(summaryLines(md)).toStrictEqual([`Collected 60 samples.`])
    expectWarnings([`warn: skipped 1 frame of another shape`])
  })

  test(`is rejected when it cannot read any frame`, () => {
    const dump = makeStackprofDump({
      samples: 100,
      frames: { 1: { total_samples: undefined, samples: 100 } },
    })

    expect(() =>
      profileToMd({ data: JSON.stringify(dump), format: `stackprof` }),
    ).toThrow(`frame of another shape`)
  })

  test(`skips a frame whose edges another frame links to, with a warning`, () => {
    const edges = { 1: 1 }

    const md = toMd({
      samples: 2,
      frames: {
        1: { name: `work`, total_samples: 1, samples: 1, edges },
        2: { name: `rest`, total_samples: 1, samples: 1, edges },
      },
    })

    expect(summaryLines(md)).toStrictEqual([`Collected 1 sample.`])
    expectWarnings([
      `warn: skipped 1 frame sharing its edges or lines with another`,
    ])
  })

  test(`skips what it cannot read, with a warning`, () => {
    toMd({
      ...dump,
      frames: {
        ...dump.frames,
        2: { ...FRAMES[2], edges: { 1: 2, 9: 1 } },
        3: { total_samples: undefined },
        4: { lines: { 7: 1 } as never, edges: { 1: `many` } as never },
      },
    })

    expectWarnings([
      `warn: skipped 1 frame of another shape`,
      `warn: skipped 1 edge to a missing frame`,
      `warn: skipped 1 line of another shape`,
      `warn: skipped 1 edge of another shape`,
    ])
  })
})

describe(`garbage collection`, () => {
  const GARBAGE_COLLECTION_TABLE = [
    { '%': `60.0%`, 'CPU samples': `3`, Category: `Garbage collector` },
    { '%': `40.0%`, 'CPU samples': `2`, Category: `Ours` },
  ]
  const worked = {
    name: `App#work`,
    file: `/project/lib/work.rb`,
    total_samples: 2,
    samples: 2,
  }

  test.each([
    { scenario: `with call stacks`, raw: [2, 1, 2, 3, 1, 3, 2] },
    { scenario: `without call stacks`, raw: undefined },
  ])(`is categorized by the frames StackProf invents, $scenario`, ({ raw }) => {
    const md = toMd({
      samples: 5,
      gc_samples: 3,
      frames: {
        1: { name: `(garbage collection)`, total_samples: 3 },
        2: { name: `(marking)`, total_samples: 3, samples: 3 },
        3: worked,
      },
      raw,
    })

    expect(categoryTables(md)).toStrictEqual([GARBAGE_COLLECTION_TABLE])
  })

  test.each([
    { scenario: `with call stacks`, raw: [1, 3, 2] },
    { scenario: `without call stacks`, raw: undefined },
  ])(
    `is the samples in no frame of a version that invents none, $scenario`,
    ({ raw }) => {
      const md = toMd({ samples: 5, gc_samples: 3, frames: { 3: worked }, raw })

      expect(categoryTables(md)).toStrictEqual([GARBAGE_COLLECTION_TABLE])
    },
  )
})

describe(`encodings`, () => {
  const dump = makeStackprofDump(RAW)

  test(`convert to the same Markdown`, () => {
    const json = profileToMd(JSON.stringify(dump))
    const marshal = profileToMd(encodeMarshal(dump))

    expect(marshal).toBe(json)
  })

  test(`convert with the line break that the CLI's --dump writes after Marshal`, () => {
    const marshal = encodeMarshal(dump)

    const md = profileToMd(new Uint8Array([...marshal, 0x0a]))

    expect(md).toBe(profileToMd(marshal))
  })

  test(`convert a specified Marshal dump whose keys are in another order`, () => {
    const { version, ...rest } = dump

    const md = profileToMd({
      data: encodeMarshal({ ...rest, version }),
      format: `stackprof`,
    })

    expect(md).toBe(profileToMd(encodeMarshal(dump)))
  })

  test(`report a specified Marshal value that is not a dump by its contents`, () => {
    expect(() =>
      profileToMd({ data: encodeMarshal([1]), format: `stackprof` }),
    ).toThrow(`stackprof: mode must be a string`)
  })

  test(`report a Marshal version that no Ruby writes`, () => {
    const marshal = encodeMarshal(dump)
    marshal[1] = 9

    expect(() => profileToMd({ data: marshal, format: `stackprof` })).toThrow(
      `stackprof: unsupported Marshal version, got: 4.9`,
    )
  })

  test(`keep the samples before the end of a Marshal dump cut short, with a warning`, () => {
    const marshal = encodeMarshal(
      makeStackprofDump({ samples: 4, frames: FRAMES, raw: RAW.raw }),
    )

    const md = profileToMd(marshal.subarray(0, -3))

    expect(summaryLines(md)).toStrictEqual([`Collected 3 samples.`])
    expectWarnings([`warn: the input ends before the end of its Marshal dump`])
  })
})

test(`diffs a dump in one encoding with a dump in the other`, () => {
  const base = makeStackprofDump({ samples: 4, frames: FRAMES })
  const current = makeStackprofDump({
    samples: 7,
    frames: { ...FRAMES, 2: { ...FRAMES[2], samples: 6 } },
  })

  const md = diffProfiles(JSON.stringify(base), encodeMarshal(current))

  expect(summaryLines(md)).toStrictEqual([
    `Collected 4 → 7 samples (+3 samples, +75.0%).`,
  ])
})

test(`shows a name of Markdown and prototype members as text`, () => {
  const name = `__proto__|\`x\`\n# h`
  const md = toMd({
    samples: 1,
    frames: { 1: { name, file: `/project/a.rb`, samples: 1 } },
    raw: [1, 1, 1],
  })

  expect(profileTitles(md)).toStrictEqual([`CPU sample profile`])
  expect(selfValuesTables(md, `CPU samples`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        'CPU samples': `1`,
        Function: name.replace(`\n`, ` `),
        Location: `./a.rb`,
      },
    ],
  ])
})
