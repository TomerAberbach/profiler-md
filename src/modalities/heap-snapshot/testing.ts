import type { Root } from 'mdast'
import {
  allTablesAfterHeading,
  allTablesAfterHeadingContaining,
  nodesUnderHeading,
  parseMd,
} from '../../helpers/testing.ts'
import type { Table } from '../../helpers/testing.ts'
import { makeFileReference } from '../../location.ts'
import type { FileReference, SourceLocation } from '../../location.ts'
import type {
  AggregationProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import { HeapSnapshotAggregator } from './aggregate.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotRetainingEntity,
  AggregatedHeapSnapshotString,
  NodeStats,
  RetainerHop,
  RetainerPathStep,
} from './aggregate.ts'
import type { PathSnapshot } from './diff.ts'
import { computeStartOffsets } from './graph.ts'
import type { NodeAdjacencyGraph } from './graph.ts'
import type {
  HeapSnapshot,
  HeapSnapshotNodeCategory,
  RetainerEdge,
  RetainerNode,
} from './type.ts'

/** A node of {@link makeHeapSnapshot}. */
export type HeapSnapshotGraphNode = {
  name: string
  type?: `constructor` | `function`
  category?: HeapSnapshotNodeCategory
  selfSize?: number

  /** Whether the node is a bookkeeping node, which belongs to no entity. */
  isInternal?: boolean
}

/** The ordinals an edge connects, and the property it is named by, if any. */
export type HeapSnapshotGraphEdge = readonly [
  fromOrdinal: number,
  toOrdinal: number,
  edge?: string | RetainerEdge,
]

/**
 * Builds a parsed heap snapshot of a GC root at ordinal 0 followed by
 * {@link nodes}, so the first of them is at ordinal 1.
 */
export const makeHeapSnapshot = ({
  nodes,
  edges,
}: {
  nodes: readonly HeapSnapshotGraphNode[]
  edges: readonly HeapSnapshotGraphEdge[]
}): HeapSnapshot => {
  const allNodes: readonly HeapSnapshotGraphNode[] = [
    { name: `(root)`, category: `synthetic`, isInternal: true },
    ...nodes,
  ]
  return {
    type: `heap-snapshot`,
    nodeCount: allNodes.length,
    edgeCount: edges.length,
    nodeAdjacencyGraph: makeNodeAdjacencyGraph(
      allNodes.length,
      edges.map(([fromOrdinal, toOrdinal]) => [fromOrdinal, toOrdinal]),
    ),
    selfSizeOf: ordinal => allNodes[ordinal]!.selfSize ?? 0,
    nodes: allNodes.map(({ name, type = `constructor`, isInternal }) =>
      isInternal ? {} : { type, name },
    ),
    retainerEdgeOf: (_, edgeIndex) => {
      const edge = edges[edgeIndex]![2] ?? { type: `unlabeled` }
      return typeof edge === `string` ? { type: `property`, name: edge } : edge
    },
    retainerOf: ordinal => ({ id: ordinal, name: allNodes[ordinal]!.name }),
    isInternalNode: ordinal => allNodes[ordinal]!.isInternal ?? false,
    unresolvedCategoryOf: ordinal => {
      const { type, category } = allNodes[ordinal]!
      return {
        category: category ?? (type === `function` ? `function` : `object`),
      }
    },
  }
}

export const aggregateHeapSnapshot = (
  snapshot: HeapSnapshot,
  options: AggregationProfileToMdOptions,
): AggregatedHeapSnapshot =>
  new HeapSnapshotAggregator(snapshot).aggregate(options, {
    format: `v8-heap-snapshot`,
    origin: `node`,
  })

/**
 * Builds a parsed heap snapshot of two `Owner` nodes of 24 B, which both hold an
 * edge to one `Joint` node of 16 B holding an `Array` node of {@link arraySize}
 * bytes. Neither `Owner` dominates the `Joint` node, though only the two keep it
 * reachable.
 */
export const makeJointlyRetainedHeapSnapshot = (
  arraySize: number,
  ownerType: HeapSnapshotGraphNode[`type`] = `constructor`,
): HeapSnapshot =>
  makeHeapSnapshot({
    nodes: [
      { name: `Owner`, type: ownerType, selfSize: 24 },
      { name: `Owner`, type: ownerType, selfSize: 24 },
      { name: `Joint`, selfSize: 16 },
      { name: `Array`, selfSize: arraySize },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3, `joint`],
      [2, 3, `joint`],
      [3, 4, `data`],
    ],
  })

/**
 * Builds a node adjacency graph from `[fromOrdinal, toOrdinal]` edges. A node's
 * successors and predecessors follow the order of the edges that connect them,
 * and each edge's index is its position in `edges`.
 */
export const makeNodeAdjacencyGraph = (
  nodeCount: number,
  edges: readonly (readonly [number, number])[],
): NodeAdjacencyGraph => {
  const ordinalToSuccessorCount = new Int32Array(nodeCount)
  const ordinalToPredecessorCount = new Int32Array(nodeCount)
  for (const [fromOrdinal, toOrdinal] of edges) {
    ordinalToSuccessorCount[fromOrdinal]!++
    ordinalToPredecessorCount[toOrdinal]!++
  }

  const ordinalToSuccessorStartOffset = computeStartOffsets(
    ordinalToSuccessorCount,
  )
  const ordinalToPredecessorStartOffset = computeStartOffsets(
    ordinalToPredecessorCount,
  )
  const offsetToSuccessorOrdinal = new Int32Array(edges.length)
  const offsetToSuccessorEdgeIndex = new Int32Array(edges.length)
  const offsetToPredecessorOrdinal = new Int32Array(edges.length)
  const offsetToPredecessorEdgeIndex = new Int32Array(edges.length)
  const ordinalToSuccessorOffset = ordinalToSuccessorStartOffset.slice(
    0,
    nodeCount,
  )
  const ordinalToPredecessorOffset = ordinalToPredecessorStartOffset.slice(
    0,
    nodeCount,
  )
  for (const [edgeIndex, [fromOrdinal, toOrdinal]] of edges.entries()) {
    const successorOffset = ordinalToSuccessorOffset[fromOrdinal]!++
    offsetToSuccessorOrdinal[successorOffset] = toOrdinal
    offsetToSuccessorEdgeIndex[successorOffset] = edgeIndex

    const predecessorOffset = ordinalToPredecessorOffset[toOrdinal]!++
    offsetToPredecessorOrdinal[predecessorOffset] = fromOrdinal
    offsetToPredecessorEdgeIndex[predecessorOffset] = edgeIndex
  }

  return {
    ordinalToSuccessorStartOffset,
    offsetToSuccessorOrdinal,
    offsetToSuccessorEdgeIndex,
    ordinalToPredecessorStartOffset,
    offsetToPredecessorOrdinal,
    offsetToPredecessorEdgeIndex,
  }
}

export const makeAggregatedHeapSnapshot = ({
  context = { format: `v8-heap-snapshot`, origin: `node` },
  edgeCount = 0,
  nodeCategoryToStats = new Map<HeapSnapshotNodeCategory, NodeStats>(),
  constructors = [],
  functions = [],
  strings = [],
  nodeCount = Math.max(
    0,
    ...[...constructors, ...functions, ...strings].map(({ id }) => id + 1),
    ...[...constructors, ...functions].flatMap(({ instanceOrdinals }) =>
      instanceOrdinals.map(id => id + 1),
    ),
  ),
  heldSize = [...constructors, ...functions, ...strings].reduce(
    (heldSize, entity) => heldSize + entity.selfSize,
    0,
  ),
  instanceSizes = [],
  retentionsOf = () => {
    throw new Error(`expected retentionsOf for a snapshot whose entities merge`)
  },
}: {
  context?: ProfileToMdContext
  heldSize?: number
  nodeCount?: number
  edgeCount?: number
  nodeCategoryToStats?: Map<HeapSnapshotNodeCategory, NodeStats>
  constructors?: AggregatedHeapSnapshotRetainingEntity[]
  functions?: AggregatedHeapSnapshotRetainingEntity[]
  strings?: AggregatedHeapSnapshotString[]

  /** The sizes of the constructors' instances, by ordinal. */
  instanceSizes?: readonly number[]

  /** What a diff assigns the snapshot's merged entities. */
  retentionsOf?: AggregatedHeapSnapshot[`retentionsOf`]
} = {}): AggregatedHeapSnapshot => ({
  type: `heap-snapshot`,
  context,
  heldSize,
  nodeCount,
  edgeCount,
  nodeCategoryToStats,
  constructors,
  functions,
  strings,
  unreachableStats: { size: 0, nodeCount: 0 },
  retentionsOf,
  retainerHopOf: () => undefined,
  dominatorOf: () => -1,
  isUnreachableNode: () => false,
  retainerOf: nodeOrdinal => ({ id: nodeOrdinal, name: `` }),
  nodeOf: () => {
    throw new Error(`expected no jointly retained nodes`)
  },
  instanceOf: id => ({
    type: `node`,
    id,
    name: constructors.find(({ instanceOrdinals }) =>
      instanceOrdinals.includes(id),
    )!.name,
    category: `object`,
    selfSize: instanceSizes[id] ?? 0,
    retainedSize: instanceSizes[id] ?? 0,
  }),
  retainedNodesOf: () => [],
  isInternalNode: () => false,
})

/** A snapshot's {@link AggregatedHeapSnapshot.retentionsOf} with one size per set. */
export const fixedRetentions =
  (retainedSize: number): AggregatedHeapSnapshot[`retentionsOf`] =>
  instanceOrdinalSets =>
    instanceOrdinalSets.map(() => ({
      retainedSize,
      outermostInstanceOrdinals: [],
      jointlyRetainedOrdinals: [],
    }))

/**
 * The retainer hops of nodes at the given retainer paths, by node ordinal, and
 * their retainers. Each step's retainer is a node of its own, numbered after
 * the paths' nodes, except that a path's last hop ends at its node in
 * {@link endOrdinals} when given.
 */
export const makeRetainerHops = (
  paths: readonly (readonly RetainerPathStep[])[],
  endOrdinals: readonly (number | undefined)[] = [],
): PathSnapshot & Pick<AggregatedHeapSnapshot, `dominatorOf`> => {
  const hops: RetainerHop[] = []
  const retainers: RetainerNode[] = []
  let nodeCount = paths.length
  for (const [nodeOrdinal, steps] of paths.entries()) {
    const endOrdinal = endOrdinals[nodeOrdinal]
    let retainedOrdinal = nodeOrdinal
    for (const [index, step] of steps.entries()) {
      const dominatorOrdinal =
        index === steps.length - 1 && endOrdinal !== undefined
          ? endOrdinal
          : nodeCount++
      hops[retainedOrdinal] = {
        dominatorOrdinal,
        edge: step.edge,
        internal: false,
      }
      retainers[dominatorOrdinal] = step.retainer
      retainedOrdinal = dominatorOrdinal
    }
  }
  const retainerHopOf = (nodeOrdinal: number) => hops[nodeOrdinal]
  const retainerOf = (nodeOrdinal: number): RetainerNode =>
    retainers[nodeOrdinal] ?? { id: nodeOrdinal, name: `` }
  return {
    nodeCount,
    retainerHopOf,
    dominatorOf: nodeOrdinal => hops[nodeOrdinal]?.dominatorOrdinal ?? -1,
    isUnreachableNode: () => false,
    retainerOf,
  }
}

export const makeSourceLocation = (
  url: string,
  line?: number,
  column?: number,
): SourceLocation => {
  const fileReference = makeFileReference(url)
  if (!fileReference) {
    throw new Error(`expected a usable file reference, got: ${url}`)
  }
  return { ...fileReference, line, column }
}

export const makeAggregatedHeapSnapshotConstructor = ({
  name,
  nameLocation,
  location,
  selfSize,
  retainedSize,
  instanceCount,
  category = `object`,
}: {
  name: string
  nameLocation?: FileReference
  location?: SourceLocation
  selfSize: number
  retainedSize: number
  instanceCount: number
  category?: HeapSnapshotNodeCategory
}): AggregatedHeapSnapshotRetainingEntity => ({
  type: `node`,
  id: 0,
  name,
  nameLocation,
  location,
  category,
  selfSize,
  retainedSize,
  instanceOrdinals: Array.from({ length: instanceCount }, (_, index) => index),
  outermostInstanceOrdinals: Array.from(
    { length: instanceCount },
    (_, index) => index,
  ),
  jointlyRetainedOrdinals: [],
})

export const makeAggregatedHeapSnapshotFunction = ({
  name,
  location,
  selfSize,
  retainedSize,
  instanceCount = 1,
  category = `function`,
}: {
  name: string
  location?: SourceLocation
  selfSize: number
  retainedSize: number
  instanceCount?: number
  category?: HeapSnapshotNodeCategory
}): AggregatedHeapSnapshotRetainingEntity => ({
  type: `node`,
  id: 0,
  name,
  location,
  category,
  selfSize,
  retainedSize,
  instanceOrdinals: Array.from({ length: instanceCount }, (_, index) => index),
  outermostInstanceOrdinals: Array.from(
    { length: instanceCount },
    (_, index) => index,
  ),
  jointlyRetainedOrdinals: [],
})

export const makeAggregatedHeapSnapshotString = ({
  value,
  selfSize,
  category = `string`,
}: {
  value?: string
  selfSize: number
  category?: HeapSnapshotNodeCategory
}): AggregatedHeapSnapshotString => ({
  type: `node`,
  id: 0,
  name: value,
  valueType: value === undefined ? `unknown` : `whole`,
  category,
  selfSize,
  retainedSize: selfSize,
})

export const selfSizeTables = (md: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Self size`)

export const retainedSizeTables = (md: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Retained size`)

export const selfSizeRetainerPathTables = (
  md: string,
  name: string,
): Table[] => {
  const selfUnder = nodesUnderHeading(parseMd(md), `Self size`)
  const instUnder = nodesUnderHeading(
    { type: `root`, children: selfUnder } as Root,
    `Retainer paths`,
  )
  return allTablesAfterHeadingContaining(instUnder, name)
}

export const retainedSizeRetainerPathTables = (
  md: string,
  name: string,
): Table[] => {
  const retainedUnder = nodesUnderHeading(parseMd(md), `Retained size`)
  const instancesUnder = nodesUnderHeading(
    { type: `root`, children: retainedUnder } as Root,
    `Retainer paths`,
  )
  return allTablesAfterHeadingContaining(instancesUnder, name)
}

export const functionTables = (md: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Largest functions`)

export const retainedNodeTables = (md: string, name: string): Table[] => {
  const functionsUnder = nodesUnderHeading(parseMd(md), `Largest functions`)
  const retainedUnder = nodesUnderHeading(
    { type: `root`, children: functionsUnder } as Root,
    `Retained nodes`,
  )
  return allTablesAfterHeadingContaining(retainedUnder, name)
}

export const largestStringsTables = (md: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Largest strings`)

export const SEVERAL_PATHS_NOTE = `\`B ←(several paths)– A\` means \`A\` retains \`B\` only through other nodes, and \`(several C paths)\` means every path passes through an instance of \`C\`, though no single instance retains \`B\`.`
