import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { makeSourceLocation } from '../../location.ts'
import type { SourceLocation } from '../../location.ts'
import { AddressToOrdinal } from '../../modalities/heap-snapshot/address-to-ordinal.ts'
import { nodeAdjacencyGraphFromSuccessors } from '../../modalities/heap-snapshot/graph.ts'
import type { NodeAdjacencyGraph } from '../../modalities/heap-snapshot/graph.ts'
import type {
  HeapSnapshot,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
  RetainerEdge,
} from '../../modalities/heap-snapshot/type.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import type { EdgeList } from './edge-list.ts'
import { COARSE_TYPE, NodeReader, readMessageRange } from './node-reader.ts'
import type { MessageRange, NodeRecord } from './node-reader.ts'

/**
 * Parses a snapshot of SpiderMonkey's heap, which is a metadata message and
 * then a message per node, starting with the one that lists the GC roots.
 *
 * @see https://github.com/mozilla-firefox/firefox/blob/main/devtools/shared/heapsnapshot/CoreDump.proto
 */
export const parseSpiderMonkeyHeapSnapshot = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): HeapSnapshot[] => {
  let snapshot: Snapshot
  try {
    snapshot = readSnapshot(bytes, recordTally)
  } catch (error: unknown) {
    if (!(error instanceof ByteCursorEndError)) {
      throw error
    }
    throw new FormatParseError(`a message contains a field longer than it`, {
      cause: error,
    })
  }
  const { nodes, edges, edgeNames } = snapshot
  const { nodeAdjacencyGraph, edgeCount } = connectNodes(snapshot, recordTally)
  // Unlike the edges' referents, the names are read while formatting.
  const { nameIndexes } = edges

  return [
    {
      type: `heap-snapshot`,
      nodeCount: nodes.length,
      edgeCount,
      nodeAdjacencyGraph,
      selfSizeOf: nodeOrdinal => nodes[nodeOrdinal]!.size,
      nodes: entitiesOf(nodes),
      retainerEdgeOf: (nodeOrdinal, edgeIndex) =>
        retainerEdge(
          nodes[nodeOrdinal]!,
          edgeName(edgeNames, nameIndexes[edgeIndex]!),
        ),
      retainerOf: nodeOrdinal => {
        const node = nodes[nodeOrdinal]!
        const location = locationOf(node)
        return {
          type: `node`,
          id: nodeOrdinal,
          name: nameOf(node) ?? `(unknown)`,
          ...(location && { location }),
        }
      },
      isInternalNode: nodeOrdinal => nodeOrdinal === ROOT_ORDINAL,
      unresolvedCategoryOf: nodeOrdinal => ({
        category:
          nodeOrdinal === ROOT_ORDINAL
            ? `synthetic`
            : (COARSE_TYPE_TO_CATEGORY.get(nodes[nodeOrdinal]!.coarseType) ??
              `unknown`),
      }),
    },
  ]
}

type Snapshot = {
  nodes: NodeRecord[]
  idToOrdinal: AddressToOrdinal
  edges: EdgeList

  /** Where each node's edges end in {@link edges}. */
  ordinalToEdgeEnd: number[]

  /** The strings that the names of {@link edges} are in. */
  edgeNames: readonly string[]

  isCutShort: boolean
}

const readSnapshot = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): Snapshot => {
  const nodes: NodeRecord[] = []
  const idToOrdinal = new AddressToOrdinal()
  const ordinalToEdgeEnd: number[] = []
  const cursor = new ByteCursor(bytes)
  const reader = new NodeReader(bytes)
  // The metadata, which states nothing about the nodes.
  let message = readWholeMessage(cursor)
  while (message && cursor.remaining > 0) {
    message = readWholeMessage(cursor)
    if (message) {
      const { id, node } = reader.read(message)
      if (id !== undefined) {
        idToOrdinal.set(id, nodes.length)
      }
      nodes.push(node)
      ordinalToEdgeEnd.push(reader.edges.length)
    }
  }

  const isCutShort = message === undefined
  if (isCutShort) {
    recordTally.endsBefore(`the end of its nodes`)
  }
  recordTally.skipped(
    `name`,
    `referencing a missing string`,
    reader.missingStringCount,
  )
  const { edges, edgeNames } = reader
  return { nodes, idToOrdinal, edges, ordinalToEdgeEnd, edgeNames, isCutShort }
}

/** Returns `undefined` for a message the input ends inside. */
const readWholeMessage = (cursor: ByteCursor): MessageRange | undefined => {
  try {
    return readMessageRange(cursor)
  } catch (error: unknown) {
    if (error instanceof ByteCursorEndError) {
      return undefined
    }
    throw error
  }
}

const connectNodes = (
  { idToOrdinal, edges, ordinalToEdgeEnd, edgeNames, isCutShort }: Snapshot,
  recordTally: RecordTally,
): { nodeAdjacencyGraph: NodeAdjacencyGraph; edgeCount: number } => {
  const { length, referents, nameIndexes } = edges
  const isWeakName = edgeNames.map(name => name.startsWith(WEAK_EDGE_PREFIX))
  const ordinalToSuccessorCount = new Int32Array(ordinalToEdgeEnd.length)
  const successorOrdinals = new Int32Array(length)
  const successorEdges = new Int32Array(length)
  let successorCount = 0
  let missingNodeCount = 0
  let edge = 0
  for (const [ordinal, edgeEnd] of ordinalToEdgeEnd.entries()) {
    for (; edge < edgeEnd; edge++) {
      const successorOrdinal = idToOrdinal.get(referents[edge]!)
      const nameIndex = nameIndexes[edge]!
      if (successorOrdinal === -1) {
        missingNodeCount++
      } else if (nameIndex === -1 || !isWeakName[nameIndex]) {
        ordinalToSuccessorCount[ordinal]!++
        successorOrdinals[successorCount] = successorOrdinal
        successorEdges[successorCount] = edge
        successorCount++
      }
    }
  }
  // The nodes after a cut are missing because the input ends before them.
  if (!isCutShort) {
    recordTally.skipped(`edge`, `referencing a missing node`, missingNodeCount)
  }

  return {
    nodeAdjacencyGraph: nodeAdjacencyGraphFromSuccessors(
      ordinalToSuccessorCount,
      successorOrdinals.subarray(0, successorCount),
      successorEdges.subarray(0, successorCount),
    ),
    edgeCount: length - missingNodeCount,
  }
}

/**
 * What the engine puts before the name of an edge its garbage collector does
 * not follow.
 *
 * @see https://github.com/mozilla-firefox/firefox/blob/main/js/src/gc/Tracer.cpp
 */
const WEAK_EDGE_PREFIX = `[weak] `

/** The ordinal of the node that lists the GC roots. */
const ROOT_ORDINAL = 0

function* entitiesOf(
  nodes: readonly NodeRecord[],
): Generator<HeapSnapshotNode> {
  for (const [ordinal, node] of nodes.entries()) {
    yield ordinal === ROOT_ORDINAL ? {} : entityOf(node)
  }
}

const entityOf = (node: NodeRecord): HeapSnapshotNode => {
  // The snapshot contains no string's value.
  if (node.coarseType === COARSE_TYPE.string) {
    return { type: `string` }
  }
  const name = nameOf(node)
  if (name === undefined) {
    return {}
  }
  const location = locationOf(node)
  return {
    type: `constructor`,
    name,
    ...(location && { location }),
  }
}

/** A node's most specific name, as Firefox's developer tools show it. */
const nameOf = ({
  className,
  descriptiveTypeName,
  typeName,
}: NodeRecord): string | undefined =>
  className ?? descriptiveTypeName ?? typeName

/** A script's code is located at the script. */
const locationOf = ({
  scriptFilename,
}: NodeRecord): SourceLocation | undefined =>
  scriptFilename === undefined
    ? undefined
    : makeSourceLocation({ type: `file`, urlOrPath: scriptFilename })

const edgeName = (
  names: readonly string[],
  nameIndex: number,
): string | undefined => (nameIndex === -1 ? undefined : names[nameIndex])

const retainerEdge = (
  { coarseType }: NodeRecord,
  name: string | undefined,
): RetainerEdge => {
  if (!name) {
    return { type: `unlabeled` }
  }
  // Only a JavaScript object has properties and elements. An edge of any other
  // node is named for what the engine uses it for.
  if (coarseType !== COARSE_TYPE.object) {
    return { type: `labeled`, label: name }
  }
  const index = ELEMENT_EDGE.exec(name)?.groups!.index
  return index === undefined
    ? { type: `property`, name }
    : { type: `element`, index: Number(index) }
}

/** Matches an element of an object, or of the object a call's arguments are in. */
const ELEMENT_EDGE = /^(?:objectElements|array element)\[(?<index>\d+)\]$/u

/** The origin categorizes a node of another coarse type by its name. */
const COARSE_TYPE_TO_CATEGORY = new Map<number, HeapSnapshotNodeCategory>([
  [COARSE_TYPE.object, `object`],
  [COARSE_TYPE.script, `code`],
  [COARSE_TYPE.string, `string`],
  [COARSE_TYPE.domNode, `native`],
])
