import { DynamicTypedArray } from '../../helpers/array.ts'
import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { nodeAdjacencyGraphFromSuccessors } from '../../modalities/heap-snapshot/graph.ts'
import type {
  HeapSnapshot,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
} from '../../modalities/heap-snapshot/type.ts'
import { FormatParseError } from '../error.ts'
import {
  beginObject,
  END_OBJECT_TAG,
  expectTag,
  readFastSerializationHeader,
} from '../fast-serialization.ts'
import type { SerializedType } from '../fast-serialization.ts'
import type { RecordTally } from '../spec.ts'
import { CompressedIntReader } from './compressed-int.ts'
import { readDeferredTypes, readNodeTypes } from './types.ts'
import type { NodeType } from './types.ts'

/** The type of the object that contains the rest of a dump. */
export const GCDUMP_TYPE = `GCHeapDump`

/**
 * Parses a .NET heap dump, which is an object graph in TraceEvent's
 * FastSerialization encoding.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/HeapDump/GCHeapDump.cs
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/MemoryGraph/graph.cs
 */
export const parseGcdump = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): HeapSnapshot[] => {
  const cursor = new ByteCursor(bytes)
  const serializedTypes = new Map<number, SerializedType>()
  const { version, graph } = beginGraphOfDump(cursor, serializedTypes)
  let details: GraphDetails = {}
  try {
    details = readGraphDetails(cursor, version, graph, serializedTypes)
  } catch (error: unknown) {
    if (!(error instanceof ByteCursorEndError)) {
      throw error
    }
    recordTally.endsBefore(`the end of its object graph`)
  }

  return [buildHeapSnapshot(graph, details, recordTally)]
}

/** Reads a dump up to the node records of its graph. */
const beginGraphOfDump = (
  cursor: ByteCursor,
  serializedTypes: Map<number, SerializedType>,
): { version: number; graph: Graph } => {
  try {
    readFastSerializationHeader(cursor)
    const { version } = beginDump(cursor, serializedTypes)
    return { version, graph: beginGraph(cursor, serializedTypes) }
  } catch (error: unknown) {
    if (!(error instanceof ByteCursorEndError)) {
      throw error
    }
    throw new FormatParseError(`the input ends before its object graph`, {
      cause: error,
    })
  }
}

const beginDump = (
  cursor: ByteCursor,
  serializedTypes: Map<number, SerializedType>,
): SerializedType => {
  const type = beginObject(cursor, serializedTypes)
  if (type?.name !== GCDUMP_TYPE) {
    throw new FormatParseError(`missing the ${GCDUMP_TYPE} object`)
  }
  // PerfView reads no file of version 8 either.
  if (type.version < 4 || type.version === 8 || type.minReaderVersion > 10) {
    throw new FormatParseError(
      `unsupported ${GCDUMP_TYPE} version, got: ${type.version}`,
    )
  }
  return type
}

type Graph = {
  bytes: Uint8Array
  view: DataView
  rootIndex: number
  types: NodeType[]
  nodeCount: number

  /** Where each node's offset in the node records is, by the node's index. */
  recordOffsetsOffset: number

  recordsOffset: number

  /** Where the node records end, which is past the end of an input cut short. */
  recordsEnd: number

  /** Whether the types the graph's names lack follow the node records. */
  hasDeferredTypes: boolean
}

/** Reads the graph up to its node records. */
const beginGraph = (
  cursor: ByteCursor,
  serializedTypes: Map<number, SerializedType>,
): Graph => {
  const type = beginObject(cursor, serializedTypes)
  if (!type) {
    throw new FormatParseError(`missing the object graph`)
  }
  if (type.minReaderVersion > 1) {
    throw new FormatParseError(
      `unsupported object graph version, got: ${type.version}`,
    )
  }

  // The summed size of every node.
  cursor.int64()
  const rootIndex = cursor.int32()
  const types = readNodeTypes(cursor)
  const nodeCount = cursor.int32()
  const recordOffsetsOffset = cursor.skip(nodeCount * 4)
  if (rootIndex < 0 || rootIndex >= nodeCount) {
    throw new FormatParseError(
      `unsupported index of the GC root, got: ${rootIndex}`,
    )
  }
  const recordsLength = cursor.int32()

  const { bytes, offset } = cursor
  return {
    bytes,
    view: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength),
    rootIndex,
    types,
    nodeCount,
    recordOffsetsOffset,
    recordsOffset: offset,
    recordsEnd: offset + recordsLength,
    hasDeferredTypes: type.minReaderVersion === 1,
  }
}

/** What follows a graph's node records. */
type GraphDetails = {
  /** Where each node's address in the dumped process is, by the node's index. */
  addressesOffset?: number

  /** The size in bytes of a pointer of the dumped process. */
  pointerSize?: number

  /** How many of the heap's objects each recorded object stands for. */
  objectsPerNode?: number
}

const readGraphDetails = (
  cursor: ByteCursor,
  version: number,
  graph: Graph,
  serializedTypes: Map<number, SerializedType>,
): GraphDetails => {
  cursor.skip(graph.recordsEnd - graph.recordsOffset)
  if (graph.hasDeferredTypes) {
    readDeferredTypes(cursor, graph.types, serializedTypes)
  }
  const addressesOffset = cursor.skip(cursor.int32() * 8)
  if (version < 9) {
    return { addressesOffset }
  }

  // Whether the process was 64-bit, as a tagged value and then as an untagged
  // one after the graph.
  cursor.skip(2)
  expectTag(cursor, END_OBJECT_TAG)
  const pointerSize = cursor.uint8() === 0 ? 4 : 8
  return { addressesOffset, pointerSize, objectsPerNode: cursor.float32() }
}

const buildHeapSnapshot = (
  graph: Graph,
  details: GraphDetails,
  recordTally: RecordTally,
): HeapSnapshot => {
  const { types, nodeCount } = graph
  // PerfView writes a sample of a large heap's objects.
  // Without the process's pointer size, the smaller one recognizes every table
  // of static fields.
  const { objectsPerNode = 1, pointerSize = 4 } = details
  if (objectsPerNode > 1) {
    recordTally.skipped(
      `object`,
      `that the input's writer left out of its sample of the heap`,
      Math.round(nodeCount * (objectsPerNode - 1)),
    )
  }

  const nodes = readNodes(graph, details, recordTally)
  const { typeIndexes, selfSizes } = nodes
  const typeOf = (nodeOrdinal: number): NodeType | undefined =>
    types[typeIndexes[nodeOrdinal]!]
  // Every object has a size, so a node without one is a root or a group of
  // roots, such as a static field.
  const isRootGroup = (nodeOrdinal: number): boolean =>
    selfSizes[nodeOrdinal] === 0 && typeIndexes[nodeOrdinal] !== -1

  const edgeCount = nodes.successorOrdinals.length
  const successorOrdinals = removeStaticsTableReferences(
    nodes,
    typeOf,
    isRootGroup,
    pointerSize,
  )
  const nodeAdjacencyGraph = nodeAdjacencyGraphFromSuccessors(
    nodes.successorCounts,
    successorOrdinals,
    // A dump records nothing about a reference besides the object it is to.
    new Int32Array(successorOrdinals.length),
  )

  return {
    type: `heap-snapshot`,
    nodeCount,
    addedNodeOrdinals:
      nodes.nullOrdinal === undefined ? [] : [nodes.nullOrdinal],
    edgeCount,
    nodeAdjacencyGraph,
    selfSizeOf: nodeOrdinal => selfSizes[nodeOrdinal]!,
    nodes: heapSnapshotNodes(nodeCount, typeOf, isRootGroup),
    retainerEdgeOf: () => ({ type: `unlabeled` }),
    // Without the assembly, which each step of a path would repeat.
    retainerOf: nodeOrdinal => ({
      type: `node`,
      id: nodeOrdinal,
      name: typeOf(nodeOrdinal)?.name ?? UNKNOWN_NAME,
    }),
    // A node that only groups the roots below it, such as the one for every
    // static field, adds nothing to a retainer path.
    isInternalNode: nodeOrdinal => {
      if (!isRootGroup(nodeOrdinal)) {
        return false
      }
      const { ordinalToSuccessorStartOffset } = nodeAdjacencyGraph
      const firstOffset = ordinalToSuccessorStartOffset[nodeOrdinal]!
      const endOffset = ordinalToSuccessorStartOffset[nodeOrdinal + 1]!
      return (
        firstOffset < endOffset && isRootGroup(successorOrdinals[firstOffset]!)
      )
    },
    unresolvedCategoryOf: nodeOrdinal => ({
      category: isRootGroup(nodeOrdinal)
        ? `synthetic`
        : typeCategory(typeOf(nodeOrdinal)),
    }),
  }
}

/**
 * Removes the references from the runtime's own tables of static fields to the
 * values of the fields, and returns the remaining successors.
 *
 * The runtime stores static fields in arrays that strong handles keep alive, of
 * at least {@link MIN_STATICS_TABLE_LENGTH} elements. An array that the program
 * allocated a strong handle for is also taken for a table when it is as long. A
 * dump records each field's value as a child of the array and of the node
 * named after the field, so nothing would name the field that retains a value.
 *
 * @see https://github.com/dotnet/runtime/blob/v8.0.0/src/coreclr/vm/appdomain.cpp#L110-L132
 */
const removeStaticsTableReferences = (
  { selfSizes, successorCounts, successorOrdinals }: Nodes,
  typeOf: (nodeOrdinal: number) => NodeType | undefined,
  isRootGroup: (nodeOrdinal: number) => boolean,
  pointerSize: number,
): Int32Array => {
  // An array's object header, method table, and length each take a pointer.
  const minTableSize = (3 + MIN_STATICS_TABLE_LENGTH) * pointerSize
  const nodeCount = successorCounts.length
  const isStaticValue = new Uint8Array(nodeCount)
  const isStaticsTable = new Uint8Array(nodeCount)
  let offset = 0
  for (let ordinal = 0; ordinal < nodeCount; ordinal++) {
    const endOffset = offset + successorCounts[ordinal]!
    const name = isRootGroup(ordinal) ? typeOf(ordinal)?.name : undefined
    const isStaticField = name?.startsWith(`[static var `)
    const isStrongHandles = name === `[strong Handles]`
    for (; (isStaticField || isStrongHandles) && offset < endOffset; offset++) {
      const successorOrdinal = successorOrdinals[offset]!
      if (isStaticField) {
        isStaticValue[successorOrdinal] = 1
      } else if (
        selfSizes[successorOrdinal]! >= minTableSize &&
        typeOf(successorOrdinal)?.name === `System.Object[]`
      ) {
        isStaticsTable[successorOrdinal] = 1
      }
    }
    offset = endOffset
  }

  offset = 0
  let keptCount = 0
  for (let ordinal = 0; ordinal < nodeCount; ordinal++) {
    const endOffset = offset + successorCounts[ordinal]!
    const isTable = isStaticsTable[ordinal] === 1
    const firstKept = keptCount
    for (; offset < endOffset; offset++) {
      const successorOrdinal = successorOrdinals[offset]!
      if (!isTable || isStaticValue[successorOrdinal] === 0) {
        successorOrdinals[keptCount++] = successorOrdinal
      }
    }
    successorCounts[ordinal] = keptCount - firstKept
  }
  return successorOrdinals.subarray(0, keptCount)
}

/**
 * How many elements the runtime's first table of static fields has. Each later
 * one has at least as many.
 *
 * @see https://github.com/dotnet/runtime/blob/v8.0.0/src/coreclr/vm/appdomain.cpp#L85
 * @see https://github.com/dotnet/runtime/blob/v8.0.0/src/coreclr/vm/appdomain.cpp#L312-L369
 */
const MIN_STATICS_TABLE_LENGTH = 1020

const UNKNOWN_NAME = `(unknown)`

function* heapSnapshotNodes(
  nodeCount: number,
  typeOf: (nodeOrdinal: number) => NodeType | undefined,
  isRootGroup: (nodeOrdinal: number) => boolean,
): Iterable<HeapSnapshotNode> {
  for (let ordinal = 0; ordinal < nodeCount; ordinal++) {
    const type = typeOf(ordinal)
    yield type && !isRootGroup(ordinal)
      ? {
          type: `constructor`,
          name: type.name ?? UNKNOWN_NAME,
          location: type.location,
        }
      : {}
  }
}

const typeCategory = (type: NodeType | undefined): HeapSnapshotNodeCategory => {
  if (type?.name === undefined) {
    return `unknown`
  }
  if (type.name.endsWith(`]`) && ARRAY_TYPE.test(type.name)) {
    return `array`
  }
  // The size of a COM callable wrapper is an estimate of its native memory.
  return type.name.startsWith(`[CCW `) ? `native` : `object`
}

const ARRAY_TYPE = /\[,*\]$/u

/**
 * A graph's nodes by ordinal, which is a node's index in the graph except that
 * the GC root swaps places with the first node.
 */
type Nodes = {
  /** -1 for a node without a readable record. */
  typeIndexes: Int32Array

  selfSizes: Int32Array
  successorCounts: Int32Array
  successorOrdinals: Int32Array

  /** The node that a root holding null refers to. */
  nullOrdinal: number | undefined
}

const readNodes = (
  graph: Graph,
  { addressesOffset }: GraphDetails,
  recordTally: RecordTally,
): Nodes => {
  const {
    bytes,
    view,
    rootIndex,
    types,
    nodeCount,
    recordOffsetsOffset,
    recordsOffset,
    recordsEnd,
  } = graph
  const swapRoot = (index: number): number =>
    index === rootIndex ? 0 : index === 0 ? rootIndex : index
  const recordOffsetOf = (index: number): number =>
    view.getUint32(recordOffsetsOffset + index * 4, true)

  const isCutShort = recordsEnd > bytes.length
  const readableEnd = Math.min(recordsEnd, bytes.length)
  const reader = new CompressedIntReader(bytes, recordsOffset, readableEnd)
  const typeIndexes = new Int32Array(nodeCount).fill(-1)
  const selfSizes = new Int32Array(nodeCount)
  const successorCounts = new Int32Array(nodeCount)
  const successors = new DynamicTypedArray(new Int32Array(1 << 16))
  let nullOrdinal: number | undefined
  let referenceCount = 0
  let readReferenceCount = 0
  let unreadableNodeCount = 0
  let missingReferenceCount = 0
  for (let ordinal = 0; ordinal < nodeCount; ordinal++) {
    const index = swapRoot(ordinal)
    const recordOffset = recordOffsetOf(index)
    if (recordOffset === UNDEFINED_RECORD_OFFSET) {
      continue
    }

    reader.seek(recordOffset)
    const typeAndHasSize = reader.read()
    const typeIndex = typeAndHasSize >> 1
    const type = types[typeIndex]
    const selfSize = typeAndHasSize & 1 ? reader.read() : (type?.size ?? 0)
    const childCount = reader.read()
    const firstReference = referenceCount
    for (let child = 0; child < childCount && !reader.hasOverrun; child++) {
      const childIndex = index + reader.read()
      readReferenceCount++
      if (childIndex < 0 || childIndex >= nodeCount) {
        missingReferenceCount++
        continue
      }

      const childOrdinal = swapRoot(childIndex)
      if (recordOffsetOf(childIndex) === UNDEFINED_RECORD_OFFSET) {
        if (
          addressesOffset !== undefined &&
          isZeroAddress(view, addressesOffset + childIndex * 8)
        ) {
          nullOrdinal = childOrdinal
        } else {
          missingReferenceCount++
        }
        continue
      }
      successors.ensureCapacity(referenceCount + 1)[referenceCount++] =
        childOrdinal
    }

    // Each reference takes at least a byte, so a graph with more of them has
    // records that overlap.
    if (readReferenceCount > readableEnd - recordsOffset) {
      throw new FormatParseError(
        `more references than the node records can hold`,
      )
    }
    if (reader.hasOverrun || !type) {
      referenceCount = firstReference
      // The nodes missing from an input cut short are not counted, because the
      // input's early end already accounts for them.
      if (!(isCutShort && reader.hasOverrun)) {
        unreadableNodeCount++
      }
      continue
    }
    typeIndexes[ordinal] = typeIndex
    selfSizes[ordinal] = selfSize
    successorCounts[ordinal] = referenceCount - firstReference
  }

  recordTally.skipped(
    `object`,
    `with an unknown type or a record past the end of the records`,
    unreadableNodeCount,
  )
  recordTally.skipped(
    `reference`,
    `to an object that is not in the input`,
    missingReferenceCount,
  )
  return {
    typeIndexes,
    selfSizes,
    successorCounts,
    successorOrdinals: successors.array.slice(0, referenceCount),
    nullOrdinal,
  }
}

/** The record of every object that something refers to and nothing describes. */
const UNDEFINED_RECORD_OFFSET = 0

const isZeroAddress = (view: DataView, offset: number): boolean =>
  offset + 8 <= view.byteLength &&
  view.getUint32(offset, true) === 0 &&
  view.getUint32(offset + 4, true) === 0
