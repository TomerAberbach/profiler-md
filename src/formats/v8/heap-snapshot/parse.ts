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
import type {
  HeapSnapshot,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
  RetainerEdge,
  UnresolvedHeapSnapshotNodeCategory,
} from '../../../modalities/heap-snapshot/type.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'

/** Describes the structure/encoding of the flat arrays. */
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

    /** Number of nodes encoded in `nodes`. */
    node_count: isUnknown,

    /** Number of edges encoded in `edges`. */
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

type SnapshotTables = {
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
  const tables = { nodeCount, nodes, edges, strings, nodeTypes }

  const { nodeAdjacencyGraph, edgeCount } = computeNodeAdjacencyGraph(
    tables,
    fieldLayout,
    recordTally,
  )
  const nodeOrdinalToLocation = computeNodeOrdinalToLocation(
    tables,
    readLocations(snapshot, recordTally),
    nodeAdjacencyGraph,
    fieldLayout,
  )

  return [
    {
      type: `heap-snapshot`,
      nodeCount,
      edgeCount,
      nodeAdjacencyGraph,
      selfSizeOf: nodeOrdinal =>
        nodes[
          nodeOrdinal * fieldLayout.nodeFieldCount +
            fieldLayout.nodeSelfSizeOffset
        ]!,
      nodes: v8SnapshotNodes(tables, fieldLayout, nodeOrdinalToLocation),
      retainerEdgeOf: (_, edgeIndex) =>
        retainerEdge(edgeIndex, tables, fieldLayout),
      retainerOf: nodeOrdinal => ({
        id: nodeOrdinal,
        ...nodeName(nodeOrdinal, tables, fieldLayout),
        location: nodeOrdinalToLocation[nodeOrdinal],
      }),
      isInternalNode: nodeOrdinal =>
        isInternalNode(nodeOrdinal, tables, fieldLayout),
      unresolvedCategoryOf: nodeOrdinal =>
        unresolvedCategoryOf(nodeOrdinal, tables, fieldLayout),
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

  /** V8 internal node not visible in JS (e.g. hidden class, map). */
  nodeTypeHidden: number | undefined

  nodeTypeString: number | undefined
  nodeTypeObject: number | undefined
  nodeTypeClosure: number | undefined

  /** Node allocated by native (C++) code, e.g. a DOM node. */
  nodeTypeNative: number | undefined

  /**
   * Synthetic root node that V8 uses as a GC entry-point super-node.
   *
   * Not a real heap node.
   */
  nodeTypeSynthetic: number | undefined

  /** String formed by concatenating two other strings (lazy, not yet flattened). */
  nodeTypeConcatenatedString: number | undefined

  /** String formed by slicing another string (lazy, shares backing store). */
  nodeTypeSlicedString: number | undefined
}

const computeFieldLayout = (
  meta: Decoded<typeof isV8HeapSnapshotMeta>,
  nodeTypes: readonly unknown[],
): FieldLayout => {
  const { node_fields: nodeFields, edge_fields: edgeFields } = meta
  const nodeFieldToIndex = valueToIndex(nodeFields)
  const nodeTypeToIndex = valueToIndex(nodeTypes)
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

    nodeTypeHidden: nodeTypeToIndex.get(`hidden`),
    nodeTypeString: nodeTypeToIndex.get(`string`),
    nodeTypeObject: nodeTypeToIndex.get(`object`),
    nodeTypeClosure: nodeTypeToIndex.get(`closure`),
    nodeTypeNative: nodeTypeToIndex.get(`native`),
    nodeTypeSynthetic: nodeTypeToIndex.get(`synthetic`),
    nodeTypeConcatenatedString: nodeTypeToIndex.get(`concatenated string`),
    nodeTypeSlicedString: nodeTypeToIndex.get(`sliced string`),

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
  { nodeCount, nodes, edges }: SnapshotTables,
  fieldLayout: FieldLayout,
  recordTally: RecordTally,
): { nodeAdjacencyGraph: NodeAdjacencyGraph; edgeCount: number } => {
  const { nodeFieldCount, nodeEdgeCountOffset, edgeFieldCount } = fieldLayout
  const { edgeTypeOffset, edgeToNodeOffset, edgeTypeWeak } = fieldLayout

  // Discovery order groups edges by their node, so these arrays are the
  // successor CSR lists.
  const totalEdgeCount = edges.length / edgeFieldCount
  let offsetToSuccessorOrdinal = new Int32Array(totalEdgeCount)
  let offsetToSuccessorEdgeIndex = new Int32Array(totalEdgeCount)
  const ordinalToSuccessorCount = new Int32Array(nodeCount)
  let retainingEdgeCount = 0
  let skippedEdgeCount = 0
  let nodeEdgesStartIndex = 0
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    const nodeIndex = nodeOrdinal * nodeFieldCount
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
  fieldLayout: FieldLayout,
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
  const scriptIdToFileLocation = computeScriptIdToFileLocation(
    tables,
    locations,
    nodeAdjacencyGraph,
    fieldLayout,
  )

  const fileLocationToRef = new Map<string, FileReference | null>()
  for (
    let locationIndex = 0;
    locationIndex < records.length;
    locationIndex += fieldCount
  ) {
    const scriptId = records[locationIndex + scriptIdOffset]!
    const fileLocation = scriptIdToFileLocation.get(scriptId)
    if (!fileLocation) {
      continue
    }

    let fileReference = fileLocationToRef.get(fileLocation)
    if (fileReference === undefined) {
      fileReference = makeFileReference(fileLocation)
      fileLocationToRef.set(fileLocation, fileReference ?? null)
    }
    if (!fileReference) {
      continue
    }

    const nodeIndex = records[locationIndex + objectIndexOffset]!
    const line = records[locationIndex + lineOffset]!
    const column = records[locationIndex + columnOffset]!
    nodeOrdinalToLocation[nodeIndex / fieldLayout.nodeFieldCount] =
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
const computeScriptIdToFileLocation = (
  { nodes, edges, strings }: SnapshotTables,
  { records, fieldCount, scriptIdOffset, objectIndexOffset }: Locations,
  {
    ordinalToSuccessorStartOffset,
    offsetToSuccessorEdgeIndex,
  }: NodeAdjacencyGraph,
  {
    nodeFieldCount,
    nodeTypeOffset,
    nodeNameOffset,
    nodeTypeClosure,
    edgeNameOrIndexOffset,
    edgeToNodeOffset,
  }: FieldLayout,
): Map<number, string> => {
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

  const scriptIdToFileLocation = new Map<number, string>()
  for (
    let locationIndex = 0;
    locationIndex < records.length;
    locationIndex += fieldCount
  ) {
    const scriptId = records[locationIndex + scriptIdOffset]!
    if (scriptIdToFileLocation.has(scriptId)) {
      continue
    }

    const nodeIndex = records[locationIndex + objectIndexOffset]!
    const nodeType = nodes[nodeIndex + nodeTypeOffset]
    if (nodeType !== nodeTypeClosure) {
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
    if (!isString(location) || !location) {
      continue
    }

    scriptIdToFileLocation.set(scriptId, location)
  }

  return scriptIdToFileLocation
}

function* v8SnapshotNodes(
  tables: SnapshotTables,
  fieldLayout: FieldLayout,
  nodeOrdinalToLocation: SourceLocation[],
): Iterable<HeapSnapshotNode> {
  const { nodeCount, nodes } = tables
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
    const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
    const { category, declaredType } = unresolvedCategoryOf(
      nodeOrdinal,
      tables,
      fieldLayout,
    )

    switch (nodeType) {
      case fieldLayout.nodeTypeObject:
      case fieldLayout.nodeTypeNative: {
        const { name, nameLocation } = nodeName(
          nodeOrdinal,
          tables,
          fieldLayout,
        )
        yield {
          category,
          declaredType,
          type: `constructor`,
          name,
          location: nodeOrdinalToLocation[nodeOrdinal],
          nameLocation,
        }
        break
      }
      case fieldLayout.nodeTypeClosure:
        yield {
          category,
          declaredType,
          type: `function`,
          name: nodeName(nodeOrdinal, tables, fieldLayout).name,
          location: nodeOrdinalToLocation[nodeOrdinal],
        }
        break
      case fieldLayout.nodeTypeString:
      case fieldLayout.nodeTypeSlicedString:
      case fieldLayout.nodeTypeConcatenatedString: {
        const value = nameString(nodeIndex, tables, fieldLayout) ?? ``
        const name = formatString(value)
        yield {
          category,
          declaredType,
          type: `string`,
          name,
          fullValue: value === name ? undefined : value,
          isPrefix: value.length === V8_STRING_LIMIT,
          // V8 names every concatenated or sliced string alike, whatever its
          // value, see
          // https://github.com/v8/v8/blob/main/src/profiler/heap-snapshot-generator.cc.
          isPlaceholder: nodeType !== fieldLayout.nodeTypeString,
        }
        break
      }
      default:
        yield { category, declaredType }
    }
  }
}

const unresolvedCategoryOf = (
  nodeOrdinal: number,
  { nodes, nodeTypes }: SnapshotTables,
  fieldLayout: FieldLayout,
): UnresolvedHeapSnapshotNodeCategory => {
  const nodeType =
    nodes[
      nodeOrdinal * fieldLayout.nodeFieldCount + fieldLayout.nodeTypeOffset
    ]!
  const category = fieldLayout.nodeTypeToCategory[nodeType]
  // Keep a declared type name that isn't V8's own for an origin to map (see
  // `HeapSnapshotNode.declaredType`).
  const declaredType = nodeTypes[nodeType]
  return category === undefined && isString(declaredType)
    ? { category, declaredType }
    : { category }
}

const retainerEdge = (
  edgeIndex: number,
  { edges, strings }: SnapshotTables,
  fieldLayout: FieldLayout,
): RetainerEdge => {
  const edgeType = edges[edgeIndex + fieldLayout.edgeTypeOffset]!
  const edgeNameOrIndex = edges[edgeIndex + fieldLayout.edgeNameOrIndexOffset]!
  if (edgeType === fieldLayout.edgeTypeElement) {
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
  if (edgeType === fieldLayout.edgeTypeHidden) {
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
  fieldLayout: FieldLayout,
): { name: string; nameLocation?: FileReference } => {
  const { nodes, nodeTypes } = tables
  const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
  const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
  const value = nameString(nodeIndex, tables, fieldLayout)
  switch (nodeType) {
    case fieldLayout.nodeTypeString:
    case fieldLayout.nodeTypeSlicedString:
    case fieldLayout.nodeTypeConcatenatedString:
      return { name: formatString(value ?? ``) }
    case fieldLayout.nodeTypeClosure:
      return { name: value ?? `(anonymous)` }
    default: {
      const typeName = nodeTypes[nodeType]
      const name = value ?? (isString(typeName) ? typeName : `(unknown)`)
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
  nodeIndex: number,
  { nodes, strings }: SnapshotTables,
  { nodeNameOffset }: FieldLayout,
): string | undefined => {
  const value = strings[nodes[nodeIndex + nodeNameOffset]!]
  return isString(value) && value ? value : undefined
}

/**
 * A C++ class name such as `modulemap::Entry`, which also parses as a URL with
 * the scheme `modulemap:`.
 */
const CPP_QUALIFIED_NAME = /^[^/]*::/u

const formatString = (string: string): string => {
  if (string.length > MAX_STRING_LENGTH) {
    string = `${string.slice(0, MAX_STRING_LENGTH - 1).replace(TRAILING_HIGH_SURROGATE, ``)}…`
  }
  return string.replaceAll(`\n`, String.raw`\n`)
}

const MAX_STRING_LENGTH = 50

/**
 * The length V8 cuts a string's value to by default, see
 * `heap_snapshot_string_limit` in
 * https://github.com/v8/v8/blob/main/src/flags/flag-definitions.h.
 */
const V8_STRING_LIMIT = 1024

/** The half left of a surrogate pair that a cut falls within. */
const TRAILING_HIGH_SURROGATE = /[\uD800-\uDBFF]$/u

const isInternalNode = (
  nodeOrdinal: number,
  { nodes }: SnapshotTables,
  fieldLayout: FieldLayout,
): boolean => {
  const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
  const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
  return (
    nodeType === fieldLayout.nodeTypeHidden ||
    nodeType === fieldLayout.nodeTypeSynthetic
  )
}
