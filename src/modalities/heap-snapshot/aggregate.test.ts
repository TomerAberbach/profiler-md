import { expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import { HeapSnapshotAggregator } from './aggregate.ts'
import { formatHeapSnapshot } from './format.ts'
import {
  makeNodeAdjacencyGraph,
  selfSizeRetainerPathTables,
  selfSizeTables,
} from './testing.ts'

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
    nodes: [
      { category: `synthetic` },
      { category: `native` },
      { category: `object`, type: `constructor`, name: `` },
    ],
    retainerEdgeOf: () => ({ type: `property`, name: `` }),
    retainerOf: nodeOrdinal => ({
      id: nodeOrdinal,
      name: nodeOrdinal === 0 ? `root` : ``,
    }),
    isInternalNode: () => false,
    unresolvedCategoryOf: () => ({ category: `object` }),
  }).aggregate(options, { format: `jsc-heap-snapshot`, origin: `safari` })

  const md = mdastToMarkdown(formatHeapSnapshot(snapshot, options))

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
