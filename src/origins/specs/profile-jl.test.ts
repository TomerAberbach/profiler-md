import { describe, expect, test } from 'vitest'
import { profileToMd } from '../../formats/index.ts'
import {
  EDGE_TYPE_HIDDEN,
  makeV8Edge,
  makeV8Node,
  makeV8Snapshot,
  NODE_TYPE_SYNTHETIC,
} from '../../formats/v8/heap-snapshot/testing.ts'
import {
  largestStringsTables,
  selfSizeTables,
} from '../../modalities/heap-snapshot/testing.ts'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { profileJlOriginSpec } from './profile-jl.ts'

describe(`detection`, () => {
  test.each([`<generic memory - inline alloc>`, `<generic memory - malloc>`])(
    `detects profile-jl by the %s synthetic node`,
    name => {
      expect(
        determineOrigin({
          format: `v8-heap-snapshot`,
          entries: [relativeEntry(name)],
        }),
      ).toBe(`profile-jl`)
    },
  )

  test(`a snapshot without Julia's synthetic nodes falls back past profile-jl`, () => {
    expect(
      determineOrigin({
        format: `v8-heap-snapshot`,
        entries: [relativeEntry(`sum`, `/home/user/app/main.jl`)],
      }),
    ).toBe(`chrome`)
  })
})

describe(`categorizeEntry`, () => {
  const { categorizeEntry } = profileJlOriginSpec

  test(`a located frame is ours`, () => {
    expect(categorizeEntry(relativeEntry(`sum`, `/app/main.jl`))).toBe(`ours`)
  })

  test(`a locationless entity is native`, () => {
    expect(categorizeEntry(relativeEntry(`Task`))).toBe(`native`)
  })
})

describe(`heap snapshot entities`, () => {
  test(`an array is an instance of its Julia type`, () => {
    const md = juliaSnapshotToMd(`jl_array_t`, [`Array{Any, 1}`, `BitVector`])

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `60.0%`,
          Size: `60 B`,
          Instances: `1`,
          Constructor: `Array{Any, 1}`,
        },
        {
          '%': `40.0%`,
          Size: `40 B`,
          Instances: `1`,
          Constructor: `BitVector`,
        },
      ],
    ])
  })

  test.each([`jl_sym_t`, `jl_module_t`, `jl_datatype_t`])(
    `a %s, which Julia names by value, is an instance of that type`,
    type => {
      const md = juliaSnapshotToMd(type, [`first`, `second`])

      expect(selfSizeTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Size: `100 B`,
            Instances: `2`,
            Constructor: type,
          },
        ],
      ])
    },
  )

  test(`equal strings are merged, cut in the table and in their path`, () => {
    const value = `x`.repeat(60)
    const cutValue = `${`x`.repeat(49)}…`

    const md = juliaSnapshotToMd(`String`, [value, value], [50, 50])

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Instances: `2`,
          Paths: `1`,
          Value: cutValue,
          'Example path': `${cutValue} ← (GC root)`,
        },
      ],
    ])
  })

  test.each([
    { scenario: `redacted`, value: `<redacted>` },
    { scenario: `cut at a NUL`, value: `a` },
  ])(
    `strings of different sizes that are $scenario are not merged`,
    ({ value }) => {
      const md = juliaSnapshotToMd(`String`, [value, value])

      const row = {
        Instances: `1`,
        Paths: `1`,
        Value: value,
        'Example path': `${value} ← (GC root)`,
      }
      expect(largestStringsTables(md)).toStrictEqual([
        [
          { '%': `60.0%`, Size: `60 B`, ...row },
          { '%': `40.0%`, Size: `40 B`, ...row },
        ],
      ])
    },
  )

  test(`an empty string is unnamed in its path`, () => {
    const md = juliaSnapshotToMd(`String`, [``, ``], [50, 50])

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Instances: `2`,
          Paths: `1`,
          Value: ``,
          'Example path': `(unnamed) ← (GC root)`,
        },
      ],
    ])
  })
})

// The Markdown of a snapshot of two nodes of the given Julia type.
const juliaSnapshotToMd = (
  juliaType: string,
  names: [string, string],
  [firstSize, secondSize]: [number, number] = [60, 40],
): string => {
  const type = 15
  const snapshot = makeV8Snapshot({
    nodeCount: 3,
    edgeCount: 2,
    nodes: [
      ...makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 2,
      }),
      ...makeV8Node({
        type,
        name: 1,
        id: 3,
        selfSize: firstSize,
        edgeCount: 0,
      }),
      ...makeV8Node({
        type,
        name: 2,
        id: 5,
        selfSize: secondSize,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, ...names],
    addedNodeTypes: [juliaType],
  })
  return profileToMd({
    data: JSON.stringify(snapshot),
    format: `v8-heap-snapshot`,
    origin: `profile-jl`,
  })
}
