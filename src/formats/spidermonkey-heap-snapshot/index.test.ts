import { describe, expect, test } from 'vitest'
import {
  largestStringsTables,
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { categoryTables, expectWarnings } from '../../testing.ts'
import { convertBytesToMd } from '../testing.ts'
import { spiderMonkeyHeapSnapshotFormatSpec } from './index.ts'
import { makeRoot, makeSnapshot } from './testing.ts'

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(
    spiderMonkeyHeapSnapshotFormatSpec,
    bytes,
    normalizeProfileToMdOptions(),
  )

describe(`matches`, () => {
  test(`accepts a snapshot`, () => {
    const snapshot = makeSnapshot([makeRoot([])])

    expect(spiderMonkeyHeapSnapshotFormatSpec.matches(snapshot)).toBe(true)
  })

  test.each([
    { scenario: `an empty input`, bytes: new Uint8Array() },
    { scenario: `text`, bytes: Buffer.from(`main;parse 12\n`) },
    { scenario: `metadata without nodes`, bytes: makeSnapshot([]) },
    {
      scenario: `a first node that does not list the GC roots`,
      bytes: makeSnapshot([{ id: 1, typeName: `JSObject` }]),
    },
  ])(`rejects $scenario`, ({ bytes }) => {
    expect(spiderMonkeyHeapSnapshotFormatSpec.matches(bytes)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`names each node by its class, node name, or type and categorizes it`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }, { to: 3 }, { to: 4 }, { to: 5 }, { to: 6 }]),
      { id: 2, className: `Array`, size: 500 },
      {
        id: 3,
        coarseType: `domNode`,
        typeName: `nsINode`,
        descriptiveTypeName: `#text`,
        size: 400,
      },
      {
        id: 4,
        coarseType: `script`,
        typeName: `js::BaseScript`,
        scriptFilename: `https://example.com/app.js`,
        size: 300,
      },
      { id: 5, coarseType: `other`, typeName: `js::Shape`, size: 200 },
      { id: 6, coarseType: `string`, typeName: `JSString`, size: 100 },
    ])

    const md = convert(snapshot)

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Array`, '%': `33.3%`, Size: `500 B`, Nodes: `1` },
        { Category: `Native`, '%': `26.7%`, Size: `400 B`, Nodes: `1` },
        { Category: `Code`, '%': `20.0%`, Size: `300 B`, Nodes: `1` },
        { Category: `Object shape`, '%': `13.3%`, Size: `200 B`, Nodes: `1` },
        { Category: `String`, '%': `6.7%`, Size: `100 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `33.3%`,
          Size: `500 B`,
          Instances: `1`,
          Constructor: `Array`,
          Location: `<unknown>`,
        },
        {
          '%': `26.7%`,
          Size: `400 B`,
          Instances: `1`,
          Constructor: `#text`,
          Location: `<unknown>`,
        },
        {
          '%': `20.0%`,
          Size: `300 B`,
          Instances: `1`,
          Constructor: `js::BaseScript`,
          Location: `https://example.com/app.js`,
        },
        {
          '%': `13.3%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `js::Shape`,
          Location: `<unknown>`,
        },
      ],
    ])
    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `6.7%`,
          Size: `100 B`,
          Instances: `1`,
          Paths: `1`,
          'Example path': `JSString ← (GC root)`,
        },
      ],
    ])
  })

  test.each([
    { name: `cache`, arrow: `←.cache–` },
    { name: `objectElements[3]`, arrow: `←[3]–` },
    { name: `array element[3]`, arrow: `←[3]–` },
    { name: undefined, arrow: `←` },
  ])(`labels an object's edge named $name as $arrow`, ({ name, arrow }) => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }]),
      { id: 2, className: `Holder`, edges: [{ to: 3, name }] },
      { id: 3, className: `Held`, size: 50 },
    ])

    const md = convert(snapshot)

    expect(selfSizeRetainerPathTables(md, `Held`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `50 B`,
          Nodes: `1`,
          Path: `Held ${arrow} Holder`,
        },
      ],
    ])
  })

  test(`leaves weak edges out of retained sizes`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }, { to: 3 }]),
      { id: 2, className: `Holder`, size: 10, edges: [{ to: 4 }] },
      {
        id: 3,
        className: `Map`,
        size: 5,
        edges: [{ to: 4, name: `[weak] k` }],
      },
      { id: 4, className: `Held`, size: 50 },
    ])

    const md = convert(snapshot)

    expect(retainedSizeTables(md)).toStrictEqual([
      [
        {
          '%': `92.3%`,
          Size: `60 B`,
          Instances: `1`,
          Constructor: `Holder`,
        },
        { '%': `76.9%`, Size: `50 B`, Instances: `1`, Constructor: `Held` },
        { '%': `7.7%`, Size: `5 B`, Instances: `1`, Constructor: `Map` },
      ],
    ])
  })

  test(`reads the strings of allocation stacks, which later references count`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }, { to: 3 }]),
      {
        id: 2,
        className: `First`,
        size: 20,
        allocationStack: [
          { functionName: `inner`, source: `inner.js` },
          { functionName: `outer`, source: `outer.js` },
        ],
        descriptiveTypeName: `after the stack`,
      },
      {
        id: 3,
        coarseType: `other`,
        typeName: `after the stack`,
        size: 10,
      },
    ])

    const md = convert(snapshot)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        { '%': `66.7%`, Size: `20 B`, Instances: `1`, Constructor: `First` },
        {
          '%': `33.3%`,
          Size: `10 B`,
          Instances: `1`,
          Constructor: `after the stack`,
        },
      ],
    ])
  })

  test(`connects nodes by identifiers above 32 bits`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 0xff_ff_80_00_10_00 }]),
      {
        id: 0xff_ff_80_00_10_00,
        className: `Holder`,
        edges: [{ to: 0xff_ff_90_00_10_00 }],
      },
      { id: 0xff_ff_90_00_10_00, className: `Held`, size: 50 },
    ])

    const md = convert(snapshot)

    expect(selfSizeRetainerPathTables(md, `Held`)).toStrictEqual([
      [{ '%': `100.0%`, Size: `50 B`, Nodes: `1`, Path: `Held ← Holder` }],
    ])
  })

  test(`skips an edge to a missing node, with a warning`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }, { to: 9 }]),
      { id: 2, className: `Held`, size: 50 },
    ])

    const md = convert(snapshot)

    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `50 B`, Instances: `1`, Constructor: `Held` }],
    ])
    expectWarnings([`warn: skipped 1 edge referencing a missing node`])
  })

  test(`reads the nodes before the end of a snapshot cut short, with one warning`, () => {
    const snapshot = makeSnapshot([
      makeRoot([{ to: 2 }, { to: 3 }]),
      { id: 2, className: `Held`, size: 50 },
      { id: 3, className: `Lost`, size: 70 },
    ])

    const md = convert(snapshot.subarray(0, -1))

    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `50 B`, Instances: `1`, Constructor: `Held` }],
    ])
    expectWarnings([`warn: the input ends before the end of its nodes`])
  })

  test(`rejects a node with a field longer than it`, () => {
    const metadata = [2, 0x08, 1]
    const nodeWithLongTypeName = [4, 0x08, 1, 0x12, 100]
    const snapshot = Uint8Array.from([...metadata, ...nodeWithLongTypeName])

    expect(() => convert(snapshot)).toThrow(
      `a message contains a field longer than it`,
    )
  })

  test.each([
    { reference: `past the last string`, bytes: [99] },
    {
      reference: `that is negative`,
      bytes: [0xfb, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0x01],
    },
  ])(
    `leaves a node with a type name reference $reference out of the constructors, with a warning`,
    ({ bytes }) => {
      const snapshot = makeSnapshot([
        makeRoot([{ to: 2 }, { to: 3 }]),
        { id: 2, className: `Held`, size: 50 },
      ])
      const node = [0x08, 3, 0x18, ...bytes, 0x20, 50]
      const nodeWithMissingTypeName = [node.length, ...node]

      const md = convert(
        Uint8Array.from([...snapshot, ...nodeWithMissingTypeName]),
      )

      expect(selfSizeTables(md)).toStrictEqual([
        [{ '%': `50.0%`, Size: `50 B`, Instances: `1`, Constructor: `Held` }],
      ])
      expectWarnings([`warn: skipped 1 name referencing a missing string`])
    },
  )
})
