import { describe, expect, test } from 'vitest'
import {
  functionTables,
  largestStringsTables,
  retainedNodeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import {
  categoryTables,
  expectWarnings,
  summaryLines,
} from '../../../testing.ts'
import { convertJsonToMd } from '../../testing.ts'
import { v8HeapSnapshotFormatSpec } from './index.ts'
import {
  EDGE_TYPE_ELEMENT,
  EDGE_TYPE_HIDDEN,
  EDGE_TYPE_PROPERTY,
  EDGE_TYPE_WEAK,
  makeClosureSnapshot,
  makeV8Edge,
  makeV8Node,
  makeV8Snapshot,
  NODE_TYPE_CLOSURE,
  NODE_TYPE_OBJECT,
  NODE_TYPE_STRING,
  NODE_TYPE_SYNTHETIC,
} from './testing.ts'

describe(`matches`, () => {
  test(`accepts valid snapshot`, () => {
    expect(
      v8HeapSnapshotFormatSpec.matches({
        snapshot: { meta: { node_fields: [] } },
        edges: [],
      }),
    ).toBe(true)
  })

  test.each([
    { scenario: `null`, value: null },
    { scenario: `a non-object`, value: `string` },
    { scenario: `a missing snapshot`, value: { edges: [] } },
    { scenario: `a null meta`, value: { snapshot: { meta: null }, edges: [] } },
    {
      scenario: `missing node_fields`,
      value: { snapshot: { meta: {} }, edges: [] },
    },
    {
      scenario: `missing edges`,
      value: { snapshot: { meta: { node_fields: [] } } },
    },
  ])(`rejects $scenario`, ({ value }) => {
    expect(v8HeapSnapshotFormatSpec.matches(value)).toBe(false)
  })
})

// A synthetic root retaining two location-less object nodes.
const makeObjectSnapshot = (firstName: string, secondName: string) =>
  makeV8Snapshot({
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
        type: NODE_TYPE_OBJECT,
        name: 1,
        id: 3,
        selfSize: 200,
        edgeCount: 0,
      }),
      ...makeV8Node({
        type: NODE_TYPE_OBJECT,
        name: 2,
        id: 5,
        selfSize: 100,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, firstName, secondName],
  })

// A synthetic root retaining a closure, which exclusively retains a string, so
// the string appears under the function's retained nodes.
const makeRetainingClosureSnapshot = (propertyName: string) =>
  makeV8Snapshot({
    nodeCount: 3,
    edgeCount: 2,
    nodes: [
      ...makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 1,
      }),
      ...makeV8Node({
        type: NODE_TYPE_CLOSURE,
        name: 1,
        id: 3,
        selfSize: 64,
        edgeCount: 1,
      }),
      ...makeV8Node({
        type: NODE_TYPE_STRING,
        name: 2,
        id: 5,
        selfSize: 128,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 3, toNode: 12 }),
    ],
    strings: [``, `myFn`, `payload`, propertyName],
  })

// A snapshot of a 60 B and a 40 B string node of the given values.
const makeStringsSnapshot = (values: string[]) =>
  makeV8Snapshot({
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
        type: NODE_TYPE_STRING,
        name: 1,
        id: 3,
        selfSize: 60,
        edgeCount: 0,
      }),
      ...makeV8Node({
        type: NODE_TYPE_STRING,
        name: 2,
        id: 5,
        selfSize: 40,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, ...values],
  })

describe(`convert`, () => {
  test(`categorizes a node by its declared type`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeClosureSnapshot(),
      normalizeProfileToMdOptions(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `47.4%`, Size: `200 B`, Nodes: `1` },
        { Category: `String`, '%': `26.1%`, Size: `110 B`, Nodes: `2` },
        { Category: `Function`, '%': `15.2%`, Size: `64 B`, Nodes: `1` },
        { Category: `Code`, '%': `11.4%`, Size: `48 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `2` },
      ],
    ])
  })

  test(`locates an object by its URL-shaped name and a closure through its script, and no string`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeClosureSnapshot(
        `file:///project/lib/a.ts`,
        `file:///project/src/mod.js`,
      ),
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `47.4%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `./src/mod.js`,
          Location: `<unknown>`,
        },
      ],
    ])
    expect(functionTables(md)).toStrictEqual([
      [
        {
          '%': `15.2%`,
          Retained: `64 B`,
          Self: `64 B`,
          Instances: `1`,
          Paths: `1`,
          Name: `myFn`,
          Location: `./lib/a.ts:6:11`,
          'Example path': `myFn ← (GC root)`,
        },
      ],
    ])
    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `26.1%`,
          Size: `110 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `hello world`,
          'Example path': `hello world ← (GC root)`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `file:///project/lib/a.ts`,
          'Example path': `file:///project/lib/a.ts ← (GC root)`,
        },
      ],
    ])
  })

  test(`keeps a C++ class name verbatim`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeObjectSnapshot(`ModuleMap::Entry`, `Window`),
      normalizeProfileToMdOptions({ baseURL: `file:///home/user/project/` }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `ModuleMap::Entry`,
        },
        {
          '%': `33.3%`,
          Size: `100 B`,
          Instances: `1`,
          Constructor: `Window`,
        },
      ],
    ])
  })

  test(`a node of a type neither the format nor the origin defines is unknown and unranked`, () => {
    const addedType = 15
    const snapshot = makeV8Snapshot({
      nodeCount: 2,
      edgeCount: 1,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 1,
        }),
        ...makeV8Node({
          type: addedType,
          name: 1,
          id: 3,
          selfSize: 100,
          edgeCount: 0,
        }),
      ],
      edges: makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      strings: [``, `name`],
      addedNodeTypes: [`added type`],
    })

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Unknown`, '%': `100.0%`, Size: `100 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
    expect(selfSizeTables(md)).toStrictEqual([])
  })

  test(`counts a weak edge, which retains nothing`, () => {
    const snapshot = makeV8Snapshot({
      nodeCount: 3,
      edgeCount: 2,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 1,
        }), // Root (1 edge)
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 3,
          selfSize: 100,
          edgeCount: 1,
        }), // Parent (1 edge)
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 2,
          id: 5,
          selfSize: 50,
          edgeCount: 0,
        }), // Child
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }), // Root -> parent (flat 6)
        ...makeV8Edge({ type: EDGE_TYPE_WEAK, nameOrIndex: 3, toNode: 12 }), // Parent -> child via weak (flat 12)
      ],
      strings: [``, `parent`, `child`, `weakRef`],
    })

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Held 150\u{A0}B over 3 nodes and 2 edges, including 50\u{A0}B from 1 unreachable node.`,
    ])
    expect(selfSizeRetainerPathTables(md, `child`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `50 B`,
          Nodes: `1`,
          Path: `child (unreachable)`,
        },
      ],
    ])
  })

  test(`does not label a hidden edge by the string at its index`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeV8Snapshot({
        nodeCount: 3,
        edgeCount: 2,
        nodes: [
          ...makeV8Node({
            type: NODE_TYPE_SYNTHETIC,
            name: 0,
            id: 1,
            selfSize: 0,
            edgeCount: 1,
          }),
          ...makeV8Node({
            type: NODE_TYPE_OBJECT,
            name: 1,
            id: 3,
            selfSize: 200,
            edgeCount: 1,
          }),
          ...makeV8Node({
            type: NODE_TYPE_OBJECT,
            name: 2,
            id: 5,
            selfSize: 100,
            edgeCount: 0,
          }),
        ],
        edges: [
          ...makeV8Edge({
            type: EDGE_TYPE_PROPERTY,
            nameOrIndex: 1,
            toNode: 6,
          }),
          ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 1, toNode: 12 }),
        ],
        strings: [``, `Parent`, `Child`],
      }),
      normalizeProfileToMdOptions({}),
    )

    expect(selfSizeRetainerPathTables(md, `Child`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Nodes: `1`,
          Path: `Child ← Parent`,
        },
      ],
    ])
  })

  test(`reads a URL-shaped property name as a location`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeRetainingClosureSnapshot(`file:///project/lib/a.ts`),
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(retainedNodeTables(md, `myFn`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Self: `128 B`,
          Retained: `128 B`,
          Nodes: `1`,
          Name: `payload`,
          Path: `payload ←../lib/a.ts– myFn`,
        },
      ],
    ])
  })

  test(`an element index above the safe integer range is unknown`, () => {
    // Root -> parent (Object) via HIDDEN, parent -> child (Object) via an
    // ELEMENT edge whose index is the `-1` Julia writes as a `size_t`, which
    // JSON parses to 2^64.
    const snapshot = makeV8Snapshot({
      nodeCount: 3,
      edgeCount: 2,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 1,
        }), // Root (1 edge)
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 3,
          selfSize: 100,
          edgeCount: 1,
        }), // Parent (1 edge)
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 2,
          id: 5,
          selfSize: 50,
          edgeCount: 0,
        }), // Child
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }), // Root -> parent (flat 6)
        ...makeV8Edge({
          type: EDGE_TYPE_ELEMENT,
          nameOrIndex: 2 ** 64,
          toNode: 12,
        }), // Parent -[-1]-> child (flat 12)
      ],
      strings: [``, `parent`, `child`],
    })

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(selfSizeRetainerPathTables(md, `child`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `50 B`,
          Nodes: `1`,
          Path: `child ←[<unknown>]– parent`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `share only the start that the Markdown shows`,
      values: [`${`x`.repeat(60)}a`, `${`x`.repeat(60)}b`],
    },
    {
      scenario: `differ only in how they write a newline`,
      values: [`a\nb`, String.raw`a\nb`],
    },
  ])(`keeps strings apart that $scenario`, ({ values }) => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeStringsSnapshot(values),
      normalizeProfileToMdOptions(),
    )

    expect(
      largestStringsTables(md).map(table => table.map(row => row.Size)),
    ).toStrictEqual([[`60 B`, `40 B`]])
  })
})

describe(`malformed snapshots`, () => {
  // A synthetic root retaining one object.
  const makeSnapshot = ({
    toNode = 6,
    rootEdgeCount = 1,
  }: { toNode?: number; rootEdgeCount?: number } = {}) =>
    makeV8Snapshot({
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: rootEdgeCount,
        }),
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 2,
          selfSize: 16,
          edgeCount: 0,
        }),
      ],
      edges: makeV8Edge({ type: EDGE_TYPE_ELEMENT, nameOrIndex: 0, toNode }),
      strings: [``, `Foo`],
      nodeCount: 2,
      edgeCount: 1,
    })
  const convert = (snapshot: unknown) =>
    convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

  test(`counts the nodes and edges in the arrays when the snapshot states no counts`, () => {
    const snapshot = makeSnapshot()
    const { node_count: _, edge_count: __, ...rest } = snapshot.snapshot

    const md = convert({ ...snapshot, snapshot: rest })

    expect(summaryLines(md)).toStrictEqual([
      `Held 16\u{A0}B over 2 nodes and 1 edge.`,
    ])
  })

  test(`rejects a meta without self_size`, () => {
    const snapshot = makeSnapshot()
    snapshot.snapshot.meta.node_fields = snapshot.snapshot.meta.node_fields.map(
      field => (field === `self_size` ? `size` : field),
    )

    expect(() => convert(snapshot)).toThrow(
      `meta lacks the self_size node field`,
    )
  })

  test.each([`name_or_index`, `to_node`])(
    `rejects a meta without the edge field %s`,
    missing => {
      const snapshot = makeSnapshot()
      snapshot.snapshot.meta.edge_fields =
        snapshot.snapshot.meta.edge_fields.map(field =>
          field === missing ? `other` : field,
        )

      expect(() => convert(snapshot)).toThrow(
        `meta lacks the ${missing} edge field`,
      )
    },
  )

  test(`names a node by its type where its string is missing`, () => {
    const md = convert({ ...makeSnapshot(), strings: [``, 5] })

    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `16 B`, Instances: `1`, Constructor: `object` }],
    ])
  })

  test(`names a node by its type where the strings end before its name, with a warning`, () => {
    const md = convert({ ...makeSnapshot(), strings: [``] })

    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `16 B`, Instances: `1`, Constructor: `object` }],
    ])
    expectWarnings([`warn: skipped 1 node name referencing a missing string`])
  })

  test.each([
    { case: `past the nodes`, toNode: 600 },
    { case: `inside a node`, toNode: 7 },
  ])(`skips an edge pointing $case, with a warning`, ({ toNode }) => {
    const md = convert(makeSnapshot({ toNode }))

    expect(summaryLines(md)).toStrictEqual([
      `Held 16\u{A0}B over 2 nodes and 0 edges, including 16\u{A0}B from 1 unreachable node.`,
    ])
    expectWarnings([`warn: skipped 1 edge pointing at no node`])
  })

  test(`rejects nodes cut short within a node`, () => {
    const snapshot = makeSnapshot()
    snapshot.nodes.pop()
    const nodeFieldCount = snapshot.snapshot.meta.node_fields.length

    expect(() => convert(snapshot)).toThrow(
      `nodes length is not a multiple of the ${nodeFieldCount} node fields, got: ${2 * nodeFieldCount - 1}`,
    )
  })

  test(`rejects edges cut short within an edge`, () => {
    const snapshot = makeSnapshot()
    snapshot.edges.pop()
    const edgeFieldCount = snapshot.snapshot.meta.edge_fields.length

    expect(() => convert(snapshot)).toThrow(
      `edges length is not a multiple of the ${edgeFieldCount} edge fields, got: ${edgeFieldCount - 1}`,
    )
  })

  test.each([
    { scenario: `past the edges`, edgeCounts: [1e15, 0], rejected: 1e15 },
    {
      scenario: `that is negative before one that cancels it`,
      edgeCounts: [-1e15, 1e15 + 1],
      rejected: -1e15,
    },
  ])(
    `rejects an edge count $scenario`,
    ({ edgeCounts: [rootEdgeCount, objectEdgeCount], rejected }) => {
      const snapshot = makeSnapshot()
      const nodeFieldCount = snapshot.snapshot.meta.node_fields.length
      const edgeCountOffset =
        snapshot.snapshot.meta.node_fields.indexOf(`edge_count`)
      snapshot.nodes[edgeCountOffset] = rootEdgeCount!
      snapshot.nodes[nodeFieldCount + edgeCountOffset] = objectEdgeCount!

      expect(() => convert(snapshot)).toThrow(
        `a node's edge count must be within the 1 edges, got: ${rejected}`,
      )
    },
  )

  test.each([`nodes`, `edges`] as const)(
    `rejects %s that is not an array of numbers`,
    field => {
      const message = `nodes and edges must be arrays of numbers`

      expect(() =>
        convert({ ...makeSnapshot(), [field]: { length: 1e15 } }),
      ).toThrow(message)
      expect(() => convert({ ...makeSnapshot(), [field]: [`1`] })).toThrow(
        message,
      )
    },
  )

  test.each<{
    scenario: string
    locations: number[]
    locationFields: string[]
    warning: string
  }>([
    {
      scenario: `that are an object with a length`,
      locations: { length: 1e15 } as number[],
      locationFields: [`object_index`, `script_id`, `line`, `column`],
      warning: `warn: skipped 1 location list that is not an array of numbers`,
    },
    {
      scenario: `without location fields`,
      locations: [0],
      locationFields: [],
      warning: `warn: skipped 1 location list without location fields`,
    },
  ])(
    `skips locations $scenario, with a warning`,
    ({ locations, locationFields, warning }) => {
      const snapshot = makeSnapshot()
      snapshot.locations = locations
      snapshot.snapshot.meta.location_fields = locationFields

      const md = convert(snapshot)
      expect(md).toBe(convert(makeSnapshot()))
      expectWarnings([warning])
    },
  )

  test(`converts a snapshot without locations like one with none`, () => {
    const { locations, ...snapshot } = makeSnapshot()

    const md = convert(snapshot)

    expect(md).toBe(convert({ ...snapshot, locations: [] }))
  })

  test(`rejects edge counts that don't sum to the edges`, () => {
    expect(() => convert(makeSnapshot({ rootEdgeCount: 0 }))).toThrow(
      `the nodes' edge counts sum to 0 edges, got: 1`,
    )
  })
})
