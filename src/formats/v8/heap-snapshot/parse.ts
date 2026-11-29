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

/**
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/heap-snapshot-generator.cc
 */
export type V8HeapSnapshot = {
  snapshot: {
    /** Describes the structure/encoding of the flat arrays. */
    meta: V8HeapSnapshotMeta

    /** Number of nodes encoded in {@link V8HeapSnapshot.nodes}. */
    node_count: number

    /** Number of edges encoded in {@link V8HeapSnapshot.edges}. */
    edge_count: number
  }

  /**
   * Flat array of nodes.
   *
   * Each consecutive {@link V8HeapSnapshotMeta.node_fields} length integers represent
   * a single node record.
   */
  nodes: number[]

  /**
   * Flat array of edges.
   *
   * Each consecutive {@link V8HeapSnapshotMeta.edge_fields} length integers represent
   * a single edge record.
   */
  edges: number[]

  /** A strings table. Node and edge name fields are indices in this array. */
  strings: string[]

  /**
   * Flat array of locations.
   *
   * Each consecutive {@link V8HeapSnapshotMeta.location_fields} length integers
   * represent a single location record.
   */
  locations: number[]
}

type V8HeapSnapshotMeta = {
  /**
   * Names for each field in a node record.
   *
   * @see {@link V8HeapSnapshot.nodes}
   */
  node_fields: string[]

  /**
   * First element is the array of node type names indexed by the type field.
   * The remaining elements describe encoding for other typed fields.
   */
  node_types: [string[], ...string[]]

  /**
   * Names for each position in an edge record.
   *
   * @see {@link V8HeapSnapshot.edges}
   */
  edge_fields: string[]

  /**
   * First element is the array of edge type names indexed by the type field.
   * The remaining elements describe encoding for other typed fields.
   */
  edge_types: [string[], ...string[]]

  /**
   * Names for each position in a location record.
   *
   * @see {@link V8HeapSnapshot.locations}
   */
  location_fields: string[]
}

export const parseV8HeapSnapshot = (
  snapshot: V8HeapSnapshot,
  recordTally: RecordTally,
): HeapSnapshot[] => {
  const {
    snapshot: { meta },
    nodes,
    edges,
  } = snapshot
  // An object's `length` is whatever the input states, so looping over one reads
  // past what the input contains.
  for (const [name, array] of Object.entries({ nodes, edges })) {
    if (!Array.isArray(array)) {
      throw new FormatParseError(`${name} must be an array`)
    }
  }

  const fieldLayout = computeFieldLayout(meta)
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
  // the parser does too. The parsed JSON is the parser's own.
  const nodeCount = nodes.length / fieldLayout.nodeFieldCount
  snapshot.snapshot.node_count = nodeCount

  const { nodeAdjacencyGraph, edgeCount } = computeNodeAdjacencyGraph(
    snapshot,
    fieldLayout,
    recordTally,
  )
  snapshot.locations = readableLocations(snapshot, fieldLayout, recordTally)
  const nodeOrdinalToLocation = computeNodeOrdinalToLocation(
    snapshot,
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
      nodes: v8SnapshotNodes(snapshot, fieldLayout, nodeOrdinalToLocation),
      retainerEdgeOf: (_, edgeIndex) =>
        retainerEdge(edgeIndex, snapshot, fieldLayout),
      retainerOf: nodeOrdinal => ({
        id: nodeOrdinal,
        ...nodeName(nodeOrdinal, snapshot, fieldLayout),
        location: nodeOrdinalToLocation[nodeOrdinal],
      }),
      isInternalNode: nodeOrdinal =>
        isInternalNode(nodeOrdinal, snapshot, fieldLayout),
      unresolvedCategoryOf: nodeOrdinal =>
        unresolvedCategoryOf(nodeOrdinal, snapshot, fieldLayout),
    },
  ]
}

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

  /**
   * Which node this location entry describes, as an offset into the flat
   * `nodes` array.
   */
  locationObjectIndexOffset: number

  /**
   * The script containing the start of the node's function: the node itself
   * for a function, its generator function for a generator object, and its
   * constructor for any other object. V8 records no location for a node
   * without one of these. Of the origins that write the format, only V8
   * writes location entries.
   */
  locationScriptIdOffset: number

  /** 0-based line number within the script of the node's function start. */
  locationLineOffset: number

  /** 0-based column number within the script of the node's function start. */
  locationColumnOffset: number

  locationFieldCount: number
  edgeTypeElement: number
  edgeTypeHidden: number

  /**
   * Nodes held only by weak edges can be garbage-collected, so these are
   * excluded from retainer path analysis.
   */
  edgeTypeWeak: number

  /** V8 internal node not visible in JS (e.g. hidden class, map). */
  nodeTypeHidden: number

  nodeTypeString: number
  nodeTypeObject: number
  nodeTypeClosure: number

  /** Node allocated by native (C++) code, e.g. a DOM node. */
  nodeTypeNative: number

  /**
   * Synthetic root node that V8 uses as a GC entry-point super-node.
   *
   * Not a real heap node.
   */
  nodeTypeSynthetic: number

  /** String formed by concatenating two other strings (lazy, not yet flattened). */
  nodeTypeConcatenatedString: number

  /** String formed by slicing another string (lazy, shares backing store). */
  nodeTypeSlicedString: number
}

const computeFieldLayout = (meta: V8HeapSnapshotMeta): FieldLayout => {
  const {
    node_fields: nodeFields,
    node_types: [nodeTypes],
    edge_fields: edgeFields,
    edge_types: [edgeTypes],
    location_fields: locationFields,
  } = meta

  const nodeFieldToIndex = valueToIndex(nodeFields)
  const nodeTypeToIndex = valueToIndex(nodeTypes)
  const edgeFieldToIndex = valueToIndex(edgeFields)
  const locationFieldToIndex = valueToIndex(locationFields)
  const edgeTypeToIndex = valueToIndex(edgeTypes)

  const nodeSelfSizeOffset = nodeFieldToIndex.get(`self_size`)
  // Formatting sums the self sizes, and crashes on a missing one.
  if (nodeSelfSizeOffset === undefined) {
    throw new FormatParseError(`meta lacks the self_size node field`)
  }

  return {
    nodeTypeOffset: nodeFieldToIndex.get(`type`)!,
    nodeTypeToCategory: nodeTypes.map(nodeType =>
      V8_NODE_TYPE_TO_CATEGORY.get(nodeType),
    ),
    nodeNameOffset: nodeFieldToIndex.get(`name`)!,
    nodeSelfSizeOffset,
    nodeEdgeCountOffset: nodeFieldToIndex.get(`edge_count`)!,
    nodeFieldCount: nodeFields.length,

    edgeTypeOffset: edgeFieldToIndex.get(`type`)!,
    edgeNameOrIndexOffset: edgeFieldToIndex.get(`name_or_index`)!,
    edgeToNodeOffset: edgeFieldToIndex.get(`to_node`)!,
    edgeFieldCount: edgeFields.length,

    locationObjectIndexOffset: locationFieldToIndex.get(`object_index`)!,
    locationScriptIdOffset: locationFieldToIndex.get(`script_id`)!,
    locationLineOffset: locationFieldToIndex.get(`line`)!,
    locationColumnOffset: locationFieldToIndex.get(`column`)!,
    locationFieldCount: locationFields.length,

    nodeTypeHidden: nodeTypeToIndex.get(`hidden`)!,
    nodeTypeString: nodeTypeToIndex.get(`string`)!,
    nodeTypeObject: nodeTypeToIndex.get(`object`)!,
    nodeTypeClosure: nodeTypeToIndex.get(`closure`)!,
    nodeTypeNative: nodeTypeToIndex.get(`native`)!,
    nodeTypeSynthetic: nodeTypeToIndex.get(`synthetic`)!,
    nodeTypeConcatenatedString: nodeTypeToIndex.get(`concatenated string`)!,
    nodeTypeSlicedString: nodeTypeToIndex.get(`sliced string`)!,

    edgeTypeElement: edgeTypeToIndex.get(`element`)!,
    edgeTypeHidden: edgeTypeToIndex.get(`hidden`)!,
    edgeTypeWeak: edgeTypeToIndex.get(`weak`)!,
  }
}

const valueToIndex = <T>(values: T[]): Map<T, number> =>
  new Map(values.map((value, index) => [value, index]))

/**
 * The category each type V8 declares in `meta.node_types` names.
 *
 * `hidden` maps to `internal` because V8's name for its bookkeeping nodes is
 * its own. The modality's categories name them the same as JavaScriptCore's.
 */
const V8_NODE_TYPE_TO_CATEGORY = new Map<string, HeapSnapshotNodeCategory>([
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
  { snapshot: { node_count: nodeCount }, nodes, edges }: V8HeapSnapshot,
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

/** The locations, or none where looping over them would not end. */
const readableLocations = (
  { locations }: V8HeapSnapshot,
  { locationFieldCount }: FieldLayout,
  recordTally: RecordTally,
): number[] => {
  if (!Array.isArray(locations)) {
    recordTally.skipped(`location list`, `that is not an array`)
    return []
  }
  if (locationFieldCount === 0 && locations.length > 0) {
    recordTally.skipped(`location list`, `without location fields`)
    return []
  }
  return locations
}

const computeNodeOrdinalToLocation = (
  snapshot: V8HeapSnapshot,
  nodeAdjacencyGraph: NodeAdjacencyGraph,
  fieldLayout: FieldLayout,
): SourceLocation[] => {
  const {
    snapshot: { node_count: nodeCount },
    locations,
  } = snapshot
  const {
    nodeFieldCount,
    locationFieldCount,
    locationScriptIdOffset,
    locationObjectIndexOffset,
    locationLineOffset,
    locationColumnOffset,
  } = fieldLayout

  // This must be fully resolved before assigning node locations because it's
  // possible a file location is reachable from one node, but not another, even
  // though they share the same script ID.
  const scriptIdToFileLocation = computeScriptIdToFileLocation(
    snapshot,
    nodeAdjacencyGraph,
    fieldLayout,
  )

  const nodeOrdinalToLocation = new Array<SourceLocation>(nodeCount)
  const fileLocationToRef = new Map<string, FileReference | null>()
  for (
    let locationIndex = 0;
    locationIndex < locations.length;
    locationIndex += locationFieldCount
  ) {
    const scriptId = locations[locationIndex + locationScriptIdOffset]!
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

    const nodeIndex = locations[locationIndex + locationObjectIndexOffset]!
    const line = locations[locationIndex + locationLineOffset]!
    const column = locations[locationIndex + locationColumnOffset]!
    nodeOrdinalToLocation[nodeIndex / nodeFieldCount] =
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
  { nodes, edges, strings, locations }: V8HeapSnapshot,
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
    locationFieldCount,
    locationScriptIdOffset,
    locationObjectIndexOffset,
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
      const edgeName = strings[edges[edgeIndex + edgeNameOrIndexOffset]!]!
      if (edgeName === targetEdgeName) {
        return edges[edgeIndex + edgeToNodeOffset]!
      }
    }
    return undefined
  }

  const scriptIdToFileLocation = new Map<number, string>()
  for (
    let locationIndex = 0;
    locationIndex < locations.length;
    locationIndex += locationFieldCount
  ) {
    const scriptId = locations[locationIndex + locationScriptIdOffset]!
    if (scriptIdToFileLocation.has(scriptId)) {
      continue
    }

    const nodeIndex = locations[locationIndex + locationObjectIndexOffset]!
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
    if (!location) {
      continue
    }

    scriptIdToFileLocation.set(scriptId, location)
  }

  return scriptIdToFileLocation
}

function* v8SnapshotNodes(
  snapshot: V8HeapSnapshot,
  fieldLayout: FieldLayout,
  nodeOrdinalToLocation: SourceLocation[],
): Iterable<HeapSnapshotNode> {
  const {
    snapshot: { node_count: nodeCount },
    nodes,
  } = snapshot
  for (let nodeOrdinal = 0; nodeOrdinal < nodeCount; nodeOrdinal++) {
    const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
    const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
    const { category, declaredType } = unresolvedCategoryOf(
      nodeOrdinal,
      snapshot,
      fieldLayout,
    )

    switch (nodeType) {
      case fieldLayout.nodeTypeObject:
      case fieldLayout.nodeTypeNative: {
        const { name, nameLocation } = nodeName(
          nodeOrdinal,
          snapshot,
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
          name: nodeName(nodeOrdinal, snapshot, fieldLayout).name,
          location: nodeOrdinalToLocation[nodeOrdinal],
        }
        break
      case fieldLayout.nodeTypeString:
      case fieldLayout.nodeTypeSlicedString:
      case fieldLayout.nodeTypeConcatenatedString: {
        const value =
          snapshot.strings[
            snapshot.nodes[
              nodeOrdinal * fieldLayout.nodeFieldCount +
                fieldLayout.nodeNameOffset
            ]!
          ]!
        yield {
          category,
          declaredType,
          type: `string`,
          name: formatString(value),
          fullValue: value.length > MAX_STRING_LENGTH ? value : undefined,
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
  {
    nodes,
    snapshot: {
      meta: {
        node_types: [nodeTypes],
      },
    },
  }: V8HeapSnapshot,
  fieldLayout: FieldLayout,
): UnresolvedHeapSnapshotNodeCategory => {
  const nodeType =
    nodes[
      nodeOrdinal * fieldLayout.nodeFieldCount + fieldLayout.nodeTypeOffset
    ]!
  const category = fieldLayout.nodeTypeToCategory[nodeType]
  // Keep a declared type name that isn't V8's own for an origin to map (see
  // `HeapSnapshotNode.declaredType`).
  return category === undefined
    ? { category, declaredType: nodeTypes[nodeType]! }
    : { category }
}

const retainerEdge = (
  edgeIndex: number,
  { edges, strings }: V8HeapSnapshot,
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

  const name = strings[edgeNameOrIndex]!
  if (!name) {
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
  {
    snapshot: {
      meta: {
        node_types: [nodeTypes],
      },
    },
    nodes,
    strings,
  }: V8HeapSnapshot,
  fieldLayout: FieldLayout,
): { name: string; nameLocation?: FileReference } => {
  const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
  const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
  switch (nodeType) {
    case fieldLayout.nodeTypeString:
    case fieldLayout.nodeTypeSlicedString:
    case fieldLayout.nodeTypeConcatenatedString: {
      const string = strings[nodes[nodeIndex + fieldLayout.nodeNameOffset]!]!
      return { name: formatString(string) }
    }
    case fieldLayout.nodeTypeClosure:
      return {
        name:
          strings[nodes[nodeIndex + fieldLayout.nodeNameOffset]!]! ||
          `(anonymous)`,
      }
    default: {
      const name =
        strings[nodes[nodeIndex + fieldLayout.nodeNameOffset]!]! ||
        nodeTypes[nodeType]!
      return {
        name,
        nameLocation: CPP_QUALIFIED_NAME.test(name)
          ? undefined
          : absoluteFileReference(name),
      }
    }
  }
}

/**
 * A C++ class name such as `modulemap::Entry`, which also parses as a URL with
 * the scheme `modulemap:`.
 */
const CPP_QUALIFIED_NAME = /^[^/]*::/u

const formatString = (string: string): string => {
  if (string.length > MAX_STRING_LENGTH) {
    string = `${string.slice(0, MAX_STRING_LENGTH - 1)}…`
  }
  return string.replaceAll(`\n`, String.raw`\n`)
}

const MAX_STRING_LENGTH = 50

const isInternalNode = (
  nodeOrdinal: number,
  { nodes }: V8HeapSnapshot,
  fieldLayout: FieldLayout,
): boolean => {
  const nodeIndex = nodeOrdinal * fieldLayout.nodeFieldCount
  const nodeType = nodes[nodeIndex + fieldLayout.nodeTypeOffset]!
  return (
    nodeType === fieldLayout.nodeTypeHidden ||
    nodeType === fieldLayout.nodeTypeSynthetic
  )
}
