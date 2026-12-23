import {
  isArray,
  isNumberArray,
  isString,
  isUnknown,
  object,
  optional,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import {
  absoluteFileReference,
  makeFileReference,
  sourceReferenceToSourceLocation,
} from '../../../location.ts'
import type { FileReference, SourceLocation } from '../../../location.ts'
import { nodeAdjacencyGraphFromSuccessors } from '../../../modalities/heap-snapshot/graph.ts'
import type { NodeAdjacencyGraph } from '../../../modalities/heap-snapshot/graph.ts'
import { formatStringValue } from '../../../modalities/heap-snapshot/string.ts'
import type {
  HeapSnapshot,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
  RetainerEdge,
  UnresolvedHeapSnapshotNodeCategory,
} from '../../../modalities/heap-snapshot/type.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'

const isV8HeapSnapshotMeta = object({
  /** Names for each field in a node record. */
  node_fields: isArray,

  /**
   * First element is the array of node type names indexed by the type field.
   * The remaining elements describe encoding for other typed fields.
   */
  node_types: isArray,

  /** Names for each position in an edge record. */
  edge_fields: isArray,

  /**
   * First element is the array of edge type names indexed by the type field.
   * The remaining elements describe encoding for other typed fields.
   */
  edge_types: isArray,

  /** Names for each position in a location record. */
  location_fields: optional(isArray),
})

/**
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/heap-snapshot-generator.cc
 */
const isV8HeapSnapshot = object({
  snapshot: object({
    meta: isV8HeapSnapshotMeta,

    node_count: isUnknown,

    edge_count: isUnknown,
  }),

  /**
   * Flat array of nodes.
   *
   * Each consecutive `node_fields` length integers represent a single node
   * record.
   */
  nodes: isNumberArray,

  /**
   * Flat array of edges.
   *
   * Each consecutive `edge_fields` length integers represent a single edge
   * record.
   */
  edges: isNumberArray,

  /** A strings table. Node and edge name fields are indices in this array. */
  strings: isArray,

  /**
   * Flat array of locations.
   *
   * Each consecutive `location_fields` length integers represent a single
   * location record.
   */
  locations: isUnknown,
})

type V8HeapSnapshot = Decoded<typeof isV8HeapSnapshot>

type SnapshotTables = FieldLayout & {
  nodeCount: number
  nodes: readonly number[]
  edges: readonly number[]
  strings: readonly unknown[]

  /** The node type names, indexed by the node type field. */
  nodeTypes: readonly unknown[]
}

export const parseV8HeapSnapshot = (
  snapshot: unknown,
  recordTally: RecordTally,
): HeapSnapshot[] => {
  if (!isV8HeapSnapshot(snapshot)) {
    throw new FormatParseError(
      `nodes and edges must be arrays of numbers and strings and the fields and types in meta must be arrays`,
    )
  }
  const {
    snapshot: { meta },
    nodes,
    edges,
    strings,
  } = snapshot

  const nodeTypes = typeNames(meta.node_types)
  const fieldLayout = computeFieldLayout(meta, nodeTypes)
  if (nodes.length % fieldLayout.nodeFieldCount !== 0) {
    throw new FormatParseError(
      `nodes length is not a multiple of the ${fieldLayout.nodeFieldCount} node fields, got: ${nodes.length}`,
    )
  }
  if (edges.length % fieldLayout.edgeFieldCount !== 0) {
    throw new FormatParseError(
      `edges length is not a multiple of the ${fieldLayout.edgeFieldCount} edge fields, got: ${edges.length}`,
    )
  }
  // DevTools derives the node count from the array rather than reading it, so
  // the parser does too.
  const nodeCount = nodes.length / fieldLayout.nodeFieldCount
  const tables = { ...fieldLayout, nodeCount, nodes, edges, strings, nodeTypes }

  const { nodeAdjacencyGraph, edgeCount } = computeNodeAdjacencyGraph(
    tables,
    recordTally,
  )
  const nodeOrdinalToLocation = computeNodeOrdinalToLocation(
    tables,
    readLocations(snapshot, recordTally),
    nodeAdjacencyGraph,
  )

  return [
    {
      type: `heap-snapshot`,
      nodeCount,
      edgeCount,
      nodeAdjacencyGraph,
      selfSizeOf: nodeOrdinal =>
        nodes[nodeOrdinal * tables.nodeFieldCount + tables.nodeSelfSizeOffset]!,
      nodes: v8SnapshotNodes(tables, nodeOrdinalToLocation),
      retainerEdgeOf: (_, edgeIndex) => retainerEdge(edgeIndex, tables),
      retainerOf: nodeOrdinal => ({
        type: `node`,
        id: nodeOrdinal,
        ...nodeName(nodeOrdinal, tables),
        location: nodeOrdinalToLocation[nodeOrdinal],
      }),
      recordedNameOf: nodeOrdinal => nameString(nodeOrdinal, tables) ?? ``,
      isInternalNode: nodeOrdinal => isInternalNode(nodeOrdinal, tables),
      unresolvedCategoryOf: nodeOrdinal =>
        unresolvedCategoryOf(nodeOrdinal, tables),
    },
  ]
}

/** The names that are the first element of `node_types` or `edge_types`. */
const typeNames = ([names]: readonly unknown[]): readonly unknown[] =>
  isArray(names) ? names : []

/** The field offsets and type indices a {@link V8HeapSnapshot}'s `meta` declares. */
type FieldLayout = {
  nodeTypeOffset: number

  /**
   * Each declared node type's category, by its index in `meta.node_types`,
   * resolved once so categorizing a node costs a lookup rather than a name
   * comparison.
   *
   * An entry is undefined for a declared type name V8 doesn't define.
   */
  nodeTypeToCategory: (HeapSnapshotNodeCategory | undefined)[]

  nodeNameOffset: number
  nodeSelfSizeOffset: number

  /**
   * The node's edges occupy the next `edge_count * edgeFieldCount` slots in the
   * flat `edges` array, immediately following the edges of the previous node.
   */
  nodeEdgeCountOffset: number

  nodeFieldCount: number
  edgeTypeOffset: number
  edgeNameOrIndexOffset: number

  /**
   * The target node this edge points to, expressed as an offset into the flat
   * `nodes` array (i.e. `targetNodeIndex * nodeFieldCount`).
   */
  edgeToNodeOffset: number

  edgeFieldCount: number

  edgeTypeElement: number | undefined
  edgeTypeHidden: number | undefined

  /**
   * Nodes held only by weak edges can be garbage-collected, so these are
   * excluded from retainer path analysis.
   */
  edgeTypeWeak: number | undefined
}

const computeFieldLayout = (
  meta: Decoded<typeof isV8HeapSnapshotMeta>,
  nodeTypes: readonly unknown[],
): FieldLayout => {
  const { node_fields: nodeFields, edge_fields: edgeFields } = meta
  const nodeFieldToIndex = valueToIndex(nodeFields)
  const edgeFieldToIndex = valueToIndex(edgeFields)
  const edgeTypeToIndex = valueToIndex(typeNames(meta.edge_types))

  const nodeOffset = (field: string) =>
    requiredOffset(nodeFieldToIndex, field, `node`)
  const edgeOffset = (field: string) =>
    requiredOffset(edgeFieldToIndex, field, `edge`)

  return {
    nodeTypeOffset: nodeOffset(`type`),
    nodeTypeToCategory: nodeTypes.map(nodeType =>
      V8_NODE_TYPE_TO_CATEGORY.get(nodeType),
    ),
    nodeNameOffset: nodeOffset(`name`),
    nodeSelfSizeOffset: nodeOffset(`self_size`),
    nodeEdgeCountOffset: nodeOffset(`edge_count`),
    nodeFieldCount: nodeFields.length,

    edgeTypeOffset: edgeOffset(`type`),
    edgeNameOrIndexOffset: edgeOffset(`name_or_index`),
    edgeToNodeOffset: edgeOffset(`to_node`),
    edgeFieldCount: edgeFields.length,

    edgeTypeElement: edgeTypeToIndex.get(`element`),
    edgeTypeHidden: edgeTypeToIndex.get(`hidden`),
    edgeTypeWeak: edgeTypeToIndex.get(`weak`),
  }
}

const requiredOffset = (
  fieldToIndex: ReadonlyMap<unknown, number>,
  field: string,
  record: string,
): number => {
  const offset = fieldToIndex.get(field)
  if (offset === undefined) {
    throw new FormatParseError(`meta lacks the ${field} ${record} field`)
  }
  return offset
}

const valueToIndex = (values: readonly unknown[]): Map<unknown, number> =>
  new Map(values.map((value, index) => [value, index]))

/**
 * The category each type V8 declares in `meta.node_types` names.
 *
 * `hidden` maps to `internal` because V8's name for its bookkeeping nodes is
 * its own. The modality's categories name them the same as JavaScriptCore's.
 */
const V8_NODE_TYPE_TO_CATEGORY = new Map<unknown, HeapSnapshotNodeCategory>([
  [`object`, `object`],
  [`array`, `array`],
  [`string`, `string`],
  [`concatenated string`, `concatenated-string`],
  [`sliced string`, `sliced-string`],
  [`closure`, `function`],
  [`code`, `code`],
  [`regexp`, `regexp`],
  [`number`, `number`],
  [`bigint`, `big-number`],
  [`symbol`, `symbol`],
  [`native`, `native`],
  [`object shape`, `object-shape`],
  [`hidden`, `internal`],
  [`synthetic`, `synthetic`],
])

const computeNodeAdjacencyGraph = (
  {
    nodeCount,
    nodes,
    edges,
    strings,
    nodeFieldCount,
    nodeNameOffset,
    nodeEdgeCountOffset,
    edgeFieldCount,
    edgeTypeOffset,
    edgeToNodeOffset,
    edgeTypeWeak,
  }: SnapshotTables,
  recordTally: RecordTally,
): { nodeAdjacencyGraph: NodeAdjacencyGraph; edgeCount: number } => {
  // Discovery order groups edges by their node, so these arrays are the
  // successor CSR lists.
  const totalEdgeCount = edges.length / edgeFieldCount
  let offsetToSuccessorOrdinal = new Int32Array(totalEdgeCount)
  let offsetToSuccessorEdgeIndex = new Int32Array(totalEdgeCount)
  const ordinalToSuccessorCount = new Int32Array(nodeCount)
  let retainingEdgeCount = 0
  let skippedEdgeCount = 0
  let missingNameCount = 0
  let nodeEdgesStartIndex = 0
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    const nodeIndex = nodeOrdinal * nodeFieldCount
    if (nodes[nodeIndex + nodeNameOffset]! >= strings.length) {
      missingNameCount++
    }
    const nodeEdgeCount = nodes[nodeIndex + nodeEdgeCountOffset]!
    const nodeEdgesEndIndex =
      nodeEdgesStartIndex + nodeEdgeCount * edgeFieldCount
    // A negative count would move the start below zero, where the end no longer
    // bounds a later count.
    if (!(nodeEdgeCount >= 0 && nodeEdgesEndIndex <= edges.length)) {
      throw new FormatParseError(
        `a node's edge count must be within the ${totalEdgeCount} edges, got: ${nodeEdgeCount}`,
      )
    }
    for (let edgeOrdinal = 0; edgeOrdinal < nodeEdgeCount; edgeOrdinal++) {
      const edgeIndex = nodeEdgesStartIndex + edgeOrdinal * edgeFieldCount
      const toNode = edges[edgeIndex + edgeToNodeOffset]!
      // A division is cheaper than a modulo where the edges hold doubles.
      const successorOrdinal = toNode / nodeFieldCount
      if (!(
        successorOrdinal >= 0 &&
        successorOrdinal < nodeCount &&
        Number.isSafeInteger(successorOrdinal)
      )) {
        skippedEdgeCount++
        continue
      }
      const edgeType = edges[edgeIndex + edgeTypeOffset]!
      if (edgeType === edgeTypeWeak) {
        continue
      }

      ordinalToSuccessorCount[nodeOrdinal]!++
      offsetToSuccessorOrdinal[retainingEdgeCount] = successorOrdinal
      offsetToSuccessorEdgeIndex[retainingEdgeCount] = edgeIndex
      retainingEdgeCount++
    }
    nodeEdgesStartIndex = nodeEdgesEndIndex
  }
  if (nodeEdgesStartIndex !== edges.length) {
    throw new FormatParseError(
      `the nodes' edge counts sum to ${nodeEdgesStartIndex / edgeFieldCount} edges, got: ${totalEdgeCount}`,
    )
  }
  recordTally.skipped(`edge`, `pointing at no node`, skippedEdgeCount)
  recordTally.skipped(
    `node name`,
    `referencing a missing string`,
    missingNameCount,
  )
  if (retainingEdgeCount < totalEdgeCount) {
    // Weak edges left unused entries at the end, so copy to an exact-size
    // array to free them.
    offsetToSuccessorOrdinal = offsetToSuccessorOrdinal.slice(
      0,
      retainingEdgeCount,
    )
    offsetToSuccessorEdgeIndex = offsetToSuccessorEdgeIndex.slice(
      0,
      retainingEdgeCount,
    )
  }

  return {
    nodeAdjacencyGraph: nodeAdjacencyGraphFromSuccessors(
      ordinalToSuccessorCount,
      offsetToSuccessorOrdinal,
      offsetToSuccessorEdgeIndex,
    ),
    // Weak edges retain nothing, so the graph leaves them out, but they are
    // edges of the snapshot all the same.
    edgeCount: totalEdgeCount - skippedEdgeCount,
  }
}

/** The location records, each at a multiple of the field count. */
type Locations = {
  records: readonly number[]
  fieldCount: number

  /**
   * Which node this location entry describes, as an offset into the flat
   * `nodes` array.
   */
  objectIndexOffset: number

  /**
   * The script containing the start of the node's function: the node itself
   * for a function, its generator function for a generator object, and its
   * constructor for any other object. V8 records no location for a node
   * without one of these. Of the origins that write the format, only V8
   * writes location entries.
   */
  scriptIdOffset: number

  /** 0-based line number within the script of the node's function start. */
  lineOffset: number

  /** 0-based column number within the script of the node's function start. */
  columnOffset: number
}

/** The locations, or undefined where none are readable. */
const readLocations = (
  { locations, snapshot: { meta } }: V8HeapSnapshot,
  recordTally: RecordTally,
): Locations | undefined => {
  if (locations === undefined) {
    return undefined
  }
  if (!isNumberArray(locations)) {
    recordTally.skipped(`location list`, `that is not an array of numbers`)
    return undefined
  }
  if (locations.length === 0) {
    return undefined
  }

  const fields = meta.location_fields ?? []
  const fieldToIndex = valueToIndex(fields)
  const objectIndexOffset = fieldToIndex.get(`object_index`)
  const scriptIdOffset = fieldToIndex.get(`script_id`)
  const lineOffset = fieldToIndex.get(`line`)
  const columnOffset = fieldToIndex.get(`column`)
  if (
    objectIndexOffset === undefined ||
    scriptIdOffset === undefined ||
    lineOffset === undefined ||
    columnOffset === undefined
  ) {
    recordTally.skipped(`location list`, `without location fields`)
    return undefined
  }
  return {
    records: locations,
    fieldCount: fields.length,
    objectIndexOffset,
    scriptIdOffset,
    lineOffset,
    columnOffset,
  }
}

const computeNodeOrdinalToLocation = (
  tables: SnapshotTables,
  locations: Locations | undefined,
  nodeAdjacencyGraph: NodeAdjacencyGraph,
): SourceLocation[] => {
  const nodeOrdinalToLocation = new Array<SourceLocation>(tables.nodeCount)
  if (!locations) {
    return nodeOrdinalToLocation
  }
  const {
    records,
    fieldCount,
    objectIndexOffset,
    scriptIdOffset,
    lineOffset,
    columnOffset,
  } = locations

  // This must be fully resolved before assigning node locations because it's
  // possible a file location is reachable from one node, but not another, even
  // though they share the same script ID.
  const scriptIdToFileReference = computeScriptIdToFileReference(
    tables,
    locations,
    nodeAdjacencyGraph,
  )

  for (
    let locationIndex = 0;
    locationIndex < records.length;
    locationIndex += fieldCount
  ) {
    const scriptId = records[locationIndex + scriptIdOffset]!
    const fileReference = scriptIdToFileReference.get(scriptId)
    if (!fileReference) {
      continue
    }

    const nodeIndex = records[locationIndex + objectIndexOffset]!
    const line = records[locationIndex + lineOffset]!
    const column = records[locationIndex + columnOffset]!
    nodeOrdinalToLocation[nodeIndex / tables.nodeFieldCount] =
      sourceReferenceToSourceLocation(fileReference, {
        line: line + 1,
        column: column + 1,
      })
  }

  return nodeOrdinalToLocation
}

/**
 * Resolves each script ID to the script's file location by following one of
 * its closures' "shared" (`SharedFunctionInfo`), then "script" (`Script`),
 * then "name" (`URL`) edges.
 */
const computeScriptIdToFileReference = (
  {
    nodes,
    edges,
    strings,
    nodeTypes,
    nodeFieldCount,
    nodeTypeOffset,
    nodeNameOffset,
    edgeNameOrIndexOffset,
    edgeToNodeOffset,
  }: SnapshotTables,
  { records, fieldCount, scriptIdOffset, objectIndexOffset }: Locations,
  {
    ordinalToSuccessorStartOffset,
    offsetToSuccessorEdgeIndex,
  }: NodeAdjacencyGraph,
): Map<number, FileReference> => {
  const namedEdgeToNodeIndex = (
    nodeIndex: number,
    targetEdgeName: string,
  ): number | undefined => {
    const nodeOrdinal = nodeIndex / nodeFieldCount
    const successorStartOffset = ordinalToSuccessorStartOffset[nodeOrdinal]!
    const successorEndOffset = ordinalToSuccessorStartOffset[nodeOrdinal + 1]!
    for (
      let successorOffset = successorStartOffset;
      successorOffset < successorEndOffset;
      successorOffset++
    ) {
      const edgeIndex = offsetToSuccessorEdgeIndex[successorOffset]!
      const edgeName = strings[edges[edgeIndex + edgeNameOrIndexOffset]!]
      if (edgeName === targetEdgeName) {
        return edges[edgeIndex + edgeToNodeOffset]!
      }
    }
    return undefined
  }

  const scriptIdToFileReference = new Map<number, FileReference>()
  for (
    let locationIndex = 0;
    locationIndex < records.length;
    locationIndex += fieldCount
  ) {
    const scriptId = records[locationIndex + scriptIdOffset]!
    if (scriptIdToFileReference.has(scriptId)) {
      continue
    }

    const nodeIndex = records[locationIndex + objectIndexOffset]!
    const nodeType = nodes[nodeIndex + nodeTypeOffset]
    if (nodeType === undefined || nodeTypes[nodeType] !== `closure`) {
      continue
    }

    const sharedNodeIndex = namedEdgeToNodeIndex(nodeIndex, `shared`)
    if (sharedNodeIndex === undefined) {
      continue
    }
    const scriptNodeIndex = namedEdgeToNodeIndex(sharedNodeIndex, `script`)
    if (scriptNodeIndex === undefined) {
      continue
    }
    const locationNodeIndex = namedEdgeToNodeIndex(scriptNodeIndex, `name`)
    if (locationNodeIndex === undefined) {
      continue
    }
    const location = strings[nodes[locationNodeIndex + nodeNameOffset]!]
    const fileReference = isString(location)
      ? makeFileReference(location)
      : undefined
    if (fileReference) {
      scriptIdToFileReference.set(scriptId, fileReference)
    }
  }

  return scriptIdToFileReference
}

function* v8SnapshotNodes(
  tables: SnapshotTables,
  nodeOrdinalToLocation: SourceLocation[],
): Iterable<HeapSnapshotNode> {
  const { nodeCount } = tables
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    switch (declaredTypeOf(nodeOrdinal, tables)) {
      case `object`:
      case `native`: {
        const { name, nameLocation } = nodeName(nodeOrdinal, tables)
        yield {
          type: `constructor`,
          name,
          location: nodeOrdinalToLocation[nodeOrdinal],
          nameLocation,
        }
        break
      }
      case `closure`:
        yield {
          type: `function`,
          name: nodeName(nodeOrdinal, tables).name,
          location: nodeOrdinalToLocation[nodeOrdinal],
        }
        break
      case `string`:
      case `sliced string`:
      case `concatenated string`: {
        const value = nameString(nodeOrdinal, tables) ?? ``
        const name = formatStringValue(value)
        yield {
          type: `string`,
          name,
          fullValue: value === name ? undefined : value,
        }
        break
      }
      default:
        yield {}
    }
  }
}

const unresolvedCategoryOf = (
  nodeOrdinal: number,
  tables: SnapshotTables,
): UnresolvedHeapSnapshotNodeCategory => {
  const category = tables.nodeTypeToCategory[nodeTypeOf(nodeOrdinal, tables)]
  // Keep a declared type name that isn't V8's own for an origin to map.
  const declaredType = declaredTypeOf(nodeOrdinal, tables)
  return category === undefined && isString(declaredType)
    ? { category, declaredType }
    : { category }
}

const declaredTypeOf = (nodeOrdinal: number, tables: SnapshotTables): unknown =>
  tables.nodeTypes[nodeTypeOf(nodeOrdinal, tables)]

const nodeTypeOf = (
  nodeOrdinal: number,
  { nodes, nodeFieldCount, nodeTypeOffset }: SnapshotTables,
): number => nodes[nodeOrdinal * nodeFieldCount + nodeTypeOffset]!

const retainerEdge = (
  edgeIndex: number,
  tables: SnapshotTables,
): RetainerEdge => {
  const { edges, strings } = tables
  const edgeType = edges[edgeIndex + tables.edgeTypeOffset]!
  const edgeNameOrIndex = edges[edgeIndex + tables.edgeNameOrIndexOffset]!
  if (edgeType === tables.edgeTypeElement) {
    // Julia's snapshot writer stores the index as a `size_t` and writes `-1`,
    // read back as 2^64, for a slot outside the array's element data:
    // https://github.com/JuliaLang/julia/issues/63443
    return {
      type: `element`,
      index: Number.isSafeInteger(edgeNameOrIndex)
        ? edgeNameOrIndex
        : undefined,
    }
  }

  // A hidden edge's field holds an index, like an element's, rather than the
  // index of a string. The index has no meaning a reader could use.
  if (edgeType === tables.edgeTypeHidden) {
    return { type: `unlabeled` }
  }

  const name = strings[edgeNameOrIndex]
  if (!isString(name) || !name) {
    return { type: `unlabeled` }
  }
  // An edge name can be a file URL.
  const nameLocation = absoluteFileReference(name)
  return nameLocation
    ? { type: `property`, name, nameLocation }
    : { type: `property`, name }
}

/**
 * Returns the node's display name, independent of options, and the file
 * reference the name parses as.
 *
 * A node name can be a file URL (e.g. a module namespace object), which
 * formatting shows relative to the base URL. A string's value or a closure's
 * name is never a location, even when it is URL-shaped. Only an absolute
 * reference counts, because a bare constructor name (`Object`,
 * `system / Context`) parses as a relative path and would pass off a node with
 * no location as located to categorization.
 */
const nodeName = (
  nodeOrdinal: number,
  tables: SnapshotTables,
): { name: string; nameLocation?: FileReference } => {
  const value = nameString(nodeOrdinal, tables)
  const declaredType = declaredTypeOf(nodeOrdinal, tables)
  switch (declaredType) {
    case `string`:
    case `sliced string`:
    case `concatenated string`:
      return { name: formatStringValue(value ?? ``) }
    case `closure`:
      return { name: value ?? `(anonymous)` }
    default: {
      const name =
        value ?? (isString(declaredType) ? declaredType : `(unknown)`)
      return {
        name,
        nameLocation: CPP_QUALIFIED_NAME.test(name)
          ? undefined
          : absoluteFileReference(name),
      }
    }
  }
}

/** The string a node's name field indexes, unless it is missing or empty. */
const nameString = (
  nodeOrdinal: number,
  { nodes, strings, nodeFieldCount, nodeNameOffset }: SnapshotTables,
): string | undefined => {
  const value = strings[nodes[nodeOrdinal * nodeFieldCount + nodeNameOffset]!]
  return isString(value) && value ? value : undefined
}

/**
 * A C++ class name such as `modulemap::Entry`, which also parses as a URL with
 * the scheme `modulemap:`.
 */
const CPP_QUALIFIED_NAME = /^[^/]*::/u

const isInternalNode = (
  nodeOrdinal: number,
  tables: SnapshotTables,
): boolean => {
  const declaredType = declaredTypeOf(nodeOrdinal, tables)
  return declaredType === `hidden` || declaredType === `synthetic`
}
