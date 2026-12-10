import type { Heading, PhrasingContent, RootContent } from 'mdast'
import {
  formatArrow,
  formatBytes,
  formatBytesDelta,
  formatCount,
  formatCountArrow,
} from '../../helpers/format.ts'
import { selectTopN } from '../../helpers/heap.ts'
import {
  formatSectionGroup,
  heading,
  inlineCode,
  nameLocationPhrasing,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import { formatSourceLocation } from '../../location.ts'
import type { FileReference, SourceLocation } from '../../location.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import {
  formatRankingTables,
  rankEntities,
  sortDiffCategories,
  subsectionCategories,
  subsectionDiffCategories,
} from '../category.ts'
import { formatChange } from '../change.ts'
import type { EntryDiff } from '../diff.ts'
import {
  breakdownLimit,
  formatBaseURLNote,
  formatDiffMeasureSections,
  rankingSentence,
  resolveEntryFilter,
  selectDiffEntities,
  selectLargestChanges,
  showDiffEntity,
  shownDiffEntities,
} from '../format.ts'
import type { DiffMeasureSectionsArgs } from '../format.ts'
import { BYTES_METRIC } from '../metrics.ts'
import { formatDiffTable, formatTable } from '../table.ts'
import type { Table } from '../table.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotConstructor,
  AggregatedHeapSnapshotFunction,
  AggregatedHeapSnapshotString,
  NodeStats,
  RetainerPathEdge,
  RetainerPathStep,
  ShownRetainedNode,
} from './aggregate.ts'
import {
  formatRetainerEdgeLabel,
  formatRetainerLabel,
  formatRetainerName,
  GC_ROOT_NAME,
  shownRetainedNodes,
} from './aggregate.ts'
import {
  diffRetainerPaths,
  groupConstructorNodes,
  hasUnknownValue,
  matchConstructorRetainerGroups,
  matchFunctionRetainedNodeGroups,
  matchStrings,
  mergeStrings,
  RetainerPaths,
  stringValueKey,
} from './diff.ts'
import type {
  AggregatedHeapSnapshotDiff,
  AggregatedHeapSnapshotEntityDiff,
  DiffedConstructorRetainerGroup,
  DiffedHeapSnapshotConstructor,
  DiffedHeapSnapshotEntity,
  DiffedHeapSnapshotFunction,
  DiffRetainerPaths,
  HeapSnapshotStringDiff,
  MergedHeapSnapshotString,
  PathSnapshot,
  RetainerGroup,
} from './diff.ts'
import {
  categoryColumns,
  constructorColumns,
  constructorRetainerGroupColumns,
  functionColumns,
  retainedColumns,
  stringColumns,
} from './table.ts'
import type { FunctionRow, StringRow } from './table.ts'
import type { HeapSnapshotNodeCategory, NodeLabel } from './type.ts'

export const formatHeapSnapshot = (
  snapshot: AggregatedHeapSnapshot,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const hasLocation = hasAnyLocation(snapshot)
  const sectionOptions = resolveEntryFilter({
    options,
    formatsAnyEntry:
      snapshot.constructors.length > 0 ||
      snapshot.functions.length > 0 ||
      snapshot.strings.length > 0,
    showsAnyEntry: showEntry =>
      snapshot.constructors.some(constructor =>
        showEntry(constructor, snapshot.context),
      ) ||
      snapshot.functions.some(fn => showEntry(fn, snapshot.context)) ||
      snapshot.strings.some(string => showEntry(string, snapshot.context)),
    entities: `node`,
  })
  const { result: sections, edgeTypes } = ShownRetainerPaths.record(
    new RetainerPaths(sectionOptions),
    shownPaths => [
      ...formatLargestConstructors({
        snapshot,
        hasLocation,
        shownPaths,
        options: sectionOptions,
      }),
      ...formatLargestFunctions({
        snapshot,
        hasLocation,
        shownPaths,
        options: sectionOptions,
      }),
      ...formatLargestStrings({
        snapshot,
        shownPaths,
        options: sectionOptions,
      }),
    ],
  )
  return [
    heading(1, `Heap snapshot`),
    ...formatOverallSummary(snapshot),
    ...formatBaseURLNote(options),
    ...formatSeveralPathsNote(edgeTypes),
    ...sections,
  ]
}

/** The nodes the snapshot records, which excludes the nodes the parser added. */
const recordedNodeCount = ({
  nodeCategoryToStats,
}: AggregatedHeapSnapshot): number =>
  nodeCategoryToStats
    .values()
    .reduce((sum, { nodeCount }) => sum + nodeCount, 0)

const formatOverallSummary = (
  snapshot: AggregatedHeapSnapshot,
): RootContent[] => {
  const { heldSize, edgeCount, nodeCategoryToStats, unreachableStats } =
    snapshot
  const largestNodeCategories = [...nodeCategoryToStats].sort(
    ([, stats1], [, stats2]) => stats2.size - stats1.size,
  )
  if (largestNodeCategories.length === 0) {
    return []
  }

  return [
    paragraph(
      `Held ${formatBytes(heldSize)} over ${formatCount(
        recordedNodeCount(snapshot),
        `node`,
      )} and ${formatCount(edgeCount, `edge`)}${formatUnreachable(
        unreachableStats,
      )}.`,
    ),
    formatTable(
      categoryColumns,
      largestNodeCategories.map(([category, stats]) => ({
        category,
        size: stats.size,
        nodeCount: stats.nodeCount,
        total: heldSize,
      })),
    ),
  ]
}

const formatUnreachable = ({ size, nodeCount }: NodeStats): string => {
  if (nodeCount === 0) {
    return ``
  }

  const nodes = formatCount(nodeCount, `unreachable node`)
  return size === 0
    ? `, including ${nodes}`
    : `, including ${formatBytes(size)} from ${nodes}`
}

export const formatHeapSnapshotDiff = (
  diff: AggregatedHeapSnapshotDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const hasLocation = hasAnyLocation(diff)
  const sectionOptions = resolveEntryFilter({
    options,
    showsAnyEntry: showEntry =>
      [diff.constructors, diff.functions].some(entities =>
        entities.some((entity: AggregatedHeapSnapshotEntityDiff) =>
          showDiffEntity(entity, diff, showEntry),
        ),
      ) ||
      [diff.base, diff.current].some(({ strings, context }) =>
        strings.some(string => showEntry(string, context)),
      ),
    formatsAnyEntry:
      diff.constructors.length > 0 ||
      diff.functions.length > 0 ||
      diff.base.strings.length > 0 ||
      diff.current.strings.length > 0,
    entities: `node`,
  })
  const retainerPaths = diffRetainerPaths(diff, sectionOptions)
  const { result: sections, edgeTypes } = ShownRetainerPaths.record(
    retainerPaths.paths,
    shownPaths => [
      ...formatDiffConstructors({
        diff,
        hasLocation,
        retainerPaths,
        shownPaths,
        options: sectionOptions,
      }),
      ...formatDiffFunctions({
        diff,
        hasLocation,
        retainerPaths,
        shownPaths,
        options: sectionOptions,
      }),
      ...formatDiffStrings({ diff, shownPaths, options: sectionOptions }),
    ],
  )
  return [
    heading(1, `Heap snapshot diff`),
    ...formatDiffSummary(diff),
    ...formatBaseURLNote(options),
    ...formatSeveralPathsNote(edgeTypes),
    ...sections,
  ]
}

const formatDiffSummary = (diff: AggregatedHeapSnapshotDiff): RootContent[] => [
  paragraph(formatDiffSummaryLine(diff)),
  ...formatDiffCategoryTable(diff),
]

const formatDiffSummaryLine = ({
  base,
  current,
}: AggregatedHeapSnapshotDiff): string =>
  `Held ${formatArrow(
    formatBytes(base.heldSize),
    formatBytes(current.heldSize),
  )}${formatChange(
    base.heldSize,
    current.heldSize,
    formatBytesDelta,
  )} over ${formatCountArrow(
    recordedNodeCount(base),
    recordedNodeCount(current),
    `node`,
  )} and ${formatCountArrow(base.edgeCount, current.edgeCount, `edge`)}${formatDiffUnreachable(
    base.unreachableStats,
    current.unreachableStats,
  )}.`

const formatDiffUnreachable = (base: NodeStats, current: NodeStats): string => {
  if (base.nodeCount === 0 && current.nodeCount === 0) {
    return ``
  }

  const nodes = formatCountArrow(
    base.nodeCount,
    current.nodeCount,
    `unreachable node`,
  )
  return base.size === 0 && current.size === 0
    ? `, including ${nodes}`
    : `, including ${formatArrow(
        formatBytes(base.size),
        formatBytes(current.size),
      )} from ${nodes}`
}

const formatDiffCategoryTable = (
  diff: AggregatedHeapSnapshotDiff,
): RootContent[] => {
  const { nodeCategoryToStats, base, current } = diff
  if (nodeCategoryToStats.size === 0) {
    return []
  }

  const baseTotal = base.heldSize
  const currentTotal = current.heldSize
  const categories = sortDiffCategories(nodeCategoryToStats, [
    { valueOf: ({ size }) => size, baseTotal, currentTotal },
  ])
  return [
    formatDiffTable(
      categoryColumns,
      categories.map(([category, { base, current }]) => ({
        base: base && {
          category,
          size: base.size,
          nodeCount: base.nodeCount,
          total: baseTotal,
        },
        current: current && {
          category,
          size: current.size,
          nodeCount: current.nodeCount,
          total: currentTotal,
        },
      })),
    ),
  ]
}

const hasAnyLocation = ({
  constructors,
  functions,
}: {
  constructors: { location?: SourceLocation }[]
  functions: { location?: SourceLocation }[]
}): boolean =>
  constructors.some(constructor => constructor.location) ||
  functions.some(fn => fn.location)

/** A built value, and the edge types of the paths formatted to build it. */
type RecordedRetainerPaths<Result> = {
  result: Result
  edgeTypes: ReadonlySet<RetainerPathEdgeType>
}

type RetainerPathEdgeType = RetainerPathEdge[`type`]

/**
 * Formats the retainer paths a document shows, recording the types of their
 * edges so the document explains the notation it shows. Path text comes only
 * from here, and only while a recording runs.
 */
class ShownRetainerPaths {
  readonly #options: FormattingProfileToMdOptions
  readonly #paths: RetainerPaths
  readonly #recordings: Set<RetainerPathEdgeType>[] = []

  private constructor(paths: RetainerPaths) {
    this.#options = paths.options
    this.#paths = paths
  }

  public get paths(): RetainerPaths {
    return this.#paths
  }

  /**
   * Runs {@link build} with a new instance reading nodes' paths from
   * {@link paths} and formatting them under its options, as {@link record}
   * does.
   */
  public static record<Result>(
    paths: RetainerPaths,
    build: (paths: ShownRetainerPaths) => Result,
  ): RecordedRetainerPaths<Result> {
    const shownPaths = new ShownRetainerPaths(paths)
    return shownPaths.record(() => build(shownPaths))
  }

  /**
   * Runs {@link build}, recording the edge types of the paths it formats. A
   * path formatted in a nested recording is recorded in every enclosing one.
   */
  public record<Result>(build: () => Result): RecordedRetainerPaths<Result> {
    const edgeTypes = new Set<RetainerPathEdgeType>()
    this.#recordings.push(edgeTypes)
    try {
      return { result: build(), edgeTypes }
    } finally {
      this.#recordings.pop()
    }
  }

  /**
   * Returns the function that interns the retainer path of a node of
   * {@link snapshot}, the path {@link ofNode} formats.
   */
  public pathOf(snapshot: PathSnapshot): (nodeOrdinal: number) => number {
    return this.#paths.pathOfNodeIn(snapshot)
  }

  public ofNode(snapshot: PathSnapshot, nodeOrdinal: number): string {
    return this.ofPath(
      snapshot.retainerOf(nodeOrdinal),
      this.pathOf(snapshot)(nodeOrdinal),
    )
  }

  /** Formats the retainer path with the ID {@link path} from {@link node}. */
  public ofPath(node: NodeLabel, path: number): string {
    return path === RetainerPaths.UNREACHABLE
      ? `${formatRetainerName(node, this.#options)} (unreachable)`
      : this.ofSteps(node, this.#paths.stepsOf(path))
  }

  /**
   * Formats the retainer path of a function's retained node, which for a node
   * through a jointly retained node records the function's several paths.
   */
  public ofRetainedNode(
    snapshot: PathSnapshot,
    { node, retainingOrdinal, isJointlyRetained }: ShownRetainedNode,
    functionName: string,
  ): string {
    return isJointlyRetained
      ? this.ofPath(
          snapshot.retainerOf(node.id),
          this.#paths.pathThroughJointlyRetainedNodeIn(
            snapshot,
            node.id,
            retainingOrdinal,
            functionName,
          ),
        )
      : this.ofNode(snapshot, node.id)
  }

  /**
   * Formats a retainer path from {@link node} outward, ending at `(GC root)`
   * for a node the GC root holds directly. Each step shows its edge, when it
   * has a label, inside the arrow to its retainer (e.g. `Entry ←.value– Item`).
   */
  public ofSteps(node: NodeLabel, steps: readonly RetainerPathStep[]): string {
    if (this.#recordings.length === 0) {
      throw new Error(`retainer path formatted outside a recording`)
    }

    const nodeName = formatRetainerName(node, this.#options)
    return steps.length === 0
      ? `${nodeName} ← ${GC_ROOT_NAME}`
      : steps.reduce((path, { edge, retainer }) => {
          for (const edgeTypes of this.#recordings) {
            edgeTypes.add(edge.type)
          }
          const edgeLabel = formatRetainerEdgeLabel(edge, this.#options)
          return `${path} ${edgeLabel ? `←${edgeLabel}–` : `←`} ${formatRetainerLabel(retainer, this.#options)}`
        }, nodeName)
  }
}

/**
 * The note explaining the several retainers and several instance paths steps,
 * which any section showing retainer paths can contain.
 */
const formatSeveralPathsNote = (
  edgeTypes: ReadonlySet<RetainerPathEdgeType>,
): RootContent[] =>
  edgeTypes.has(`several-retainers`) || edgeTypes.has(`several-instance-paths`)
    ? [
        paragraph(
          phrasing`${inlineCode(`B ←(several paths)– A`)} means ${inlineCode(`A`)} retains ${inlineCode(`B`)} only through other nodes, and ${inlineCode(`(several C paths)`)} means every path passes through an instance of ${inlineCode(`C`)}, though no single instance retains ${inlineCode(`B`)}.`,
        ),
      ]
    : []

const formatLargestConstructors = ({
  snapshot,
  hasLocation,
  shownPaths,
  options,
}: {
  snapshot: AggregatedHeapSnapshot
  hasLocation: boolean
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  // Resolved once for both rankings: a category qualifies for a subsection by
  // its share of the shown constructors' summed self size, which the ranking it
  // appears under doesn't change.
  const categories = subsectionCategories({
    entries: snapshot.constructors.filter(constructor =>
      options.showEntry(constructor, snapshot.context),
    ),
    selfValueOf: constructor => constructor.selfSize,
    categoryOf: constructor => constructor.category,
    minCategoryShare: options.minCategoryShare,
  })

  return formatSectionGroup(
    [heading(2, `Largest constructors`)],
    [
      ...formatLargestSizeConstructors({
        snapshot,
        hasLocation,
        categories,
        shownPaths,
        options,
        size: SELF_SIZE,
      }),
      ...formatLargestSizeConstructors({
        snapshot,
        hasLocation,
        categories,
        shownPaths,
        options,
        size: RETAINED_SIZE,
      }),
    ],
  )
}

/** One constructor size, self or retained. */
type ConstructorSize = {
  sizeOf: (node: { selfSize: number; retainedSize: number }) => number
  prose: RankingProse
}

/** A ranking's heading, and the prose naming what it ranks and by what. */
type RankingProse = {
  headingLevel: number
  title: string
  plural: string
  singular: string

  /** What ranks the entities, e.g. "instance bytes, excluding referenced nodes". */
  description: string
}

const RETAINED_DESCRIPTION = `instance bytes, including nodes only the instances keep alive`

const SELF_SIZE: ConstructorSize = {
  sizeOf: node => node.selfSize,
  prose: {
    headingLevel: 3,
    title: `Self size`,
    plural: `Constructors`,
    singular: `constructor`,
    description: `instance bytes, excluding referenced nodes`,
  },
}

const RETAINED_SIZE: ConstructorSize = {
  sizeOf: node => node.retainedSize,
  prose: {
    headingLevel: 3,
    title: `Retained size`,
    plural: `Constructors`,
    singular: `constructor`,
    description: RETAINED_DESCRIPTION,
  },
}

const FUNCTIONS_PROSE: RankingProse = {
  headingLevel: 2,
  title: `Largest functions`,
  plural: `Functions`,
  singular: `function`,
  description: RETAINED_DESCRIPTION,
}

const STRINGS_PROSE: RankingProse = {
  headingLevel: 2,
  title: `Largest strings`,
  plural: `Strings`,
  singular: `string`,
  description: `bytes`,
}

/** A ranking's heading, followed by its ranking sentence. */
const formatRankingHeader = (prose: RankingProse): RootContent[] => [
  heading(prose.headingLevel, prose.title),
  paragraph(rankingSentence(prose.plural, prose.description)),
]

/**
 * The heading and sentence opening the retainer paths of a constructor
 * ranking.
 */
const retainerPathsHeader = (
  size: ConstructorSize,
  ranking: `with the largest` | `with the largest change in`,
): RootContent[] => [
  heading(4, `Retainer paths`),
  paragraph(
    `Retainer paths ${ranking} contribution to each constructor's ${size.prose.title.toLowerCase()}.`,
  ),
]

/**
 * The heading and sentence opening the retained nodes of a function ranking,
 * followed by {@link notes}.
 */
const retainedNodesHeader = (
  ranking: `with the largest` | `with the largest change in`,
  notes: PhrasingContent[] = [],
): RootContent[] => [
  heading(3, `Retained nodes`),
  paragraph(
    phrasing`Retained nodes ${ranking} contribution to each function's retained size.${notes}`,
  ),
]

const formatLargestSizeConstructors = ({
  snapshot,
  hasLocation,
  categories,
  shownPaths,
  options,
  size,
}: {
  snapshot: AggregatedHeapSnapshot
  hasLocation: boolean
  categories: HeapSnapshotNodeCategory[]
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
  size: ConstructorSize
}): RootContent[] => {
  const { sizeOf, prose } = size
  const { heldSize, constructors, context } = snapshot

  const ranking = rankEntities({
    entities: constructors.filter(constructor =>
      options.showEntry(constructor, context),
    ),
    categories,
    valueOf: sizeOf,
    topN: options.topN,
  })
  if (ranking.rankedEntities.length === 0) {
    return []
  }

  const largestInstanceSections = ranking.displayedEntities.flatMap(
    constructor =>
      formatLargestConstructorInstances({
        constructor,
        snapshot,
        size,
        shownPaths,
        hasLocation,
        options,
      }),
  )

  return [
    ...formatRankingHeader(prose),
    ...formatRankingTables({
      ranking,
      formatEntityTable: entities =>
        formatTable(
          constructorColumns(hasLocation, options),
          entities.map(constructor => ({
            entity: constructor,
            size: sizeOf(constructor),
            total: heldSize,
            instanceCount: constructor.instances.length,
          })),
        ),
      headingLevel: 4,
      selfValueNoun: `self size`,
      minCategoryShare: options.minCategoryShare,
    }),
    ...formatSectionGroup(
      retainerPathsHeader(size, `with the largest`),
      largestInstanceSections,
    ),
  ]
}

const formatLargestConstructorInstances = ({
  constructor,
  snapshot,
  size,
  shownPaths,
  hasLocation,
  options,
}: {
  constructor: AggregatedHeapSnapshotConstructor
  snapshot: AggregatedHeapSnapshot
  size: ConstructorSize
  shownPaths: ShownRetainerPaths
  hasLocation: boolean
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const { sizeOf } = size
  const largestRetainerGroups = selectTopN(
    constructorRetainerGroups(constructor, snapshot, size, shownPaths, options),
    breakdownLimit(options),
    sizeOf,
  )
  if (largestRetainerGroups.length === 0) {
    return []
  }

  const constructorSize = sizeOf(constructor)
  return [
    formatEntityHeading(5, constructor, hasLocation, options),
    formatTable(
      constructorRetainerGroupColumns,
      largestRetainerGroups.map(group => ({
        size: sizeOf(group),
        total: constructorSize,
        nodeCount: group.nodeCount,
        retainerPath: shownPaths.ofPath(
          retainerGroupLabel(group, snapshot, constructor),
          group.path,
        ),
      })),
    ),
  ]
}

/**
 * Includes jointly retained nodes only for retained size, because they have no
 * self size.
 */
const constructorRetainerGroups = (
  constructor: AggregatedHeapSnapshotConstructor,
  snapshot: AggregatedHeapSnapshot,
  size: ConstructorSize,
  shownPaths: ShownRetainerPaths,
  options: FormattingProfileToMdOptions,
) =>
  groupConstructorNodes(
    snapshot,
    size === RETAINED_SIZE
      ? constructor
      : { instances: constructor.instances, jointlyRetainedOrdinals: [] },
    formatRetainerName(constructor, options),
    shownPaths.paths,
    options,
  )

const formatLargestFunctions = ({
  snapshot,
  hasLocation,
  shownPaths,
  options,
}: {
  snapshot: AggregatedHeapSnapshot
  hasLocation: boolean
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const { functions, context } = snapshot

  const largestFunctions = selectTopN(
    functions.filter(fn => options.showEntry(fn, context)),
    options.topN,
    fn => fn.retainedSize,
  )
  if (largestFunctions.length === 0) {
    return []
  }

  const retainedSections = largestFunctions.flatMap(fn =>
    formatFunctionRetainedNodes({
      fn,
      snapshot,
      shownPaths,
      hasLocation,
      options,
    }),
  )

  return [
    ...formatRankingHeader(FUNCTIONS_PROSE),
    formatTable(
      functionColumns(hasLocation, options),
      largestFunctions.map(fn => functionRowOf(fn, snapshot, shownPaths)),
    ),
    ...formatSectionGroup(
      retainedNodesHeader(`with the largest`),
      retainedSections,
    ),
  ]
}

const formatFunctionRetainedNodes = ({
  fn,
  snapshot,
  shownPaths,
  hasLocation,
  options,
}: {
  fn: AggregatedHeapSnapshotFunction
  snapshot: AggregatedHeapSnapshot
  shownPaths: ShownRetainerPaths
  hasLocation: boolean
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const retainedNodes = selectTopN(
    [...shownRetainedNodes(fn, snapshot, options)],
    breakdownLimit(options),
    ({ node }) => node.selfSize,
  )
  if (retainedNodes.length === 0) {
    return []
  }

  const functionName = formatRetainerName(fn, options)
  return [
    formatEntityHeading(4, fn, hasLocation, options),
    formatTable(
      retainedColumns(`Path`, hasLocation, options),
      retainedNodes.map(retainedNode => ({
        entity: retainedNode.node,
        size: retainedNode.node.selfSize,
        retainedSize: retainedNode.node.retainedSize,
        total: fn.retainedSize,
        path: shownPaths.ofRetainedNode(snapshot, retainedNode, functionName),
      })),
    ),
  ]
}

const formatLargestStrings = ({
  snapshot,
  shownPaths,
  options,
}: {
  snapshot: AggregatedHeapSnapshot
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const { strings, context } = snapshot
  const mergedStrings = mergeShownStrings(
    strings.filter(string => options.showEntry(string, context)),
    shownPaths.pathOf(snapshot),
  )
  const selfSizeOf = (string: MergedHeapSnapshotString) => string.selfSize
  const ranking = rankEntities({
    entities: mergedStrings,
    categories: subsectionCategories({
      entries: mergedStrings,
      selfValueOf: selfSizeOf,
      categoryOf: string => string.category,
      minCategoryShare: options.minCategoryShare,
    }),
    valueOf: selfSizeOf,
    topN: options.topN,
  })
  if (ranking.rankedEntities.length === 0) {
    return []
  }

  // Resolved across every displayed string, so all the tables share a column.
  const hasValues = ranking.displayedEntities.some(
    string => string.name !== undefined,
  )
  return [
    ...formatRankingHeader(STRINGS_PROSE),
    ...formatRankingTables({
      ranking,
      formatEntityTable: entities =>
        formatTable(
          stringColumns(hasValues),
          entities.map(string => stringRowOf(string, snapshot, shownPaths)),
        ),
      headingLevel: 3,
      selfValueNoun: `self size`,
      minCategoryShare: options.minCategoryShare,
    }),
  ]
}

/**
 * Merges the strings that share a value. Merges those without a known value only
 * when they share a size, a retainer path, and any placeholder, or they would all
 * be one row.
 */
const mergeShownStrings = (
  strings: AggregatedHeapSnapshotString[],
  pathOf: (nodeOrdinal: number) => number,
): MergedHeapSnapshotString[] => [
  ...mergeStrings(
    strings.filter(string => !hasUnknownValue(string)),
    stringValueKey,
  ).values(),
  ...mergeStrings(
    strings.filter(hasUnknownValue),
    ({ id, name, selfSize }) => `${selfSize}:${pathOf(id)}:${name}`,
  ).values(),
]

const formatDiffConstructors = ({
  diff,
  hasLocation,
  retainerPaths,
  shownPaths,
  options,
}: {
  diff: AggregatedHeapSnapshotDiff
  hasLocation: boolean
  retainerPaths: DiffRetainerPaths
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  // Resolved once for both rankings: a category qualifies for a subsection by
  // its share of the shown constructors' summed self size, which the ranking it
  // appears under doesn't change.
  const categories = subsectionDiffCategories({
    entries: diff.constructors.filter(entity =>
      showDiffEntity(entity, diff, options.showEntry),
    ),
    baseSelfValueOf: entity => entity.base?.selfSize ?? 0,
    currentSelfValueOf: entity => entity.current?.selfSize ?? 0,
    categoryOf: entity => entity.category,
    minCategoryShare: options.minCategoryShare,
  })

  const constructorRetainerGroupDiffs = memoizeConstructorRetainerGroupDiffs(
    diff,
    retainerPaths,
    options,
  )

  return formatSectionGroup(
    [heading(2, `Largest constructors`)],
    [
      ...formatDiffSizeConstructors({
        diff,
        hasLocation,
        categories,
        constructorRetainerGroupDiffs,
        shownPaths,
        options,
        size: SELF_SIZE,
      }),
      ...formatDiffSizeConstructors({
        diff,
        hasLocation,
        categories,
        constructorRetainerGroupDiffs,
        shownPaths,
        options,
        size: RETAINED_SIZE,
      }),
    ],
  )
}

type ConstructorRetainerGroupDiffs = (
  constructor: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>,
) => EntryDiff<DiffedConstructorRetainerGroup>[]

/**
 * Pairs each constructor's retainer groups once, because both rankings break
 * down the same groups.
 */
const memoizeConstructorRetainerGroupDiffs = (
  diff: AggregatedHeapSnapshotDiff,
  retainerPaths: DiffRetainerPaths,
  options: FormattingProfileToMdOptions,
): ConstructorRetainerGroupDiffs => {
  const constructorToRetainerGroupDiffs = new Map<
    AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>,
    EntryDiff<DiffedConstructorRetainerGroup>[]
  >()
  return constructor => {
    let groupDiffs = constructorToRetainerGroupDiffs.get(constructor)
    if (!groupDiffs) {
      groupDiffs = matchConstructorRetainerGroups(
        diff,
        constructor,
        retainerPaths,
        options,
      )
      constructorToRetainerGroupDiffs.set(constructor, groupDiffs)
    }
    return groupDiffs
  }
}

const formatDiffSizeConstructors = ({
  diff,
  hasLocation,
  categories,
  constructorRetainerGroupDiffs,
  shownPaths,
  options,
  size,
}: {
  diff: AggregatedHeapSnapshotDiff
  hasLocation: boolean
  categories: HeapSnapshotNodeCategory[]
  constructorRetainerGroupDiffs: ConstructorRetainerGroupDiffs
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
  size: ConstructorSize
}): RootContent[] => {
  const { sizeOf, prose } = size
  const ranking = selectDiffEntities(
    diff.constructors.map(entity => ({
      entity,
      baseValue: entity.base ? sizeOf(entity.base) : 0,
      currentValue: entity.current ? sizeOf(entity.current) : 0,
    })),
    diff,
    options,
    { categories, categoryOf: entity => entity.category },
  )

  const sideRowOf = (total: number, entity?: DiffedHeapSnapshotEntity) =>
    entity && {
      entity,
      size: sizeOf(entity),
      total,
      instanceCount: entity.instanceCount,
    }
  const rowOf = ({ base, current }: AggregatedHeapSnapshotEntityDiff) => ({
    base: sideRowOf(diff.base.heldSize, base),
    current: sideRowOf(diff.current.heldSize, current),
  })

  return formatDiffEntitySections({
    prose,
    columns: constructorColumns(hasLocation, options),
    ranking,
    rowOf,
    formatDetailSections: constructors =>
      formatSectionGroup(
        retainerPathsHeader(size, `with the largest change in`),
        constructors.flatMap(constructor =>
          formatDiffConstructorInstances({
            diff,
            constructor,
            groupDiffs: constructorRetainerGroupDiffs(constructor),
            sizeOf,
            shownPaths,
            hasLocation,
            options,
          }),
        ),
      ),
  })
}

/**
 * The label a constructor's retainer group's path starts from: a jointly
 * retained node's own, the only instance's own, such as a class's name, or else
 * the constructor's.
 */
const retainerGroupLabel = (
  {
    node,
    nodeCount,
    nodeOrdinal,
  }: Pick<DiffedConstructorRetainerGroup, `node` | `nodeCount` | `nodeOrdinal`>,
  { retainerOf }: Pick<AggregatedHeapSnapshot, `retainerOf`>,
  constructor: NodeLabel,
): NodeLabel => {
  if (node) {
    return retainerOf(nodeOrdinal)
  }
  const onlyInstance = nodeCount === 1 ? retainerOf(nodeOrdinal) : undefined
  return onlyInstance?.name ? onlyInstance : constructor
}

const formatDiffConstructorInstances = ({
  diff,
  constructor,
  groupDiffs,
  sizeOf,
  shownPaths,
  hasLocation,
  options,
}: {
  diff: AggregatedHeapSnapshotDiff
  constructor: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotConstructor>
  groupDiffs: EntryDiff<DiffedConstructorRetainerGroup>[]
  sizeOf: ConstructorSize[`sizeOf`]
  shownPaths: ShownRetainerPaths
  hasLocation: boolean
  options: FormattingProfileToMdOptions
}): RootContent[] =>
  formatDiffEntityGroups({
    entity: constructor,
    groupDiffs,
    sizeOf,
    countOf: group => group.nodeCount,
    totalOf: sizeOf,
    headingLevel: 5,
    columns: constructorRetainerGroupColumns,
    rowOf: (group, size, total, side) => ({
      size,
      total,
      nodeCount: group.nodeCount,
      retainerPath: shownPaths.ofPath(
        retainerGroupLabel(group, diff[side], constructor),
        group.path,
      ),
    }),
    hasLocation,
    options,
  })

const formatDiffFunctions = ({
  diff,
  hasLocation,
  retainerPaths,
  shownPaths,
  options,
}: {
  diff: AggregatedHeapSnapshotDiff
  hasLocation: boolean
  retainerPaths: DiffRetainerPaths
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const ranking = selectDiffEntities(
    diff.functions.map(entity => ({
      entity,
      baseValue: entity.base ? entity.base.retainedSize : 0,
      currentValue: entity.current ? entity.current.retainedSize : 0,
    })),
    diff,
    options,
  )

  const rowOf = ({
    base,
    current,
  }: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>) => ({
    base: base && functionRowOf(base, diff.base, shownPaths),
    current: current && functionRowOf(current, diff.current, shownPaths),
  })

  return formatDiffEntitySections({
    prose: FUNCTIONS_PROSE,
    columns: functionColumns(hasLocation, options),
    ranking,
    rowOf,
    formatDetailSections: functions => {
      const retained = shownPaths.record(() =>
        functions.flatMap(fn =>
          formatDiffFunctionRetainedNodes({
            diff,
            fn,
            retainerPaths,
            shownPaths,
            hasLocation,
            options,
          }),
        ),
      )
      return formatSectionGroup(
        retainedNodesHeader(
          `with the largest change in`,
          retained.edgeTypes.has(`any-element`)
            ? phrasing` ${inlineCode(`[]`)} stands for any element of an array.`
            : [],
        ),
        retained.result,
      )
    },
  })
}

/** A function's row on one side, counting its distinct retainer paths. */
const functionRowOf = (
  entity: AggregatedHeapSnapshotFunction | DiffedHeapSnapshotFunction,
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): FunctionRow => ({
  entity,
  size: entity.retainedSize,
  total: snapshot.heldSize,
  selfSize: entity.selfSize,
  ...pathCellsOf(entity, snapshot, shownPaths),
})

const pathCellsOf = (
  { id, instanceOrdinals }: { id: number; instanceOrdinals: number[] },
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): Pick<FunctionRow, `instanceCount` | `pathCount` | `examplePath`> => ({
  instanceCount: instanceOrdinals.length,
  pathCount: new Set(instanceOrdinals.map(shownPaths.pathOf(snapshot))).size,
  examplePath: shownPaths.ofNode(snapshot, id),
})

const formatDiffFunctionRetainedNodes = ({
  diff,
  fn,
  retainerPaths,
  shownPaths,
  hasLocation,
  options,
}: {
  diff: AggregatedHeapSnapshotDiff
  fn: AggregatedHeapSnapshotEntityDiff<DiffedHeapSnapshotFunction>
  retainerPaths: DiffRetainerPaths
  shownPaths: ShownRetainerPaths
  hasLocation: boolean
  options: FormattingProfileToMdOptions
}): RootContent[] =>
  formatDiffEntityGroups({
    entity: fn,
    groupDiffs: matchFunctionRetainedNodeGroups(
      diff,
      fn,
      retainerPaths,
      options,
    ),
    sizeOf: group => group.selfSize,
    totalOf: side => side.retainedSize,
    headingLevel: 4,
    columns: retainedColumns(`Path to function`, hasLocation, options),
    rowOf: (group, size, total) => ({
      entity: group.node,
      retainedSize: group.retainedSize,
      path: shownPaths.ofSteps(
        group.node,
        retainerPaths.within.paths.stepsOf(group.path),
      ),
      size,
      total,
    }),
    hasLocation,
    options,
  })

/**
 * An entity's groups whose size changed the most either way, paired across the
 * sides.
 *
 * It groups every shown node, because a group's change needs its whole
 * size on both sides. It formats only the paths of the groups it shows.
 */
const formatDiffEntityGroups = <
  Entity extends DiffedHeapSnapshotEntity,
  Group extends RetainerGroup,
  Row,
>({
  entity,
  groupDiffs,
  sizeOf,
  countOf = () => 0,
  totalOf,
  headingLevel,
  columns,
  rowOf,
  hasLocation,
  options,
}: {
  entity: AggregatedHeapSnapshotEntityDiff<Entity>
  groupDiffs: EntryDiff<Group>[]
  sizeOf: (group: Group) => number

  /**
   * The group's instances, which rank a group whose size did not change below
   * every group whose size did.
   */
  countOf?: (group: Group) => number

  /** The size a group's share is of. */
  totalOf: (entity: Entity) => number
  headingLevel: Heading[`depth`]
  columns: Table<Row>
  rowOf: (
    group: Group,
    size: number,
    total: number,
    side: `base` | `current`,
  ) => Row
  hasLocation: boolean
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const changedGroups = selectLargestChanges(
    groupDiffs,
    breakdownLimit(options),
    ({ base, current }) =>
      // Falls back to the change in instances where the size did not change,
      // scaled so it ranks below any change in size, which is at least 1 B.
      (current ? sizeOf(current) : 0) - (base ? sizeOf(base) : 0) ||
      Number.EPSILON *
        ((current ? countOf(current) : 0) - (base ? countOf(base) : 0)),
  )
  if (changedGroups.length === 0) {
    return []
  }

  const sideRowOf = (side: `base` | `current`, group: Group | undefined) => {
    const sideEntity = entity[side]
    return (
      sideEntity &&
      group &&
      rowOf(group, sizeOf(group), totalOf(sideEntity), side)
    )
  }
  return [
    formatEntityHeading(headingLevel, entity, hasLocation, options),
    formatDiffTable(
      columns,
      changedGroups.map(({ base, current }) => ({
        base: sideRowOf(`base`, base),
        current: sideRowOf(`current`, current),
      })),
    ),
  ]
}

const formatDiffStrings = ({
  diff,
  shownPaths,
  options,
}: {
  diff: AggregatedHeapSnapshotDiff
  shownPaths: ShownRetainerPaths
  options: FormattingProfileToMdOptions
}): RootContent[] => {
  const strings = matchStrings(diff, shownPaths.paths, options)
  const categoryOf = (entity: HeapSnapshotStringDiff) => entity.category
  const categories = subsectionDiffCategories({
    entries: strings,
    baseSelfValueOf: entity => entity.base?.selfSize ?? 0,
    currentSelfValueOf: entity => entity.current?.selfSize ?? 0,
    categoryOf,
    minCategoryShare: options.minCategoryShare,
  })

  const ranking = selectDiffEntities(
    strings.map(entity => ({
      entity,
      baseValue: entity.base ? entity.base.selfSize : 0,
      currentValue: entity.current ? entity.current.selfSize : 0,
    })),
    diff,
    options,
    { categories, categoryOf },
  )

  const rowOf = ({ base, current }: HeapSnapshotStringDiff) => ({
    base: base && stringRowOf(base, diff.base, shownPaths),
    current: current && stringRowOf(current, diff.current, shownPaths),
  })

  // Resolved across every displayed string, so all the tables share a column.
  const hasValues = shownDiffEntities(BYTES_METRIC.improvement, ranking).some(
    ({ base, current = base }) => current!.name !== undefined,
  )
  return formatDiffEntitySections({
    prose: STRINGS_PROSE,
    columns: stringColumns(hasValues),
    ranking,
    rowOf,
  })
}

const stringRowOf = (
  entity: MergedHeapSnapshotString,
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): StringRow => ({
  name: entity.name,
  size: entity.selfSize,
  total: snapshot.heldSize,
  ...pathCellsOf(entity, snapshot, shownPaths),
})

/**
 * Formats one diffed entity ranking under its {@link RankingProse}.
 *
 * Every heap snapshot ranking measures bytes, so a decrease is an improvement
 * in all of them.
 */
const formatDiffEntitySections = <Entity, Row>({
  prose,
  ...args
}: { prose: RankingProse } & Pick<
  DiffMeasureSectionsArgs<Entity, Row>,
  `columns` | `ranking` | `rowOf` | `formatDetailSections`
>): RootContent[] =>
  formatDiffMeasureSections({
    ...args,
    headingLevel: prose.headingLevel,
    title: prose.title,
    description: prose.description,
    entities: { singular: prose.singular, plural: prose.plural },
    improvement: BYTES_METRIC.improvement,
    selfValueNoun: `self size`,
  })

type NamedEntity = {
  name: string
  nameLocation?: FileReference
  location?: SourceLocation
}

const formatEntityHeading = (
  headingLevel: number,
  entity: NamedEntity,
  hasLocation: boolean,
  options: FormattingProfileToMdOptions,
): Heading =>
  heading(
    headingLevel,
    hasLocation
      ? nameLocationPhrasing(
          formatRetainerName(entity, options),
          inlineCode(formatSourceLocation(entity.location, options)),
        )
      : [inlineCode(formatRetainerName(entity, options))],
  )
