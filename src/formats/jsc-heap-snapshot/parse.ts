import {
  isArray,
  isNumberArray,
  isRecord,
  isString,
  isUnknown,
  object,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import { computeStartOffsets } from '../../modalities/heap-snapshot/graph.ts'
import type { NodeAdjacencyGraph } from '../../modalities/heap-snapshot/graph.ts'
import type {
  HeapSnapshot,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
  RetainerEdge,
  UnresolvedHeapSnapshotNodeCategory,
} from '../../modalities/heap-snapshot/type.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * @see https://github.com/WebKit/WebKit/blob/main/Source/JavaScriptCore/heap/HeapSnapshotBuilder.cpp
 */
const isJSCHeapSnapshot = object({
  version: isUnknown,

  /** Snapshot variant: "Inspector", or "GCDebugging", which the parser rejects. */
  type: isUnknown,

  /**
   * Flat array of nodes.
   *
   * Each consecutive 4 integers represent a single node record:
   * `[id, size, classNameIndex, flags]`.
   *
   * Flags bitset:
   * - `0b0001`: internal instance (VM-internal, not visible in JS)
   * - `0b0010`: Object subclassification
   * - `0b0100`: Element subclassification
   */
  nodes: isNumberArray,

  /** String table for node class names, indexed by `classNameIndex`. */
  nodeClassNames: isArray,

  /**
   * Flat array of edges.
   *
   * Each consecutive 4 integers represent a single edge record:
   * `[fromNodeId, toNodeId, edgeType, edgeData]`, where `edgeData` depends on
   * the edge type (see `retainerEdge`).
   */
  edges: isNumberArray,

  /** Edge type names, indexed by the edge type field. */
  edgeTypes: isArray,

  /** String table for edge names, indexed by a named edge's `edgeData`. */
  edgeNames: isArray,
})

export type JSCHeapSnapshot = Decoded<typeof isJSCHeapSnapshot>

export const parseJSCHeapSnapshot = (
  snapshot: unknown,
  recordTally: RecordTally,
): HeapSnapshot[] => {
  // A `GCDebugging` snapshot adds fields to each node record, and its addresses
  // are strings.
  if (isRecord(snapshot) && snapshot.type === `GCDebugging`) {
    throw new FormatParseError(
      `unsupported snapshot type, got: ${snapshot.type}`,
    )
  }
  if (!isJSCHeapSnapshot(snapshot)) {
    throw new FormatParseError(
      `nodes and edges must be arrays of numbers and nodeClassNames, edgeTypes, and edgeNames must be arrays`,
    )
  }
  const { nodes, edges, edgeTypes, nodeClassNames } = snapshot
  const nodeCount = nodes.length / NODE_FIELD_COUNT
  const rawEdgeCount = edges.length / EDGE_FIELD_COUNT

  const indexEdgeType = edgeTypes.indexOf(`Index`)
  const internalEdgeType = edgeTypes.indexOf(`Internal`)
  const stringClassNameIndex = nodeClassNames.indexOf(`string`)

  const idToOrdinal = computeIdToOrdinal(nodes, nodeCount)
  const nodeAdjacencyGraph = computeNodeAdjacencyGraph(
    edges,
    idToOrdinal,
    nodeCount,
    rawEdgeCount,
    recordTally,
  )

  return [
    {
      type: `heap-snapshot`,
      nodeCount,
      edgeCount: nodeAdjacencyGraph.offsetToSuccessorOrdinal.length,
      nodeAdjacencyGraph,
      selfSizeOf: nodeOrdinal =>
        nodes[nodeOrdinal * NODE_FIELD_COUNT + NODE_SIZE_OFFSET]!,
      nodes: jscSnapshotNodes(snapshot, recordTally),
      retainerEdgeOf: (_, edgeIndex) =>
        retainerEdge(edgeIndex, snapshot, indexEdgeType, internalEdgeType),
      retainerOf: nodeOrdinal => ({
        id: nodeOrdinal,
        name: nodeClassName(nodeOrdinal, snapshot),
      }),
      isInternalNode: nodeOrdinal => isInternalNode(nodeOrdinal, snapshot),
      unresolvedCategoryOf: nodeOrdinal =>
        unresolvedCategoryOf(nodeOrdinal, nodes, stringClassNameIndex),
    },
  ]
}

/**
 * Maps node identifiers to node ordinals. Edges reference nodes by identifier,
 * and identifiers are not ordinals: nodes appear in traversal order while
 * identifiers reflect allocation order, counted across every snapshot the
 * process took, so the array is sparse.
 */
const computeIdToOrdinal = (
  nodes: readonly number[],
  nodeCount: number,
): number[] => {
  const idToOrdinal: number[] = []
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    idToOrdinal[nodes[nodeOrdinal * NODE_FIELD_COUNT + NODE_ID_OFFSET]!] =
      nodeOrdinal
  }
  return idToOrdinal
}

const computeNodeAdjacencyGraph = (
  edges: readonly number[],
  idToOrdinal: number[],
  nodeCount: number,
  rawEdgeCount: number,
  recordTally: RecordTally,
): NodeAdjacencyGraph => {
  const { ordinalToSuccessorCount, ordinalToPredecessorCount } =
    countResolvedEdges(edges, idToOrdinal, nodeCount, rawEdgeCount, recordTally)
  const ordinalToSuccessorStartOffset = computeStartOffsets(
    ordinalToSuccessorCount,
  )
  const ordinalToPredecessorStartOffset = computeStartOffsets(
    ordinalToPredecessorCount,
  )
  const {
    offsetToSuccessorOrdinal,
    offsetToSuccessorEdgeIndex,
    offsetToPredecessorOrdinal,
    offsetToPredecessorEdgeIndex,
  } = computeAdjacencyLists(
    edges,
    idToOrdinal,
    nodeCount,
    rawEdgeCount,
    ordinalToSuccessorStartOffset,
    ordinalToPredecessorStartOffset,
    ordinalToSuccessorCount,
    ordinalToPredecessorCount,
  )

  return {
    ordinalToSuccessorStartOffset,
    offsetToSuccessorOrdinal,
    offsetToSuccessorEdgeIndex,
    ordinalToPredecessorStartOffset,
    offsetToPredecessorOrdinal,
    offsetToPredecessorEdgeIndex,
  }
}

/**
 * Counts each node's outgoing (successor) and incoming (predecessor) edges,
 * excluding and tallying edges between nodes that don't exist.
 */
const countResolvedEdges = (
  edges: readonly number[],
  idToOrdinal: number[],
  nodeCount: number,
  rawEdgeCount: number,
  recordTally: RecordTally,
): {
  ordinalToSuccessorCount: Int32Array
  ordinalToPredecessorCount: Int32Array
} => {
  const ordinalToSuccessorCount = new Int32Array(nodeCount)
  const ordinalToPredecessorCount = new Int32Array(nodeCount)
  let skippedEdgeCount = 0
  for (let edgeOrdinal = 0; edgeOrdinal < rawEdgeCount; edgeOrdinal++) {
    const edgeIndex = edgeOrdinal * EDGE_FIELD_COUNT
    const fromNodeOrdinal = resolveIdToOrdinal(
      idToOrdinal,
      edges[edgeIndex + EDGE_FROM_OFFSET]!,
    )
    const toNodeOrdinal = resolveIdToOrdinal(
      idToOrdinal,
      edges[edgeIndex + EDGE_TO_OFFSET]!,
    )
    if (fromNodeOrdinal === -1 || toNodeOrdinal === -1) {
      skippedEdgeCount++
      continue
    }

    ordinalToSuccessorCount[fromNodeOrdinal]!++
    ordinalToPredecessorCount[toNodeOrdinal]!++
  }
  recordTally.skipped(`edge`, `referencing a missing node`, skippedEdgeCount)
  return { ordinalToSuccessorCount, ordinalToPredecessorCount }
}

/**
 * Fills the CSR successor and predecessor lists, excluding edges between nodes
 * that don't exist.
 *
 * Zeroes and reuses the count arrays as write cursors rather than allocating
 * fresh ones.
 */
const computeAdjacencyLists = (
  edges: readonly number[],
  idToOrdinal: number[],
  nodeCount: number,
  rawEdgeCount: number,
  ordinalToSuccessorStartOffset: Int32Array,
  ordinalToPredecessorStartOffset: Int32Array,
  ordinalToSuccessorCursor: Int32Array,
  ordinalToPredecessorCursor: Int32Array,
): {
  offsetToSuccessorOrdinal: Int32Array
  offsetToSuccessorEdgeIndex: Int32Array
  offsetToPredecessorOrdinal: Int32Array
  offsetToPredecessorEdgeIndex: Int32Array
} => {
  const totalEdges = ordinalToSuccessorStartOffset[nodeCount]!
  const offsetToSuccessorOrdinal = new Int32Array(totalEdges)
  const offsetToSuccessorEdgeIndex = new Int32Array(totalEdges)
  const offsetToPredecessorOrdinal = new Int32Array(totalEdges)
  const offsetToPredecessorEdgeIndex = new Int32Array(totalEdges)

  ordinalToSuccessorCursor.fill(0)
  ordinalToPredecessorCursor.fill(0)
  for (let edgeOrdinal = 0; edgeOrdinal < rawEdgeCount; edgeOrdinal++) {
    const edgeIndex = edgeOrdinal * EDGE_FIELD_COUNT
    const fromNodeOrdinal = resolveIdToOrdinal(
      idToOrdinal,
      edges[edgeIndex + EDGE_FROM_OFFSET]!,
    )
    const toNodeOrdinal = resolveIdToOrdinal(
      idToOrdinal,
      edges[edgeIndex + EDGE_TO_OFFSET]!,
    )
    if (fromNodeOrdinal === -1 || toNodeOrdinal === -1) {
      continue
    }

    const successorOffset =
      ordinalToSuccessorStartOffset[fromNodeOrdinal]! +
      ordinalToSuccessorCursor[fromNodeOrdinal]!
    offsetToSuccessorOrdinal[successorOffset] = toNodeOrdinal
    offsetToSuccessorEdgeIndex[successorOffset] = edgeIndex
    ordinalToSuccessorCursor[fromNodeOrdinal]!++

    const predecessorOffset =
      ordinalToPredecessorStartOffset[toNodeOrdinal]! +
      ordinalToPredecessorCursor[toNodeOrdinal]!
    offsetToPredecessorOrdinal[predecessorOffset] = fromNodeOrdinal
    offsetToPredecessorEdgeIndex[predecessorOffset] = edgeIndex
    ordinalToPredecessorCursor[toNodeOrdinal]!++
  }

  return {
    offsetToSuccessorOrdinal,
    offsetToSuccessorEdgeIndex,
    offsetToPredecessorOrdinal,
    offsetToPredecessorEdgeIndex,
  }
}

/**
 * Resolves a node id to its ordinal, or -1 for ids of nodes that don't exist,
 * which JSC's `HeapSnapshotBuilder` sometimes outputs edge endpoints for.
 */
const resolveIdToOrdinal = (idToOrdinal: number[], id: number): number =>
  idToOrdinal[id] ?? -1

/**
 * Yields each node, and records each node whose class name index matches no
 * entry in {@link nodeClassNames}. Such a node keeps its size and category but
 * joins no constructor, and its label is `(unknown)`.
 */
function* jscSnapshotNodes(
  { nodes, nodeClassNames }: JSCHeapSnapshot,
  recordTally: RecordTally,
): Iterable<HeapSnapshotNode> {
  const nodeCount = nodes.length / NODE_FIELD_COUNT
  const stringClassNameIndex = nodeClassNames.indexOf(`string`)

  let missingClassNameCount = 0
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    const nodeIndex = nodeOrdinal * NODE_FIELD_COUNT
    const classNameIndex = nodes[nodeIndex + NODE_CLASS_OFFSET]!
    const flags = nodes[nodeIndex + NODE_FLAGS_OFFSET]!

    const name = nodeClassNames[classNameIndex]
    if (!isString(name)) {
      missingClassNameCount++
    }
    yield classNameIndex === stringClassNameIndex
      ? { category: `string`, type: `string` }
      : isString(name)
        ? { category: categorizeNode(flags), type: `constructor`, name }
        : { category: categorizeNode(flags) }
  }
  recordTally.skipped(
    `class name reference`,
    `matching no entry in nodeClassNames`,
    missingClassNameCount,
  )
}

/**
 * The edge's fourth field is type-dependent data: an `edgeNames` index for
 * `Property`/`Variable` edges, the array index for `Index` edges, and unused
 * for `Internal` edges, which carry no name.
 */
const retainerEdge = (
  edgeIndex: number,
  { edges, edgeNames }: JSCHeapSnapshot,
  indexEdgeType: number,
  internalEdgeType: number,
): RetainerEdge => {
  const edgeType = edges[edgeIndex + EDGE_TYPE_OFFSET]!
  const edgeData = edges[edgeIndex + EDGE_DATA_OFFSET]!
  if (edgeType === indexEdgeType) {
    return { type: `element`, index: edgeData }
  }
  const name = edgeType === internalEdgeType ? undefined : edgeNames[edgeData]
  return isString(name) ? { type: `property`, name } : { type: `unlabeled` }
}

const nodeClassName = (
  nodeOrdinal: number,
  { nodes, nodeClassNames }: JSCHeapSnapshot,
): string => {
  const classNameIndex =
    nodes[nodeOrdinal * NODE_FIELD_COUNT + NODE_CLASS_OFFSET]!
  const name = nodeClassNames[classNameIndex]
  return isString(name) ? name : `(unknown)`
}

const isInternalNode = (
  nodeOrdinal: number,
  { nodes }: JSCHeapSnapshot,
): boolean => {
  const flags = nodes[nodeOrdinal * NODE_FIELD_COUNT + NODE_FLAGS_OFFSET]!
  return (flags & NODE_INTERNAL_FLAG) !== 0
}

/**
 * Classifies a node by its flags, except for a string, whose class name the
 * snapshot records instead of a flag.
 */
const unresolvedCategoryOf = (
  nodeOrdinal: number,
  nodes: readonly number[],
  stringClassNameIndex: number,
): UnresolvedHeapSnapshotNodeCategory => {
  const nodeIndex = nodeOrdinal * NODE_FIELD_COUNT
  const classNameIndex = nodes[nodeIndex + NODE_CLASS_OFFSET]!
  return {
    category:
      classNameIndex === stringClassNameIndex
        ? `string`
        : categorizeNode(nodes[nodeIndex + NODE_FLAGS_OFFSET]!),
  }
}

/**
 * Categorizes a node by its flags, all the snapshot itself defines about a
 * node. The class its name refers to is the engine's or the language's, so the
 * origin categorizes by name instead.
 *
 * An element node is one the host allocated for the document, which V8 declares
 * as `native`. The flags are a bitset, so no flag set means neither internal
 * nor element rather than unclassified. Every remaining node is therefore an
 * ordinary object. JSC sets the object flag on those whose native class is named
 * `Object`, which adds nothing.
 *
 * No committed input sets the element flag. A Safari capture of a page whose
 * heap holds 418 `HTMLDivElement` and 160 `Text` nodes leaves every one of them
 * unflagged, so a Safari heap snapshot reports the DOM as ordinary objects
 * while a V8 heap snapshot of a comparable page reports it as `native`.
 * Categorizing those nodes by their class name instead would mean trusting a
 * name a program can define (`Node`, `Range`, `Text`).
 */
const categorizeNode = (flags: number): HeapSnapshotNodeCategory =>
  flags & NODE_INTERNAL_FLAG
    ? `internal`
    : flags & NODE_ELEMENT_FLAG
      ? `native`
      : `object`

const NODE_ID_OFFSET = 0
const NODE_SIZE_OFFSET = 1
const NODE_CLASS_OFFSET = 2
const NODE_FLAGS_OFFSET = 3
const NODE_FIELD_COUNT = 4

const EDGE_FROM_OFFSET = 0
const EDGE_TO_OFFSET = 1
const EDGE_TYPE_OFFSET = 2
const EDGE_DATA_OFFSET = 3
const EDGE_FIELD_COUNT = 4

const NODE_INTERNAL_FLAG = 0b0001
const NODE_ELEMENT_FLAG = 0b0100
