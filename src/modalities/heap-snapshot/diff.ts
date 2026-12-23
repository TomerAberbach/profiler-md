import { compareStrings } from '../../helpers/compare.ts'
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
  compareOwnKeys,
  copyMergedIdentities,
  matchByKey,
  matchDiffedEntries,
  matchDiffedInputEntries,
  matchDiffedMaps,
  unpairedEntries,
} from '../diff.ts'
import type { View } from '../view.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotEntity,
  AggregatedHeapSnapshotNode,
  AggregatedHeapSnapshotRetainingEntity,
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
import { largestCategoryOf } from './categorize.ts'
import type { HeapSnapshotNodeCategory, RetainerNode } from './type.ts'

export type AggregatedHeapSnapshotDiff = {
  type: View[`type`]
  base: AggregatedHeapSnapshot
  current: AggregatedHeapSnapshot
  nodeCategoryToStats: Map<HeapSnapshotNodeCategory, Diff<NodeStats>>
  constructors: AggregatedHeapSnapshotEntityDiff[]
  functions: AggregatedHeapSnapshotEntityDiff[]
}

/**
 * One side's data for a diffed entity.
 *
 * The `id` is an ordinal within that side's snapshot, so it never compares
 * across the two snapshots.
 */
export type DiffedHeapSnapshotEntity = AggregatedHeapSnapshotRetainingEntity & {
  /**
   * Whether the entity merges several entities of its side, so the entry match
   * names and locates it.
   */
  merged?: boolean
}

/**
 * The name, category, and locations are the current side's, or the base side's
 * when the current side lacks the entity.
 */
export type AggregatedHeapSnapshotEntityDiff = {
  name: string
  category: HeapSnapshotNodeCategory

  /** The file reference the {@link name} parses as, when it is URL-shaped. */
  nameLocation?: FileReference

  location?: SourceLocation
} & Diff<DiffedHeapSnapshotEntity>

export const diffAggregatedHeapSnapshots = (
  base: AggregatedHeapSnapshot,
  current: AggregatedHeapSnapshot,
  options: FormattingProfileToMdOptions,
): AggregatedHeapSnapshotDiff => {
  const constructors = matchDiffedEntities(
    base,
    current,
    snapshot => snapshot.constructors,
    options,
  )
  const functions = matchDiffedEntities(
    base,
    current,
    snapshot => snapshot.functions,
    options,
  )
  const entities = [...constructors, ...functions]
  assignMergedRetentions(base, `base`, entities)
  assignMergedRetentions(current, `current`, entities)
  return {
    type: `diff`,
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

/** {@link snapshot} as the current side of a diff with an empty base side. */
export const currentHeapSnapshot = (
  snapshot: AggregatedHeapSnapshot,
): AggregatedHeapSnapshotDiff => ({
  type: `single`,
  base: {
    ...snapshot,
    heldSize: 0,
    edgeCount: 0,
    nodeCategoryToStats: new Map(),
    unreachableStats: { size: 0, nodeCount: 0 },
    constructors: [],
    functions: [],
    strings: [],
  },
  current: snapshot,
  nodeCategoryToStats: matchDiffedMaps([], snapshot.nodeCategoryToStats),
  constructors: snapshot.constructors.map(current =>
    entityDiffOf(undefined, current),
  ),
  functions: snapshot.functions.map(current =>
    entityDiffOf(undefined, current),
  ),
})

/**
 * Assigns a side's merged entities' retentions from one pass, so they count the
 * nodes their unmerged entities retain only together.
 */
const assignMergedRetentions = (
  { retentionsOf }: Pick<AggregatedHeapSnapshot, `retentionsOf`>,
  side: `base` | `current`,
  entities: AggregatedHeapSnapshotEntityDiff[],
): void => {
  const mergedEntities = entities
    .map(entity => entity[side])
    .filter(entity => entity !== undefined)
    .filter(({ merged }) => merged)
  if (mergedEntities.length === 0) {
    return
  }
  const retentions = retentionsOf(
    mergedEntities.map(({ instanceOrdinals }) => instanceOrdinals),
  )
  for (const [index, entity] of mergedEntities.entries()) {
    Object.assign(entity, retentions[index])
  }
}

const matchDiffedEntities = (
  base: AggregatedHeapSnapshot,
  current: AggregatedHeapSnapshot,
  entitiesOf: (
    snapshot: AggregatedHeapSnapshot,
  ) => AggregatedHeapSnapshotRetainingEntity[],
  options: FormattingProfileToMdOptions,
): AggregatedHeapSnapshotEntityDiff[] => {
  const baseEntities = entitiesOf(base)
  const currentEntities = entitiesOf(current)
  const matches = matchDiffedInputEntries(
    {
      context: base.context,
      entries: mergeLinelessEntities(
        baseEntities,
        base.context,
        linelessOwnKeys(currentEntities, current.context, options),
        options,
      ),
    },
    {
      context: current.context,
      entries: mergeLinelessEntities(
        currentEntities,
        current.context,
        linelessOwnKeys(baseEntities, base.context, options),
        options,
      ),
    },
    options,
  )
  copyMergedIdentities(matches)
  return matches.map(({ base, current }) => entityDiffOf(base, current))
}

const entityDiffOf = (
  base: DiffedHeapSnapshotEntity | undefined,
  current: DiffedHeapSnapshotEntity | undefined,
): AggregatedHeapSnapshotEntityDiff => {
  const { name, nameLocation, location, category } = (current ?? base)!
  return { name, nameLocation, location, category, base, current }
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

/**
 * Copies a side's entities, merging those that share a match key, have no line,
 * and that the other side lacks, because the diff has nothing to pair them by.
 * The JVM includes an address in the names of the hidden classes it generates
 * for lambdas, so one class's lambdas share a match key.
 *
 * {@link diffAggregatedHeapSnapshots} assigns a merged entity's retention.
 */
const mergeLinelessEntities = (
  entities: readonly AggregatedHeapSnapshotRetainingEntity[],
  context: ProfileToMdContext,
  otherSideKeys: ReadonlySet<string>,
  options: FormattingProfileToMdOptions,
): DiffedHeapSnapshotEntity[] => {
  const groups: AggregatedHeapSnapshotRetainingEntity[][] = []
  const keyToGroup = new Map<string, AggregatedHeapSnapshotRetainingEntity[]>()
  for (const entity of entities) {
    const group = [entity]
    if (entity.location?.line === undefined) {
      const keys = options.entryMatchKeys(entity, context)
      if (!otherSideKeys.has(keys.ownNameAndLocation)) {
        const existing = keyToGroup.get(keys.nameAndLocation)
        if (existing) {
          existing.push(entity)
          continue
        }
        keyToGroup.set(keys.nameAndLocation, group)
      }
    }
    groups.push(group)
  }
  return groups.map(group =>
    group.length === 1
      ? { ...group[0]! }
      : mergeEntities(group, context, options),
  )
}

/**
 * Merges entities that share a match key into one with the entry match's name
 * and location, because each one's own contain the per-run part they differ in.
 * They can be categorized differently, so it takes the category holding the most
 * of their self size.
 */
const mergeEntities = (
  entities: readonly AggregatedHeapSnapshotRetainingEntity[],
  context: ProfileToMdContext,
  options: FormattingProfileToMdOptions,
): DiffedHeapSnapshotEntity => {
  const merged: DiffedHeapSnapshotEntity = { ...entities[0]!, merged: true }
  // Caches the match keys of the first entity's own name and location, so the
  // diff pairs the merged entity by those.
  const { name, location } = options.entryMatchKeys(merged, context)
  merged.name = name
  merged.nameLocation &&= absoluteFileReference(name)
  merged.location = withSourceReferenceId(merged.location, location)
  merged.category = largestCategoryOf(
    entities,
    ({ category }) => category,
    ({ selfSize }) => selfSize,
  )
  merged.selfSize = entities.reduce((sum, { selfSize }) => sum + selfSize, 0)
  merged.instanceOrdinals = entities.flatMap(
    ({ instanceOrdinals }) => instanceOrdinals,
  )
  return merged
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
 * through others.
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
    // The GC root dominates itself.
    while (ordinalToPath[ordinal] === UNSET && chain.at(-1) !== ordinal) {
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

/** Strings cut to the same prefix share a key only if their sizes are equal. */
export const stringValueKey = ({
  name,
  fullValue = name!,
  valueType,
  selfSize,
}: AggregatedHeapSnapshotString): string =>
  valueType === `prefix` ? `${selfSize}:${fullValue}` : fullValue

export type MergedHeapSnapshotString = Omit<
  AggregatedHeapSnapshotEntity,
  `id` | `retainedSize`
> & {
  instanceOrdinals: number[]
}

export const mergeStrings = <Key>(
  strings: AggregatedHeapSnapshotString[],
  keyOf: (string: AggregatedHeapSnapshotString) => Key,
): Map<Key, MergedHeapSnapshotString> => {
  const keyToMerged = new Map<Key, MergedHeapSnapshotString>()
  for (const [key, group] of Map.groupBy(strings, keyOf)) {
    keyToMerged.set(key, {
      type: `node`,
      name: group[0]!.name,
      category: largestCategoryOf(
        group,
        ({ category }) => category,
        ({ selfSize }) => selfSize,
      ),
      selfSize: group.reduce((sum, { selfSize }) => sum + selfSize, 0),
      instanceOrdinals: group.map(string => string.id),
    })
  }
  return keyToMerged
}

export type PathSnapshot = Pick<
  AggregatedHeapSnapshot,
  `nodeCount` | `retainerHopOf` | `dominatorOf` | `retainerOf`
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

  public readonly options: FormattingProfileToMdOptions

  /** By path ID, each path's first step and the ID of the rest. */
  readonly #steps: (RetainerPathStep | undefined)[] = [undefined, undefined]
  readonly #rests: number[] = [-1, -1]

  /** The ID of each interned string, which is its index in `#strings`. */
  readonly #stringToId = new Map([[``, 0]])
  readonly #strings: string[] = [``]
  readonly #propertyNameToLabelId = new Map<string, number>()

  /** By path ID, the ID of its first retainer's label and its number of steps. */
  readonly #retainerLabelIds: number[] = [0, 0]
  readonly #lengths: number[] = [0, 0]

  /**
   * By path ID, the ID of a path that following the rests reaches, chosen so
   * jumps and rests reach any of them in logarithmically many steps, see
   * https://doi.org/10.1016/0020-0190(83)90106-0.
   */
  readonly #jumps: number[] = [RetainerPaths.ROOT, RetainerPaths.UNREACHABLE]
  readonly #stepKeyToPath = new Map<string, number>()

  /** By path ID, the ID of the path from its first step with a line. */
  readonly #pathToLocated: number[] = [
    RetainerPaths.ROOT,
    RetainerPaths.UNREACHABLE,
  ]

  /** By path ID, the ID of the path with each element edge as any element. */
  readonly #pathToAnyElements: number[] = [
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

  readonly #snapshotToPathOf = new Map<
    PathSnapshot,
    (nodeOrdinal: number) => number
  >()

  public constructor(options: FormattingProfileToMdOptions) {
    this.options = options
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
      false,
    )
    return nodeOrdinal => {
      ordinalToPath ??= new Int32Array(snapshot.nodeCount).fill(-1)
      return walk(nodeOrdinal)
    }
  }

  /**
   * Returns a function that interns the retainer path of a node of
   * {@link snapshot} up to one of its dominators, followed by the path
   * {@link dominatorPathOf} returns, which is empty by default. The path is
   * memoized per node while the dominator stays the same.
   */
  public pathWithinNodeIn(
    snapshot: PathSnapshot,
    dominatorPathOf: (dominatorOrdinal: number) => number = () =>
      RetainerPaths.ROOT,
  ): (nodeOrdinal: number, dominatorOrdinal: number) => number {
    // Sparse, since it holds the paths within one dominator.
    const ordinalToPath = new Map<number, number>()
    let dominatorOrdinal = -1
    let dominatorPath: number = RetainerPaths.ROOT
    const walk = this.#pathWalker(
      snapshot,
      ordinal =>
        ordinal === dominatorOrdinal
          ? dominatorPath
          : (ordinalToPath.get(ordinal) ?? -1),
      (ordinal, path) => {
        ordinalToPath.set(ordinal, path)
      },
      true,
    )
    return (nodeOrdinal, withinOrdinal) => {
      if (withinOrdinal !== dominatorOrdinal) {
        ordinalToPath.clear()
        dominatorOrdinal = withinOrdinal
        dominatorPath = dominatorPathOf(withinOrdinal)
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
    isWithinDominator: boolean,
  ): (nodeOrdinal: number) => number {
    // Sparse, since a path reaches few of the nodes.
    const ordinalToRetainer: RetainerNode[] = []
    const ordinalToRetainerLabelId: number[] = []
    const ordinals: number[] = []
    const hops: RetainerHop[] = []
    return nodeOrdinal => {
      let ordinal = nodeOrdinal
      let path = memoizedPathOf(ordinal)
      while (path === -1) {
        const hop = snapshot.retainerHopOf(ordinal)
        if (!hop) {
          path =
            snapshot.dominatorOf(ordinal) === -1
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
        // bookkeeping that never points to user code. The part of
        // a path within a dominator ends before the internal nodes near the GC
        // root, so it keeps every step.
        const isRestEmpty = path === RetainerPaths.ROOT && !isWithinDominator
        if (!(isRestEmpty && internal)) {
          // A dominator retains many nodes, so it's read and its label
          // formatted once. Formats name the GC root differently or not at
          // all, so every path names it alike.
          ordinalToRetainer[dominatorOrdinal] ??=
            dominatorOrdinal === GC_ROOT_RETAINER.id
              ? GC_ROOT_RETAINER
              : snapshot.retainerOf(dominatorOrdinal)
          const retainer = ordinalToRetainer[dominatorOrdinal]
          ordinalToRetainerLabelId[dominatorOrdinal] ??=
            this.#retainerLabelId(retainer)
          path = this.#intern(
            edge,
            retainer,
            path,
            ordinalToRetainerLabelId[dominatorOrdinal],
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
      path = this.#intern(edge, retainer, path)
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
    )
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
   * Compares two paths by their number of steps, then by the outermost of their
   * formatted steps that differs.
   */
  public compare(left: number, right: number): number {
    const order = this.#lengths[left]! - this.#lengths[right]!
    if (order !== 0 || left === right) {
      return order
    }
    // Paths of one length jump to paths of one length. Following the rests
    // alone would walk whole linked lists to compare a node of each.
    while (this.#rests[left] !== this.#rests[right]) {
      const paths =
        this.#jumps[left] === this.#jumps[right] ? this.#rests : this.#jumps
      left = paths[left]!
      right = paths[right]!
    }
    const leftStep = this.#steps[left]
    const rightStep = this.#steps[right]
    return leftStep && rightStep
      ? this.#compareEdges(leftStep.edge, rightStep.edge) ||
          compareStrings(
            this.#strings[this.#retainerLabelIds[left]!]!,
            this.#strings[this.#retainerLabelIds[right]!]!,
          )
      : // One is the root path and the other an unreachable node's.
        left - right
  }

  #compareEdges(left: RetainerPathEdge, right: RetainerPathEdge): number {
    return left.type === `element` && right.type === `element`
      ? (left.index ?? -1) - (right.index ?? -1)
      : compareStrings(left.type, right.type) ||
          compareStrings(
            formatRetainerEdgeLabel(left, this.options),
            formatRetainerEdgeLabel(right, this.options),
          )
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
      return this.#steps[this.#pathToLocated[path]!]?.retainer.location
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

  #intern(
    edge: RetainerPathEdge,
    retainer: RetainerNode,
    rest: number,
    retainerLabelId: number = this.#retainerLabelId(retainer),
  ): number {
    const key = `${rest}\0${this.#edgeLabelId(edge)}\0${retainerLabelId}`
    let path = this.#stepKeyToPath.get(key)
    if (path === undefined) {
      path = this.#steps.length
      this.#steps.push({ edge, retainer })
      this.#rests.push(rest)
      this.#retainerLabelIds.push(retainerLabelId)
      this.#lengths.push(this.#lengths[rest]! + 1)
      this.#jumps.push(this.#jumpFrom(rest))
      this.#pathToLocated.push(
        retainer.location?.line === undefined
          ? this.#pathToLocated[rest]!
          : path,
      )
      this.#stepKeyToPath.set(key, path)
    }
    return path
  }

  #retainerLabelId(retainer: RetainerNode): number {
    return this.stringId(formatRetainerLabel(retainer, this.options))
  }

  #edgeLabelId(edge: RetainerPathEdge): number {
    if (edge.type !== `property` || edge.nameLocation) {
      return this.stringId(formatRetainerEdgeLabel(edge, this.options))
    }
    // Many edges share one name string, whose hash is computed once, where a
    // label formatted per edge is hashed each time.
    let id = this.#propertyNameToLabelId.get(edge.name)
    if (id === undefined) {
      id = this.stringId(formatRetainerEdgeLabel(edge, this.options))
      this.#propertyNameToLabelId.set(edge.name, id)
    }
    return id
  }

  /**
   * Interns a string. A key built from the ID stays short, where many keys that
   * each contain one long string take memory quadratic in the input.
   */
  public stringId(string: string): number {
    let id = this.#stringToId.get(string)
    if (id === undefined) {
      id = this.#strings.length
      this.#strings.push(string)
      this.#stringToId.set(string, id)
    }
    return id
  }

  #jumpFrom(rest: number): number {
    const jump = this.#jumps[rest]!
    const nextJump = this.#jumps[jump]!
    const length = this.#lengths[jump]!
    return this.#lengths[rest]! - length === length - this.#lengths[nextJump]!
      ? nextJump
      : rest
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
}

const ANY_ELEMENT_EDGE: RetainerPathEdge = { type: `any-element` }

const GC_ROOT_RETAINER: RetainerNode = {
  type: `node`,
  id: 0,
  name: GC_ROOT_NAME,
}

/**
 * Returns a retainer edge's match key, without the run-varying identifier the
 * origin strips from a property's name.
 */
export const retainerEdgeMatchKey = (
  edge: RetainerPathEdge,
  { origin }: ProfileToMdContext,
): string =>
  formatRetainerEdge(
    edge,
    ({ name }) => originSpecOf(origin).matchHeapSnapshotEdgeName(name) ?? name,
  )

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

/** One side's nodes of an entity that share a retainer path, and their sizes. */
export type DiffedNodeGroup = RetainerGroup & {
  /** The group's first node. */
  nodeOrdinal: number

  nodeCount: number

  /**
   * The summed retained sizes of the nodes. Nodes with one path can't dominate
   * one another, so their retained nodes are disjoint.
   */
  retainedSize: number
}

type PathedNode = {
  path: number
  node: AggregatedHeapSnapshotNode

  /** Whether the node is a constructor's instance, which groups by path alone. */
  isInstance: boolean
}

const groupNodes = (
  nodes: Iterable<PathedNode>,
  paths: RetainerPaths,
): DiffedNodeGroup[] => {
  const keyToGroup = new Map<number | string, DiffedNodeGroup>()
  for (const { path, node, isInstance } of nodes) {
    const sharedNode = isInstance ? undefined : node
    const key = retainerGroupKey(path, sharedNode, paths)
    let group = keyToGroup.get(key)
    if (!group) {
      group = {
        path,
        node: sharedNode,
        nodeOrdinal: node.id,
        nodeCount: 0,
        selfSize: 0,
        retainedSize: 0,
      }
      keyToGroup.set(key, group)
    }
    group.nodeCount++
    group.selfSize += node.selfSize
    group.retainedSize += node.retainedSize
  }
  return [...keyToGroup.values()]
}

export const matchConstructorRetainerGroups = (
  diff: AggregatedHeapSnapshotDiff,
  constructor: AggregatedHeapSnapshotEntityDiff,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): EntryDiff<DiffedNodeGroup>[] =>
  matchRetainerGroups(
    {
      base: groupConstructorNodes(
        diff.base,
        constructor.base,
        formatRetainerName(constructor, options),
        paths,
        options,
      ),
      current: groupConstructorNodes(
        diff.current,
        constructor.current,
        formatRetainerName(constructor, options),
        paths,
        options,
      ),
    },
    diff,
    paths,
    options,
  )

export const groupConstructorNodes = (
  snapshot: PathSnapshot &
    Pick<
      AggregatedHeapSnapshot,
      `nodeOf` | `instanceOf` | `context` | `isInternalNode`
    >,
  constructor:
    | Pick<
        AggregatedHeapSnapshotRetainingEntity,
        `instanceOrdinals` | `jointlyRetainedOrdinals`
      >
    | undefined,
  constructorName: string,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedNodeGroup[] => {
  const pathOf = paths.pathOfNodeIn(snapshot)
  return groupNodes(
    [
      ...(constructor?.instanceOrdinals ?? [])
        .map(snapshot.instanceOf)
        .filter(instance => options.showEntry(instance, snapshot.context))
        .map(node => ({ path: pathOf(node.id), node, isInstance: true })),
      ...(constructor?.jointlyRetainedOrdinals ?? [])
        .map(snapshot.nodeOf)
        .filter(node => isShownRetainedNode(node, snapshot, options))
        .map(node => ({
          path: paths.pathOfJointlyRetainedNodeIn(
            snapshot,
            node.id,
            constructorName,
          ),
          node,
          isInstance: false,
        })),
    ],
    paths,
  )
}

export const matchFunctionRetainedNodeGroups = (
  diff: AggregatedHeapSnapshotDiff,
  fn: AggregatedHeapSnapshotEntityDiff,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): EntryDiff<DiffedNodeGroup>[] =>
  matchRetainerGroups(
    {
      base: groupFunctionRetainedNodes(diff, fn, `base`, paths, options),
      current: groupFunctionRetainedNodes(diff, fn, `current`, paths, options),
    },
    diff,
    paths,
    options,
  )

export const groupFunctionRetainedNodes = (
  diff: AggregatedHeapSnapshotDiff,
  fn: AggregatedHeapSnapshotEntityDiff,
  side: `base` | `current`,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedNodeGroup[] => {
  const entity = fn[side]
  return entity
    ? groupRetainedNodes(
        entity,
        diff[side],
        newRetainedNodePathOf(entity, diff[side], paths, options),
        paths,
        options,
      )
    : []
}

/** Groups a function's retained nodes by their paths to the GC root. */
export const groupFunctionRetainedNodesByFullPath = (
  snapshot: AggregatedHeapSnapshot,
  fn: AggregatedHeapSnapshotRetainingEntity,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedNodeGroup[] => {
  const functionName = formatRetainerName(fn, options)
  const pathOf = paths.pathOfNodeIn(snapshot)
  const pathThroughJoint = paths.pathWithinNodeIn(
    snapshot,
    jointlyRetainedOrdinal =>
      paths.pathOfJointlyRetainedNodeIn(
        snapshot,
        jointlyRetainedOrdinal,
        functionName,
      ),
  )
  return groupRetainedNodes(
    fn,
    snapshot,
    ({ node, retainingOrdinal, isJointlyRetained }) =>
      isJointlyRetained
        ? pathThroughJoint(node.id, retainingOrdinal)
        : pathOf(node.id),
    paths,
    options,
  )
}

const groupRetainedNodes = (
  entity: Parameters<typeof shownRetainedNodes>[0],
  snapshot: Parameters<typeof shownRetainedNodes>[1],
  pathOf: (retainedNode: ShownRetainedNode) => number,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): DiffedNodeGroup[] =>
  groupNodes(
    Iterator.from(shownRetainedNodes(entity, snapshot, options)).map(
      retainedNode => ({
        path: pathOf(retainedNode),
        node: retainedNode.node,
        isInstance: false,
      }),
    ),
    paths,
  )

/**
 * Returns the function that interns a retained node's path within what retains
 * it.
 *
 * A jointly retained node's path ends at the function, through a step recording
 * that every path passes through an instance of it.
 */
const newRetainedNodePathOf = (
  fn: DiffedHeapSnapshotEntity,
  snapshot: PathSnapshot,
  paths: RetainerPaths,
  options: FormattingProfileToMdOptions,
): ((retainedNode: ShownRetainedNode) => number) => {
  const pathWithinInstance = paths.pathWithinNodeIn(snapshot)
  const stepToFunction = paths.pathOfSteps([
    {
      edge: {
        type: `several-instance-paths`,
        entityName: formatRetainerName(fn, options),
      },
      retainer: {
        type: `node`,
        id: fn.id,
        name: fn.name,
        location: fn.location,
      },
    },
  ])
  const pathThroughJoint = paths.pathWithinNodeIn(
    snapshot,
    () => stepToFunction,
  )
  return ({ node, retainingOrdinal, isJointlyRetained }) => {
    const pathOf = isJointlyRetained ? pathThroughJoint : pathWithinInstance
    return paths.withAnyElements(pathOf(node.id, retainingOrdinal))
  }
}

const retainerGroupKey = (
  path: number,
  node: AggregatedHeapSnapshotNode | undefined,
  paths: RetainerPaths,
): number | string =>
  node
    ? `${path}\0${node.category}\0${paths.stringId(nodeKey(node.name, node.location))}`
    : path

/**
 * Pairs an entity's retainer groups across a diff's sides by their retainer
 * paths, and by what their nodes share besides their paths.
 *
 * Groups with the same path and exact node key pair first. The rest pair the
 * way functions do: by keys that ignore positions, then among several groups of
 * one key by the position of the first step whose position differs among them.
 * A run of groups whose paths reach into one file then pairs across an edit
 * that moved them. When no step's position differs, they pair by their nodes'
 * positions if every node has a line.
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
  if (groups.base.length === 0) {
    // Skips computing the keys of every group of a single input.
    return groups.current.map(current => ({ current, byPosition: false }))
  }

  const matched = matchByKey(groups.base, groups.current, ({ path, node }) =>
    retainerGroupKey(path, node, paths),
  )
  const paired: EntryDiff<Group>[] = matched
    .filter(({ base, current }) => base && current)
    .map(pair => ({ ...pair, byPosition: false }))
  const leftovers = unpairedEntries(matched)
  if (leftovers.base.length === 0) {
    for (const current of leftovers.current) {
      paired.push({ current, byPosition: false })
    }
    return paired
  }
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
    (left, right) =>
      paths.compare(left.group.path, right.group.path) ||
      compareGroupNodes(left.group, right.group),
  )) {
    paired.push({
      base: baseEntry?.group,
      current: currentEntry?.group,
      byPosition,
    })
  }
  return paired
}

/** Groups of one path all have a node, or none does. */
const compareGroupNodes = (
  { node: left }: RetainerGroup,
  { node: right }: RetainerGroup,
): number =>
  left && right
    ? compareStrings(left.category, right.category) ||
      compareOwnKeys(left, right)
    : 0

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
