import { expect, test } from 'vitest'
import { absoluteFileReference } from '../../location.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  categorySubsectionTables,
  categoryTables,
  expectLogs,
  summaryLines,
} from '../../testing.ts'
import { HeapSnapshotAggregator } from './aggregate.ts'
import {
  aggregateHeapSnapshot,
  heapSnapshotToMd,
  largestStringsTables,
  makeHeapSnapshot,
  makeJointlyRetainedHeapSnapshot,
  makeNodeAdjacencyGraph,
  retainedSizeRetainerPathTables,
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from './testing.ts'
import type { HeapSnapshot } from './type.ts'

const defaultOptions = resolveProfileToMdOptions({ baseURL: `/project` })

const snapshotToMd = (
  snapshot: HeapSnapshot,
  options = defaultOptions,
): string => heapSnapshotToMd(aggregateHeapSnapshot(snapshot, options), options)

test(`labels a constructor, a retainer, and a property edge with no name`, () => {
  const options = resolveProfileToMdOptions()
  const snapshot = new HeapSnapshotAggregator({
    type: `heap-snapshot`,
    nodeCount: 3,
    edgeCount: 2,
    nodeAdjacencyGraph: makeNodeAdjacencyGraph(3, [
      [0, 1],
      [1, 2],
    ]),
    selfSizeOf: nodeOrdinal => [0, 4, 12][nodeOrdinal]!,
    nodes: [{}, {}, { type: `constructor`, name: `` }],
    retainerEdgeOf: () => ({ type: `property`, name: `` }),
    retainerOf: nodeOrdinal => ({
      id: nodeOrdinal,
      name: nodeOrdinal === 0 ? `root` : ``,
    }),
    isInternalNode: () => false,
    unresolvedCategoryOf: () => ({ category: `object` }),
  }).aggregate(options, { format: `jsc-heap-snapshot`, origin: `safari` })

  const md = heapSnapshotToMd(snapshot, options)

  expect(selfSizeTables(md)).toStrictEqual([
    [
      {
        '%': `75.0%`,
        Size: `12 B`,
        Instances: `1`,
        Constructor: `(unnamed)`,
      },
    ],
  ])
  expect(selfSizeRetainerPathTables(md, `(unnamed)`)).toStrictEqual([
    [
      {
        '%': `100.0%`,
        Size: `12 B`,
        Nodes: `1`,
        Path: `(unnamed) ←.(unnamed)– (unnamed) ←.(unnamed)– (GC root)`,
      },
    ],
  ])
})

test(`categorizes an instance by its origin's category for the class, or else by its own`, () => {
  const snapshot = makeHeapSnapshot({
    nodes: [
      { name: `Array`, category: `object`, selfSize: 200 },
      { name: `MyClass`, category: `object`, selfSize: 100 },
    ],
    edges: [
      [0, 1],
      [0, 2],
    ],
  })

  const md = snapshotToMd(snapshot)

  expect(categoryTables(md)).toStrictEqual([
    [
      { Category: `Array`, '%': `66.7%`, Size: `200 B`, Nodes: `1` },
      { Category: `Object`, '%': `33.3%`, Size: `100 B`, Nodes: `1` },
      { Category: `Synthetic`, '%': `0.0%`, Size: `0 B`, Nodes: `1` },
    ],
  ])
})

test(`passes the origin's category for an instance's class to the entry filter`, () => {
  const snapshot = makeHeapSnapshot({
    nodes: [
      { name: `Array`, category: `object`, selfSize: 200 },
      { name: `Array`, category: `object`, selfSize: 100 },
    ],
    edges: [
      [0, 1],
      [0, 2],
    ],
  })

  const md = snapshotToMd(
    snapshot,
    resolveProfileToMdOptions({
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

test(`passes a string's retained size to the entry filter`, () => {
  const snapshot = makeHeapSnapshot({
    nodes: [
      { name: `joined`, type: `string`, category: `string`, selfSize: 20 },
      { name: `part`, type: `string`, category: `string`, selfSize: 100 },
    ],
    edges: [
      [0, 1],
      [1, 2],
    ],
  })

  const md = snapshotToMd(
    snapshot,
    resolveProfileToMdOptions({
      showEntry: entry => entry.type !== `node` || entry.retainedSize > 100,
    }),
  )

  expect(largestStringsTables(md)).toStrictEqual([
    [
      {
        '%': `16.7%`,
        Size: `20 B`,
        Instances: `1`,
        Paths: `1`,
        Value: `joined`,
        'Example path': `joined ← (GC root)`,
      },
    ],
  ])
})

test.each([
  { categories: [`object`, `native`] as const },
  { categories: [`native`, `object`] as const },
])(
  `categorizes an entity with instances of equal size by the first category by name: $categories`,
  ({ categories }) => {
    const snapshot = makeHeapSnapshot({
      nodes: categories.flatMap(category => [
        { name: `Widget`, category, selfSize: 50 },
        { name: `text`, type: `string`, category, selfSize: 50 },
      ]),
      edges: [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
      ],
    })

    const md = snapshotToMd(snapshot)

    expect(categorySubsectionTables(md, `Self size`)).toStrictEqual({
      Native: [
        {
          '%': `50.0%`,
          Size: `100 B`,
          Instances: `2`,
          Constructor: `Widget`,
        },
      ],
    })
    expect(categorySubsectionTables(md, `Largest strings`)).toStrictEqual({
      Native: [
        {
          '%': `50.0%`,
          Size: `100 B`,
          Instances: `2`,
          Paths: `1`,
          Value: `text`,
          'Example path': `text ← (GC root)`,
        },
      ],
    })
  },
)

test(`an unreachable node retains itself alone and has no retainer path`, () => {
  const snapshot = makeHeapSnapshot({
    nodes: [
      { name: `Kept`, selfSize: 100 },
      { name: `Orphan`, selfSize: 250 },
    ],
    edges: [[0, 1]],
  })

  const md = snapshotToMd(snapshot)

  expect(summaryLines(md)).toStrictEqual([
    `Held 350\u{A0}B over 3 nodes and 1 edge, including 250\u{A0}B from 1 unreachable node.`,
  ])
  expect(retainedSizeTables(md)).toStrictEqual([
    [
      { '%': `71.4%`, Size: `250 B`, Instances: `1`, Constructor: `Orphan` },
      { '%': `28.6%`, Size: `100 B`, Instances: `1`, Constructor: `Kept` },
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
})

test(`counts the nodes a constructor's instances retain only together in its retained size`, () => {
  const md = snapshotToMd(makeJointlyRetainedHeapSnapshot(800))

  expect(retainedSizeTables(md)).toStrictEqual([
    [
      { '%': `100.0%`, Size: `864 B`, Instances: `2`, Constructor: `Owner` },
      { '%': `94.4%`, Size: `816 B`, Instances: `1`, Constructor: `Joint` },
      { '%': `92.6%`, Size: `800 B`, Instances: `1`, Constructor: `Array` },
    ],
  ])
})

test(`logs that retained sizes are lower bounds when the heap exceeds the work limit`, () => {
  const snapshot = makeOverWorkLimitSnapshot()

  aggregateHeapSnapshot(snapshot, defaultOptions)

  expectLogs([
    `info: retained sizes are lower bounds because the heap exceeded the work limit for nodes that instances retain only together`,
  ])
})

test.each([
  {
    scenario: `a constructor's instance`,
    holder: { name: `Holder` },
    path: `Held ←(several paths)– Holder`,
  },
  {
    // Without the step, the path would read as the GC root holding the node.
    scenario: `an internal node`,
    holder: { name: `(GC roots)`, isInternal: true },
    path: `Held ←(several paths)– (GC roots)`,
  },
])(
  `marks the step to $scenario that retains a node only through several retainers`,
  ({ holder, path }) => {
    const snapshot = makeHeapSnapshot({
      nodes: [
        holder,
        { name: `A` },
        { name: `B` },
        { name: `Held`, selfSize: 50 },
      ],
      edges: [
        [0, 1],
        [1, 2, `a`],
        [1, 3, `b`],
        [2, 4, `held`],
        [3, 4, `held`],
      ],
    })

    const md = snapshotToMd(snapshot)

    expect(selfSizeRetainerPathTables(md, `Held`)).toStrictEqual([
      [{ '%': `100.0%`, Size: `50 B`, Nodes: `1`, Path: path }],
    ])
  },
)

test.each([
  [`unknown`, `unknown`],
  [`Content:Type`, `Content:Type`],
  [`Foo::bar`, `Foo::bar`],
  [`a/../b`, `a/../b`],
  [`x//y`, `x//y`],
  [`./a`, `./a`],
  [`/api/../users`, `/api/../users`],
  [`http://EXAMPLE.com`, `http://EXAMPLE.com`],
  [`node:fs`, `node:fs`],
  [String.raw`C:\a.ts`, String.raw`C:\a.ts`],
  [`file:///home/user/project/lib/a.ts`, `./lib/a.ts`],
  [`/home/user/project/my lib/a.ts`, `./my lib/a.ts`],
  [`file:///home/user/project/my lib/a.ts`, `./my lib/a.ts`],
])(
  `shows the property name %s as %s under a base URL of /home/user/project`,
  (name, shown) => {
    const snapshot = makeHeapSnapshot({
      nodes: [{ name: `Holder` }, { name: `Held`, selfSize: 50 }],
      edges: [
        [0, 1],
        [
          1,
          2,
          { type: `property`, name, nameLocation: absoluteFileReference(name) },
        ],
      ],
    })

    const md = snapshotToMd(
      snapshot,
      resolveProfileToMdOptions({ baseURL: `/home/user/project` }),
    )

    expect(selfSizeRetainerPathTables(md, `Held`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `50 B`,
          Nodes: `1`,
          Path: `Held ←.${shown}– Holder`,
        },
      ],
    ])
  },
)

/**
 * Two parallel chains of the same constructors, which both hold edges to every
 * leaf node, so each leaf is an outermost node of every constructor. Their pairs
 * exceed the work limit of a graph this small.
 */
const makeOverWorkLimitSnapshot = (): HeapSnapshot => {
  const chainLength = 1100
  const leafCount = 1100
  const chain = Array.from({ length: chainLength }, (_, index) => ({
    name: `Chain${index}`,
    selfSize: 8,
  }))
  const leaves = Array.from({ length: leafCount }, () => ({
    name: `Leaf`,
    selfSize: 8,
  }))
  const chainEdges = (firstOrdinal: number): [number, number][] => {
    const lastOrdinal = firstOrdinal + chainLength - 1
    const firstLeafOrdinal = 1 + 2 * chainLength
    return [
      [0, firstOrdinal],
      ...chain
        .slice(1)
        .map((_, index): [number, number] => [
          firstOrdinal + index,
          firstOrdinal + index + 1,
        ]),
      ...leaves.map((_, index): [number, number] => [
        lastOrdinal,
        firstLeafOrdinal + index,
      ]),
    ]
  }
  return makeHeapSnapshot({
    nodes: [...chain, ...chain, ...leaves],
    edges: [...chainEdges(1), ...chainEdges(1 + chainLength)],
  })
}
