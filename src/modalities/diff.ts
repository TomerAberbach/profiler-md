import { alignPositions } from '../helpers/align.ts'
import { lastIndexWhere } from '../helpers/array.ts'
import { compareNumbered } from '../helpers/compare.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferenceId, sourceReferenceKind } from '../location.ts'
import type { FileReference, SourceLocation } from '../location.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileEntryModule,
  ProfileToMdContext,
  UncategorizedProfileEntry,
} from '../options.ts'
import { ownEntryMatchKey } from '../options.ts'
import { originSpecOf } from '../origins/index.ts'
import { moduleFileName } from './stack-frame.ts'

/**
 * A diff of matched entries.
 *
 * `byPosition` is true when several entries on either side share the match key
 * that matched it, so its pairing follows their positions.
 */
export type EntryDiff<Entry> = Diff<Entry> & { byPosition: boolean }

/** An entity's data on each side, absent on a side that lacks the entity. */
export type Diff<Value> = {
  base?: Value
  current?: Value
}

export const mapDiff = <Value extends object, Mapped>(
  { base, current }: Diff<Value>,
  map: (value: Value, side: keyof DiffSides) => Mapped,
): Diff<Mapped> => ({
  base: base && map(base, `base`),
  current: current && map(current, `current`),
})

/** Compares diffs by their current values, or a removed one's base value. */
export const compareDiffs =
  <Value>(
    compare: (left: Value, right: Value) => number,
  ): ((left: Diff<Value>, right: Diff<Value>) => number) =>
  (left, right) =>
    compare((left.current ?? left.base)!, (right.current ?? right.base)!)

export type DiffSides = {
  base: { context: ProfileToMdContext }
  current: { context: ProfileToMdContext }
}

/** Entries of an input, whose origin builds their match keys. */
export type InputEntries<Entry> = {
  context: ProfileToMdContext
  entries: Entry[]
}

export const matchDiffedInputEntries = <
  Entry extends UncategorizedProfileEntry,
>(
  base: InputEntries<Entry>,
  current: InputEntries<Entry>,
  options: Pick<
    FormattingProfileToMdOptions,
    `entryMatchKeys` | `resolveMatchLocation`
  >,
): EntryDiff<Entry>[] =>
  matchDiffedEntries(
    base.entries,
    current.entries,
    entry => options.entryMatchKeys(entry, base.context),
    entry => options.entryMatchKeys(entry, current.context),
    compareOwnKeys,
    matchLocationOf(options),
  )

/**
 * Orders the entries that a diff pairs in order.
 *
 * A compiler numbers functions in the order it generates them, so the order
 * pairs those of two builds. Entries whose own keys differ by a random address
 * pair arbitrarily, but alike whatever order the input recorded them in. A
 * merged entity is first, so it pairs with the other side's merged entity rather
 * than with one of its functions.
 */
export const compareOwnKeys = <
  Entry extends UncategorizedProfileEntry & { merged?: boolean },
>(
  left: Entry,
  right: Entry,
): number =>
  Number(!left.merged) - Number(!right.merged) ||
  compareNumbered(ownEntryMatchKey(left), ownEntryMatchKey(right))

/**
 * Returns the location of an entry that {@link matchDiffedEntries} pairs it by
 * across generated files, or `undefined` when no source map applies.
 */
const matchLocationOf = ({
  resolveMatchLocation,
}: Pick<FormattingProfileToMdOptions, `resolveMatchLocation`>):
  | ((entry: UncategorizedProfileEntry) => SourceLocation | undefined)
  | undefined =>
  resolveMatchLocation &&
  (({ location }) => location && resolveMatchLocation(location))

/**
 * Names and locates both entries of a pair as its merged entry, so the Markdown
 * shows one name and location for the pair.
 *
 * When both entries are merged, the current one's name and location apply.
 */
export const copyMergedIdentities = <
  Entry extends {
    name?: string
    displayName?: string
    nameLocation?: FileReference
    location?: SourceLocation
    merged?: boolean
  },
>(
  diffs: readonly Diff<Entry>[],
): void => {
  for (const { base, current } of diffs) {
    const merged = current?.merged ? current : base?.merged ? base : undefined
    const other = merged === base ? current : base
    if (merged && other) {
      other.name = merged.name
      other.location = merged.location
      // Assigns a display name or a name location only when an entry has one,
      // so an entry type that has none never gains the property.
      if (merged.displayName !== undefined) {
        other.displayName = merged.displayName
      }
      if (merged.nameLocation || other.nameLocation) {
        other.nameLocation = merged.nameLocation
      }
    }
  }
}

type DiffableEntry = {
  location?: DeepReadonly<SourceLocation> | undefined
  module?: DeepReadonly<ProfileEntryModule>
}

export type DiffedMatchKeys = {
  /** The key built from the entry's own name and location. */
  ownNameAndLocation: string

  /** The key built from the entry's `EntryMatch`. */
  nameAndLocation: string
}

/**
 * Pairs each side's entries by their own keys, then pairs the leftovers by the
 * keys built from their entry matches.
 *
 * An entry match can give distinct entities one key (e.g. Zig generic
 * instantiations whose compiler-assigned IDs it strips). Pairing by own keys
 * first pairs each entity on both sides with itself.
 *
 * The leftovers pair by the positions {@link leftoverLocationOf} returns for
 * them, their own by default. Several at one position pair in the order of
 * {@link compareTied}. Compare what identifies an entry, never its value or its
 * place in the input.
 *
 * The result has the order of the pairing by own keys, with a leftover pair in
 * its base entry's position.
 */
export const matchDiffedEntries = <Entry extends DiffableEntry>(
  baseEntries: Entry[],
  currentEntries: Entry[],
  baseMatchKeys: (entry: Entry) => DiffedMatchKeys,
  currentMatchKeys: (entry: Entry) => DiffedMatchKeys,
  compareTied: (left: Entry, right: Entry) => number,
  leftoverLocationOf: (entry: Entry) => DiffableEntry[`location`] = entry =>
    entry.location,
): EntryDiff<Entry>[] => {
  if (baseEntries.length === 0) {
    // Skips computing the match keys of a single input.
    return currentEntries.map(current => ({ current, byPosition: false }))
  }

  const matchedByOwnKeys = matchEntryGroups(
    baseEntries,
    currentEntries,
    entry => baseMatchKeys(entry).ownNameAndLocation,
    entry => currentMatchKeys(entry).ownNameAndLocation,
    compareTied,
  )

  const leftovers = unpairedEntries(matchedByOwnKeys)
  if (leftovers.base.length === 0 || leftovers.current.length === 0) {
    return matchedByOwnKeys
  }

  // When both sides have leftovers of one own key, the first pass aligned them
  // and rejected every pair between them. Pairing them by the entry match key
  // would undo that decision.
  const baseOwnKeys = leftovers.base.map(
    entry => baseMatchKeys(entry).ownNameAndLocation,
  )
  const currentOwnKeys = leftovers.current.map(
    entry => currentMatchKeys(entry).ownNameAndLocation,
  )
  const realignableBase = withoutKeysIn(
    leftovers.base,
    baseOwnKeys,
    new Set(currentOwnKeys),
  )
  const realignableCurrent = withoutKeysIn(
    leftovers.current,
    currentOwnKeys,
    new Set(baseOwnKeys),
  )
  if (realignableBase.length === 0 || realignableCurrent.length === 0) {
    return matchedByOwnKeys
  }

  const locate = (entry: Entry) => ({
    entry,
    location: leftoverLocationOf(entry),
    module: entry.module,
  })
  const leftoverMatched = matchEntryGroups(
    realignableBase.map(locate),
    realignableCurrent.map(locate),
    ({ entry }) => baseMatchKeys(entry).nameAndLocation,
    ({ entry }) => currentMatchKeys(entry).nameAndLocation,
    (left, right) => compareTied(left.entry, right.entry),
  ).map(({ base, current, byPosition }) => ({
    base: base?.entry,
    current: current?.entry,
    byPosition,
  }))
  return spliceLeftoverDiffs(matchedByOwnKeys, leftoverMatched)
}

export const unpairedEntries = <Entry>(
  diffs: Diff<Entry>[],
): { base: Entry[]; current: Entry[] } => {
  const base: Entry[] = []
  const current: Entry[] = []
  for (const diff of diffs) {
    if (!diff.current) {
      base.push(diff.base!)
    } else if (!diff.base) {
      current.push(diff.current)
    }
  }
  return { base, current }
}

const withoutKeysIn = <Entry>(
  entries: Entry[],
  keys: string[],
  excluded: Set<string>,
): Entry[] => entries.filter((_, index) => !excluded.has(keys[index]!))

/**
 * Replaces the one-sided diffs of `diffs` with `leftoverDiffs`, the diffs of
 * some of their entries. A leftover pair takes its base entry's position, and a
 * one-sided entry the leftover diffs leave unpaired or omit keeps its own.
 */
const spliceLeftoverDiffs = <Entry>(
  diffs: EntryDiff<Entry>[],
  leftoverDiffs: EntryDiff<Entry>[],
): EntryDiff<Entry>[] => {
  const leftoverDiffsByBase = new Map<Entry, EntryDiff<Entry>>()
  const pairedCurrent = new Set<Entry>()
  for (const diff of leftoverDiffs) {
    if (!diff.base) {
      continue
    }
    leftoverDiffsByBase.set(diff.base, diff)
    if (diff.current) {
      pairedCurrent.add(diff.current)
    }
  }

  const spliced: EntryDiff<Entry>[] = []
  for (const diff of diffs) {
    if (diff.base && diff.current) {
      spliced.push(diff)
    } else if (diff.base) {
      spliced.push(leftoverDiffsByBase.get(diff.base) ?? diff)
    } else if (!pairedCurrent.has(diff.current!)) {
      spliced.push(diff)
    }
  }
  return spliced
}

/**
 * Matches each side's entries by key.
 *
 * Several entries can share one key (e.g. Julia methods of one function defined
 * at different lines of the same file, whose match key ignores line and
 * column). {@link pairGroups} pairs those.
 */
const matchEntryGroups = <Entry extends DiffableEntry>(
  baseEntries: Entry[],
  currentEntries: Entry[],
  baseMatchKey: (entry: Entry) => string,
  currentMatchKey: (entry: Entry) => string,
  compareTied: (left: Entry, right: Entry) => number,
): EntryDiff<Entry>[] => {
  const baseByKey = Map.groupBy(baseEntries, baseMatchKey)
  const currentByKey = Map.groupBy(currentEntries, currentMatchKey)
  const lineWeight = Math.max(
    positionLineWeight(baseEntries),
    positionLineWeight(currentEntries),
  )
  const anchors = fileAnchors(baseByKey, currentByKey, lineWeight)

  const matched: EntryDiff<Entry>[] = []
  for (const [key, baseGroup] of baseByKey) {
    const currentGroup = currentByKey.get(key)
    if (!currentGroup) {
      matched.push(
        ...baseGroup.map(base => ({
          base,
          current: undefined,
          byPosition: false,
        })),
      )
      continue
    }
    currentByKey.delete(key)
    matched.push(
      ...pairGroups(baseGroup, currentGroup, lineWeight, anchors, compareTied),
    )
  }
  for (const currentGroup of currentByKey.values()) {
    matched.push(
      ...currentGroup.map(current => ({
        base: undefined,
        current,
        byPosition: false,
      })),
    )
  }
  return matched
}

/**
 * Returns the weight of a line relative to a column, to pack a line and column
 * into one position. Members on one line, as in a minified file, then align by
 * column.
 *
 * An offset's column part ranges from minus to plus the largest column, so
 * weighting the line by more than twice that keeps an offset's line and column
 * parts recoverable from their sum. Two offsets are then equal only when the
 * lines and the columns both moved by equal amounts.
 */
const positionLineWeight = (entries: DiffableEntry[]): number => {
  let largestColumn = 0
  for (const entry of entries) {
    const column = entry.location?.column
    if (Number.isFinite(column)) {
      largestColumn = Math.max(largestColumn, column!)
    }
  }
  return 2 * largestColumn + 1
}

/** Keyed by {@link sourceKeyOf}, with each list sorted by base position. */
type FileAnchors = Map<string, Anchor[]>

/**
 * The packed position on each side of an entry whose key has one entry per
 * side. The offset between them is how far the edits around the entry moved it.
 */
type Anchor = { base: number; current: number }

/** Covers only {@link filesWithGroups}, because only groups pair by anchors. */
const fileAnchors = <Entry extends DiffableEntry>(
  baseByKey: Map<string, Entry[]>,
  currentByKey: Map<string, Entry[]>,
  lineWeight: number,
): FileAnchors => {
  const groupFiles = filesWithGroups(baseByKey, currentByKey)
  const anchors: FileAnchors = new Map()
  if (groupFiles.size === 0) {
    return anchors
  }
  for (const [key, baseGroup] of baseByKey) {
    const currentGroup = currentByKey.get(key)
    if (baseGroup.length !== 1 || currentGroup?.length !== 1) {
      continue
    }
    const { location } = baseGroup[0]!
    const file = location && sourceKeyOf(location)
    const base = packedPosition(location, lineWeight)
    const current = packedPosition(currentGroup[0]!.location, lineWeight)
    if (
      file === undefined ||
      !groupFiles.has(file) ||
      base === undefined ||
      current === undefined
    ) {
      continue
    }
    const fileAnchorList = anchors.get(file)
    if (fileAnchorList) {
      fileAnchorList.push({ base, current })
    } else {
      anchors.set(file, [{ base, current }])
    }
  }
  for (const fileAnchorList of anchors.values()) {
    fileAnchorList.sort((left, right) => left.base - right.base)
  }
  return anchors
}

/** The files that have a key with several entries on a side. */
const filesWithGroups = <Entry extends DiffableEntry>(
  baseByKey: Map<string, Entry[]>,
  currentByKey: Map<string, Entry[]>,
): Set<string> => {
  const files = new Set<string>()
  for (const [key, baseGroup] of baseByKey) {
    const currentGroup = currentByKey.get(key)
    const location = baseGroup.find(entry => entry.location)?.location
    if (
      location &&
      currentGroup &&
      (baseGroup.length > 1 || currentGroup.length > 1)
    ) {
      files.add(sourceKeyOf(location))
    }
  }
  return files
}

/**
 * Includes the kind of source reference, because a file and a logical reference
 * with one ID are different sources.
 */
const sourceKeyOf = (location: DeepReadonly<SourceLocation>): string =>
  `${sourceReferenceKind(location)}\0${sourceReferenceId(location)}`

/**
 * Pairs the members of one key's base and current groups by aligning their
 * positions with {@link alignPositions}.
 *
 * An edit moves every function after it by the same amount, so the alignment
 * pairs runs of members at one offset. A run continues at no cost past a member
 * that was added, removed, or sampled in one run only. A member whose offset
 * neither adjacent member shares stays unpaired, because an edit that moved it
 * would have moved its adjacent members too.
 *
 * A member whose adjacent members went unsampled has none to move with, but the
 * rest of its file moved with it. A member the alignment leaves unpaired
 * therefore pairs at the offset of the anchor just before or after it.
 *
 * Members at one position pair with a member of a module with the same file
 * name first, then in the order of {@link compareTied}, so a function stays
 * paired when its module is renamed. Members without a line pair alike. When one
 * member is left on each side and one of them has no line, they pair, because
 * the alignment excludes members without a line.
 *
 * Other profilers' diffs pair no functions by position. pprof, Pyroscope,
 * Parca, and async-profiler merge the functions that share a name. The Firefox
 * Profiler keys a JavaScript function by its line as well, because "the name
 * is not garanteed to be unique in a resource"
 * ([merge-compare.ts](https://github.com/firefox-devtools/profiler/blob/fbc9d0cc92cb0a1640d0d631b4f5c3d0c8903f7f/src/profile-logic/merge-compare.ts#L974-L987)).
 * Its diff therefore shows a closure that moved as removed and added.
 */
const pairGroups = <Entry extends DiffableEntry>(
  baseGroup: Entry[],
  currentGroup: Entry[],
  lineWeight: number,
  anchors: FileAnchors,
  compareTied: (left: Entry, right: Entry) => number,
): EntryDiff<Entry>[] => {
  if (baseGroup.length === 1 && currentGroup.length === 1) {
    return [
      { base: baseGroup[0]!, current: currentGroup[0]!, byPosition: false },
    ]
  }

  const baseLocation = baseGroup.find(entry => entry.location)?.location
  const groupAnchors =
    (baseLocation && anchors.get(sourceKeyOf(baseLocation))) ?? []
  const base = groupByPosition(baseGroup, lineWeight)
  const current = groupByPosition(currentGroup, lineWeight)
  const pairs = new Int32Array(baseGroup.length).fill(-1)
  const pairIndices = (baseIndices: number[], currentIndices: number[]) =>
    zipIndicesByModule(
      baseGroup,
      currentGroup,
      baseIndices,
      currentIndices,
      pairs,
      compareTied,
    )
  zipAlignedIndices(base, current, pairIndices, groupAnchors)
  pairIndices(base.lineless, current.lineless)
  const isPairedCurrent = pairedCurrentFlags(pairs, currentGroup.length)
  if (base.lineless.length > 0 || current.lineless.length > 0) {
    pairLoneLeftoversWithoutLine(base, current, pairs, isPairedCurrent)
  }
  return inGroupOrder(baseGroup, currentGroup, pairs, isPairedCurrent)
}

/** The positions strictly increase, and the indices are grouped by position. */
const groupByPosition = (
  group: DiffableEntry[],
  lineWeight: number,
): { positions: number[]; indices: number[][]; lineless: number[] } => {
  const positioned: { position: number; index: number }[] = []
  const lineless: number[] = []
  for (let index = 0; index < group.length; index++) {
    const position = packedPosition(group[index]!.location, lineWeight)
    if (position === undefined) {
      lineless.push(index)
    } else {
      positioned.push({ position, index })
    }
  }
  positioned.sort((left, right) => left.position - right.position)

  const positions: number[] = []
  const indices: number[][] = []
  for (const { position, index } of positioned) {
    if (positions.at(-1) === position) {
      indices.at(-1)!.push(index)
    } else {
      positions.push(position)
      indices.push([index])
    }
  }
  return { positions, indices, lineless }
}

/**
 * Returns `undefined` for a line or column that is not a finite number, so a
 * malformed input still converts.
 */
const packedPosition = (
  location: DeepReadonly<SourceLocation> | undefined,
  lineWeight: number,
): number | undefined => {
  const line = location?.line
  const position =
    line === undefined ? undefined : line * lineWeight + (location?.column ?? 0)
  return Number.isFinite(position) ? position : undefined
}

const zipAlignedIndices = (
  base: { positions: number[]; indices: number[][] },
  current: { positions: number[]; indices: number[][] },
  pairIndices: (baseIndices: number[], currentIndices: number[]) => void,
  anchors: readonly Anchor[],
) => {
  const positionPairs = alignPositions(base.positions, current.positions, {
    offsetChangeCost: FUNCTION_OFFSET_CHANGE_COST,
  })
  pairByAnchorOffsets(base.positions, current.positions, positionPairs, anchors)
  for (let index = 0; index < positionPairs.length; index++) {
    const pair = positionPairs[index]!
    if (pair !== -1) {
      pairIndices(base.indices[index]!, current.indices[pair]!)
    }
  }
}

/**
 * The cost {@link pairGroups} gives a change of offset when it aligns a group's
 * members, against the alignment's `UNPAIRED_COST` of 2 per unpaired member.
 *
 * It is more than one pair saves, the cost of its two unpaired members, so the
 * alignment never pairs a lone member at a new offset. A lone member often has
 * no counterpart in the other run, and pairing it with another member at a
 * new offset reads as a change in one function. The members the alignment
 * leaves unpaired then pair by their file's anchors instead.
 *
 * Measured with `pnpm evaluate-diff-matching` against a cost of 3.5 without
 * pairing by anchors, the precision on the committed version changes rises
 * from 99.4% to 99.9%, and on the synthetic edits from 96.5% to 99.8%. Recall
 * changes by at most 0.1% on both. A cost of 4.5 without pairing by anchors
 * scores the same precision, but recall falls to 99.1% and 96.1%.
 */
const FUNCTION_OFFSET_CHANGE_COST = 4.5

/**
 * Pairs each base position {@link pairs} leaves unpaired with the current
 * position at the offset of an anchor around it, where the pair keeps the pairs
 * in order. The pairs increase on both sides, so a current position between
 * the pairs before and after a base position is unpaired.
 */
const pairByAnchorOffsets = (
  base: number[],
  current: number[],
  pairs: Int32Array,
  anchors: readonly Anchor[],
) => {
  if (anchors.length === 0 || !pairs.includes(-1)) {
    return
  }
  const currentIndexes = new Map(
    current.map((position, index) => [position, index]),
  )
  const nextPaired = nextPairedCurrent(pairs, current.length)
  let previousPaired = -1
  for (let index = 0; index < pairs.length; index++) {
    if (pairs[index] === -1) {
      for (const offset of anchorOffsetsAt(anchors, base[index]!)) {
        const pair = currentIndexes.get(base[index]! + offset)
        if (
          pair !== undefined &&
          pair > previousPaired &&
          pair < nextPaired[index + 1]!
        ) {
          pairs[index] = pair
          break
        }
      }
    }
    if (pairs[index] !== -1) {
      previousPaired = pairs[index]!
    }
  }
}

/**
 * For each base index and the one past the last, the current index paired with
 * the first base index at or after it, or {@link currentLength} when none is
 * paired.
 */
const nextPairedCurrent = (
  pairs: Int32Array,
  currentLength: number,
): Int32Array => {
  const nextPaired = new Int32Array(pairs.length + 1)
  nextPaired[pairs.length] = currentLength
  for (let index = pairs.length - 1; index >= 0; index--) {
    nextPaired[index] =
      pairs[index] === -1 ? nextPaired[index + 1]! : pairs[index]!
  }
  return nextPaired
}

/** The distinct offsets of the anchors just before and after a base position. */
const anchorOffsetsAt = (
  anchors: readonly Anchor[],
  position: number,
): number[] => {
  const before = lastIndexWhere(anchors, ({ base }) => base < position)
  const offsets: number[] = []
  for (const anchor of [anchors[before], anchors[before + 1]]) {
    const offset = anchor && anchor.current - anchor.base
    if (offset !== undefined && !offsets.includes(offset)) {
      offsets.push(offset)
    }
  }
  return offsets
}

/**
 * Pairs the indices of members whose modules share a file name in the order of
 * {@link compareTied}, then the rest in that order.
 */
const zipIndicesByModule = <Entry extends DiffableEntry>(
  baseGroup: Entry[],
  currentGroup: Entry[],
  baseIndices: number[],
  currentIndices: number[],
  pairs: Int32Array,
  compareTied: (left: Entry, right: Entry) => number,
) => {
  if (baseIndices.length === 0 || currentIndices.length === 0) {
    return
  }
  if (baseIndices.length === 1 && currentIndices.length === 1) {
    zipIndices(baseIndices, currentIndices, pairs)
    return
  }

  const moduleOf = ({ module }: DiffableEntry) =>
    module && moduleFileName(module.name)
  const orderedBase = baseIndices.toSorted((left, right) =>
    compareTied(baseGroup[left]!, baseGroup[right]!),
  )
  const orderedCurrent = currentIndices.toSorted((left, right) =>
    compareTied(currentGroup[left]!, currentGroup[right]!),
  )
  const baseByModule = Map.groupBy(orderedBase, index =>
    moduleOf(baseGroup[index]!),
  )
  const currentByModule = Map.groupBy(orderedCurrent, index =>
    moduleOf(currentGroup[index]!),
  )
  const pairedCurrent = new Set<number>()
  for (const [module, baseModuleIndices] of baseByModule) {
    zipIndices(baseModuleIndices, currentByModule.get(module) ?? [], pairs)
    for (const index of baseModuleIndices) {
      pairedCurrent.add(pairs[index]!)
    }
  }
  zipIndices(
    orderedBase.filter(index => pairs[index] === -1),
    orderedCurrent.filter(index => !pairedCurrent.has(index)),
    pairs,
  )
}

const zipIndices = (
  baseIndices: number[],
  currentIndices: number[],
  pairs: Int32Array,
) => {
  const length = Math.min(baseIndices.length, currentIndices.length)
  for (let index = 0; index < length; index++) {
    pairs[baseIndices[index]!] = currentIndices[index]!
  }
}

const pairedCurrentFlags = (
  pairs: Int32Array,
  currentLength: number,
): Uint8Array => {
  const isPairedCurrent = new Uint8Array(currentLength)
  for (const pair of pairs) {
    if (pair !== -1) {
      isPairedCurrent[pair] = 1
    }
  }
  return isPairedCurrent
}

const pairLoneLeftoversWithoutLine = (
  base: { lineless: number[] },
  current: { lineless: number[] },
  pairs: Int32Array,
  isPairedCurrent: Uint8Array,
) => {
  const baseLeftover = loneIndexOf(pairs, -1)
  if (baseLeftover === undefined) {
    return
  }
  const currentLeftover = loneIndexOf(isPairedCurrent, 0)
  if (
    currentLeftover !== undefined &&
    (base.lineless.includes(baseLeftover) ||
      current.lineless.includes(currentLeftover))
  ) {
    pairs[baseLeftover] = currentLeftover
    isPairedCurrent[currentLeftover] = 1
  }
}

const loneIndexOf = (
  values: ArrayLike<number>,
  value: number,
): number | undefined => {
  let lone: number | undefined
  for (let index = 0; index < values.length; index++) {
    if (values[index] === value) {
      if (lone !== undefined) {
        return undefined
      }
      lone = index
    }
  }
  return lone
}

/** Returns the diffs in their groups' order, base entries first. */
const inGroupOrder = <Entry>(
  baseGroup: Entry[],
  currentGroup: Entry[],
  pairs: Int32Array,
  isPairedCurrent: Uint8Array,
): EntryDiff<Entry>[] => {
  const diffs: EntryDiff<Entry>[] = baseGroup.map((base, index) => {
    const pair = pairs[index]!
    return {
      base,
      current: pair === -1 ? undefined : currentGroup[pair],
      byPosition: true,
    }
  })
  for (let index = 0; index < currentGroup.length; index++) {
    if (!isPairedCurrent[index]) {
      diffs.push({
        base: undefined,
        current: currentGroup[index],
        byPosition: true,
      })
    }
  }
  return diffs
}

/**
 * Pairs each side's values keyed by function ID, such as a function's caller
 * metrics, by the function diff each side's ID belongs to.
 */
export type FunctionIdMatcher = <Value>(
  base: Iterable<readonly [number, Value]> | undefined,
  current: Iterable<readonly [number, Value]> | undefined,
) => Diff<Value>[]

export const functionIdMatcher =
  ({
    functionIdIndexes,
  }: {
    functionIdIndexes: FunctionIdIndexes
  }): FunctionIdMatcher =>
  (base, current) => [
    ...matchDiffedMaps(
      Iterator.from(base ?? []).map(
        ([id, value]) => [functionIdIndexes.base[id]!, value] as const,
      ),
      Iterator.from(current ?? []).map(
        ([id, value]) => [functionIdIndexes.current[id]!, value] as const,
      ),
    ).values(),
  ]

/** Each side's function IDs mapped to the index of their function diff. */
export type FunctionIdIndexes = { base: number[]; current: number[] }

export const functionIdIndexes = (
  functionDiffs: readonly Diff<{ id: number }>[],
): FunctionIdIndexes => {
  // Sparse arrays, since IDs are sequential within a side.
  const base: number[] = []
  const current: number[] = []
  for (const [index, functionDiff] of functionDiffs.entries()) {
    if (functionDiff.base) {
      base[functionDiff.base.id] = index
    }
    if (functionDiff.current) {
      current[functionDiff.current.id] = index
    }
  }
  return { base, current }
}

export const matchDiffedMaps = <Key, Value>(
  base: Iterable<readonly [Key, Value]>,
  current: Iterable<readonly [Key, Value]>,
): Map<Key, Diff<Value>> => {
  const matchedMap = new Map<Key, Diff<Value>>()
  for (const [key, value] of base) {
    matchedMap.set(key, { base: value })
  }
  for (const [key, value] of current) {
    const existing = matchedMap.get(key)
    if (existing) {
      existing.current = value
    } else {
      matchedMap.set(key, { current: value })
    }
  }
  return matchedMap
}

/** Each key must be unique within a side. */
export const matchByKey = <Value>(
  base: readonly Value[],
  current: readonly Value[],
  keyOf: (value: Value) => unknown,
): Diff<Value>[] => [
  ...matchDiffedMaps(
    base.map(value => [keyOf(value), value] as const),
    current.map(value => [keyOf(value), value] as const),
  ).values(),
]

type LineDiffableFunction<Metrics> = {
  location?: SourceLocation
  lineToMetrics: ReadonlyMap<number, Metrics>

  /** The lines of the code inlined into the function from each other file. */
  inlinedLines?: readonly InlinedLines<Metrics>[]
}

type InlinedLines<Metrics> = {
  location: SourceLocation
  lineToMetrics: ReadonlyMap<number, Metrics>
}

type LineDiffSides<Metrics> = {
  [Side in keyof DiffSides]: DiffSides[Side] & {
    functions: readonly LineDiffableFunction<Metrics>[]
  }
}

export type LineMatcher<Metrics> = (
  func: Diff<LineDiffableFunction<Metrics>>,
) => Diff<DiffedLine<Metrics>>[]

export type DiffedLine<Metrics> = {
  /** The location of the function, or of the file the line was inlined from. */
  location: SourceLocation | undefined
  line: number
  metrics: Metrics
}

/**
 * Returns a function that pairs the executing lines of a function matched
 * across the diff's two sides.
 *
 * When both sides identify the function by its definition line, its lines pair
 * by their distance from that line, so an edit above the function moves none of
 * them. A line before the definition line that its distance leaves unpaired
 * pairs by file instead, because it is outside the function's body and moves
 * with its own part of the file. V8 records such a line under a caller's frame
 * when it inlines a callee. Distance applies first, because a profiler can
 * report a different definition line for one function in each run, as PProf.jl
 * does for macro-expanded code, and then the function's lines move together by
 * the difference.
 *
 * When either side has no definition line, the lines pair by file: where
 * aligning every executing line of the function's file pairs them. One function
 * has too few executing lines to tell an edit's offset from a coincidence. The
 * lines inlined from a file pair the same way. A function with no source
 * reference has only its own lines to align.
 *
 * A line that is not a finite number stays unpaired. The returned diffs list
 * the base lines in order, then the unpaired current lines in order, for the
 * function's own lines and then for the lines inlined from each file.
 */
export const lineMatcher = <Metrics>(
  sides: LineDiffSides<Metrics>,
): LineMatcher<Metrics> => {
  const fileLinePairsOf = fileLineAligner(sides)
  const matchOwnLines: LineMatcher<Metrics> = ({ base, current }) => {
    const baseLines = sortedLines(base)
    const currentLines = sortedLines(current)
    const anchors = definitionLinesOf(base, current, sides)
    const files =
      base?.location &&
      current?.location &&
      baseLines.finite.length > 0 &&
      currentLines.finite.length > 0
        ? { base: base.location, current: current.location }
        : undefined
    const pairs =
      !anchors && files
        ? new Int32Array(baseLines.finite.length).fill(-1)
        : pairByDistance(
            { lines: baseLines, from: anchors?.base ?? 0 },
            { lines: currentLines, from: anchors?.current ?? 0 },
          )
    const isPairedCurrent = pairedCurrentFlags(
      pairs,
      currentLines.finite.length,
    )
    if (files) {
      pairByFile(
        { base: baseLines, current: currentLines },
        () => fileLinePairsOf(files.base, files.current),
        { pairs, isPairedCurrent },
        anchors?.base,
      )
    }
    return lineDiffs(baseLines, currentLines, pairs, isPairedCurrent)
  }
  return func => [
    ...matchOwnLines(func),
    ...matchInlinedLines(func).flatMap(matchOwnLines),
  ]
}

const matchInlinedLines = <Metrics>({
  base,
  current,
}: Diff<LineDiffableFunction<Metrics>>): Diff<InlinedLines<Metrics>>[] => {
  const entriesOf = (func: LineDiffableFunction<Metrics> | undefined) =>
    (func?.inlinedLines ?? []).map(
      inlined => [sourceKeyOf(inlined.location), inlined] as const,
    )
  return [...matchDiffedMaps(entriesOf(base), entriesOf(current)).values()]
}

/**
 * Returns a function that maps each executing line of a base file to the
 * current file's line it aligns with.
 *
 * It aligns each pair of files once.
 */
const fileLineAligner = <Metrics>(
  sides: LineDiffSides<Metrics>,
): ((
  baseLocation: SourceLocation,
  currentLocation: SourceLocation,
) => Map<number, number>) => {
  let fileLines:
    { base: Map<string, number[]>; current: Map<string, number[]> } | undefined
  const fileLinePairs = new Map<string, Map<number, number>>()
  return (baseLocation, currentLocation) => {
    const baseFile = sourceKeyOf(baseLocation)
    const currentFile = sourceKeyOf(currentLocation)
    const key = `${baseFile}\0${currentFile}`
    let linePairs = fileLinePairs.get(key)
    if (!linePairs) {
      fileLines ??= {
        base: sortedFileLines(sides.base.functions),
        current: sortedFileLines(sides.current.functions),
      }
      const base = fileLines.base.get(baseFile)!
      const current = fileLines.current.get(currentFile)!
      const pairs = pairLines(base, current)
      linePairs = new Map()
      for (let index = 0; index < pairs.length; index++) {
        if (pairs[index] !== -1) {
          linePairs.set(base[index]!, current[pairs[index]!]!)
        }
      }
      fileLinePairs.set(key, linePairs)
    }
    return linePairs
  }
}

/** Keyed by {@link sourceKeyOf}, without lines that are not finite numbers. */
const sortedFileLines = (
  functions: readonly LineDiffableFunction<unknown>[],
): Map<string, number[]> => {
  const fileLines = new Map<string, Set<number>>()
  for (const func of functions) {
    for (const { location, lineToMetrics } of [
      func,
      ...(func.inlinedLines ?? []),
    ]) {
      if (!location) {
        continue
      }
      const file = sourceKeyOf(location)
      let lines = fileLines.get(file)
      if (!lines) {
        lines = new Set()
        fileLines.set(file, lines)
      }
      for (const line of lineToMetrics.keys()) {
        if (Number.isFinite(line)) {
          lines.add(line)
        }
      }
    }
  }
  return new Map(
    [...fileLines].map(([file, lines]) => [
      file,
      [...lines].sort((left, right) => left - right),
    ]),
  )
}

type SortedLines<Metrics> = {
  finite: DiffedLine<Metrics>[]
  nonFinite: DiffedLine<Metrics>[]
}

const sortedLines = <Metrics>(
  func: LineDiffableFunction<Metrics> | undefined,
): SortedLines<Metrics> => {
  const finite: DiffedLine<Metrics>[] = []
  const nonFinite: DiffedLine<Metrics>[] = []
  for (const [line, metrics] of func?.lineToMetrics ?? []) {
    ;(Number.isFinite(line) ? finite : nonFinite).push({
      location: func?.location,
      line,
      metrics,
    })
  }
  finite.sort((left, right) => left.line - right.line)
  return { finite, nonFinite }
}

const definitionLinesOf = (
  base: LineDiffableFunction<unknown> | undefined,
  current: LineDiffableFunction<unknown> | undefined,
  sides: DiffSides,
): { base: number; current: number } | undefined => {
  const baseLine = definitionLineOf(base, sides.base.context)
  const currentLine = definitionLineOf(current, sides.current.context)
  return baseLine === undefined || currentLine === undefined
    ? undefined
    : { base: baseLine, current: currentLine }
}

/**
 * Returns `undefined` when the function's location is its call site or has no
 * finite line.
 */
const definitionLineOf = (
  func: LineDiffableFunction<unknown> | undefined,
  context: ProfileToMdContext,
): number | undefined => {
  const line = func?.location?.line
  return Number.isFinite(line) &&
    originSpecOf(context.origin).functionIdentity === `definition`
    ? line
    : undefined
}

const pairByDistance = (
  base: { lines: SortedLines<unknown>; from: number },
  current: { lines: SortedLines<unknown>; from: number },
): Int32Array =>
  pairLines(
    base.lines.finite.map(({ line }) => line - base.from),
    current.lines.finite.map(({ line }) => line - current.from),
  )

/**
 * Returns the index of the current line paired with each base line, or `-1`.
 *
 * Each list must strictly increase.
 */
const pairLines = (base: number[], current: number[]): Int32Array =>
  alignPositions(base, current, { offsetChangeCost: LINE_OFFSET_CHANGE_COST })

/**
 * The cost {@link pairLines} gives a change of offset, against the alignment's
 * `UNPAIRED_COST` of 2 per unpaired line.
 *
 * A line is often sampled in one run only, so a few lines at a new offset are
 * more often different lines than lines an edit moved. A run of lines at a new
 * offset inside a function or file costs two changes, so it pairs only when it
 * pairs at least 5 lines on each side, and a run that ends the lines at least
 * 3. Lines at equal positions pair without a change, so a run must also
 * outweigh the equal positions it crosses.
 *
 * Measured with `pnpm evaluate-diff-matching` on the committed version
 * changes, this pairs 97.6% of the lines with their counterparts at 99.6%
 * precision, and 11.5 scores the same. A cost of 3.5 pairs 98.0% at 93.9%, and
 * 83.9% precision on the pairs that profile the same code twice. 7.5 pairs
 * 98.4% at 99.3%, but 99.0% precision on the same code, and 15.5 pairs 96.3%
 * at 99.4%.
 */
const LINE_OFFSET_CHANGE_COST = 9.5

/**
 * Pairs each unpaired base line before {@link endLine} with the current line
 * its file's alignment pairs it with, where that line is unpaired too.
 *
 * Updates {@link pairs} and {@link isPairedCurrent} in place.
 */
const pairByFile = (
  lines: { base: SortedLines<unknown>; current: SortedLines<unknown> },
  fileLinePairsOf: () => Map<number, number>,
  {
    pairs,
    isPairedCurrent,
  }: { pairs: Int32Array; isPairedCurrent: Uint8Array },
  endLine = Infinity,
) => {
  if (!isPairedCurrent.includes(0)) {
    return
  }
  let linePairs: Map<number, number> | undefined
  let currentIndexes: Map<number, number> | undefined
  for (let index = 0; index < pairs.length; index++) {
    const { line } = lines.base.finite[index]!
    if (pairs[index] !== -1 || line >= endLine) {
      continue
    }
    linePairs ??= fileLinePairsOf()
    currentIndexes ??= new Map(
      lines.current.finite.map((currentLine, currentIndex) => [
        currentLine.line,
        currentIndex,
      ]),
    )
    const pairedLine = linePairs.get(line)
    const pair =
      pairedLine === undefined ? undefined : currentIndexes.get(pairedLine)
    if (pair !== undefined && !isPairedCurrent[pair]) {
      pairs[index] = pair
      isPairedCurrent[pair] = 1
    }
  }
}

const lineDiffs = <Metrics>(
  baseLines: SortedLines<Metrics>,
  currentLines: SortedLines<Metrics>,
  pairs: Int32Array,
  isPairedCurrent: Uint8Array,
): Diff<DiffedLine<Metrics>>[] => {
  const diffs: Diff<DiffedLine<Metrics>>[] = []
  for (let index = 0; index < pairs.length; index++) {
    const pair = pairs[index]!
    diffs.push({
      base: baseLines.finite[index]!,
      current: pair === -1 ? undefined : currentLines.finite[pair],
    })
  }
  for (const line of baseLines.nonFinite) {
    diffs.push({ base: line })
  }
  for (let index = 0; index < currentLines.finite.length; index++) {
    if (!isPairedCurrent[index]) {
      diffs.push({ current: currentLines.finite[index]! })
    }
  }
  for (const line of currentLines.nonFinite) {
    diffs.push({ current: line })
  }
  return diffs
}
