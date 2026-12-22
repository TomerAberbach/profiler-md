import {
  isArray,
  isNumberArray,
  isRecord,
  isString,
  isUnknown,
  object,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import {
  computeStartOffsets,
  nodeAdjacencyGraphFromSuccessors,
} from '../../modalities/heap-snapshot/graph.ts'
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
  if (nodes.length % NODE_FIELD_COUNT !== 0) {
    throw new FormatParseError(
      `nodes length is not a multiple of the ${NODE_FIELD_COUNT} node fields, got: ${nodes.length}`,
    )
  }
  if (edges.length % EDGE_FIELD_COUNT !== 0) {
    throw new FormatParseError(
      `edges length is not a multiple of the ${EDGE_FIELD_COUNT} edge fields, got: ${edges.length}`,
    )
  }
  const nodeCount = nodes.length / NODE_FIELD_COUNT

  const indexEdgeType = edgeTypes.indexOf(`Index`)
  const internalEdgeType = edgeTypes.indexOf(`Internal`)
  const stringClassNameIndex = nodeClassNames.indexOf(`string`)

  const idToOrdinal = computeIdToOrdinal(nodes, nodeCount)
  const nodeAdjacencyGraph = computeNodeAdjacencyGraph(
    edges,
    idToOrdinal,
    nodeCount,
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
        type: `node`,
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

/**
 * Groups the edges by the node holding each, excluding and tallying edges
 * between nodes that don't exist, which JSC's `HeapSnapshotBuilder` sometimes
 * outputs.
 */
const computeNodeAdjacencyGraph = (
  edges: readonly number[],
  idToOrdinal: number[],
  nodeCount: number,
  recordTally: RecordTally,
): NodeAdjacencyGraph => {
  const ordinalToSuccessorCount = new Int32Array(nodeCount)
  let edgeCount = 0
  let skippedEdgeCount = 0
  for (let edge = 0; edge < edges.length; edge += EDGE_FIELD_COUNT) {
    const fromOrdinal = idToOrdinal[edges[edge + EDGE_FROM_OFFSET]!]
    if (
      fromOrdinal === undefined ||
      idToOrdinal[edges[edge + EDGE_TO_OFFSET]!] === undefined
    ) {
      skippedEdgeCount++
    } else {
      ordinalToSuccessorCount[fromOrdinal]!++
      edgeCount++
    }
  }
  recordTally.skipped(`edge`, `referencing a missing node`, skippedEdgeCount)

  const offsetToSuccessorOrdinal = new Int32Array(edgeCount)
  const offsetToSuccessorEdgeIndex = new Int32Array(edgeCount)
  const ordinalToNextOffset = computeStartOffsets(ordinalToSuccessorCount)
  for (let edge = 0; edge < edges.length; edge += EDGE_FIELD_COUNT) {
    const fromOrdinal = idToOrdinal[edges[edge + EDGE_FROM_OFFSET]!]
    const toOrdinal = idToOrdinal[edges[edge + EDGE_TO_OFFSET]!]
    if (fromOrdinal !== undefined && toOrdinal !== undefined) {
      const offset = ordinalToNextOffset[fromOrdinal]!++
      offsetToSuccessorOrdinal[offset] = toOrdinal
      offsetToSuccessorEdgeIndex[offset] = edge
    }
  }

  return nodeAdjacencyGraphFromSuccessors(
    ordinalToSuccessorCount,
    offsetToSuccessorOrdinal,
    offsetToSuccessorEdgeIndex,
  )
}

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

    const name = nodeClassNames[classNameIndex]
    if (!isString(name)) {
      missingClassNameCount++
    }
    yield classNameIndex === stringClassNameIndex
      ? { type: `string` }
      : isString(name)
        ? { type: `constructor`, name }
        : {}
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
