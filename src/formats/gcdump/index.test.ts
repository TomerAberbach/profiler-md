import { describe, expect, test } from 'vitest'
import {
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { categoryTables, expectWarnings } from '../../testing.ts'
import { FormatParseError } from '../error.ts'
import { convertBytesToMd, noopRecordTally } from '../testing.ts'
import { gcdumpFormatSpec } from './index.ts'
import { makeGcdump } from './testing.ts'
import type { GcdumpTestNode } from './testing.ts'

const STORE = `/app/Store.dll`
const CORE_LIB = `C:\\dotnet\\System.Private.CoreLib.dll`

/** An order that a static field retains, with its customer and lines. */
const ORDER_NODES: GcdumpTestNode[] = [
  { type: `[.NET Roots]`, references: [1] },
  { type: `[static vars]`, references: [2] },
  { type: `[static var Store.Order.Last]`, references: [3] },
  { type: `Store.Order`, module: STORE, size: 40, references: [4, 5] },
  { type: `System.String`, module: CORE_LIB, size: 31 },
  { type: `Store.Line[]`, module: STORE, size: 24 },
]

const convert = (bytes: Uint8Array): string =>
  convertBytesToMd(gcdumpFormatSpec, bytes, normalizeProfileToMdOptions())

/** The retainer path of each instance the ranking of {@link name} lists. */
const retainerPaths = (md: string, name: string): (string | undefined)[][] =>
  selfSizeRetainerPathTables(md, name).map(table => table.map(row => row.Path))

/** A root that retains one object of a type. */
const dumpOf = (node: GcdumpTestNode): Uint8Array =>
  makeGcdump({ nodes: [{ type: `[.NET Roots]`, references: [1] }, node] })

describe(`matches`, () => {
  test(`accepts a dump`, () => {
    expect(gcdumpFormatSpec.matches(makeGcdump({ nodes: ORDER_NODES }))).toBe(
      true,
    )
  })

  test(`accepts a version whose parsing fails`, () => {
    const bytes = makeGcdump({ version: 8, nodes: ORDER_NODES })

    expect(gcdumpFormatSpec.matches(bytes)).toBe(true)
  })

  test.each([
    { scenario: `other bytes`, text: `{"nodes":[]}` },
    {
      scenario: `another file in the same encoding`,
      text: `\u{14}\0\0\0!FastSerialization.1\u{5}\u{5}\u{1}\u{4}\0\0\0\u{4}\0\0\0\u{5}\0\0\0Trace\u{6}`,
    },
    {
      scenario: `bytes that end within the header`,
      text: `\u{14}\0\0\0!FastSerial`,
    },
  ])(`rejects $scenario`, ({ text }) => {
    expect(gcdumpFormatSpec.matches(new TextEncoder().encode(text))).toBe(false)
  })
})

describe(`parse`, () => {
  test.each([
    {
      scenario: `a version PerfView never reads`,
      options: { version: 8 },
      reason: `unsupported GCHeapDump version, got: 8`,
    },
    {
      scenario: `a version that needs a later reader`,
      options: { version: 12, minReaderVersion: 11 },
      reason: `unsupported GCHeapDump version, got: 12`,
    },
    {
      scenario: `a graph that needs a later reader`,
      options: { graphMinReaderVersion: 2 },
      reason: `unsupported object graph version, got: 1`,
    },
    {
      scenario: `a GC root outside the graph`,
      options: { root: 6 },
      reason: `unsupported index of the GC root, got: 6`,
    },
  ])(`rejects $scenario`, ({ options, reason }) => {
    const bytes = makeGcdump({ nodes: ORDER_NODES, ...options })

    expect(() => gcdumpFormatSpec.parse(bytes, noopRecordTally)).toThrow(reason)
  })

  test.each([
    { scenario: `node records that overlap`, reference: 0 },
    {
      scenario: `overlapping node records of references to missing objects`,
      reference: 50,
    },
    {
      scenario: `overlapping node records said to continue past the input's end`,
      reference: 0,
      declaredRecordsLength: 0x7fffffff,
    },
  ])(`rejects $scenario`, ({ reference, declaredRecordsLength }) => {
    const references = new Array<number>(40).fill(reference)
    const bytes = makeGcdump({
      nodes: [
        { type: `A`, references },
        ...Array.from({ length: 19 }, () => ({ type: `B` })),
      ],
      sharesFirstRecord: true,
      declaredRecordsLength,
    })

    expect(() => gcdumpFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      `more references than the node records can hold`,
    )
  })

  test.each([
    { scenario: `its header`, length: 10 },
    { scenario: `its types`, length: 120 },
  ])(`rejects an input that ends in $scenario`, ({ length }) => {
    const bytes = makeGcdump({ nodes: ORDER_NODES }).subarray(0, length)

    expect(() => gcdumpFormatSpec.parse(bytes, noopRecordTally)).toThrow(
      new FormatParseError(`the input ends before its object graph`),
    )
  })
})

describe(`convert`, () => {
  test(`names an object by its type and locates it in its assembly`, () => {
    const md = convert(makeGcdump({ nodes: ORDER_NODES }))

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `42.1%`,
          Size: `40 B`,
          Instances: `1`,
          Constructor: `Store.Order`,
          Location: `Store`,
        },
        {
          '%': `32.6%`,
          Size: `31 B`,
          Instances: `1`,
          Constructor: `System.String`,
          Location: `System.Private.CoreLib`,
        },
        {
          '%': `25.3%`,
          Size: `24 B`,
          Instances: `1`,
          Constructor: `Store.Line[]`,
          Location: `Store`,
        },
      ],
    ])
  })

  test(`categorizes a string, an array, and the roots`, () => {
    const md = convert(makeGcdump({ nodes: ORDER_NODES }))

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `42.1%`, Size: `40 B`, Nodes: `1` },
        { Category: `String`, '%': `32.6%`, Size: `31 B`, Nodes: `1` },
        { Category: `Array`, '%': `25.3%`, Size: `24 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `3` },
      ],
    ])
  })

  test(`ends a retainer path at the static field, without the groups above it`, () => {
    const md = convert(makeGcdump({ nodes: ORDER_NODES }))

    expect(retainerPaths(md, `System.String`)).toStrictEqual([
      [`System.String ← Store.Order ← [static var Store.Order.Last]`],
    ])
  })

  test(`reads a GC root that is not the first node`, () => {
    const md = convert(
      makeGcdump({
        root: 2,
        nodes: [
          { type: `Store.Order`, size: 40 },
          { type: `[local vars]`, references: [0] },
          { type: `[.NET Roots]`, references: [1] },
        ],
      }),
    )

    expect(retainerPaths(md, `Store.Order`)).toStrictEqual([
      [`Store.Order ← [local vars]`],
    ])
  })

  test(`a static field retains its value alone, though the runtime's table of them refers to it`, () => {
    const md = convert(
      makeGcdump({
        nodes: [
          { type: `[.NET Roots]`, references: [1, 2] },
          { type: `[static var Store.Order.Last]`, references: [3] },
          { type: `[strong Handles]`, references: [4] },
          { type: `Store.Order`, size: 40 },
          {
            type: `System.Object[] (Bytes > 1K)`,
            size: 8184,
            references: [3, 5],
          },
          { type: `Store.Line`, size: 24 },
        ],
      }),
    )

    expect(retainerPaths(md, `Store.Order`)).toStrictEqual([
      [`Store.Order ← [static var Store.Order.Last]`],
    ])
    expect(retainerPaths(md, `Store.Line`)).toStrictEqual([
      [`Store.Line ← System.Object[] ← [strong Handles]`],
    ])
  })

  test.each([
    {
      scenario: `a strong handle`,
      handles: `[strong Handles]`,
      size: 8176,
    },
    {
      scenario: `another kind of handle`,
      handles: `[pinning Handles]`,
      size: 8184,
    },
  ])(
    `an array that the program holds through $scenario retains a static field's value too`,
    ({ handles, size }) => {
      const md = convert(
        makeGcdump({
          nodes: [
            { type: `[.NET Roots]`, references: [1, 2] },
            { type: `[static var Store.Order.Last]`, references: [3] },
            { type: handles, references: [4] },
            { type: `Store.Order`, size: 40 },
            { type: `System.Object[]`, size, references: [3] },
          ],
        }),
      )

      expect(retainerPaths(md, `Store.Order`)).toStrictEqual([
        [`Store.Order ←(several paths)– (GC root)`],
      ])
    },
  )

  test.each([
    {
      scenario: `merges the size ranges the writer splits a type into`,
      type: `System.Byte[] (Bytes > 100K)`,
      name: `System.Byte[]`,
    },
    {
      scenario: `restores the rank of a multidimensional array`,
      type: `System.Int32<,>[]`,
      name: `System.Int32[,][]`,
    },
    {
      scenario: `restores the name of a class the C# compiler generated`,
      type: `[]c<System.Char[]>`,
      name: `<>c<System.Char[]>`,
    },
    {
      scenario: `reads characters outside ASCII`,
      type: `Store.Größe<日本>`,
      name: `Store.Größe<日本>`,
    },
    {
      scenario: `replaces the address of a type the runtime did not describe`,
      type: `UNKNOWN 0x7f12ab30`,
      name: `(unknown)`,
    },
  ])(`$scenario`, ({ type, name }) => {
    const md = convert(dumpOf({ type, size: 24 }))

    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `24 B`, Instances: `1`, Constructor: name }],
    ])
  })

  test(`omits the location of a type in a module the runtime did not describe`, () => {
    const md = convert(
      dumpOf({ type: `Store.Order`, module: `Module(0x7f12ab30)`, size: 24 }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `24 B`,
          Instances: `1`,
          Constructor: `Store.Order`,
        },
      ],
    ])
  })

  test(`names a type PerfView left unnamed by its number in its module`, () => {
    const md = convert(
      makeGcdump({
        nodes: [
          { type: `[.NET Roots]`, references: [1, 2, 3] },
          { type: 0x2a, module: STORE, size: 40 },
          { type: 0x2b, module: STORE, size: 32 },
          { type: 0x2a, module: `/app/Billing.exe`, size: 24 },
        ],
      }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `41.7%`,
          Size: `40 B`,
          Instances: `1`,
          Constructor: `TypeID(0x2a)`,
          Location: `Store`,
        },
        {
          '%': `33.3%`,
          Size: `32 B`,
          Instances: `1`,
          Constructor: `TypeID(0x2b)`,
          Location: `Store`,
        },
        {
          '%': `25.0%`,
          Size: `24 B`,
          Instances: `1`,
          Constructor: `TypeID(0x2a)`,
          Location: `Billing`,
        },
      ],
    ])
  })

  test(`categorizes a COM callable wrapper as native`, () => {
    const md = convert(
      dumpOf({ type: `[CCW 0x7f12 for type Store.Order]`, size: 200 }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Native`, '%': `100.0%`, Size: `200 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
  })

  test(`converts version 7, which ends differently`, () => {
    const md = convert(
      makeGcdump({ version: 7, minReaderVersion: 4, nodes: ORDER_NODES }),
    )

    expect(retainerPaths(md, `Store.Order`)).toStrictEqual([
      [`Store.Order ← [static var Store.Order.Last]`],
    ])
  })

  test(`ignores a root that holds null`, () => {
    const md = convert(
      makeGcdump({
        nodes: [
          { type: `[.NET Roots]`, references: [1, 2] },
          { type: `UNDEFINED`, isUndescribed: true, address: 0 },
          { type: `Store.Order`, size: 40 },
        ],
      }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `100.0%`, Size: `40 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
  })

  test(`warns about references to objects that the dump lacks`, () => {
    convert(
      makeGcdump({
        nodes: [
          { type: `[.NET Roots]`, references: [1, 2, 9] },
          { type: `UNDEFINED`, isUndescribed: true },
          { type: `Store.Order`, size: 40 },
        ],
      }),
    )

    expectWarnings([
      `warn: skipped 2 references to an object that is not in the input`,
    ])
  })

  test(`warns about an object whose record is past the end of the records`, () => {
    convert(
      makeGcdump({
        nodes: [
          { type: `[.NET Roots]`, references: [1, 2] },
          { type: `Store.Order`, size: 40 },
          { type: `Store.Line`, size: 24, isOutOfRange: true },
        ],
      }),
    )

    expectWarnings([
      `warn: skipped 1 object with an unknown type or a record past the end of the records`,
    ])
  })

  test(`warns about the objects that PerfView sampled out`, () => {
    convert(makeGcdump({ nodes: ORDER_NODES, objectsPerNode: 2.5 }))

    expectWarnings([
      `warn: skipped 9 objects that the input's writer left out of its sample of the heap`,
    ])
  })

  test.each([
    { scenario: `after its node records`, removedLength: 20 },
    { scenario: `within its node records`, removedLength: 65 },
  ])(`warns about a dump cut $scenario`, ({ removedLength }) => {
    const bytes = makeGcdump({ nodes: ORDER_NODES })

    convert(bytes.subarray(0, -removedLength))

    expectWarnings([`warn: the input ends before the end of its object graph`])
  })
})
