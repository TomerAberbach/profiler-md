import {
  absoluteFileReference,
  sourceReferenceId,
  sourceReferenceKind,
  withSourceReferenceId,
} from '../../location.ts'
import type { FileReference, SourceLocation } from '../../location.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import { originSpecOf } from '../../origins/index.ts'
import type { Diff, DiffedMatchKeys, EntryDiff } from '../diff.ts'
import {
  copyMergedIdentities,
  matchDiffedEntries,
  matchDiffedMaps,
  matchLocationOf,
} from '../diff.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotConstructor,
  AggregatedHeapSnapshotEntity,
  AggregatedHeapSnapshotFunction,
  AggregatedHeapSnapshotNode,
  AggregatedHeapSnapshotString,
  NodeStats,
  RetainerHop,
  RetainerPathEdge,
  RetainerPathStep,
  ShownRetainedNode,
} from './aggregate.ts'
import {
  formatRetainerEdge,
  formatRetainerEdgeLabel,
  formatRetainerLabel,
  formatRetainerName,
  GC_ROOT_NAME,
  isShownRetainedNode,
  nodeKey,
  shownRetainedNodes,
} from './aggregate.ts'
import type { EntityRetention } from './retained.ts'
import type { HeapSnapshotNodeCategory, RetainerNode } from './type.ts'

export type AggregatedHeapSnapshotDiff = {
  base: AggregatedHeapSnapshot
  current: AggregatedHeapSnapshot
  nodeCategoryToStats: Map<HeapSnapshotNodeCategory, Diff<NodeStats>>
  constructors: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>[]
  functions: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>[]
}

export type DiffedHeapSnapshotConstructor = DiffedHeapSnapshotEntity<
  {
    name: string
    instances: AggregatedHeapSnapshotNode[]
  } & EntityRetention
>

/** A function's side, with its instances' node ordinals. */
export type DiffedHeapSnapshotFunction = DiffedHeapSnapshotEntity<
  {
    name: string
    instanceOrdinals: number[]
  } & EntityRetention
>

/**
 * One side's data for an entity matched across the base and current snapshots,
 * with the data {@link Instances} its kind keeps of its instances.
 *
 * The `id` is the ordinal of one of the entity's nodes within that side's
 * snapshot, so it never compares across the two snapshots.
 */
export type DiffedHeapSnapshotEntity<Instances = unknown> =
  AggregatedHeapSnapshotEntity & {
    instanceCount: number

    /**
     * Whether the entity merges several entities of its side that have no line
     * and share a match key, so the entry match names and locates it.
     */
    merged?: boolean
  } & Instances

/**
 * An entity matched across the base and current snapshots.
 *
 * The name and location come from the current snapshot when the entity is
 * present in it, and from the base snapshot otherwise.
 */
export type AggregatedHeapSnapshotEntityDiff<
  Entity extends DiffedHeapSnapshotEntity = DiffedHeapSnapshotEntity,
> = {
  name: string
  category: HeapSnapshotNodeCategory

  /** The file reference the {@link name} parses as, when it is URL-shaped. */
  nameLocation?: FileReference

  location?: SourceLocation
} & Diff<Entity>

export const diffAggregatedHeapSnapshots = (
  base: AggregatedHeapSnapshot,
  current: AggregatedHeapSnapshot,
  options: FormattingProfileToMdOptions,
): AggregatedHeapSnapshotDiff => {
  const constructors = matchDiffedEntities(
    base,
    current,
    snapshot => snapshot.constructors,
    mergeConstructors,
    options,
  )
  const functions = matchDiffedEntities(
    base,
    current,
    snapshot => snapshot.functions,
    mergeFunctions,
    options,
  )
  assignMergedRetentions(base, `base`, constructors, functions)
  assignMergedRetentions(current, `current`, constructors, functions)
  return {
    base,
    current,
    nodeCategoryToStats: matchDiffedMaps(
      base.nodeCategoryToStats,
      current.nodeCategoryToStats,
    ),
    constructors,
    functions,
  }
}

/**
 * Assigns a side's merged constructors' and functions' retentions from one pass,
 * so they count the nodes their unmerged entities retain only together.
 */
const assignMergedRetentions = (
  { retentionsOf }: Pick<AggregatedHeapSnapshot, `retentionsOf`>,
  side: `base` | `current`,
  constructors: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>[],
  functions: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>[],
): void => {
  const mergedEntities: EntityRetention[] = []
  const instanceOrdinalSets: number[][] = []
  for (const { [side]: constructor } of constructors) {
    if (constructor?.merged) {
      mergedEntities.push(constructor)
      instanceOrdinalSets.push(constructor.instances.map(({ id }) => id))
    }
  }
  for (const { [side]: func } of functions) {
    if (func?.merged) {
      mergedEntities.push(func)
      instanceOrdinalSets.push(func.instanceOrdinals)
    }
  }
  if (mergedEntities.length === 0) {
    return
  }
  const retentions = retentionsOf(instanceOrdinalSets)
  for (const [index, entity] of mergedEntities.entries()) {
    Object.assign(entity, retentions[index])
  }
}

/**
 * Pairs the sides' entities by match key and, where several share one, by
 * position, after each side merges its entities with no line that share a
 * match key and that the other side lacks. Each side's entities are keyed
 * under that side's own context, because the origin builds their match keys.
 */
const matchDiffedEntities = <
  Entity extends AggregatedHeapSnapshotEntity,
  Diffed extends DiffedHeapSnapshotEntity,
>(
  base: AggregatedHeapSnapshot,
  current: AggregatedHeapSnapshot,
  entitiesOf: (snapshot: AggregatedHeapSnapshot) => Entity[],
  merge: (
    entities: Entity[],
    side: MergeSide,
    options: FormattingProfileToMdOptions,
  ) => Diffed[],
  options: FormattingProfileToMdOptions,
): AggregatedHeapSnapshotEntityDiff<Diffed>[] => {
  const { entryMatchKeys } = options
  const baseEntities = entitiesOf(base)
  const currentEntities = entitiesOf(current)
  const matches = matchDiffedEntries(
    merge(
      baseEntities,
      {
        context: base.context,
        otherSideKeys: linelessOwnKeys(
          currentEntities,
          current.context,
          options,
        ),
      },
      options,
    ),
    merge(
      currentEntities,
      {
        context: current.context,
        otherSideKeys: linelessOwnKeys(baseEntities, base.context, options),
      },
      options,
    ),
    entity => entryMatchKeys(entity, base.context),
    entity => entryMatchKeys(entity, current.context),
    matchLocationOf(options),
  )
  copyMergedIdentities(matches)
  return entityDiffsFromMatches(matches)
}

/**
 * A side's context, and the own keys of the other side's entities with no
 * line, which decide which of the side's entities merge.
 */
type MergeSide = {
  context: ProfileToMdContext
  otherSideKeys: ReadonlySet<string>
}

const linelessOwnKeys = (
  entities: readonly AggregatedHeapSnapshotEntity[],
  context: ProfileToMdContext,
  { entryMatchKeys }: FormattingProfileToMdOptions,
): Set<string> => {
  const keys = new Set<string>()
  for (const entity of entities) {
    if (entity.location?.line === undefined) {
      keys.add(entryMatchKeys(entity, context).ownNameAndLocation)
    }
  }
  return keys
}

const entityDiffsFromMatches = <Entity extends DiffedHeapSnapshotEntity>(
  diffs: Iterable<Diff<Entity>>,
): AggregatedHeapSnapshotEntityDiff<Entity>[] =>
  Array.from(diffs, ({ base, current }) => {
    const { name, nameLocation, location, category } = (current ?? base)!
    return { name: name!, nameLocation, location, category, base, current }
  })

/**
 * A side's constructors, with those that share a match key, have no line, and
 * that the other side lacks merged, because the diff has nothing to pair them
 * by. The JVM includes an address in the names of the hidden classes it
 * generates for lambdas, so one class's lambdas share a match key.
 *
 * A merged constructor takes the entry match's name its unmerged entities
 * share, because each one's own name contains the per-run part they differ in.
 * They can be categorized differently, so it takes the category of the largest.
 */
const mergeConstructors = (
  constructors: AggregatedHeapSnapshotConstructor[],
  side: MergeSide,
  options: FormattingProfileToMdOptions,
): DiffedHeapSnapshotConstructor[] => {
  const largestSelfSizes = new Map<DiffedHeapSnapshotConstructor, number>()
  // A merged constructor shares its first unmerged entity's instances until
  // another unmerged entity merges into it.
  const copiedInstances = new Set<DiffedHeapSnapshotConstructor>()
  return mergeLinelessEntities({
    entities: constructors,
    side,
    options,
    toDiffed: constructor => {
      const diffed: DiffedHeapSnapshotConstructor = {
        type: `node`,
        id: constructor.id,
        name: constructor.name,
        nameLocation: constructor.nameLocation,
        location: constructor.location,
        category: constructor.category,
        selfSize: constructor.selfSize,
        retainedSize: constructor.retainedSize,
        instanceCount: constructor.instances.length,
        instances: constructor.instances,
        outermostInstanceOrdinals: constructor.outermostInstanceOrdinals,
        jointlyRetainedOrdinals: constructor.jointlyRetainedOrdinals,
      }
      largestSelfSizes.set(diffed, constructor.selfSize)
      return diffed
    },
    merge: (merged, constructor) => {
      merged.selfSize += constructor.selfSize
      merged.instanceCount += constructor.instances.length
      if (!copiedInstances.has(merged)) {
        merged.instances = [...merged.instances]
        copiedInstances.add(merged)
      }
      for (const instance of constructor.instances) {
        merged.instances.push(instance)
      }
      if (constructor.selfSize > largestSelfSizes.get(merged)!) {
        merged.category = constructor.category
        largestSelfSizes.set(merged, constructor.selfSize)
      }
    },
  })
}

/**
 * A side's functions, with those that share a match key, have no line, and
 * that the other side lacks merged, because the diff has nothing to pair them
 * by.
 */
const mergeFunctions = (
  functions: AggregatedHeapSnapshotFunction[],
  side: MergeSide,
  options: FormattingProfileToMdOptions,
): DiffedHeapSnapshotFunction[] =>
  mergeLinelessEntities({
    entities: functions,
    side,
    options,
    toDiffed: func => ({
      type: `node`,
      id: func.id,
      name: func.name,
      location: func.location,
      category: func.category,
      selfSize: func.selfSize,
      retainedSize: func.retainedSize,
      instanceCount: func.instanceOrdinals.length,
      instanceOrdinals: [...func.instanceOrdinals],
      outermostInstanceOrdinals: func.outermostInstanceOrdinals,
      jointlyRetainedOrdinals: func.jointlyRetainedOrdinals,
    }),
    merge: (merged, func) => {
      merged.selfSize += func.selfSize
      merged.instanceCount += func.instanceOrdinals.length
      merged.instanceOrdinals.push(...func.instanceOrdinals)
    },
  })

/**
 * Converts a side's entities to their diffed form, merging each entity that
 * has no line and that the other side lacks into the first such entity that
 * shares its match key, which then takes the entry match's name and location.
 * {@link diffAggregatedHeapSnapshots} assigns a merged entity's retention once
 * both kinds of entity have merged.
 */
const mergeLinelessEntities = <
  Entity extends AggregatedHeapSnapshotEntity,
  Diffed extends DiffedHeapSnapshotEntity,
>({
  entities,
  side: { context, otherSideKeys },
  options,
  toDiffed,
  merge,
}: {
  entities: Entity[]
  side: MergeSide
  options: FormattingProfileToMdOptions
  toDiffed: (entity: Entity) => Diffed
  merge: (merged: Diffed, entity: Entity) => void
}): Diffed[] => {
  const diffed: Diffed[] = []
  const keyToMerged = new Map<string, Diffed>()
  for (const entity of entities) {
    if (entity.location?.line !== undefined) {
      diffed.push(toDiffed(entity))
      continue
    }

    const keys = options.entryMatchKeys(entity, context)
    if (otherSideKeys.has(keys.ownNameAndLocation)) {
      diffed.push(toDiffed(entity))
      continue
    }

    const merged = keyToMerged.get(keys.nameAndLocation)
    if (merged) {
      merge(merged, entity)
      if (!merged.merged) {
        merged.name = keys.name
        merged.nameLocation &&= absoluteFileReference(keys.name)
        merged.location = withSourceReferenceId(entity.location, keys.location)
        merged.merged = true
      }
    } else {
      const first = toDiffed(entity)
      // Caches the match keys of the entity's own name and location, so the
      // diff pairs it by those once a merge renames it.
      options.entryMatchKeys(first, context)
      keyToMerged.set(keys.nameAndLocation, first)
      diffed.push(first)
    }
  }

  return diffed
}

export type HeapSnapshotStringDiff = {
  category: HeapSnapshotNodeCategory
} & Diff<MergedHeapSnapshotString>

/**
 * Pairs a diff's shown strings: those with a known value by value, and those
 * without by retainer path and any placeholder.
 *
 * Unlike a single snapshot's, strings without a known value merge whatever their
 * sizes, because a string whose size changed would otherwise be a removed string
 * and a new one.
 */
export const matchStrings = (
  { base, current }: AggregatedHeapSnapshotDiff,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): HeapSnapshotStringDiff[] => {
  const baseStrings = mergeSideStrings(base, paths, options)
  const currentStrings = mergeSideStrings(current, paths, options)
  const diffs: HeapSnapshotStringDiff[] = []
  const add = (
    baseString: MergedHeapSnapshotString | undefined,
    currentString: MergedHeapSnapshotString | undefined,
  ): void => {
    const { category } = (currentString ?? baseString)!
    diffs.push({ category, base: baseString, current: currentString })
  }

  for (const pair of matchDiffedMaps(
    baseStrings.valueToString,
    currentStrings.valueToString,
  ).values()) {
    add(pair.base, pair.current)
  }
  for (const groups of matchDiffedMaps(
    baseStrings.placeholderToGroups,
    currentStrings.placeholderToGroups,
  ).values()) {
    for (const pair of matchRetainerGroups(
      { base: groups.base ?? [], current: groups.current ?? [] },
      { base, current },
      paths,
      options,
    )) {
      add(pair.base?.string, pair.current?.string)
    }
  }
  return diffs
}

/** One side's strings without a known value that share a placeholder and a path. */
type UnknownStringGroup = RetainerGroup & { string: MergedHeapSnapshotString }

const mergeSideStrings = (
  snapshot: AggregatedHeapSnapshot,
  paths: RetainerPaths,
  { showEntry }: FormattingProfileToMdOptions,
): {
  valueToString: Map<string, MergedHeapSnapshotString>
  placeholderToGroups: Map<string | undefined, UnknownStringGroup[]>
} => {
  const known: AggregatedHeapSnapshotString[] = []
  const placeholderToUnknown = new Map<
    string | undefined,
    AggregatedHeapSnapshotString[]
  >()
  for (const string of snapshot.strings) {
    if (!showEntry(string, snapshot.context)) {
      continue
    }
    if (!hasUnknownValue(string)) {
      known.push(string)
      continue
    }
    const unknown = placeholderToUnknown.get(string.name)
    if (unknown) {
      unknown.push(string)
    } else {
      placeholderToUnknown.set(string.name, [string])
    }
  }

  const pathOf = unknownStringPathOf(snapshot, paths)
  const placeholderToGroups = new Map<
    string | undefined,
    UnknownStringGroup[]
  >()
  for (const [placeholder, unknown] of placeholderToUnknown) {
    placeholderToGroups.set(
      placeholder,
      Array.from(
        mergeStrings(unknown, ({ id }) => pathOf(id)),
        ([path, string]) => ({ path, selfSize: string.selfSize, string }),
      ),
    )
  }
  return {
    valueToString: mergeStrings(known, stringValueKey),
    placeholderToGroups,
  }
}

/**
 * Returns the function that interns the path that a string without a known value
 * merges by: the retainer path of the outermost such string that retains it
 * through others, with each element edge as any element.
 *
 * V8 stores a string built by appending as a chain of concatenated strings, each
 * retaining the next. An array's elements move between the sides, and one array
 * can hold most of the strings. Their own paths would all differ.
 */
const unknownStringPathOf = (
  snapshot: AggregatedHeapSnapshot,
  paths: RetainerPaths,
): ((nodeOrdinal: number) => number) => {
  const pathOf = paths.pathOfNodeIn(snapshot)
  const UNSET = -1
  const NO_UNKNOWN_STRING = -2
  const ordinalToPath = new Int32Array(snapshot.nodeCount).fill(
    NO_UNKNOWN_STRING,
  )
  for (const string of snapshot.strings) {
    if (hasUnknownValue(string)) {
      ordinalToPath[string.id] = UNSET
    }
  }
  const chain: number[] = []
  return nodeOrdinal => {
    let ordinal = nodeOrdinal
    while (ordinalToPath[ordinal] === UNSET) {
      chain.push(ordinal)
      ordinal = snapshot.dominatorOf(ordinal)
    }
    const path =
      ordinalToPath[ordinal]! >= 0
        ? ordinalToPath[ordinal]!
        : paths.withAnyElements(pathOf(chain.at(-1)!))
    while (chain.length > 0) {
      ordinalToPath[chain.pop()!] = path
    }
    return path
  }
}

export const hasUnknownValue = ({
  valueType,
}: AggregatedHeapSnapshotString): boolean => valueType === `unknown`

/**
 * A key equal strings share.
 *
 * Strings cut to the same prefix share one only when their sizes are equal too.
 */
export const stringValueKey = ({
  name,
  fullValue = name!,
  valueType,
  selfSize,
}: AggregatedHeapSnapshotString): string =>
  valueType === `prefix` ? `${selfSize}:${fullValue}` : fullValue

export type MergedHeapSnapshotString = DiffedHeapSnapshotEntity<{
  instanceOrdinals: number[]
}>

/**
 * Merges the strings that share a {@link keyOf} key.
 *
 * A merged string takes the category of the first string merged into it, like
 * its `id`, because same-valued strings differ only in the representation the
 * engine gave each one.
 */
export const mergeStrings = <Key>(
  strings: AggregatedHeapSnapshotString[],
  keyOf: (string: AggregatedHeapSnapshotString) => Key,
): Map<Key, MergedHeapSnapshotString> => {
  const keyToMerged = new Map<Key, MergedHeapSnapshotString>()
  for (const string of strings) {
    const key = keyOf(string)
    const merged = keyToMerged.get(key)
    if (merged) {
      merged.selfSize += string.selfSize
      merged.retainedSize += string.selfSize
      merged.instanceCount++
      merged.instanceOrdinals.push(string.id)
    } else {
      keyToMerged.set(key, {
        type: `node`,
        id: string.id,
        name: string.name,
        category: string.category,
        selfSize: string.selfSize,
        retainedSize: string.selfSize,
        instanceCount: 1,
        instanceOrdinals: [string.id],
      })
    }
  }
  return keyToMerged
}

/**
 * A diff's retainer paths, and its retainer paths within a node's dominator
 * with each side's function interning a node's path within one.
 */
export type DiffRetainerPaths = {
  paths: RetainerPaths
  within: Record<
    `base` | `current`,
    (nodeOrdinal: number, dominatorOrdinal: number) => number
  > & { paths: RetainerPaths }
}

export const diffRetainerPaths = (
  diff: AggregatedHeapSnapshotDiff,
  options: FormattingProfileToMdOptions,
): DiffRetainerPaths => {
  const paths = new RetainerPaths(options)
  const withinPaths = new RetainerPaths(options, { isWithinDominator: true })
  return {
    paths,
    within: {
      paths: withinPaths,
      base: withinPaths.pathWithinNodeIn(diff.base),
      current: withinPaths.pathWithinNodeIn(diff.current),
    },
  }
}

/** What a snapshot provides to walk its nodes' retainer paths. */
export type PathSnapshot = Pick<
  AggregatedHeapSnapshot,
  `nodeCount` | `retainerHopOf` | `isUnreachableNode` | `retainerOf`
>

/**
 * The retainer paths of a diff's two sides, each by an ID. Two paths share an
 * ID exactly when their formatted steps are equal, on either side.
 *
 * A node's path is the step through its dominator's edge to it, if any, then
 * its dominator's path, so each path is stored as its first step and the ID of
 * the rest. Interning a node's path from its dominator's formats one step, and
 * the paths of a side's nodes take memory linear in the nodes.
 */
export class RetainerPaths {
  /** The ID of the empty path, formatted `(GC root)`. */
  public static readonly ROOT = 0

  /** The ID of an unreachable node's path, which has no steps. */
  public static readonly UNREACHABLE = 1

  /** The options the paths' steps are formatted and keyed under. */
  public readonly options: FormattingProfileToMdOptions
  readonly #isWithinDominator: boolean

  /** By path ID, each path's first step and the ID of the rest. */
  readonly #steps: (RetainerPathStep | undefined)[] = [undefined, undefined]
  readonly #rests: number[] = [-1, -1]
  readonly #stepKeyToPath = new Map<string, number>()

  /** By path ID, the ID of the path with each element edge as any element. */
  readonly #pathToAnyElements: number[] = [
    RetainerPaths.ROOT,
    RetainerPaths.UNREACHABLE,
  ]

  /** By path ID, the ID of the path from its first step with a line. */
  readonly #pathToLocated: number[] = [
    RetainerPaths.ROOT,
    RetainerPaths.UNREACHABLE,
  ]

  readonly #contextToKeys = new Map<
    ProfileToMdContext,
    { own: number[]; normalized: number[] }
  >()

  /**
   * IDs of the keys of paths' steps, from `2` because `0` keys the root path and
   * `1` an unreachable node's.
   */
  readonly #keyToId = new Map<string, number>()

  /** By snapshot, the function {@link pathOfNodeIn} returns for it. */
  readonly #snapshotToPathOf = new Map<
    PathSnapshot,
    (nodeOrdinal: number) => number
  >()

  /**
   * Paths within a dominator end at the dominator, and record each element
   * edge as any element, so the elements of one array share a path.
   */
  public constructor(
    options: FormattingProfileToMdOptions,
    { isWithinDominator = false }: { isWithinDominator?: boolean } = {},
  ) {
    this.options = options
    this.#isWithinDominator = isWithinDominator
  }

  /**
   * Returns the function that interns the retainer path of a node of
   * {@link snapshot}, memoized per node.
   */
  public pathOfNodeIn(snapshot: PathSnapshot): (nodeOrdinal: number) => number {
    let pathOf = this.#snapshotToPathOf.get(snapshot)
    if (!pathOf) {
      pathOf = this.#newPathOfNodeIn(snapshot)
      this.#snapshotToPathOf.set(snapshot, pathOf)
    }
    return pathOf
  }

  #newPathOfNodeIn(snapshot: PathSnapshot): (nodeOrdinal: number) => number {
    let ordinalToPath: Int32Array | undefined
    const walk = this.#pathWalker(
      snapshot,
      ordinal => ordinalToPath![ordinal]!,
      (ordinal, path) => {
        ordinalToPath![ordinal] = path
      },
    )
    return nodeOrdinal => {
      ordinalToPath ??= new Int32Array(snapshot.nodeCount).fill(-1)
      return walk(nodeOrdinal)
    }
  }

  /**
   * Returns a function that interns the retainer path of a node of
   * {@link snapshot} up to one of its dominators, memoized per node while the
   * dominator stays the same.
   */
  public pathWithinNodeIn(
    snapshot: PathSnapshot,
  ): (nodeOrdinal: number, dominatorOrdinal: number) => number {
    // Sparse, since it holds the paths within one dominator.
    const ordinalToPath = new Map<number, number>()
    let dominatorOrdinal = -1
    const walk = this.#pathWalker(
      snapshot,
      ordinal =>
        ordinal === dominatorOrdinal
          ? RetainerPaths.ROOT
          : (ordinalToPath.get(ordinal) ?? -1),
      (ordinal, path) => {
        ordinalToPath.set(ordinal, path)
      },
    )
    return (nodeOrdinal, withinOrdinal) => {
      if (withinOrdinal !== dominatorOrdinal) {
        ordinalToPath.clear()
        dominatorOrdinal = withinOrdinal
      }
      return walk(nodeOrdinal)
    }
  }

  /**
   * Returns a function that interns a node's path from the memoized path of
   * its nearest dominator that has one, or from the empty path at a node
   * without a retainer hop. {@link memoizedPathOf} returns `-1` for a node
   * without a memoized path.
   */
  #pathWalker(
    snapshot: PathSnapshot,
    memoizedPathOf: (nodeOrdinal: number) => number,
    memoizePath: (nodeOrdinal: number, path: number) => void,
  ): (nodeOrdinal: number) => number {
    // Sparse, since a path reaches few of the nodes.
    const ordinalToRetainer: RetainerNode[] = []
    const ordinalToRetainerLabel: string[] = []
    const ordinals: number[] = []
    const hops: RetainerHop[] = []
    return nodeOrdinal => {
      let ordinal = nodeOrdinal
      let path = memoizedPathOf(ordinal)
      while (path === -1) {
        const hop = snapshot.retainerHopOf(ordinal)
        if (!hop) {
          path = snapshot.isUnreachableNode(ordinal)
            ? RetainerPaths.UNREACHABLE
            : RetainerPaths.ROOT
          memoizePath(ordinal, path)
          break
        }
        ordinals.push(ordinal)
        hops.push(hop)
        ordinal = hop.dominatorOrdinal
        path = memoizedPathOf(ordinal)
      }

      while (hops.length > 0) {
        const { dominatorOrdinal, edge, internal } = hops.pop()!
        // A path drops its trailing steps through internal nodes, which are VM
        // bookkeeping that never points to user code. A path within a
        // dominator ends before the internal nodes near the GC root, so it
        // keeps every step.
        const isRestEmpty =
          path === RetainerPaths.ROOT && !this.#isWithinDominator
        if (!(isRestEmpty && internal)) {
          // A dominator retains many nodes, so it's read and its label
          // formatted once. Formats name the GC root differently or not at
          // all, so every path names it alike.
          ordinalToRetainer[dominatorOrdinal] ??=
            dominatorOrdinal === GC_ROOT_RETAINER.id
              ? GC_ROOT_RETAINER
              : snapshot.retainerOf(dominatorOrdinal)
          const retainer = ordinalToRetainer[dominatorOrdinal]
          ordinalToRetainerLabel[dominatorOrdinal] ??= formatRetainerLabel(
            retainer,
            this.options,
          )
          path = this.#intern(
            edge,
            retainer,
            path,
            ordinalToRetainerLabel[dominatorOrdinal],
          )
        }
        memoizePath(ordinals.pop()!, path)
      }
      return path
    }
  }

  /** Interns the path of {@link steps}, from the node outward, then {@link rest}. */
  public pathOfSteps(
    steps: readonly RetainerPathStep[],
    rest: number = RetainerPaths.ROOT,
  ): number {
    let path = rest
    for (let index = steps.length - 1; index >= 0; index--) {
      const { edge, retainer } = steps[index]!
      path = this.#intern(
        edge,
        retainer,
        path,
        formatRetainerLabel(retainer, this.options),
      )
    }
    return path
  }

  /**
   * Interns the retainer path of a jointly retained node of {@link snapshot},
   * whose first step records that every path passes through an instance of the
   * entity.
   */
  public pathOfJointlyRetainedNodeIn(
    snapshot: PathSnapshot,
    nodeOrdinal: number,
    entityName: string,
  ): number {
    const path = this.pathOfNodeIn(snapshot)(nodeOrdinal)
    // A path drops its trailing step through an internal node, leaving none.
    const retainer = this.#steps[path]?.retainer ?? GC_ROOT_RETAINER
    return this.#intern(
      { type: `several-instance-paths`, entityName },
      retainer,
      path === RetainerPaths.ROOT ? path : this.#rests[path]!,
      formatRetainerLabel(retainer, this.options),
    )
  }

  /**
   * Interns the retainer path of a node of {@link snapshot} that
   * {@link jointlyRetainedOrdinal} dominates, or the node itself, through the
   * path of that jointly retained node.
   */
  public pathThroughJointlyRetainedNodeIn(
    snapshot: PathSnapshot,
    nodeOrdinal: number,
    jointlyRetainedOrdinal: number,
    entityName: string,
  ): number {
    const pathOf = this.pathOfNodeIn(snapshot)
    const steps = this.stepsOf(pathOf(nodeOrdinal))
    return this.pathOfSteps(
      steps.slice(
        0,
        steps.length - this.stepsOf(pathOf(jointlyRetainedOrdinal)).length,
      ),
      this.pathOfJointlyRetainedNodeIn(
        snapshot,
        jointlyRetainedOrdinal,
        entityName,
      ),
    )
  }

  /** Interns {@link path} extended by {@link step} at its outer end. */
  public pathEndingWith(path: number, step: RetainerPathStep): number {
    return this.pathOfSteps([...this.stepsOf(path), step])
  }

  /** Interns {@link path} with each element edge as any element. */
  public withAnyElements(path: number): number {
    const unmerged: number[] = []
    let merged = this.#pathToAnyElements[path]
    for (let rest = path; merged === undefined;) {
      unmerged.push(rest)
      rest = this.#rests[rest]!
      merged = this.#pathToAnyElements[rest]
    }
    while (unmerged.length > 0) {
      const unmergedPath = unmerged.pop()!
      const { edge, retainer } = this.#steps[unmergedPath]!
      merged =
        edge.type !== `element` && merged === this.#rests[unmergedPath]
          ? unmergedPath
          : this.#intern(
              edge.type === `element` ? ANY_ELEMENT_EDGE : edge,
              retainer,
              merged,
              formatRetainerLabel(retainer, this.options),
            )
      this.#pathToAnyElements[unmergedPath] = merged
    }
    return merged
  }

  /** The steps of a path, from the node outward. */
  public stepsOf(path: number): RetainerPathStep[] {
    const steps: RetainerPathStep[] = []
    for (let step = this.#steps[path]; step; step = this.#steps[path]) {
      steps.push(step)
      path = this.#rests[path]!
    }
    return steps
  }

  /**
   * The keys a path matches by: each step's edge and its retainer's match
   * keys, which ignore positions.
   */
  public keysOf(path: number, context: ProfileToMdContext): DiffedMatchKeys {
    let keys = this.#contextToKeys.get(context)
    if (!keys) {
      keys = { own: [0, 1], normalized: [0, 1] }
      this.#contextToKeys.set(context, keys)
    }
    const { own, normalized } = keys

    const unkeyed: number[] = []
    for (let rest = path; own[rest] === undefined; rest = this.#rests[rest]!) {
      unkeyed.push(rest)
    }
    while (unkeyed.length > 0) {
      const unkeyedPath = unkeyed.pop()!
      const rest = this.#rests[unkeyedPath]!
      const stepKeys = this.#stepKeysOf(this.#steps[unkeyedPath]!, context)
      own[unkeyedPath] = this.#keyId(`${own[rest]}\0${stepKeys.own}`)
      normalized[unkeyedPath] = this.#keyId(
        `${normalized[rest]}\0${stepKeys.normalized}`,
      )
    }
    return {
      ownNameAndLocation: String(own[path]),
      nameAndLocation: String(normalized[path]),
    }
  }

  /**
   * The location of the step at {@link index} of a path, or, when
   * {@link index} is undefined, of its first step with a line.
   */
  public locationAt(
    path: number,
    index: number | undefined,
  ): SourceLocation | undefined {
    if (index === undefined) {
      return this.#steps[this.#locatedPathOf(path)]?.retainer.location
    }
    for (let skipped = 0; skipped < index; skipped++) {
      path = this.#rests[path]!
    }
    return this.#steps[path]?.retainer.location
  }

  /**
   * The index of the first step whose retainer's position differs among paths
   * with one key, or `undefined` when none does. Every path has as many steps
   * as the others, because the key covers each step.
   */
  public firstDifferingStepIndex(paths: readonly number[]): number | undefined {
    const rests = [...paths]
    for (let index = 0; ; index++) {
      const first = rests[0]!
      // Paths that reach one rest are equal from there.
      if (rests.every(rest => rest === first)) {
        return undefined
      }
      const location = this.#steps[first]?.retainer.location
      if (
        rests.some(
          rest =>
            !isSamePosition(this.#steps[rest]?.retainer.location, location),
        )
      ) {
        return index
      }
      for (let restIndex = 0; restIndex < rests.length; restIndex++) {
        rests[restIndex] = this.#rests[rests[restIndex]!]!
      }
    }
  }

  /**
   * Interns the path of the step through {@link edge}, held by
   * {@link retainer}, then {@link rest}.
   */
  #intern(
    edge: RetainerPathEdge,
    retainer: RetainerNode,
    rest: number,
    retainerLabel: string,
  ): number {
    const pathEdge =
      this.#isWithinDominator && edge.type === `element`
        ? ANY_ELEMENT_EDGE
        : edge
    const key = `${rest}\0${formatRetainerEdgeLabel(pathEdge, this.options)}\0${retainerLabel}`
    let path = this.#stepKeyToPath.get(key)
    if (path === undefined) {
      path = this.#steps.length
      this.#steps.push({ edge: pathEdge, retainer })
      this.#rests.push(rest)
      this.#stepKeyToPath.set(key, path)
    }
    return path
  }

  #stepKeysOf(
    { edge, retainer }: RetainerPathStep,
    context: ProfileToMdContext,
  ): { own: string; normalized: string } {
    const retainerKeys = this.options.entryMatchKeys(retainer, context)
    return {
      own: `${formatRetainerEdge(edge, ({ name }) => name)}\0${retainerKeys.ownNameAndLocation}`,
      normalized: `${retainerEdgeMatchKey(edge, context)}\0${retainerKeys.nameAndLocation}`,
    }
  }

  #keyId(key: string): number {
    let id = this.#keyToId.get(key)
    if (id === undefined) {
      id = this.#keyToId.size + 2
      this.#keyToId.set(key, id)
    }
    return id
  }

  #locatedPathOf(path: number): number {
    const unlocated: number[] = []
    let located = this.#pathToLocated[path]
    while (located === undefined) {
      if (this.#steps[path]!.retainer.location?.line !== undefined) {
        located = path
        break
      }
      unlocated.push(path)
      path = this.#rests[path]!
      located = this.#pathToLocated[path]
    }
    this.#pathToLocated[path] = located
    for (const unlocatedPath of unlocated) {
      this.#pathToLocated[unlocatedPath] = located
    }
    return located
  }
}

const ANY_ELEMENT_EDGE: RetainerPathEdge = { type: `any-element` }

const GC_ROOT_RETAINER: RetainerNode = { id: 0, name: GC_ROOT_NAME }

/**
 * The key a retainer edge matches by, with the run-varying identifier the
 * origin strips from a property's name stripped.
 */
export const retainerEdgeMatchKey = (
  edge: RetainerPathEdge,
  { origin }: ProfileToMdContext,
): string =>
  formatRetainerEdge(edge, ({ name }) =>
    originSpecOf(origin).matchHeapSnapshotEdgeName(name),
  )

/** Whether two locations are at one position, or both have no line. */
const isSamePosition = (
  left: SourceLocation | undefined,
  right: SourceLocation | undefined,
): boolean =>
  left?.line === undefined || right?.line === undefined
    ? left?.line === right?.line
    : left.line === right.line &&
      left.column === right.column &&
      sourceReferenceKind(left) === sourceReferenceKind(right) &&
      sourceReferenceId(left) === sourceReferenceId(right)

/** One side's nodes of an entity that share a retainer path. */
export type RetainerGroup = {
  /** The {@link RetainerPaths} ID of the path. */
  path: number

  selfSize: number

  /**
   * The group's first node, for a group whose nodes also share its name,
   * category, and location.
   */
  node?: AggregatedHeapSnapshotNode
}

export type DiffedConstructorRetainerGroup = (
  DiffedInstanceGroup | DiffedJointlyRetainedNodeGroup
) & {
  /** The group's first node. */
  nodeOrdinal: number

  nodeCount: number
}

/** One side's instances of a constructor that share a retainer path. */
type DiffedInstanceGroup = RetainerGroup & {
  node?: undefined

  /**
   * The summed retained sizes of the instances. Instances with one path can't
   * dominate one another, so their retained nodes are disjoint.
   */
  retainedSize: number
}

/**
 * One side's jointly retained nodes of a constructor that share a retainer path,
 * name, category, and location. They are not instances, so they add no self size.
 */
type DiffedJointlyRetainedNodeGroup = RetainerGroup & {
  node: AggregatedHeapSnapshotNode
  selfSize: 0

  retainedSize: number
}

/** Pairs a constructor's shown retainer groups across a diff's sides. */
export const matchConstructorRetainerGroups = (
  diff: AggregatedHeapSnapshotDiff,
  constructor: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>,
  retainerPaths: DiffRetainerPaths,
  options: FormattingProfileToMdOptions,
): EntryDiff<DiffedConstructorRetainerGroup>[] =>
  matchRetainerGroups(
    {
      base: groupConstructorNodes(
        diff.base,
        constructor.base,
        formatRetainerName(constructor, options),
        retainerPaths.paths,
        options,
      ),
      current: groupConstructorNodes(
        diff.current,
        constructor.current,
        formatRetainerName(constructor, options),
        retainerPaths.paths,
        options,
      ),
    },
    diff,
    retainerPaths.paths,
    options,
  )

/**
 * Groups a constructor's shown instances in {@link snapshot} by their retainer
 * paths, and its jointly retained nodes by theirs.
 */
export const groupConstructorNodes = (
  snapshot: PathSnapshot &
    Pick<AggregatedHeapSnapshot, `nodeOf` | `context` | `isInternalNode`>,
  constructor:
    | Pick<
        AggregatedHeapSnapshotConstructor,
        `instances` | `jointlyRetainedOrdinals`
      >
    | undefined,
  constructorName: string,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedConstructorRetainerGroup[] => [
  ...groupInstancesByPath(
    (constructor?.instances ?? []).filter(instance =>
      options.showEntry(instance, snapshot.context),
    ),
    paths.pathOfNodeIn(snapshot),
  ),
  ...groupJointlyRetainedNodes(
    snapshot,
    constructor?.jointlyRetainedOrdinals ?? [],
    constructorName,
    paths,
    options,
  ),
]

/**
 * Groups an entity's shown jointly retained nodes by their names, categories,
 * locations, and retainer paths.
 */
const groupJointlyRetainedNodes = (
  snapshot: PathSnapshot &
    Pick<AggregatedHeapSnapshot, `nodeOf` | `context` | `isInternalNode`>,
  jointlyRetainedOrdinals: readonly number[],
  entityName: string,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedConstructorRetainerGroup[] => {
  const keyToGroup = new Map<number | string, DiffedConstructorRetainerGroup>()
  for (const nodeOrdinal of jointlyRetainedOrdinals) {
    const node = snapshot.nodeOf(nodeOrdinal, options)
    if (!isShownRetainedNode(node, snapshot, options)) {
      continue
    }
    const path = paths.pathOfJointlyRetainedNodeIn(
      snapshot,
      nodeOrdinal,
      entityName,
    )
    const key = retainerGroupKey(path, node)
    let group = keyToGroup.get(key)
    if (!group) {
      group = {
        path,
        node,
        nodeOrdinal,
        nodeCount: 0,
        selfSize: 0,
        retainedSize: 0,
      }
      keyToGroup.set(key, group)
    }
    group.nodeCount++
    group.retainedSize += node.retainedSize
  }
  return [...keyToGroup.values()]
}

/** Groups {@link instances} by the retainer paths {@link pathOf} interns. */
const groupInstancesByPath = (
  instances: readonly AggregatedHeapSnapshotNode[],
  pathOf: (nodeOrdinal: number) => number,
): DiffedConstructorRetainerGroup[] => {
  const pathToGroup = new Map<number, DiffedConstructorRetainerGroup>()
  for (const instance of instances) {
    const path = pathOf(instance.id)
    let group = pathToGroup.get(path)
    if (!group) {
      group = {
        path,
        nodeOrdinal: instance.id,
        nodeCount: 0,
        selfSize: 0,
        retainedSize: 0,
      }
      pathToGroup.set(path, group)
    }
    group.nodeCount++
    group.selfSize += instance.selfSize
    group.retainedSize += instance.retainedSize
  }
  return [...pathToGroup.values()]
}

/**
 * One side's retained nodes of a function that share a name, a category, a
 * location, and a retainer path within the instance retaining them.
 */
export type DiffedRetainedNodeGroup = RetainerGroup & {
  node: AggregatedHeapSnapshotNode

  /**
   * The summed retained sizes of the nodes. Nodes with one path can't dominate
   * one another, so their retained nodes are disjoint.
   */
  retainedSize: number
}

/** Pairs a function's shown retained node groups across a diff's sides. */
export const matchFunctionRetainedNodeGroups = (
  diff: AggregatedHeapSnapshotDiff,
  fn: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>,
  retainerPaths: DiffRetainerPaths,
  options: FormattingProfileToMdOptions,
): EntryDiff<DiffedRetainedNodeGroup>[] =>
  matchRetainerGroups(
    {
      base: groupFunctionRetainedNodes(
        diff,
        fn,
        `base`,
        retainerPaths,
        options,
      ),
      current: groupFunctionRetainedNodes(
        diff,
        fn,
        `current`,
        retainerPaths,
        options,
      ),
    },
    diff,
    retainerPaths.within.paths,
    options,
  )

/**
 * Groups one side's shown retained nodes of a function by their names,
 * categories, locations, and retainer paths within the instances retaining
 * them. The elements of one array share a path, so they share a group.
 */
export const groupFunctionRetainedNodes = (
  diff: AggregatedHeapSnapshotDiff,
  fn: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>,
  side: `base` | `current`,
  retainerPaths: DiffRetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedRetainedNodeGroup[] => {
  const entity = fn[side]
  if (!entity) {
    return []
  }
  const pathOf = newRetainedNodePathOf(entity, side, retainerPaths, options)
  const keyToGroup = new Map<number | string, DiffedRetainedNodeGroup>()
  for (const retainedNode of shownRetainedNodes(entity, diff[side], options)) {
    const { node } = retainedNode
    const path = pathOf(retainedNode)
    const key = retainerGroupKey(path, node)
    const group = keyToGroup.get(key)
    if (group) {
      group.selfSize += node.selfSize
      group.retainedSize += node.retainedSize
    } else {
      const { selfSize, retainedSize } = node
      keyToGroup.set(key, { path, node, selfSize, retainedSize })
    }
  }
  return [...keyToGroup.values()]
}

/**
 * Returns the function that interns a function's retained node's path within
 * what retains it. A jointly retained node's path ends at the function, through
 * a step recording that every path passes through an instance of it.
 */
const newRetainedNodePathOf = (
  fn: DiffedHeapSnapshotFunction,
  side: `base` | `current`,
  { within }: DiffRetainerPaths,
  options: FormattingProfileToMdOptions,
): ((retainedNode: ShownRetainedNode) => number) => {
  const pathWithin = within[side]
  const stepToFunction: RetainerPathStep = {
    edge: {
      type: `several-instance-paths`,
      entityName: formatRetainerName(fn, options),
    },
    retainer: { id: fn.id, name: fn.name, location: fn.location },
  }
  return ({ node, retainingOrdinal, isJointlyRetained }) => {
    const path = pathWithin(node.id, retainingOrdinal)
    return isJointlyRetained
      ? within.paths.pathEndingWith(path, stepToFunction)
      : path
  }
}

/**
 * Identifies a retainer group among one side's groups by its path and, when it
 * has one, its node's name, category, and location.
 */
const retainerGroupKey = (
  path: number,
  node: AggregatedHeapSnapshotNode | undefined,
): number | string =>
  node
    ? `${path}\0${node.category}\0${nodeKey(node.name, node.location)}`
    : path

/**
 * Pairs an entity's retainer groups across a diff's sides by their retainer
 * paths, and by what their nodes share besides their paths.
 *
 * Groups with the same path and exact node key pair first. The rest pair the
 * way functions do: by keys built from each step's edge and its retainer's
 * match key, which ignore positions, and from their nodes' match keys. Among
 * several groups of one key, they pair by the position of the first step whose
 * position differs among them. When none does, they pair by their nodes'
 * positions if every node has a line. A
 * run of groups whose paths reach into one file then pairs across an edit that
 * moved them. A property edge matches by its name without the run-varying
 * identifier the origin strips from it.
 */
export const matchRetainerGroups = <Group extends RetainerGroup>(
  groups: Record<`base` | `current`, Group[]>,
  {
    base,
    current,
  }: Record<`base` | `current`, { context: ProfileToMdContext }>,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): EntryDiff<Group>[] => {
  const { paired, leftovers } = pairGroupsByKey(groups.base, groups.current)
  const entries = locatedRetainerGroupEntries(
    { groups: leftovers.base, context: base.context },
    { groups: leftovers.current, context: current.context },
    paths,
    options,
  )
  for (const {
    base: baseEntry,
    current: currentEntry,
    byPosition,
  } of matchDiffedEntries(
    entries.base,
    entries.current,
    entry => entry.keys,
    entry => entry.keys,
  )) {
    paired.push({
      base: baseEntry?.group,
      current: currentEntry?.group,
      byPosition,
    })
  }
  return paired
}

/**
 * Pairs the groups with the same key, keeping each side's leftovers in order.
 * A side has one group per key.
 */
const pairGroupsByKey = <Group extends RetainerGroup>(
  baseGroups: Group[],
  currentGroups: Group[],
): {
  paired: EntryDiff<Group>[]
  leftovers: Record<`base` | `current`, Group[]>
} => {
  const paired: EntryDiff<Group>[] = []
  const keyOf = ({ path, node }: Group) => retainerGroupKey(path, node)
  const currentByKey = new Map(
    currentGroups.map(group => [keyOf(group), group]),
  )
  const leftoverBase: Group[] = []
  for (const group of baseGroups) {
    const key = keyOf(group)
    const counterpart = currentByKey.get(key)
    if (counterpart) {
      paired.push({ base: group, current: counterpart, byPosition: false })
      currentByKey.delete(key)
    } else {
      leftoverBase.push(group)
    }
  }
  return {
    paired,
    leftovers: { base: leftoverBase, current: [...currentByKey.values()] },
  }
}

/** One side's groups of nodes sharing a retainer path. */
type RetainerGroupSide<Group extends RetainerGroup> = {
  groups: Group[]
  context: ProfileToMdContext
}

type RetainerGroupEntry<Group> = {
  group: Group
  keys: DiffedMatchKeys
  location?: SourceLocation
}

/**
 * Each side's groups with their keys, located at the first step whose position
 * differs among the groups of their key on both sides. Groups whose key no
 * other group shares, or whose steps share every position, are located at
 * their nodes' positions when every node of the key has a line, and at their
 * first step with a line otherwise.
 */
const locatedRetainerGroupEntries = <Group extends RetainerGroup>(
  base: RetainerGroupSide<Group>,
  current: RetainerGroupSide<Group>,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): {
  base: RetainerGroupEntry<Group>[]
  current: RetainerGroupEntry<Group>[]
} => {
  const entriesOf = ({
    groups,
    context,
  }: RetainerGroupSide<Group>): RetainerGroupEntry<Group>[] =>
    groups.map(group => {
      const pathKeys = paths.keysOf(group.path, context)
      const { node } = group
      if (!node) {
        return { group, keys: pathKeys }
      }
      // Nodes match by their category, and by their name and location's own
      // values first, then by the match key the origin normalizes them to.
      const nodeKeys = options.entryMatchKeys(node, context)
      return {
        group,
        keys: {
          ownNameAndLocation: `${pathKeys.ownNameAndLocation}\0${node.category}\0${nodeKeys.ownNameAndLocation}`,
          nameAndLocation: `${pathKeys.nameAndLocation}\0${node.category}\0${nodeKeys.nameAndLocation}`,
        },
      }
    })
  const entries = { base: entriesOf(base), current: entriesOf(current) }

  const keyToEntries = Map.groupBy(
    [...entries.base, ...entries.current],
    entry => entry.keys.nameAndLocation,
  )
  for (const keyEntries of keyToEntries.values()) {
    const differingStepIndex =
      keyEntries.length > 1
        ? paths.firstDifferingStepIndex(
            keyEntries.map(({ group }) => group.path),
          )
        : undefined
    // Positions of different sources would pair arbitrarily, so the groups
    // of a key are located at their nodes only when every node has a line.
    const isNodeLocated =
      differingStepIndex === undefined &&
      keyEntries.every(({ group }) => group.node?.location?.line !== undefined)
    for (const entry of keyEntries) {
      entry.location = isNodeLocated
        ? entry.group.node!.location
        : paths.locationAt(entry.group.path, differingStepIndex)
    }
  }
  return entries
}
