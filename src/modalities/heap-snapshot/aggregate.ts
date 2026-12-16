import { once } from '../../helpers/once.ts'
import {
  formatSourceLocation,
  normalizeSourceLocation,
  sourceReferenceId,
  sourceReferenceKind,
} from '../../location.ts'
import type { FileReference, SourceLocation } from '../../location.ts'
import type {
  AggregationProfileToMdOptions,
  FormattingProfileToMdOptions,
  ProfileEntry,
  ProfileToMdContext,
} from '../../options.ts'
import { originSpecOf } from '../../origins/index.ts'
import type { OriginDetector } from '../../origins/index.ts'
import type { InputAggregator } from '../aggregator.ts'
import { nameOrUnnamed } from '../name.ts'
import { nodeCategorizer } from './categorize.ts'
import { computeImmediateDominatorGraph } from './graph.ts'
import type { ImmediateDominatorGraph, NodeAdjacencyGraph } from './graph.ts'
import {
  computeDominatorTreePreorder,
  computeEntityRetentions,
  computeNodeOrdinalToRetainedSize,
  newEntityRetentionsBudget,
} from './retained.ts'
import type { DominatorTreePreorder, EntityRetention } from './retained.ts'
import { formatStringValue } from './string.ts'
import type {
  HeapSnapshot,
  HeapSnapshotDeclaredTypeEntity,
  HeapSnapshotNode,
  HeapSnapshotNodeCategory,
  HeapSnapshotStringValueType,
  NodeLabel,
  RetainerEdge,
  RetainerNode,
  UnresolvedHeapSnapshotNodeCategory,
} from './type.ts'

export type AggregatedHeapSnapshot = {
  type: `heap-snapshot`

  /**
   * Diffed sides that resolved different origins can normalize match keys
   * differently and miss matches.
   */
  context: ProfileToMdContext

  /** The summed self sizes of every node in the snapshot. */
  heldSize: number

  /** The ordinals' upper bound, which counts the nodes the parser added. */
  nodeCount: number

  edgeCount: number
  nodeCategoryToStats: Map<HeapSnapshotNodeCategory, NodeStats>

  /** The unreachable nodes, which {@link heldSize} counts too. */
  unreachableStats: NodeStats

  constructors: AggregatedHeapSnapshotRetainingEntity[]
  functions: AggregatedHeapSnapshotRetainingEntity[]
  strings: AggregatedHeapSnapshotString[]

  /**
   * What each given set of distinct instance ordinals retains, alone or
   * together. No node may be in two sets.
   */
  retentionsOf: (
    instanceOrdinalSets: readonly (readonly number[])[],
  ) => EntityRetention[]

  /**
   * The first hop of a node's retainer path along its dominators, or
   * `undefined` for the GC root, a node without predecessors, and an
   * unreachable node. Following each hop's
   * {@link RetainerHop.dominatorOrdinal} ends at one of them.
   */
  retainerHopOf: (nodeOrdinal: number) => RetainerHop | undefined

  /** The node's immediate dominator's ordinal, or `-1` for an unreachable node. */
  dominatorOf: (nodeOrdinal: number) => number

  retainerOf: (nodeOrdinal: number) => RetainerNode

  nodeOf: (
    nodeOrdinal: number,
    options: FormattingProfileToMdOptions,
  ) => AggregatedHeapSnapshotNode

  /** A constructor's instance, named by the constructor. */
  instanceOf: (nodeOrdinal: number) => AggregatedHeapSnapshotNode

  /** The nodes the node dominates. */
  retainedNodesOf: (
    nodeOrdinal: number,
    options: FormattingProfileToMdOptions,
  ) => AggregatedHeapSnapshotNode[]

  /** Whether the node is a bookkeeping node that never points to user code. */
  isInternalNode: (nodeOrdinal: number) => boolean
}

export type NodeStats = {
  /** Bytes allocated directly for the nodes. */
  size: number
  nodeCount: number
}

/** A constructor or function. */
export type AggregatedHeapSnapshotRetainingEntity =
  AggregatedHeapSnapshotEntity & {
    /**
     * The ordinal of a constructor's first instance, or of the function
     * instance with the largest retained size, which the function's rows show.
     */
    id: number
    name: string

    /**
     * The category holding the most of a constructor's instances' self size, or
     * that of the function instance {@link id} identifies.
     */
    category: HeapSnapshotNodeCategory
    instanceOrdinals: number[]
  } & EntityRetention

export type AggregatedHeapSnapshotString = AggregatedHeapSnapshotEntity & {
  /** The whole string value, where it differs from the name. */
  fullValue?: string

  valueType: HeapSnapshotStringValueType

  category: HeapSnapshotNodeCategory
}

export type AggregatedHeapSnapshotEntity = {
  type: `node`

  /** The ordinal of one of the entity's nodes. */
  id: number
  name?: string

  /**
   * The file reference the {@link name} parses as, when it is URL-shaped
   * (e.g. a V8 module namespace object named by its file URL). Formatting
   * shows it relative to the base URL in place of the raw name.
   */
  nameLocation?: FileReference

  selfSize: number

  category: HeapSnapshotNodeCategory

  /**
   * A lower bound on a graph that exhausts the budget of
   * {@link computeEntityRetentions}.
   */
  retainedSize: number

  location?: SourceLocation
}

/** A constructor's instance, or a node an instance retains. */
export type AggregatedHeapSnapshotNode = {
  type: `node`

  /** The node's ordinal. */
  id: number

  /** The node's label, which for an instance is its constructor's name. */
  name: string

  selfSize: number

  category: HeapSnapshotNodeCategory

  retainedSize: number

  /** The location of the constructor or function the node is an instance of. */
  location?: SourceLocation
}

/**
 * One step of a retainer path: the edge a retainer holds to the node the path
 * reached so far, and the retainer.
 */
export type RetainerPathStep = {
  edge: RetainerPathEdge
  retainer: RetainerNode
}

/**
 * A retainer path step's edge. A path that groups the elements of an array
 * records an element edge as any element. A step whose retainer holds no edge
 * to the node, which it retains through the node's several retainers, records
 * several retainers. On a step to a node that an entity's instances retain only
 * together, it records that every path passes through an instance of the entity.
 */
export type RetainerPathEdge =
  | RetainerEdge
  | { type: `any-element` }
  | { type: `several-retainers` }
  | { type: `several-instance-paths`; entityName: string }

/**
 * The constructor computes everything that needs no origin, including the
 * entries origin detection reads.
 */
export class HeapSnapshotAggregator implements InputAggregator<AggregatedHeapSnapshot> {
  readonly #nodeCount: number
  readonly #edgeCount: number
  readonly #nodeAdjacencyGraph: NodeAdjacencyGraph
  readonly #selfSizeOf: (nodeOrdinal: number) => number
  readonly #retainerEdgeOf: HeapSnapshot[`retainerEdgeOf`]
  #retainerOf: HeapSnapshot[`retainerOf`]

  readonly #recordedNameOf: HeapSnapshot[`recordedNameOf`]
  readonly #isInternalNode: (nodeOrdinal: number) => boolean

  readonly #unresolvedCategoryOf: (
    nodeOrdinal: number,
  ) => UnresolvedHeapSnapshotNodeCategory

  readonly #addedNodeOrdinals: readonly number[]

  readonly #immediateDominatorGraph: ImmediateDominatorGraph
  readonly #nodeOrdinalToRetainedSize: Float64Array

  /** The constructors and functions. A node is an instance of at most one. */
  readonly #entities: AggregatedHeapSnapshotRetainingEntity[] = []
  readonly #constructors = new Set<AggregatedHeapSnapshotRetainingEntity>()
  readonly #functions = new Set<AggregatedHeapSnapshotRetainingEntity>()
  readonly #keyToEntityIndex = {
    constructor: new Map<string, number>(),
    function: new Map<string, number>(),
  }

  readonly #nodeOrdinalToEntityIndex: Int32Array

  readonly #strings: AggregatedHeapSnapshotString[] = []

  /** The nodes whose entity the origin states, so `aggregate` adds them. */
  readonly #declaredTypeOrdinals: number[] = []

  readonly #entries: ProfileEntry[]

  readonly #retainerHopOf = (nodeOrdinal: number): RetainerHop | undefined =>
    computeRetainerHop(
      nodeOrdinal,
      this.#nodeAdjacencyGraph,
      this.#immediateDominatorGraph,
      this.#retainerEdgeOf,
      this.#isInternalNode,
    )

  readonly #dominatorOf = (nodeOrdinal: number): number =>
    this.#immediateDominatorGraph.ordinalToImmediateDominatorOrdinal[
      nodeOrdinal
    ]!

  readonly #isUnreachableNode = (nodeOrdinal: number): boolean =>
    this.#dominatorOf(nodeOrdinal) === -1

  public constructor(snapshot: HeapSnapshot) {
    const {
      nodeCount,
      addedNodeOrdinals = [],
      edgeCount,
      nodeAdjacencyGraph,
      selfSizeOf,
      nodes,
      retainerEdgeOf,
      retainerOf,
      recordedNameOf,
      isInternalNode,
      unresolvedCategoryOf,
    } = snapshot
    this.#nodeCount = nodeCount
    this.#addedNodeOrdinals = addedNodeOrdinals
    this.#edgeCount = edgeCount
    this.#nodeAdjacencyGraph = nodeAdjacencyGraph
    this.#selfSizeOf = selfSizeOf
    this.#retainerEdgeOf = (retainerOrdinal, edgeIndex) => {
      const edge = retainerEdgeOf(retainerOrdinal, edgeIndex)
      return edge.type === `property` && !edge.name
        ? { ...edge, name: nameOrUnnamed(edge.name) }
        : edge
    }
    this.#retainerOf = nodeOrdinal => {
      const retainer = retainerOf(nodeOrdinal)
      return retainer.name
        ? retainer
        : { ...retainer, name: nameOrUnnamed(retainer.name) }
    }
    this.#recordedNameOf = recordedNameOf
    this.#isInternalNode = isInternalNode
    this.#unresolvedCategoryOf = unresolvedCategoryOf

    this.#immediateDominatorGraph = computeImmediateDominatorGraph(
      nodeCount,
      nodeAdjacencyGraph,
    )
    this.#nodeOrdinalToRetainedSize = computeNodeOrdinalToRetainedSize(
      selfSizeOf,
      this.#immediateDominatorGraph,
    )

    this.#nodeOrdinalToEntityIndex = new Int32Array(nodeCount).fill(-1)

    let nodeOrdinal = 0
    for (const node of nodes) {
      switch (node.type) {
        case `constructor`:
        case `function`:
          this.#addInstance(nodeOrdinal, node)
          break
        case `string`:
          this.#addStringNode(nodeOrdinal, node)
          break
        case undefined:
          if (unresolvedCategoryOf(nodeOrdinal).declaredType !== undefined) {
            this.#declaredTypeOrdinals.push(nodeOrdinal)
          }
          break
      }
      nodeOrdinal++
    }

    this.#entries = [...this.#constructors, ...this.#functions].map(entity => ({
      name: entity.name,
      location: entityLocation(entity),
    }))
  }

  public detectOrigin(detector: OriginDetector): void {
    detector.addAll(this.#entries)
  }

  #addInstance(
    nodeOrdinal: number,
    node: Extract<HeapSnapshotNode, { name: string }>,
  ): void {
    const { type, location, nameLocation } = node
    const name = nameOrUnnamed(node.name)
    const key = nodeKey(name, location)
    const keyToEntityIndex = this.#keyToEntityIndex[type]
    let entityIndex = keyToEntityIndex.get(key)
    if (entityIndex === undefined) {
      entityIndex = this.#entities.length
      const entity: AggregatedHeapSnapshotRetainingEntity = {
        type: `node`,
        id: nodeOrdinal,
        name,
        nameLocation,
        location,
        // `aggregate` assigns this once the origin is known.
        category: `object`,
        selfSize: 0,
        retainedSize: 0,
        instanceOrdinals: [],
        outermostInstanceOrdinals: [],
        jointlyRetainedOrdinals: [],
      }
      this.#entities.push(entity)
      ;(type === `function` ? this.#functions : this.#constructors).add(entity)
      keyToEntityIndex.set(key, entityIndex)
    }

    const entity = this.#entities[entityIndex]!
    entity.selfSize += this.#selfSizeOf(nodeOrdinal)
    entity.instanceOrdinals.push(nodeOrdinal)
    if (
      type === `function` &&
      this.#nodeOrdinalToRetainedSize[nodeOrdinal]! >
        this.#nodeOrdinalToRetainedSize[entity.id]!
    ) {
      entity.id = nodeOrdinal
    }
    this.#nodeOrdinalToEntityIndex[nodeOrdinal] = entityIndex
  }

  #addStringNode(
    nodeOrdinal: number,
    node: Extract<HeapSnapshotNode, { type: `string` }>,
  ): void {
    this.#strings.push({
      type: `node`,
      id: nodeOrdinal,
      name: node.name,
      fullValue: node.fullValue,
      // `aggregate` assigns these once the origin is known.
      valueType: `unknown`,
      category: `string`,
      selfSize: this.#selfSizeOf(nodeOrdinal),
      retainedSize: this.#nodeOrdinalToRetainedSize[nodeOrdinal]!,
    })
  }

  #addDeclaredTypeNodes(
    entityOfDeclaredType: (
      declaredType: string,
    ) => HeapSnapshotDeclaredTypeEntity | undefined,
  ): void {
    const recordedNameOf = this.#recordedNameOf
    if (!recordedNameOf) {
      return
    }

    // A snapshot can have thousands of declared types, each with many nodes.
    const declaredTypeToEntity = new Map<
      string,
      HeapSnapshotDeclaredTypeEntity | undefined
    >()
    const stringOrdinals = new Set<number>()
    for (const nodeOrdinal of this.#declaredTypeOrdinals) {
      const declaredType = this.#unresolvedCategoryOf(nodeOrdinal).declaredType!
      if (!declaredTypeToEntity.has(declaredType)) {
        declaredTypeToEntity.set(
          declaredType,
          entityOfDeclaredType(declaredType),
        )
      }
      const entity = declaredTypeToEntity.get(declaredType)
      if (!entity) {
        continue
      }

      const recordedName = recordedNameOf(nodeOrdinal)
      switch (entity.type) {
        case `constructor`: {
          const { type, name = recordedName } = entity
          this.#addInstance(nodeOrdinal, { type, name })
          break
        }
        case `string`: {
          const name = formatStringValue(recordedName)
          const fullValue = recordedName === name ? undefined : recordedName
          const node = { type: entity.type, name, fullValue }
          this.#addStringNode(nodeOrdinal, node)
          stringOrdinals.add(nodeOrdinal)
          break
        }
      }
    }

    if (stringOrdinals.size === 0) {
      return
    }
    const retainerOf = this.#retainerOf
    this.#retainerOf = nodeOrdinal => {
      const retainer = retainerOf(nodeOrdinal)
      if (!stringOrdinals.has(nodeOrdinal)) {
        return retainer
      }
      const name = formatStringValue(recordedNameOf(nodeOrdinal))
      return { id: retainer.id, name: nameOrUnnamed(name) }
    }
  }

  public aggregate(
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
  ): AggregatedHeapSnapshot {
    const {
      normalizeSourceReference,
      heapSnapshotDeclaredTypeEntity,
      heapSnapshotStringValueType,
    } = originSpecOf(context.origin)
    this.#addDeclaredTypeNodes(heapSnapshotDeclaredTypeEntity)
    const normalizeLocation = (location: SourceLocation) =>
      normalizeSourceLocation(location, normalizeSourceReference)
    this.#normalizeLocations(normalizeLocation)
    this.#retainerOf = normalizedRetainerOf(this.#retainerOf, normalizeLocation)

    const preorder = computeDominatorTreePreorder(this.#immediateDominatorGraph)
    const logLowerBound = once(() =>
      options.logger.info?.(
        `retained sizes are lower bounds because the heap exceeded the work limit for nodes that instances retain only together`,
      ),
    )
    this.#assignRetentions(preorder, logLowerBound)

    const categoryOf = nodeCategorizer(
      context.origin,
      this.#entities.map(entity =>
        this.#constructors.has(entity) ? entity.name : undefined,
      ),
      this.#nodeOrdinalToEntityIndex,
      this.#unresolvedCategoryOf,
    )
    this.#categorizeEntities(categoryOf)
    for (const string of this.#strings) {
      const value = string.fullValue ?? string.name
      if (value !== undefined) {
        string.valueType = heapSnapshotStringValueType(value, string.category)
      }
    }

    const namedNodeOf = (
      ordinal: number,
      name: string,
    ): AggregatedHeapSnapshotNode => ({
      type: `node`,
      id: ordinal,
      name,
      category: categoryOf(ordinal),
      selfSize: this.#selfSizeOf(ordinal),
      retainedSize: this.#nodeOrdinalToRetainedSize[ordinal]!,
      location:
        this.#entities[this.#nodeOrdinalToEntityIndex[ordinal]!]?.location,
    })
    const nodeOf: AggregatedHeapSnapshot[`nodeOf`] = (ordinal, options) => {
      const { name, nameLocation } = this.#retainerOf(ordinal)
      return namedNodeOf(ordinal, formatName(name, nameLocation, options))
    }

    return {
      type: `heap-snapshot`,
      context,
      nodeCount: this.#nodeCount,
      edgeCount: this.#edgeCount,
      ...this.#sumNodes(categoryOf),
      constructors: [...this.#constructors],
      functions: [...this.#functions],
      strings: this.#strings,
      retentionsOf: instanceOrdinalSets =>
        this.#computeRetentions(
          preorder,
          this.#newNodeOrdinalToSetIndex(instanceOrdinalSets),
          instanceOrdinalSets.length,
          logLowerBound,
        ),
      retainerHopOf: this.#retainerHopOf,
      dominatorOf: this.#dominatorOf,
      retainerOf: this.#retainerOf,
      nodeOf,
      instanceOf: ordinal =>
        namedNodeOf(
          ordinal,
          this.#entities[this.#nodeOrdinalToEntityIndex[ordinal]!]!.name,
        ),
      retainedNodesOf: (nodeOrdinal, options) =>
        computeRetainedNodes(
          nodeOrdinal,
          this.#immediateDominatorGraph,
          ordinal => nodeOf(ordinal, options),
        ),
      isInternalNode: this.#isInternalNode,
    }
  }

  #normalizeLocations(
    normalizeLocation: (location: SourceLocation) => SourceLocation,
  ): void {
    for (const entity of this.#entities) {
      if (entity.location) {
        entity.location = normalizeLocation(entity.location)
      }
    }
  }

  /**
   * Assigns the constructors' and functions' retentions from one pass, because
   * a node is an instance of at most one of them.
   */
  #assignRetentions(
    preorder: DominatorTreePreorder,
    logLowerBound: () => void,
  ): void {
    const retentions = this.#computeRetentions(
      preorder,
      this.#nodeOrdinalToEntityIndex,
      this.#entities.length,
      logLowerBound,
    )
    for (const [index, entity] of this.#entities.entries()) {
      Object.assign(entity, retentions[index])
    }
  }

  #newNodeOrdinalToSetIndex(
    instanceOrdinalSets: readonly (readonly number[])[],
  ): Int32Array {
    const nodeOrdinalToSetIndex = new Int32Array(this.#nodeCount).fill(-1)
    for (const [setIndex, ordinals] of instanceOrdinalSets.entries()) {
      for (const ordinal of ordinals) {
        nodeOrdinalToSetIndex[ordinal] = setIndex
      }
    }
    return nodeOrdinalToSetIndex
  }

  #computeRetentions(
    preorder: DominatorTreePreorder,
    nodeOrdinalToEntityIndex: Int32Array,
    entityCount: number,
    logLowerBound: () => void,
  ): EntityRetention[] {
    const nodeAdjacencyGraph = this.#nodeAdjacencyGraph
    const budget = newEntityRetentionsBudget({ nodeAdjacencyGraph, preorder })
    const retentions = computeEntityRetentions({
      nodeOrdinalToRetainedSize: this.#nodeOrdinalToRetainedSize,
      nodeAdjacencyGraph,
      preorder,
      nodeOrdinalToEntityIndex,
      entityCount,
      budget,
    })
    if (budget.isExhausted) {
      logLowerBound()
    }
    this.#addUnreachableInstances(retentions, nodeOrdinalToEntityIndex)
    return retentions
  }

  /** Adds each unreachable instance, which retains itself alone. */
  #addUnreachableInstances(
    retentions: EntityRetention[],
    nodeOrdinalToEntityIndex: Int32Array,
  ): void {
    for (let ordinal = 0; ordinal < this.#nodeCount; ordinal++) {
      const entityIndex = nodeOrdinalToEntityIndex[ordinal]!
      if (entityIndex !== -1 && this.#isUnreachableNode(ordinal)) {
        const retention = retentions[entityIndex]!
        retention.retainedSize += this.#nodeOrdinalToRetainedSize[ordinal]!
        retention.outermostInstanceOrdinals.push(ordinal)
      }
    }
  }

  #categorizeEntities(
    categoryOf: (nodeOrdinal: number) => HeapSnapshotNodeCategory,
  ): void {
    for (const fn of this.#functions) {
      fn.category = categoryOf(fn.id)
    }
    for (const string of this.#strings) {
      string.category = categoryOf(string.id)
    }
    for (const constructor of this.#constructors) {
      // One class can have instances of several categories: a DOM wrapper class
      // exists as both a host-allocated node and a plain object.
      const categoryToSize = new Map<HeapSnapshotNodeCategory, number>()
      for (const ordinal of constructor.instanceOrdinals) {
        const category = categoryOf(ordinal)
        categoryToSize.set(
          category,
          (categoryToSize.get(category) ?? 0) + this.#selfSizeOf(ordinal),
        )
      }
      constructor.category = [...categoryToSize].reduce((largest, entry) =>
        entry[1] > largest[1] ? entry : largest,
      )[0]
    }
  }

  #sumNodes(
    categoryOf: (nodeOrdinal: number) => HeapSnapshotNodeCategory,
  ): Pick<
    AggregatedHeapSnapshot,
    `heldSize` | `nodeCategoryToStats` | `unreachableStats`
  > {
    let heldSize = 0
    const nodeCategoryToStats = new Map<HeapSnapshotNodeCategory, NodeStats>()
    const unreachableStats: NodeStats = { size: 0, nodeCount: 0 }
    for (let ordinal = 0; ordinal < this.#nodeCount; ordinal++) {
      if (this.#addedNodeOrdinals.includes(ordinal)) {
        continue
      }
      const selfSize = this.#selfSizeOf(ordinal)
      heldSize += selfSize
      if (this.#isUnreachableNode(ordinal)) {
        unreachableStats.size += selfSize
        unreachableStats.nodeCount++
      }
      const category = categoryOf(ordinal)
      let stats = nodeCategoryToStats.get(category)
      if (!stats) {
        stats = { size: 0, nodeCount: 0 }
        nodeCategoryToStats.set(category, stats)
      }
      stats.size += selfSize
      stats.nodeCount++
    }
    return { heldSize, nodeCategoryToStats, unreachableStats }
  }
}

export type RetainerHop = {
  dominatorOrdinal: number
  edge: RetainerPathEdge

  /**
   * Whether the dominator is an internal node a path may end before. It is
   * false for a program's node retained through several retainers.
   */
  internal: boolean
}

const computeRetainerHop = (
  nodeOrdinal: number,
  {
    ordinalToPredecessorStartOffset,
    offsetToPredecessorOrdinal,
    offsetToPredecessorEdgeIndex,
  }: NodeAdjacencyGraph,
  { ordinalToImmediateDominatorOrdinal }: ImmediateDominatorGraph,
  retainerEdgeOf: HeapSnapshot[`retainerEdgeOf`],
  isInternalNode: (nodeOrdinal: number) => boolean,
): RetainerHop | undefined => {
  const dominatorOrdinal = ordinalToImmediateDominatorOrdinal[nodeOrdinal]!
  // An unreachable node has no dominator, and the GC root dominates itself.
  if (dominatorOrdinal === -1 || dominatorOrdinal === nodeOrdinal) {
    return undefined
  }
  let edge: RetainerPathEdge = SEVERAL_RETAINERS_EDGE
  const predecessorEndOffset = ordinalToPredecessorStartOffset[nodeOrdinal + 1]!
  for (
    let offset = ordinalToPredecessorStartOffset[nodeOrdinal]!;
    offset < predecessorEndOffset;
    offset++
  ) {
    if (offsetToPredecessorOrdinal[offset] === dominatorOrdinal) {
      edge = retainerEdgeOf(
        dominatorOrdinal,
        offsetToPredecessorEdgeIndex[offset]!,
      )
      break
    }
  }
  // A program's node retained through several retainers keeps its step to an
  // internal dominator, because without it the path reads as the node's
  // outermost retainer holding it directly.
  const isProgramNodeThroughSeveralRetainers =
    edge === SEVERAL_RETAINERS_EDGE && !isInternalNode(nodeOrdinal)
  return {
    dominatorOrdinal,
    edge,
    internal:
      !isProgramNodeThroughSeveralRetainers && isInternalNode(dominatorOrdinal),
  }
}

const normalizedRetainerOf =
  (
    retainerOf: HeapSnapshot[`retainerOf`],
    normalizeLocation: (location: SourceLocation) => SourceLocation,
  ): HeapSnapshot[`retainerOf`] =>
  nodeOrdinal => {
    const retainer = retainerOf(nodeOrdinal)
    return retainer.location
      ? { ...retainer, location: normalizeLocation(retainer.location) }
      : retainer
  }

export const GC_ROOT_NAME = `(GC root)`

const SEVERAL_RETAINERS_EDGE: RetainerPathEdge = {
  type: `several-retainers`,
}

/**
 * An entity's effective location: its explicit location, falling back to its
 * URL-shaped name (e.g. a V8 module namespace object named by its file URL).
 */
export const entityLocation = ({
  location,
  nameLocation,
}: Pick<AggregatedHeapSnapshotEntity, `location` | `nameLocation`>):
  SourceLocation | undefined => location ?? nameLocation

export const nodeKey = (
  name: string,
  location: SourceLocation | undefined,
): string =>
  location
    ? `${name}|${sourceReferenceKind(location)}|${sourceReferenceId(location)}:${location.line}:${location.column}`
    : name

export const formatRetainerLabel = (
  retainer: RetainerNode,
  options: FormattingProfileToMdOptions,
): string =>
  `${formatRetainerName(retainer, options)}${
    retainer.location
      ? ` (${formatSourceLocation(retainer.location, options)})`
      : ``
  }`

export const formatRetainerName = (
  { name = ``, nameLocation }: NodeLabel,
  options: FormattingProfileToMdOptions,
): string => formatName(name, nameLocation, options) || `(unknown)`

/**
 * Formats a name as its location where that is relative to the base URL, and
 * otherwise as recorded. A program can define any name, and formatting one as a
 * location rewrites it (`Content:Type` as `content:Type`).
 */
const formatName = (
  name: string,
  nameLocation: FileReference | undefined,
  options: FormattingProfileToMdOptions,
): string => {
  const location = nameLocation && formatSourceLocation(nameLocation, options)
  return location && RELATIVE_PATH.test(location) ? location : name
}

const RELATIVE_PATH = /^\.{1,2}\//u

export const formatRetainerEdgeLabel = (
  edge: RetainerPathEdge,
  options: FormattingProfileToMdOptions,
): string =>
  formatRetainerEdge(edge, ({ name, nameLocation }) =>
    formatName(name, nameLocation, options),
  )

export const formatRetainerEdge = (
  edge: RetainerPathEdge,
  propertyName: (edge: Extract<RetainerEdge, { type: `property` }>) => string,
): string => {
  switch (edge.type) {
    case `property`:
      return `.${propertyName(edge)}`
    case `element`:
      return `[${edge.index ?? `<unknown>`}]`
    case `any-element`:
      return `[]`
    case `several-retainers`:
      return `(several paths)`
    case `several-instance-paths`:
      return `(several ${edge.entityName} paths)`
    case `labeled`:
      return edge.label
    case `unlabeled`:
      return ``
  }
}

const computeRetainedNodes = (
  nodeOrdinal: number,
  {
    immediateDominateeOrdinalToStartOffset,
    offsetToImmediateDominateeOrdinal,
  }: ImmediateDominatorGraph,
  nodeOf: (nodeOrdinal: number) => AggregatedHeapSnapshotNode,
): AggregatedHeapSnapshotNode[] => {
  const retainedNodes: AggregatedHeapSnapshotNode[] = []

  const dominateeOrdinals: number[] = []
  const pushDominatees = (ordinal: number) => {
    const endOffset = immediateDominateeOrdinalToStartOffset[ordinal + 1]!
    for (
      let offset = immediateDominateeOrdinalToStartOffset[ordinal]!;
      offset < endOffset;
      offset++
    ) {
      dominateeOrdinals.push(offsetToImmediateDominateeOrdinal[offset]!)
    }
  }

  pushDominatees(nodeOrdinal)
  while (dominateeOrdinals.length > 0) {
    const current = dominateeOrdinals.pop()!
    retainedNodes.push(nodeOf(current))
    pushDominatees(current)
  }

  return retainedNodes
}

/** A shown retained node, and the outermost node of the entity retaining it. */
export type ShownRetainedNode = {
  node: AggregatedHeapSnapshotNode

  retainingOrdinal: number

  isJointlyRetained: boolean
}

/**
 * Yields each shown node the entity retains, other than its outermost instances:
 * those instances' retained nodes, and the entity's jointly retained nodes with
 * their retained nodes.
 */
export function* shownRetainedNodes(
  {
    outermostInstanceOrdinals,
    jointlyRetainedOrdinals,
  }: Pick<
    EntityRetention,
    `outermostInstanceOrdinals` | `jointlyRetainedOrdinals`
  >,
  snapshot: ShownNodeSnapshot &
    Pick<AggregatedHeapSnapshot, `nodeOf` | `retainedNodesOf`>,
  options: FormattingProfileToMdOptions,
): Iterable<ShownRetainedNode> {
  for (const retainingOrdinal of outermostInstanceOrdinals) {
    for (const node of snapshot.retainedNodesOf(retainingOrdinal, options)) {
      if (isShownRetainedNode(node, snapshot, options)) {
        yield { node, retainingOrdinal, isJointlyRetained: false }
      }
    }
  }
  for (const retainingOrdinal of jointlyRetainedOrdinals) {
    for (const node of [
      snapshot.nodeOf(retainingOrdinal, options),
      ...snapshot.retainedNodesOf(retainingOrdinal, options),
    ]) {
      if (isShownRetainedNode(node, snapshot, options)) {
        yield { node, retainingOrdinal, isJointlyRetained: true }
      }
    }
  }
}

type ShownNodeSnapshot = Pick<
  AggregatedHeapSnapshot,
  `isInternalNode` | `context`
>

export const isShownRetainedNode = (
  node: AggregatedHeapSnapshotNode,
  { isInternalNode, context }: ShownNodeSnapshot,
  options: FormattingProfileToMdOptions,
): boolean => !isInternalNode(node.id) && options.showEntry(node, context)
