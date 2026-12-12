import { describe, expect, test } from 'vitest'
import {
  largestStringsTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { categoryTables, expectLogs, summaryLines } from '../../testing.ts'
import { convertJsonToMd } from '../testing.ts'
import { jscHeapSnapshotFormatSpec } from './index.ts'
import {
  EDGE_INDEX,
  EDGE_INTERNAL,
  EDGE_PROPERTY,
  EDGE_VARIABLE,
  makeJSCEdge,
  makeJSCNode,
  makeJSCSnapshot,
  NODE_ELEMENT,
  NODE_INTERNAL,
} from './testing.ts'

describe(`matches`, () => {
  test.each([
    { writer: `Safari`, version: 2 },
    { writer: `Bun`, version: 3 },
  ])(`accepts version $version, which $writer writes`, ({ version }) => {
    expect(
      jscHeapSnapshotFormatSpec.matches({
        version,
        type: `Inspector`,
        nodes: [],
        nodeClassNames: [],
        edges: [],
        edgeTypes: [],
        edgeNames: [],
      }),
    ).toBe(true)
  })

  test.each([
    { scenario: `null`, value: null },
    { scenario: `a non-object`, value: `string` },
    {
      scenario: `a version that is not a number`,
      value: { version: `hi`, type: `Inspector`, nodes: [] },
    },
    {
      scenario: `another type`,
      value: { version: 2, type: `V8`, nodes: [] },
    },
    {
      scenario: `a V8 heap snapshot`,
      value: { snapshot: { meta: { node_fields: [] } }, edges: [] },
    },
  ])(`rejects $scenario`, ({ value }) => {
    expect(jscHeapSnapshotFormatSpec.matches(value)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`reads a string class's nodes as strings with no value and other classes as constructors`, () => {
    const snapshot = makeJSCSnapshot({
      nodes: [
        ...makeJSCNode({ id: 0, size: 0, nameIndex: 0, flags: NODE_INTERNAL }),
        ...makeJSCNode({ id: 1, size: 200, nameIndex: 1 }),
        ...makeJSCNode({ id: 2, size: 80, nameIndex: 1 }),
        ...makeJSCNode({ id: 3, size: 60, nameIndex: 2 }),
        ...makeJSCNode({ id: 4, size: 120, nameIndex: 3 }),
      ],
      nodeClassNames: [`<root>`, `Object`, `string`, `Function`],
      edges: [
        ...makeJSCEdge({ from: 0, to: 1, type: EDGE_PROPERTY, nameIndex: 0 }),
        ...makeJSCEdge({ from: 0, to: 2, type: EDGE_PROPERTY, nameIndex: 1 }),
        ...makeJSCEdge({ from: 0, to: 3, type: EDGE_PROPERTY, nameIndex: 2 }),
        ...makeJSCEdge({ from: 0, to: 4, type: EDGE_PROPERTY, nameIndex: 3 }),
      ],
      edgeNames: [`ref`, `ref2`, `str`, `fn`],
    })

    const md = convertJsonToMd(
      jscHeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `60.9%`, Size: `280 B`, Nodes: `2` },
        { Category: `Function`, '%': `26.1%`, Size: `120 B`, Nodes: `1` },
        { Category: `String`, '%': `13.0%`, Size: `60 B`, Nodes: `1` },
        { Category: `Internal`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `60.9%`,
          Size: `280 B`,
          Instances: `2`,
          Constructor: `Object`,
        },
        {
          '%': `26.1%`,
          Size: `120 B`,
          Instances: `1`,
          Constructor: `Function`,
        },
      ],
    ])
    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `13.0%`,
          Size: `60 B`,
          Instances: `1`,
          Paths: `1`,
          'Example path': `string ← (GC root)`,
        },
      ],
    ])
  })

  test.each([
    { flag: `no flag`, flags: 0, category: `Object` },
    { flag: `the internal flag`, flags: NODE_INTERNAL, category: `Internal` },
    { flag: `the element flag`, flags: NODE_ELEMENT, category: `Native` },
  ])(`categorizes a node with $flag as $category`, ({ flags, category }) => {
    const snapshot = makeJSCSnapshot({
      nodes: makeJSCNode({ id: 0, size: 100, nameIndex: 0, flags }),
      nodeClassNames: [`Widget`],
      edges: [],
      edgeNames: [],
    })

    const md = convertJsonToMd(
      jscHeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: category, '%': `100.0%`, Size: `100 B`, Nodes: `1` }],
    ])
  })

  test.each([
    { type: `Internal`, edge: EDGE_INTERNAL, arrow: `←` },
    { type: `Property`, edge: EDGE_PROPERTY, arrow: `←.second–` },
    { type: `Index`, edge: EDGE_INDEX, arrow: `←[1]–` },
    { type: `Variable`, edge: EDGE_VARIABLE, arrow: `←.second–` },
  ])(
    `labels an edge of type $type whose data is 1 as $arrow`,
    ({ edge, arrow }) => {
      const snapshot = makeJSCSnapshot({
        nodes: [
          ...makeJSCNode({
            id: 0,
            size: 0,
            nameIndex: 0,
            flags: NODE_INTERNAL,
          }),
          ...makeJSCNode({ id: 1, size: 100, nameIndex: 1 }),
          ...makeJSCNode({ id: 2, size: 50, nameIndex: 2 }),
        ],
        nodeClassNames: [`<root>`, `Holder`, `Held`],
        edges: [
          ...makeJSCEdge({ from: 0, to: 1, type: EDGE_INTERNAL, nameIndex: 0 }),
          ...makeJSCEdge({ from: 1, to: 2, type: edge, nameIndex: 1 }),
        ],
        edgeNames: [`first`, `second`],
      })

      const md = convertJsonToMd(
        jscHeapSnapshotFormatSpec,
        snapshot,
        normalizeProfileToMdOptions(),
      )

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
    },
  )

  test.each([
    {
      // An identifier is not an ordinal, because it reflects allocation order.
      scenario: `out of order`,
      holderId: 7,
      heldId: 5,
    },
    {
      // A process's later snapshots keep counting identifiers from its earlier
      // ones.
      scenario: `far above the node count`,
      holderId: 2 ** 40 + 7,
      heldId: 2 ** 40 + 5,
    },
  ])(
    `connects nodes by identifiers that are $scenario`,
    ({ holderId, heldId }) => {
      const snapshot = makeJSCSnapshot({
        nodes: [
          ...makeJSCNode({
            id: 0,
            size: 0,
            nameIndex: 0,
            flags: NODE_INTERNAL,
          }),
          ...makeJSCNode({ id: holderId, size: 100, nameIndex: 1 }),
          ...makeJSCNode({ id: heldId, size: 50, nameIndex: 2 }),
        ],
        nodeClassNames: [`<root>`, `Holder`, `Held`],
        edges: [
          ...makeJSCEdge({
            from: 0,
            to: holderId,
            type: EDGE_PROPERTY,
            nameIndex: 0,
          }),
          ...makeJSCEdge({
            from: holderId,
            to: heldId,
            type: EDGE_PROPERTY,
            nameIndex: 1,
          }),
        ],
        edgeNames: [`holder`, `data`],
      })

      const md = convertJsonToMd(
        jscHeapSnapshotFormatSpec,
        snapshot,
        normalizeProfileToMdOptions(),
      )

      expect(selfSizeRetainerPathTables(md, `Held`)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Size: `50 B`,
            Nodes: `1`,
            Path: `Held ←.data– Holder`,
          },
        ],
      ])
    },
  )
})

describe(`malformed snapshots`, () => {
  const snapshot = makeJSCSnapshot({
    nodes: [
      ...makeJSCNode({ id: 0, size: 0, nameIndex: 0 }),
      ...makeJSCNode({ id: 1, size: 16, nameIndex: 1 }),
    ],
    nodeClassNames: [`<root>`, `Foo`],
    edges: makeJSCEdge({ from: 0, to: 1, type: EDGE_INTERNAL, nameIndex: 0 }),
    edgeNames: [],
  })
  const convert = (json: unknown) =>
    convertJsonToMd(
      jscHeapSnapshotFormatSpec,
      json,
      normalizeProfileToMdOptions(),
    )

  test.each([`nodes`, `edges`])(
    `rejects %s that is not an array of numbers`,
    field => {
      const message = `nodes and edges must be arrays of numbers`

      expect(() => convert({ ...snapshot, [field]: { length: 1e15 } })).toThrow(
        message,
      )
      expect(() => convert({ ...snapshot, [field]: [0, `1`, 2, 3] })).toThrow(
        message,
      )
    },
  )

  test(`reads a class name that is not a string as a missing one`, () => {
    convert({ ...snapshot, nodeClassNames: [`<root>`, 5] })

    expectLogs([
      `debug: origin candidates, in priority order: bun, safari`,
      `info: fallback origin: safari`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 class name reference matching no entry in nodeClassNames`,
      `info: default entry filter ignored because it hides every node, so all nodes are shown`,
    ])
  })

  test(`rejects a GCDebugging snapshot, which auto-detection recognizes`, () => {
    const gcDebugging = {
      ...snapshot,
      type: `GCDebugging`,
      nodes: [0, 0, 0, 0, 0, `0x0`, `0x0`],
    }

    expect(jscHeapSnapshotFormatSpec.matches(gcDebugging)).toBe(true)
    expect(() => convert(gcDebugging)).toThrow(
      `unsupported snapshot type, got: GCDebugging`,
    )
  })

  test(`leaves a node with a missing class name out of the constructors, with a warning`, () => {
    const md = convert(
      makeJSCSnapshot({
        nodes: [
          ...makeJSCNode({ id: 0, size: 0, nameIndex: 0 }),
          ...makeJSCNode({ id: 1, size: 16, nameIndex: 1 }),
          ...makeJSCNode({ id: 2, size: 48, nameIndex: 7 }),
        ],
        nodeClassNames: [`<root>`, `Foo`],
        edges: [
          ...makeJSCEdge({ from: 0, to: 1, type: EDGE_INTERNAL, nameIndex: 0 }),
          ...makeJSCEdge({ from: 0, to: 2, type: EDGE_INTERNAL, nameIndex: 0 }),
        ],
        edgeNames: [],
      }),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `100.0%`, Size: `64 B`, Nodes: `2` },
        { Category: `Internal`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `25.0%`, Size: `16 B`, Instances: `1`, Constructor: `Foo` }],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: bun, safari`,
      `info: fallback origin: safari`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 class name reference matching no entry in nodeClassNames`,
    ])
  })

  test(`skips an edge with an endpoint matching no node, with a warning`, () => {
    const md = convert(
      makeJSCSnapshot({
        nodes: [
          ...makeJSCNode({ id: 0, size: 0, nameIndex: 0 }),
          ...makeJSCNode({ id: 1, size: 16, nameIndex: 1 }),
        ],
        nodeClassNames: [`<root>`, `Foo`],
        edges: [
          ...makeJSCEdge({ from: 0, to: 1, type: EDGE_INTERNAL, nameIndex: 0 }),
          ...makeJSCEdge({
            from: 0,
            to: 99,
            type: EDGE_INTERNAL,
            nameIndex: 0,
          }),
          ...makeJSCEdge({
            from: 98,
            to: 1,
            type: EDGE_INTERNAL,
            nameIndex: 0,
          }),
        ],
        edgeNames: [],
      }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Held 16\u{A0}B over 2 nodes and 1 edge.`,
    ])
    expect(selfSizeRetainerPathTables(md, `Foo`)).toStrictEqual([
      [{ '%': `100.0%`, Size: `16 B`, Nodes: `1`, Path: `Foo ← (GC root)` }],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: bun, safari`,
      `info: fallback origin: safari`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 edges referencing a missing node`,
    ])
  })
})
