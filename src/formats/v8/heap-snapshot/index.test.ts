import { describe, expect, test } from 'vitest'
import {
  functionTables,
  largestStringsTables,
  retainedNodeTables,
  retainedSizeRetainerPathTables,
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from '../../../modalities/heap-snapshot/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import {
  categoryTables,
  expectLogs,
  rankingTables,
  summaryLines,
} from '../../../testing.ts'
import { diffProfiles } from '../../index.ts'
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
  NODE_TYPE_CONCATENATED_STRING,
  NODE_TYPE_NATIVE,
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

  test(`rejects null`, () => {
    expect(v8HeapSnapshotFormatSpec.matches(null)).toBe(false)
  })

  test(`rejects non-objects`, () => {
    expect(v8HeapSnapshotFormatSpec.matches(`string`)).toBe(false)
  })

  test(`rejects missing snapshot`, () => {
    expect(v8HeapSnapshotFormatSpec.matches({ edges: [] })).toBe(false)
  })

  test(`rejects snapshot with null meta`, () => {
    expect(
      v8HeapSnapshotFormatSpec.matches({ snapshot: { meta: null }, edges: [] }),
    ).toBe(false)
  })

  test(`rejects missing node_fields`, () => {
    expect(
      v8HeapSnapshotFormatSpec.matches({ snapshot: { meta: {} }, edges: [] }),
    ).toBe(false)
  })

  test(`rejects missing edges`, () => {
    expect(
      v8HeapSnapshotFormatSpec.matches({
        snapshot: { meta: { node_fields: [] } },
      }),
    ).toBe(false)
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
const makeRetainingClosureSnapshot = (propertyName = `data`) =>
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

// A synthetic root retaining two `Widget` nodes the engine classifies
// differently, as it does a host-allocated DOM wrapper class. The constructor
// takes the category holding the most of its self size, and each instance keeps
// its own.
const makeMixedCategoryConstructorSnapshot = () =>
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
        type: NODE_TYPE_NATIVE,
        name: 1,
        id: 5,
        selfSize: 50,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, `Widget`],
  })

// A synthetic root retaining an object node and a string node holding the
// given value. The object keeps the entry filter from hiding every node,
// because a filter that hides every node is disabled.
const makeStringSnapshot = (value: string) =>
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
        type: NODE_TYPE_STRING,
        name: 2,
        id: 5,
        selfSize: 120,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, `MyClass`, value],
  })

// A snapshot of a 60 B and a 40 B string node of the given type and values.
const makeStringsSnapshot = (type: number, values: string[]) =>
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
      ...makeV8Node({ type, name: 1, id: 3, selfSize: 60, edgeCount: 0 }),
      ...makeV8Node({ type, name: 2, id: 5, selfSize: 40, edgeCount: 0 }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
    ],
    strings: [``, ...values],
  })

const property = (name: number, toOrdinal: number) =>
  makeV8Edge({
    type: EDGE_TYPE_PROPERTY,
    nameOrIndex: name,
    toNode: 6 * toOrdinal,
  })

// A synthetic root retaining two `Owner` nodes, which both hold an edge to one
// `Joint` node holding an `Array` node of `arraySize` bytes. Neither `Owner`
// dominates the `Joint` node, though only the two keep it reachable.
const makeJointlyRetainedSnapshot = (
  arraySize: number,
  ownerNodeType: number = NODE_TYPE_OBJECT,
) => {
  const object = (
    name: number,
    id: number,
    selfSize: number,
    edgeCount: number,
    type: number = NODE_TYPE_OBJECT,
  ) => makeV8Node({ type, name, id, selfSize, edgeCount })
  return makeV8Snapshot({
    nodeCount: 5,
    edgeCount: 5,
    nodes: [
      ...makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 2,
      }),
      ...object(1, 3, 24, 1, ownerNodeType),
      ...object(1, 5, 24, 1, ownerNodeType),
      ...object(2, 7, 16, 1),
      ...object(3, 9, arraySize, 0),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 12 }),
      ...property(4, 3),
      ...property(4, 3),
      ...property(5, 4),
    ],
    strings: [``, `Owner`, `Joint`, `Array`, `joint`, `data`],
  })
}

// Two parallel chains of the same constructors, which both hold edges to every
// leaf node, so each leaf is an outermost node of every constructor. Their pairs
// exceed the work limit of a graph this small.
const makeOverWorkLimitSnapshot = () => {
  const chainLength = 1100
  const leafCount = 1100
  const leafName = chainLength + 1
  const toNode = (ordinal: number) =>
    makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 * ordinal })
  const leafOrdinals = Array.from(
    { length: leafCount },
    (_, index) => 1 + 2 * chainLength + index,
  )
  const chainNodes = (firstOrdinal: number) =>
    Array.from({ length: chainLength }, (_, index) => {
      const isLast = index === chainLength - 1
      return {
        node: makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: index + 1,
          id: 2 * (firstOrdinal + index) + 1,
          selfSize: 8,
          edgeCount: isLast ? leafCount : 1,
        }),
        edges: isLast
          ? leafOrdinals.flatMap(toNode)
          : toNode(firstOrdinal + index + 1),
      }
    })
  const chains = [...chainNodes(1), ...chainNodes(1 + chainLength)]
  return makeV8Snapshot({
    nodeCount: 1 + 2 * chainLength + leafCount,
    edgeCount: 2 + 2 * (chainLength - 1) + 2 * leafCount,
    nodes: [
      ...makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 2,
      }),
      ...chains.flatMap(({ node }) => node),
      ...leafOrdinals.flatMap(ordinal =>
        makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: leafName,
          id: 2 * ordinal + 1,
          selfSize: 8,
          edgeCount: 0,
        }),
      ),
    ],
    edges: [
      ...toNode(1),
      ...toNode(1 + chainLength),
      ...chains.flatMap(({ edges }) => edges),
    ],
    strings: [
      ``,
      ...Array.from({ length: chainLength }, (_, index) => `Chain${index}`),
      `Leaf`,
    ],
  })
}

describe(`convert`, () => {
  test(`formats all sections`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeClosureSnapshot(),
      normalizeProfileToMdOptions({
        baseURL: `/project`,
      }),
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

    // Only MyClass shows because the others are filtered
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `47.4%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `MyClass`,
          Location: `<unknown>`,
        },
      ],
    ])

    expect(selfSizeRetainerPathTables(md, `MyClass`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `200 B`,
          Nodes: `1`,
          Path: `MyClass ← (GC root)`,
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
          Location: `./src/a.ts:6:11`,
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
          Value: `file:///project/src/a.ts`,
          'Example path': `file:///project/src/a.ts ← (GC root)`,
        },
      ],
    ])
  })

  test(`a JavaScript origin categorizes constructors by the language's classes`, () => {
    const snapshot = makeObjectSnapshot(`Array`, `MyClass`)

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    // V8 types both nodes `object`. Only the runtime's language states that an
    // `Array` instance is an array.
    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Array`, '%': `66.7%`, Size: `200 B`, Nodes: `1` },
        { Category: `Object`, '%': `33.3%`, Size: `100 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
  })

  test(`an origin observing another language keeps V8's own categories`, () => {
    // Julia's `Profile` writes V8-format snapshots, where a JavaScript class
    // name means nothing.
    const snapshot = makeObjectSnapshot(`Promise`, `<generic memory - malloc>`)

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `100.0%`, Size: `300 B`, Nodes: `2` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
  })

  test(`baseURL: 'auto' infers the base from entity locations and relativizes URL-shaped constructor names`, () => {
    const snapshot = makeClosureSnapshot(
      `file:///home/user/project/lib/a.ts`,
      `file:///home/user/project/src/mod.js`,
    )

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions({ baseURL: `auto` }),
    )

    // The base is the common ancestor of the closure's location and the
    // constructor's URL-shaped name, so the Markdown shows both relative to it.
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
    // String values are never locations, so the script name's raw value stays
    // absolute.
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
          Value: `file:///home/user/project/lib/a.ts`,
          'Example path': `file:///home/user/project/lib/a.ts ← (GC root)`,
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

  test(`matchEntry matches functions whose locations differ across snapshots`, () => {
    // The function's script path carries a per-build suffix, so by default the
    // two sides don't match and the function shows as a removed/new pair.
    const base = JSON.stringify(
      makeClosureSnapshot(`file:///project/src/a-111.ts`),
    )
    const current = JSON.stringify(
      makeClosureSnapshot(`file:///project/src/a-222.ts`),
    )

    const unmatchedMd = diffProfiles(
      { data: base, format: `v8-heap-snapshot` },
      { data: current, format: `v8-heap-snapshot` },
      { baseURL: `/project` },
    )
    const matchedMd = diffProfiles(
      { data: base, format: `v8-heap-snapshot` },
      { data: current, format: `v8-heap-snapshot` },
      { baseURL: `/project`, matchEntry: () => ({ location: `src/a.ts` }) },
    )

    const newFunction = {
      Change: `new`,
      Delta: `+64 B`,
      '%': `0.0% → 15.2%`,
      Retained: `0 B → 64 B`,
      Self: `0 B → 64 B`,
      Instances: `0 → 1`,
      Paths: `0 → 1`,
      Name: `myFn`,
      Location: `./src/a-222.ts:6:11`,
      'Example path': `myFn ← (GC root)`,
    }
    const removedFunction = {
      Change: `removed`,
      Delta: `-64 B`,
      '%': `15.2% → 0.0%`,
      Retained: `64 B → 0 B`,
      Self: `64 B → 0 B`,
      Instances: `1 → 0`,
      Paths: `1 → 0`,
      Name: `myFn`,
      Location: `./src/a-111.ts:6:11`,
      'Example path': `myFn ← (GC root)`,
    }
    expect(
      rankingTables(unmatchedMd, `Largest functions`, `Regressions`),
    ).toStrictEqual([[newFunction]])
    expect(
      rankingTables(unmatchedMd, `Largest functions`, `Improvements`),
    ).toStrictEqual([[removedFunction]])
    // With the hook the function matches across the snapshots and has no delta.
    expect(
      rankingTables(matchedMd, `Largest functions`, `Regressions`),
    ).toStrictEqual([])
    expect(
      rankingTables(matchedMd, `Largest functions`, `Improvements`),
    ).toStrictEqual([])
  })

  test(`a node the GC root doesn't reach has no retainer path`, () => {
    const makeNode = (name: number, selfSize: number, edgeCount = 0) =>
      makeV8Node({
        type: name === 0 ? NODE_TYPE_SYNTHETIC : NODE_TYPE_OBJECT,
        name,
        id: 2 * name + 1,
        selfSize,
        edgeCount,
      })
    const snapshot = makeV8Snapshot({
      nodeCount: 4,
      edgeCount: 2,
      nodes: [
        ...makeNode(0, 0, 2),
        ...makeNode(1, 100),
        ...makeNode(2, 50),
        ...makeNode(3, 250),
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
        ...makeV8Edge({ type: EDGE_TYPE_WEAK, nameOrIndex: 4, toNode: 12 }),
      ],
      strings: [``, `Kept`, `WeaklyHeld`, `Orphan`, `weak`],
    })

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Held 400\u{A0}B over 4 nodes and 2 edges, including 300\u{A0}B from 2 unreachable nodes.`,
    ])
    expect(retainedSizeTables(md)).toStrictEqual([
      [
        { '%': `62.5%`, Size: `250 B`, Instances: `1`, Constructor: `Orphan` },
        { '%': `25.0%`, Size: `100 B`, Instances: `1`, Constructor: `Kept` },
        {
          '%': `12.5%`,
          Size: `50 B`,
          Instances: `1`,
          Constructor: `WeaklyHeld`,
        },
      ],
    ])
    expect(retainedSizeRetainerPathTables(md, `Orphan`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `250 B`,
          Nodes: `1`,
          Path: `Orphan (unreachable)`,
        },
      ],
    ])
    expect(retainedSizeRetainerPathTables(md, `WeaklyHeld`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `50 B`,
          Nodes: `1`,
          Path: `WeaklyHeld (unreachable)`,
        },
      ],
    ])
    expect(retainedSizeRetainerPathTables(md, `Kept`)).toStrictEqual([
      [{ '%': `100.0%`, Size: `100 B`, Nodes: `1`, Path: `Kept ← (GC root)` }],
    ])
  })

  test(`the summary states no size for unreachable nodes with none`, () => {
    const snapshot = makeV8Snapshot({
      nodeCount: 2,
      edgeCount: 0,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 100,
          edgeCount: 0,
        }),
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 3,
          selfSize: 0,
          edgeCount: 0,
        }),
      ],
      edges: [],
      strings: [``, `Orphan`],
    })
    const options = normalizeProfileToMdOptions()

    const md = convertJsonToMd(v8HeapSnapshotFormatSpec, snapshot, options)

    expect(summaryLines(md)).toStrictEqual([
      `Held 100\u{A0}B over 2 nodes and 0 edges, including 1 unreachable node.`,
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

  test(`weak edges are not followed for retainer paths`, () => {
    // Root -> parent (Object) via HIDDEN, parent -> child (Object) via WEAK only.
    // child's only potential retainer is parent, but the weak edge is excluded
    // from the adjacency graph, so child's path does not mention the parent edge.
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

    expect(selfSizeTables(md)).toStrictEqual([
      [
        expect.objectContaining({ Constructor: `parent` }),
        expect.objectContaining({ Constructor: `child` }),
      ],
    ])
  })

  test(`a constructor's retained size counts the nodes its instances retain only together`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeJointlyRetainedSnapshot(800),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(retainedSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `864 B`,
          Instances: `2`,
          Constructor: `Owner`,
        },
        {
          '%': `94.4%`,
          Size: `816 B`,
          Instances: `1`,
          Constructor: `Joint`,
        },
        {
          '%': `92.6%`,
          Size: `800 B`,
          Instances: `1`,
          Constructor: `Array`,
        },
      ],
    ])
  })

  test(`a constructor's retainer paths show the nodes its instances retain only together`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeJointlyRetainedSnapshot(800),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(retainedSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
      [
        {
          '%': `94.4%`,
          Size: `816 B`,
          Nodes: `1`,
          Path: `Joint ←(several Owner paths)– (GC root)`,
        },
        {
          '%': `5.6%`,
          Size: `48 B`,
          Nodes: `2`,
          Path: `Owner ← (GC root)`,
        },
      ],
    ])
  })

  test(`a constructor's self size retainer paths omit the nodes its instances retain only together`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeJointlyRetainedSnapshot(800),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(selfSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `48 B`,
          Nodes: `2`,
          Path: `Owner ← (GC root)`,
        },
      ],
    ])
  })

  test(`a function's retained nodes include the nodes its instances retain only together`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeJointlyRetainedSnapshot(800, NODE_TYPE_CLOSURE),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expect(retainedNodeTables(md, `Owner`)).toStrictEqual([
      [
        {
          '%': `92.6%`,
          Self: `800 B`,
          Retained: `800 B`,
          Name: `Array`,
          Path: `Array ←.data– Joint ←(several Owner paths)– (GC root)`,
        },
        {
          '%': `1.9%`,
          Self: `16 B`,
          Retained: `816 B`,
          Name: `Joint`,
          Path: `Joint ←(several Owner paths)– (GC root)`,
        },
      ],
    ])
  })

  test(`logs that retained sizes are lower bounds when the heap exceeds the work limit`, () => {
    convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeOverWorkLimitSnapshot(),
      normalizeProfileToMdOptions({ baseURL: null }),
    )

    expectLogs([
      `debug: origin candidates, in priority order: bun, node, chrome, profile-jl`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
      `info: retained sizes are lower bounds because the heap exceeded the work limit for nodes that instances retain only together`,
    ])
  })

  test(`a hidden edge's index is no string index`, () => {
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

  test.each([
    { prefixLength: 47, shown: `${`x`.repeat(47)}😀…` },
    { prefixLength: 48, shown: `${`x`.repeat(48)}…` },
    { prefixLength: 49, shown: `${`x`.repeat(49)}…` },
  ])(
    `cuts a long string between code points when an emoji follows $prefixLength characters`,
    ({ prefixLength, shown }) => {
      const md = convertJsonToMd(
        v8HeapSnapshotFormatSpec,
        makeStringSnapshot(`${`x`.repeat(prefixLength)}😀${`y`.repeat(20)}`),
        normalizeProfileToMdOptions(),
      )

      expect(largestStringsTables(md)).toStrictEqual([
        [
          {
            '%': `37.5%`,
            Size: `120 B`,
            Instances: `1`,
            Paths: `1`,
            Value: shown,
            'Example path': `${shown} ← (GC root)`,
          },
        ],
      ])
    },
  )

  test(`a diff keeps strings apart that share only their truncated prefix`, () => {
    const prefix = `x`.repeat(60)
    const md = diffProfiles(
      JSON.stringify(makeStringSnapshot(`${prefix}a`)),
      JSON.stringify(makeStringSnapshot(`${prefix}b`)),
    )

    expect(md).toContain(`new`)
    expect(md).toContain(`removed`)
  })

  test.each([
    `Content:Type`,
    `Foo::bar`,
    `a/../b`,
    `x//y`,
    `./a`,
    `/api/../users`,
    `http://EXAMPLE.com`,
    `node:fs`,
    String.raw`C:\a.ts`,
  ])(`shows the property name %s as recorded`, propertyName => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeRetainingClosureSnapshot(propertyName),
      normalizeProfileToMdOptions({ baseURL: `file:///home/user/project/` }),
    )

    expect(retainedNodeTables(md, `myFn`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Self: `128 B`,
          Retained: `128 B`,
          Name: `payload`,
          Path: `payload ←.${propertyName}– myFn`,
        },
      ],
    ])
  })

  test.each([
    [`file:///home/user/project/lib/a.ts`, `./lib/a.ts`],
    [`/home/user/project/my lib/a.ts`, `./my lib/a.ts`],
    [`file:///home/user/project/my lib/a.ts`, `./my lib/a.ts`],
  ])(
    `shows the property name %s relative to the base URL`,
    (propertyName, shown) => {
      const md = convertJsonToMd(
        v8HeapSnapshotFormatSpec,
        makeRetainingClosureSnapshot(propertyName),
        normalizeProfileToMdOptions({ baseURL: `file:///home/user/project/` }),
      )

      expect(retainedNodeTables(md, `myFn`)).toStrictEqual([
        [
          {
            '%': `66.7%`,
            Self: `128 B`,
            Retained: `128 B`,
            Name: `payload`,
            Path: `payload ←.${shown}– myFn`,
          },
        ],
      ])
    },
  )

  test(`edge names that look like unknown locations are shown verbatim`, () => {
    // Root -> parent (Object) via HIDDEN, parent -> child (Object) via a
    // PROPERTY edge literally named `unknown`. The edge name is not a file URL,
    // so it must be shown as-is in child's retainer path rather than collapsing
    // to the `<unknown>` placeholder.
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
        ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 3, toNode: 12 }), // Parent -[unknown]-> child (flat 12)
      ],
      strings: [``, `parent`, `child`, `unknown`],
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
          Path: `child ←.unknown– parent`,
        },
      ],
    ])
  })

  test(`marks a retainer that holds the node only through its several retainers`, () => {
    // Root -> holder, which holds the child only through a and b, so holder
    // dominates the child without an edge to it.
    const snapshot = makeV8Snapshot({
      nodeCount: 5,
      edgeCount: 5,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 1,
        }), // Root
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 3,
          selfSize: 100,
          edgeCount: 2,
        }), // Holder
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 2,
          id: 5,
          selfSize: 10,
          edgeCount: 1,
        }), // A
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 3,
          id: 7,
          selfSize: 10,
          edgeCount: 1,
        }), // B
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 4,
          id: 9,
          selfSize: 50,
          edgeCount: 0,
        }), // Child
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }), // Root -> holder
        ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 2, toNode: 12 }), // Holder -[a]-> A
        ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 3, toNode: 18 }), // Holder -[b]-> B
        ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 4, toNode: 24 }), // A -[child]-> child
        ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 4, toNode: 24 }), // B -[child]-> child
      ],
      strings: [``, `holder`, `a`, `b`, `child`],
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
          Path: `child ←(several paths)– holder`,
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

  test(`rejects an edges array that isn't a multiple of the edge field count`, () => {
    // `meta.edge_fields` declares 3 fields per edge, so a trailing partial
    // record contradicts the declared layout.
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
        }), // Root
        ...makeV8Node({
          type: NODE_TYPE_OBJECT,
          name: 1,
          id: 3,
          selfSize: 100,
          edgeCount: 0,
        }), // Object
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
        EDGE_TYPE_HIDDEN,
      ],
      strings: [``, `MyClass`],
    })

    expect(() =>
      convertJsonToMd(
        v8HeapSnapshotFormatSpec,
        snapshot,
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(`edges length is not a multiple of the 3 edge fields, got: 4`)
  })

  test(`string nodes appear in the Largest strings section`, () => {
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
        }), // Root
        ...makeV8Node({
          type: NODE_TYPE_STRING,
          name: 1,
          id: 3,
          selfSize: 80,
          edgeCount: 0,
        }), // String "hello"
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }), // Root -> string (flat 6)
      ],
      strings: [``, `hello`],
    })

    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      snapshot,
      normalizeProfileToMdOptions(),
    )

    expect(md).toContain(`## Largest strings`)
    expect(md).toContain(`hello`)
  })

  test(`a category filter hides functions`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeClosureSnapshot(),
      normalizeProfileToMdOptions({
        baseURL: `/project`,
        showEntry: entry => entry.category !== `function`,
      }),
    )

    expect(md).not.toContain(`## Largest functions`)
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `47.4%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `MyClass`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`a category filter hides a function's retained nodes`, () => {
    const shown = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeRetainingClosureSnapshot(),
      normalizeProfileToMdOptions(),
    )

    expect(retainedNodeTables(shown, `myFn`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Self: `128 B`,
          Retained: `128 B`,
          Name: `payload`,
          Path: `payload ←.data– myFn`,
        },
      ],
    ])

    const hidden = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeRetainingClosureSnapshot(),
      normalizeProfileToMdOptions({
        showEntry: entry => entry.category !== `string`,
      }),
    )

    expect(functionTables(hidden)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Retained: `192 B`,
          Self: `64 B`,
          Instances: `1`,
          Paths: `1`,
          Name: `myFn`,
          'Example path': `myFn ← (GC root)`,
        },
      ],
    ])
    expect(retainedNodeTables(hidden, `myFn`)).toStrictEqual([])
  })

  test(`a category filter hides strings`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeClosureSnapshot(),
      normalizeProfileToMdOptions({
        baseURL: `/project`,
        showEntry: entry => entry.category !== `string`,
      }),
    )

    expect(md).not.toContain(`## Largest strings`)
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `47.4%`,
          Size: `200 B`,
          Instances: `1`,
          Constructor: `MyClass`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`a category filter hides a constructor's instances`, () => {
    const shown = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeMixedCategoryConstructorSnapshot(),
      normalizeProfileToMdOptions(),
    )

    expect(selfSizeRetainerPathTables(shown, `Widget`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `250 B`,
          Nodes: `2`,
          Path: `Widget ← (GC root)`,
        },
      ],
    ])

    const hidden = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeMixedCategoryConstructorSnapshot(),
      normalizeProfileToMdOptions({
        showEntry: entry => entry.category !== `native`,
      }),
    )

    expect(selfSizeRetainerPathTables(hidden, `Widget`)).toStrictEqual([
      [
        {
          '%': `80.0%`,
          Size: `200 B`,
          Nodes: `1`,
          Path: `Widget ← (GC root)`,
        },
      ],
    ])
  })
  test(`a constructor's instances take the category the origin names for its class`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeObjectSnapshot(`Array`, `Array`),
      normalizeProfileToMdOptions({
        showEntry: entry => entry.category === `array`,
      }),
    )

    expect(selfSizeRetainerPathTables(md, `Array`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `300 B`,
          Nodes: `2`,
          Path: `Array ← (GC root)`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `concatenated strings, whose values V8 omits`,
      type: NODE_TYPE_CONCATENATED_STRING,
      values: [`(concatenated string)`, `(concatenated string)`],
    },
    {
      scenario: `strings of different sizes that V8 cut to the same prefix`,
      type: NODE_TYPE_STRING,
      values: [`x`.repeat(1024), `x`.repeat(1024)],
    },
    {
      scenario: `strings that differ only in how they write a newline`,
      type: NODE_TYPE_STRING,
      values: [`a\nb`, String.raw`a\nb`],
    },
  ])(`does not merge $scenario`, ({ type, values }) => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeStringsSnapshot(type, values),
      normalizeProfileToMdOptions(),
    )

    expect(
      largestStringsTables(md).map(table => table.map(row => row.Size)),
    ).toStrictEqual([[`60 B`, `40 B`]])
  })

  test(`a string holding a synthetic entry's name is shown`, () => {
    const md = convertJsonToMd(
      v8HeapSnapshotFormatSpec,
      makeStringSnapshot(`(module)`),
      normalizeProfileToMdOptions(),
    )

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `37.5%`,
          Size: `120 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `(module)`,
          'Example path': `(module) ← (GC root)`,
        },
      ],
    ])
  })
})

test(`diffProfiles formats each instance group's retainer path`, () => {
  // The root retains `a` → `b` → `c`, and `xx` through both `p1` and `p2`, so
  // `xx`'s dominator is the root, which references it only indirectly.
  const snapshotWithSize = (selfSize: number) => {
    const object = (name: number, id: number, edgeCount: number) =>
      makeV8Node({ type: NODE_TYPE_OBJECT, name, id, selfSize, edgeCount })
    return makeV8Snapshot({
      nodeCount: 7,
      edgeCount: 7,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 3,
        }),
        ...object(1, 3, 1),
        ...object(2, 5, 1),
        ...object(3, 7, 0),
        ...object(4, 9, 1),
        ...object(5, 11, 1),
        ...object(6, 13, 0),
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
        ...property(4, 4),
        ...property(5, 5),
        ...property(7, 2),
        ...property(8, 3),
        ...property(9, 6),
        ...property(10, 6),
      ],
      strings: [``, `a`, `b`, `c`, `p1`, `p2`, `xx`, `x`, `y`, `x1`, `x2`],
    })
  }
  const md = diffProfiles(
    { data: JSON.stringify(snapshotWithSize(8)), format: `v8-heap-snapshot` },
    { data: JSON.stringify(snapshotWithSize(16)), format: `v8-heap-snapshot` },
    { baseURL: null },
  )
  const rowAt = (path: string) => [
    [
      {
        Change: `+100.0%`,
        Delta: `+8 B`,
        '%': `100.0%`,
        Size: `8 B → 16 B`,
        Nodes: `1`,
        Path: path,
      },
    ],
  ]
  expect(
    [`a`, `b`, `c`, `xx`].map(name => selfSizeRetainerPathTables(md, name)),
  ).toStrictEqual([
    rowAt(`a ← (GC root)`),
    rowAt(`b ←.x– a`),
    rowAt(`c ←.y– b ←.x– a`),
    rowAt(`xx ←(several paths)– (GC root)`),
  ])
})

test(`convertJsonToMd keeps a step through several retainers to an internal dominator`, () => {
  // `(GC roots)` retains `Shared` through both `p1` and `p2`, so `Shared`'s
  // dominator is `(GC roots)`, which references it only indirectly.
  const object = (name: number, id: number, edgeCount: number) =>
    makeV8Node({ type: NODE_TYPE_OBJECT, name, id, selfSize: 8, edgeCount })
  const md = convertJsonToMd(
    v8HeapSnapshotFormatSpec,
    makeV8Snapshot({
      nodeCount: 5,
      edgeCount: 5,
      nodes: [
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 0,
          id: 1,
          selfSize: 0,
          edgeCount: 1,
        }),
        ...makeV8Node({
          type: NODE_TYPE_SYNTHETIC,
          name: 1,
          id: 3,
          selfSize: 0,
          edgeCount: 2,
        }),
        ...object(2, 5, 1),
        ...object(3, 7, 1),
        ...object(4, 9, 0),
      ],
      edges: [
        ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
        ...property(2, 2),
        ...property(3, 3),
        ...property(5, 4),
        ...property(6, 4),
      ],
      strings: [``, `(GC roots)`, `p1`, `p2`, `Shared`, `x`, `y`],
    }),
    normalizeProfileToMdOptions(),
  )

  expect(selfSizeRetainerPathTables(md, `Shared`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Size: `8 B`,
        Nodes: `1`,
        Path: `Shared ←(several paths)– (GC roots)`,
      },
    ],
  ])
})

test(`diffProfiles ranks a constructor by the change in the nodes its instances retain only together`, () => {
  const md = diffProfiles(
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(800)),
      format: `v8-heap-snapshot`,
    },
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(1600)),
      format: `v8-heap-snapshot`,
    },
    { baseURL: null },
  )

  expect(rankingTables(md, `Retained size`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+92.6%`,
        Delta: `+800 B`,
        '%': `100.0%`,
        Size: `864 B → 1.63 KiB`,
        Instances: `2`,
        Constructor: `Owner`,
      },
      {
        Change: `+98.0%`,
        Delta: `+800 B`,
        '%': `94.4% → 97.1%`,
        Size: `816 B → 1.58 KiB`,
        Instances: `1`,
        Constructor: `Joint`,
      },
      {
        Change: `+100.0%`,
        Delta: `+800 B`,
        '%': `92.6% → 96.2%`,
        Size: `800 B → 1.56 KiB`,
        Instances: `1`,
        Constructor: `Array`,
      },
    ],
  ])
})

test(`diffProfiles shows the change in the nodes a constructor's instances retain only together`, () => {
  const md = diffProfiles(
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(800)),
      format: `v8-heap-snapshot`,
    },
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(1600)),
      format: `v8-heap-snapshot`,
    },
    { baseURL: null },
  )

  expect(retainedSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
    [
      {
        Change: `+98.0%`,
        Delta: `+800 B`,
        '%': `94.4% → 97.1%`,
        Size: `816 B → 1.58 KiB`,
        Nodes: `1`,
        Path: `Joint ←(several Owner paths)– (GC root)`,
      },
    ],
  ])
})

test(`diffProfiles omits the nodes a constructor's instances retain only together from its self size retainer paths`, () => {
  const singleOwnerSnapshot = makeV8Snapshot({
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
        type: NODE_TYPE_OBJECT,
        name: 1,
        id: 3,
        selfSize: 24,
        edgeCount: 0,
      }),
    ],
    edges: makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
    strings: [``, `Owner`],
  })

  const md = diffProfiles(
    { data: JSON.stringify(singleOwnerSnapshot), format: `v8-heap-snapshot` },
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(800)),
      format: `v8-heap-snapshot`,
    },
    { baseURL: null },
  )

  expect(selfSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
    [
      {
        Change: `+100.0%`,
        Delta: `+24 B`,
        '%': `100.0%`,
        Size: `24 B → 48 B`,
        Nodes: `1 → 2`,
        Path: `Owner ← (GC root)`,
      },
    ],
  ])
})

test(`diffProfiles shows the change in the nodes a function's instances retain only together`, () => {
  const md = diffProfiles(
    {
      data: JSON.stringify(makeJointlyRetainedSnapshot(800, NODE_TYPE_CLOSURE)),
      format: `v8-heap-snapshot`,
    },
    {
      data: JSON.stringify(
        makeJointlyRetainedSnapshot(1600, NODE_TYPE_CLOSURE),
      ),
      format: `v8-heap-snapshot`,
    },
    { baseURL: null },
  )

  expect(retainedNodeTables(md, `Owner`)).toStrictEqual([
    [
      {
        Change: `+100.0%`,
        Delta: `+800 B`,
        '%': `92.6% → 96.2%`,
        Self: `800 B → 1.56 KiB`,
        Retained: `800 B → 1.56 KiB`,
        Name: `Array`,
        'Path to function': `Array ←.data– Joint ←(several Owner paths)– Owner`,
      },
    ],
  ])
})

// A synthetic root retaining a `Foo<outer>` node, which holds a `Foo<inner>` node
// of the same type, which holds an `Array` node of `arraySize` bytes.
const makeNestedSnapshot = (
  outer: string,
  inner: string,
  arraySize: number,
  fooNodeType: number = NODE_TYPE_OBJECT,
) =>
  makeV8Snapshot({
    nodeCount: 4,
    edgeCount: 3,
    nodes: [
      ...makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 1,
      }),
      ...makeV8Node({
        type: fooNodeType,
        name: 1,
        id: 3,
        selfSize: 24,
        edgeCount: 1,
      }),
      ...makeV8Node({
        type: fooNodeType,
        name: 2,
        id: 5,
        selfSize: 24,
        edgeCount: 1,
      }),
      ...makeV8Node({
        type: NODE_TYPE_OBJECT,
        name: 3,
        id: 7,
        selfSize: arraySize,
        edgeCount: 0,
      }),
    ],
    edges: [
      ...makeV8Edge({ type: EDGE_TYPE_HIDDEN, nameOrIndex: 0, toNode: 6 }),
      ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 4, toNode: 12 }),
      ...makeV8Edge({ type: EDGE_TYPE_PROPERTY, nameOrIndex: 4, toNode: 18 }),
    ],
    strings: [``, `Foo<${outer}>`, `Foo<${inner}>`, `Array`, `next`],
  })

test(`diffProfiles counts the nodes a merged constructor's unmerged entities retain once`, () => {
  const md = diffProfiles(
    {
      data: JSON.stringify(makeNestedSnapshot(`1`, `2`, 800)),
      format: `v8-heap-snapshot`,
    },
    {
      data: JSON.stringify(makeNestedSnapshot(`3`, `4`, 1600)),
      format: `v8-heap-snapshot`,
    },
    {
      baseURL: null,
      matchEntry: ({ name = `` }) => ({ name: name.replace(/<\d>$/u, ``) }),
    },
  )

  expect(rankingTables(md, `Retained size`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+94.3%`,
        Delta: `+800 B`,
        '%': `100.0%`,
        Size: `848 B → 1.61 KiB`,
        Instances: `2`,
        Constructor: `Foo`,
      },
      {
        Change: `+100.0%`,
        Delta: `+800 B`,
        '%': `94.3% → 97.1%`,
        Size: `800 B → 1.56 KiB`,
        Instances: `1`,
        Constructor: `Array`,
      },
    ],
  ])
})

test(`diffProfiles counts the nodes a merged function's unmerged entities retain once`, () => {
  const md = diffProfiles(
    {
      data: JSON.stringify(
        makeNestedSnapshot(`1`, `2`, 800, NODE_TYPE_CLOSURE),
      ),
      format: `v8-heap-snapshot`,
    },
    {
      data: JSON.stringify(
        makeNestedSnapshot(`3`, `4`, 1600, NODE_TYPE_CLOSURE),
      ),
      format: `v8-heap-snapshot`,
    },
    {
      baseURL: null,
      matchEntry: ({ name = `` }) => ({ name: name.replace(/<\d>$/u, ``) }),
    },
  )

  expect(rankingTables(md, `Largest functions`, `Regressions`)).toStrictEqual([
    [
      {
        Change: `+94.3%`,
        Delta: `+800 B`,
        '%': `100.0%`,
        Retained: `848 B → 1.61 KiB`,
        Self: `48 B`,
        Instances: `2`,
        Paths: `2`,
        Name: `Foo`,
        'Example path': `Foo<3> ← (GC root)`,
      },
    ],
  ])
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

  test(`counts the edges pointing at a node`, () => {
    const md = convert(makeSnapshot())

    expect(summaryLines(md)).toStrictEqual([
      `Held 16\u{A0}B over 2 nodes and 1 edge.`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: bun, node, chrome, profile-jl`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
    ])
  })

  test(`reads the node and edge counts from the arrays`, () => {
    const snapshot = makeSnapshot()
    const { node_count: _, edge_count: __, ...rest } = snapshot.snapshot

    expect(convert({ ...snapshot, snapshot: rest })).toBe(
      convert(makeSnapshot()),
    )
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

  test.each([
    { case: `past the nodes`, toNode: 600 },
    { case: `inside a node`, toNode: 7 },
  ])(`skips an edge pointing $case, with a warning`, ({ toNode }) => {
    const md = convert(makeSnapshot({ toNode }))

    expect(summaryLines(md)).toStrictEqual([
      `Held 16\u{A0}B over 2 nodes and 0 edges, including 16\u{A0}B from 1 unreachable node.`,
    ])

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Object`, '%': `100.0%`, Size: `16 B`, Nodes: `1` },
        { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
      ],
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [{ '%': `100.0%`, Size: `16 B`, Instances: `1`, Constructor: `Foo` }],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: bun, node, chrome, profile-jl`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
      `warn: skipped 1 edge pointing at no node`,
    ])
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

      const originLogs = [
        `debug: origin candidates, in priority order: bun, node, chrome, profile-jl`,
        `info: fallback origin: chrome`,
        `debug: no entry marked another origin`,
      ]
      expect(md).toBe(convert(makeSnapshot()))
      expectLogs([...originLogs, warning, ...originLogs])
    },
  )

  test(`rejects edge counts that don't sum to the edges`, () => {
    expect(() => convert(makeSnapshot({ rootEdgeCount: 0 }))).toThrow(
      `the nodes' edge counts sum to 0 edges, got: 1`,
    )
  })
})
