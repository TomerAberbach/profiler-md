import type { RootContent } from 'mdast'
import { compareStrings } from '../../helpers/compare.ts'
import { formatBytes, formatBytesDelta } from '../../helpers/format.ts'
import { selectTopN } from '../../helpers/heap.ts'
import {
  inlineCode,
  nameLocationPhrasing,
  paragraph,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { formatBlock, section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import { formatSourceLocation } from '../../location.ts'
import type { FileReference, SourceLocation } from '../../location.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { sortDiffCategories, subsectionCategories } from '../category.ts'
import { formatChange } from '../change.ts'
import { compareDiffs, mapDiff } from '../diff.ts'
import type { Diff } from '../diff.ts'
import { formatBaseURLNote } from '../format.ts'
import { BYTES_METRIC } from '../metrics.ts'
import {
  breakdownLimit,
  breakdownSentence,
  compareNamed,
  formatBreakdown,
  formatRanking,
  FUNCTION_NOUN,
  selectLargest,
  selectLargestChanges,
} from '../ranking.ts'
import {
  formatCountSides,
  formatRows,
  formatSides,
  formatViewTitle,
  resolveViewFilter,
  showsEntity,
} from '../view.ts'
import type { View } from '../view.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotRetainingEntity,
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
  DiffedHeapSnapshotEntity,
  DiffedNodeGroup,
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
import type { FunctionRow, RetainedRow, StringRow } from './table.ts'
import type { NodeLabel } from './type.ts'

type HeapSnapshotView = View & {
  sides: AggregatedHeapSnapshotDiff
  hasLocation: boolean
  shownPaths: ShownRetainerPaths
}

export const formatHeapSnapshot = (
  diff: AggregatedHeapSnapshotDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const filteredView = resolveViewFilter(
    { type: diff.type, sides: diff, options },
    {
      entities: [
        ...diff.constructors,
        ...diff.functions,
        ...diff.base.strings.map(base => ({ base })),
        ...diff.current.strings.map(current => ({ current })),
      ],
      noun: `node`,
    },
  )
  const shownPaths = new ShownRetainerPaths(
    new RetainerPaths(filteredView.options),
  )
  const view: HeapSnapshotView = {
    ...filteredView,
    hasLocation: hasAnyLocation(diff),
    shownPaths,
  }
  return formatBlock(
    section({
      title: formatViewTitle(view, `Heap snapshot`),
      children: [
        formatSummary(view),
        formatBaseURLNote(options),
        () => formatSeveralPathsNote(shownPaths),
        formatLargestConstructors(view),
        formatLargestFunctions(view),
        formatLargestStrings(view),
      ],
    }),
    1,
  )
}

const formatSummary = (view: HeapSnapshotView): Block => {
  const { base, current, nodeCategoryToStats } = view.sides
  const categoryTable =
    nodeCategoryToStats.size === 0
      ? []
      : formatRows(
          view,
          categoryColumns,
          sortDiffCategories(nodeCategoryToStats, [
            {
              valueOf: ({ size }) => size,
              baseTotal: base.heldSize,
              currentTotal: current.heldSize,
            },
          ]).map(([category, stats]) =>
            mapDiff(stats, ({ size, nodeCount }, side) => ({
              category,
              size,
              nodeCount,
              total: view.sides[side].heldSize,
            })),
          ),
        )
  return view.type === `single` && nodeCategoryToStats.size === 0
    ? []
    : [paragraph(formatSummaryLine(view)), categoryTable]
}

/** The nodes the snapshot records, which excludes the nodes the parser added. */
const recordedNodeCount = ({
  nodeCategoryToStats,
}: AggregatedHeapSnapshot): number =>
  nodeCategoryToStats
    .values()
    .reduce((sum, { nodeCount }) => sum + nodeCount, 0)

const formatSummaryLine = (view: HeapSnapshotView): string => {
  const { base, current } = view.sides
  const heldChange =
    view.type === `single`
      ? ``
      : formatChange(base.heldSize, current.heldSize, formatBytesDelta)
  return `Held ${formatSides(
    view,
    formatBytes(base.heldSize),
    formatBytes(current.heldSize),
  )}${heldChange} over ${formatCountSides(
    view,
    recordedNodeCount(base),
    recordedNodeCount(current),
    `node`,
  )} and ${formatCountSides(view, base.edgeCount, current.edgeCount, `edge`)}${formatUnreachable(
    view,
    base.unreachableStats,
    current.unreachableStats,
  )}.`
}

const formatUnreachable = (
  view: View,
  base: NodeStats,
  current: NodeStats,
): string => {
  if (base.nodeCount === 0 && current.nodeCount === 0) {
    return ``
  }

  const nodes = formatCountSides(
    view,
    base.nodeCount,
    current.nodeCount,
    `unreachable node`,
  )
  return base.size === 0 && current.size === 0
    ? `, including ${nodes}`
    : `, including ${formatSides(view, formatBytes(base.size), formatBytes(current.size))} from ${nodes}`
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

/**
 * Formats the retainer paths a document shows, recording the types of their
 * edges so the document explains the notation it shows. Path text comes only
 * from here.
 */
class ShownRetainerPaths {
  public readonly paths: RetainerPaths
  public readonly edgeTypes = new Set<RetainerPathEdge[`type`]>()
  readonly #options: FormattingProfileToMdOptions

  public constructor(paths: RetainerPaths) {
    this.paths = paths
    this.#options = paths.options
  }

  public ofNode(snapshot: PathSnapshot, nodeOrdinal: number): string {
    return this.ofPath(
      snapshot.retainerOf(nodeOrdinal),
      this.paths.pathOfNodeIn(snapshot)(nodeOrdinal),
    )
  }

  public ofPath(node: NodeLabel, path: number): string {
    return path === RetainerPaths.UNREACHABLE
      ? `${formatRetainerName(node, this.#options)} (unreachable)`
      : this.ofSteps(node, this.paths.stepsOf(path))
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
          this.paths.pathThroughJointlyRetainedNodeIn(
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
    const nodeName = formatRetainerName(node, this.#options)
    return steps.length === 0
      ? `${nodeName} ← ${GC_ROOT_NAME}`
      : steps.reduce((path, { edge, retainer }) => {
          this.edgeTypes.add(edge.type)
          const edgeLabel = formatRetainerEdgeLabel(edge, this.#options)
          return `${path} ${edgeLabel ? `←${edgeLabel}–` : `←`} ${formatRetainerLabel(retainer, this.#options)}`
        }, nodeName)
  }
}

/**
 * The note explaining the several retainers and several instance paths steps,
 * which any section showing retainer paths can contain.
 */
const formatSeveralPathsNote = ({ edgeTypes }: ShownRetainerPaths): Block =>
  edgeTypes.has(`several-retainers`) || edgeTypes.has(`several-instance-paths`)
    ? paragraph(
        phrasing`${inlineCode(`B ←(several paths)– A`)} means ${inlineCode(`A`)} retains ${inlineCode(`B`)} only through other nodes, and ${inlineCode(`(several C paths)`)} means every path passes through an instance of ${inlineCode(`C`)}, though no single instance retains ${inlineCode(`B`)}.`,
      )
    : []

const formatLargestConstructors = (view: HeapSnapshotView): Block => {
  const constructors = view.sides.constructors.filter(constructor =>
    showsEntity(view, constructor),
  )
  // Resolved once for both rankings: a category qualifies for a subsection by
  // its share of the shown constructors' summed self size, which the ranking it
  // appears under doesn't change.
  const categories = subsectionCategories(
    constructors,
    view.options.minCategoryShare,
    ({ selfSize }) => selfSize,
  )
  const retainerGroupsOf = constructorRetainerGroups(view)
  return section({
    title: `Largest constructors`,
    children: [SELF_SIZE, RETAINED_SIZE].map(size =>
      formatRanking(view, {
        title: size.title,
        nouns: { singular: `constructor`, plural: `Constructors` },
        description: size.description,
        improvement: BYTES_METRIC.improvement,
        entities: constructors,
        valueOf: size.sizeOf,
        ranksZeros: true,
        categories,
        selfValueNoun: `self size`,
        compareTied: compareNamed,
        formatEntities: ranked =>
          formatRows(
            view,
            constructorColumns(view.hasLocation, view.options),
            ranked.map(constructor =>
              mapDiff(constructor, (entity, side) => ({
                entity,
                size: size.sizeOf(entity),
                total: view.sides[side].heldSize,
                instanceCount: entity.instanceOrdinals.length,
              })),
            ),
          ),
        formatBreakdowns: shown =>
          formatRetainerPaths(view, shown, size, retainerGroupsOf),
      }),
    ),
  })
}

type ConstructorSize = {
  title: string
  description: string
  sizeOf: (node: { selfSize: number; retainedSize: number }) => number
}

const RETAINED_DESCRIPTION = `instance bytes, including nodes only the instances keep alive`

const SELF_SIZE: ConstructorSize = {
  title: `Self size`,
  description: `instance bytes, excluding referenced nodes`,
  sizeOf: ({ selfSize }) => selfSize,
}

const RETAINED_SIZE: ConstructorSize = {
  title: `Retained size`,
  description: RETAINED_DESCRIPTION,
  sizeOf: ({ retainedSize }) => retainedSize,
}

type ConstructorRetainerGroups = (
  constructor: AggregatedHeapSnapshotEntityDiff,
) => Diff<DiffedNodeGroup>[]

/**
 * Memoizes the groups, because both constructor rankings break down the same
 * ones.
 */
const constructorRetainerGroups = ({
  sides,
  shownPaths: { paths },
  options,
}: HeapSnapshotView): ConstructorRetainerGroups => {
  const constructorToGroups = new Map<
    AggregatedHeapSnapshotEntityDiff,
    Diff<DiffedNodeGroup>[]
  >()
  return constructor => {
    let groups = constructorToGroups.get(constructor)
    if (!groups) {
      groups = matchConstructorRetainerGroups(
        sides,
        constructor,
        paths,
        options,
      )
      constructorToGroups.set(constructor, groups)
    }
    return groups
  }
}

const formatRetainerPaths = (
  view: HeapSnapshotView,
  constructors: AggregatedHeapSnapshotEntityDiff[],
  size: ConstructorSize,
  retainerGroupsOf: ConstructorRetainerGroups,
): Block =>
  formatBreakdown(view, {
    title: `Retainer paths`,
    sentence: breakdownSentence(
      view,
      `Retainer paths`,
      `each constructor's ${size.title.toLowerCase()}`,
    ),
    entities: constructors,
    nameOf: constructor => formatEntityName(view, constructor),
    rowsOf: constructor =>
      selectLargest(
        view,
        retainerGroupsOf(constructor).filter(({ base, current = base }) =>
          hasSize(current!, size),
        ),
        breakdownLimit(view.options),
        view.type === `single`
          ? ({ current }) => size.sizeOf(current!)
          : group => groupChange(group, size),
        compareRetainerGroups(view.shownPaths.paths),
      ).map(group =>
        mapDiff(group, (group, side) => ({
          size: size.sizeOf(group),
          // Only a constructor a side has groups nodes on it.
          total: size.sizeOf(constructor[side]!),
          nodeCount: group.nodeCount,
          retainerPath: view.shownPaths.ofPath(
            retainerGroupLabel(group, view.sides[side], constructor),
            group.path,
          ),
        })),
      ),
    columns: constructorRetainerGroupColumns,
  })

const compareRetainerGroups = (paths: RetainerPaths) =>
  compareDiffs<RetainerGroup>(
    (left, right) =>
      compareNamed(left.node ?? {}, right.node ?? {}) ||
      paths.compare(left.path, right.path),
  )

/**
 * The change in a group's size, or in its nodes where the size did not change,
 * scaled so it ranks below any change in size, which is at least 1 B.
 */
const groupChange = (
  { base, current }: Diff<DiffedNodeGroup>,
  { sizeOf }: ConstructorSize,
): number =>
  (current ? sizeOf(current) : 0) - (base ? sizeOf(base) : 0) ||
  Number.EPSILON * ((current?.nodeCount ?? 0) - (base?.nodeCount ?? 0))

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
  }: Pick<DiffedNodeGroup, `node` | `nodeCount` | `nodeOrdinal`>,
  { retainerOf }: Pick<AggregatedHeapSnapshot, `retainerOf`>,
  constructor: NodeLabel,
): NodeLabel => {
  if (node) {
    return retainerOf(nodeOrdinal)
  }
  const onlyInstance = nodeCount === 1 ? retainerOf(nodeOrdinal) : undefined
  return onlyInstance?.name ? onlyInstance : constructor
}

/** Jointly retained nodes lack a self size. */
const hasSize = ({ node }: DiffedNodeGroup, size: ConstructorSize): boolean =>
  size === RETAINED_SIZE || node === undefined

const formatLargestFunctions = (view: HeapSnapshotView): Block =>
  formatRanking(view, {
    title: `Largest functions`,
    nouns: FUNCTION_NOUN,
    description: RETAINED_DESCRIPTION,
    improvement: BYTES_METRIC.improvement,
    entities: view.sides.functions.filter(fn => showsEntity(view, fn)),
    valueOf: (fn: DiffedHeapSnapshotEntity) => fn.retainedSize,
    ranksZeros: true,
    compareTied: compareNamed,
    formatEntities: ranked =>
      formatRows(
        view,
        functionColumns(view.hasLocation, view.options),
        ranked.map(fn =>
          mapDiff(fn, (entity, side) =>
            functionRowOf(entity, view.sides[side], view.shownPaths),
          ),
        ),
      ),
    formatBreakdowns: shown => formatRetainedNodes(view, shown),
  })

const functionRowOf = (
  entity: AggregatedHeapSnapshotRetainingEntity,
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): FunctionRow => ({
  entity,
  size: entity.retainedSize,
  total: snapshot.heldSize,
  selfSize: entity.selfSize,
  ...pathCellsOf(
    entity,
    largestInstanceOrdinals(entity, snapshot),
    snapshot,
    shownPaths,
  ),
})

const largestInstanceOrdinals = (
  { instanceOrdinals }: AggregatedHeapSnapshotRetainingEntity,
  { retainedSizeOf }: AggregatedHeapSnapshot,
): number[] => {
  const largest = instanceOrdinals.reduce(
    (size, ordinal) => Math.max(size, retainedSizeOf(ordinal)),
    0,
  )
  return instanceOrdinals.filter(ordinal => retainedSizeOf(ordinal) === largest)
}

const pathCellsOf = (
  { instanceOrdinals }: { instanceOrdinals: number[] },
  exampleOrdinals: number[],
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): Pick<FunctionRow, `instanceCount` | `pathCount` | `examplePath`> => {
  const { nodeOrdinal, path } = mostSharedPath(
    exampleOrdinals,
    snapshot,
    shownPaths.paths,
  )
  return {
    instanceCount: instanceOrdinals.length,
    pathCount: new Set(
      instanceOrdinals.map(shownPaths.paths.pathOfNodeIn(snapshot)),
    ).size,
    examplePath: shownPaths.ofPath(snapshot.retainerOf(nodeOrdinal), path),
  }
}

/**
 * The retainer path that the most of the nodes share, and the first of them on
 * it.
 */
const mostSharedPath = (
  nodeOrdinals: number[],
  snapshot: AggregatedHeapSnapshot,
  paths: RetainerPaths,
): { nodeOrdinal: number; path: number } => {
  const [path, ordinals] = selectTopN(
    [...Map.groupBy(nodeOrdinals, paths.pathOfNodeIn(snapshot))],
    1,
    ([, ordinals]) => ordinals.length,
    ([left], [right]) => paths.compare(left, right),
  )[0]!
  return { nodeOrdinal: ordinals[0]!, path }
}

/**
 * A diff groups the retained nodes by what stays the same across its sides, so
 * a group's path ends at the function.
 */
const formatRetainedNodes = (
  view: HeapSnapshotView,
  functions: AggregatedHeapSnapshotEntityDiff[],
): Block => {
  const { type, hasLocation, shownPaths, options } = view
  const sentence = breakdownSentence(
    view,
    `Retained nodes`,
    `each function's retained size`,
  )
  const withinPaths = new RetainerPaths(options, { mergesElements: true })
  return formatBreakdown(view, {
    title: `Retained nodes`,
    // Only a path within a dominator groups an array's elements.
    sentence: () =>
      shownPaths.edgeTypes.has(`any-element`)
        ? phrasing`${sentence} ${inlineCode(`[]`)} stands for any element of an array.`
        : sentence,
    entities: functions,
    nameOf: fn => formatEntityName(view, fn),
    rowsOf: fn =>
      type === `single`
        ? retainedNodeRows(view, fn.current!)
        : retainedNodeGroupRows(view, fn, withinPaths),
    columns: retainedColumns(
      type === `single` ? `Path` : `Path to function`,
      hasLocation,
      options,
    ),
  })
}

const retainedNodeRows = (
  { sides: { current: snapshot }, shownPaths, options }: HeapSnapshotView,
  fn: AggregatedHeapSnapshotRetainingEntity,
): Diff<RetainedRow>[] => {
  const functionName = formatRetainerName(fn, options)
  const pathOf = shownPaths.paths.pathOfNodeIn(snapshot)
  return selectTopN(
    [...shownRetainedNodes(fn, snapshot, options)],
    breakdownLimit(options),
    ({ node }) => node.selfSize,
    ({ node: left }, { node: right }) =>
      compareNamed(left, right) ||
      shownPaths.paths.compare(pathOf(left.id), pathOf(right.id)) ||
      right.retainedSize - left.retainedSize,
  ).map(retainedNode => ({
    current: {
      entity: retainedNode.node,
      size: retainedNode.node.selfSize,
      retainedSize: retainedNode.node.retainedSize,
      total: fn.retainedSize,
      path: shownPaths.ofRetainedNode(snapshot, retainedNode, functionName),
    },
  }))
}

const retainedNodeGroupRows = (
  { sides, shownPaths, options }: HeapSnapshotView,
  fn: AggregatedHeapSnapshotEntityDiff,
  withinPaths: RetainerPaths,
): Diff<RetainedRow>[] =>
  selectLargestChanges(
    matchFunctionRetainedNodeGroups(sides, fn, withinPaths, options),
    breakdownLimit(options),
    ({ base, current }) => (current?.selfSize ?? 0) - (base?.selfSize ?? 0),
    compareRetainerGroups(withinPaths),
  ).map(group =>
    mapDiff(group, ({ node, selfSize, retainedSize, path }, side) => ({
      entity: node!,
      size: selfSize,
      retainedSize,
      // Only a function a side has groups nodes on it.
      total: fn[side]!.retainedSize,
      path: shownPaths.ofSteps(node!, withinPaths.stepsOf(path)),
    })),
  )

const formatLargestStrings = (view: HeapSnapshotView): Block => {
  const { type, sides, shownPaths, options } = view
  const strings =
    type === `single`
      ? mergeShownStrings(view).map((current): HeapSnapshotStringDiff => ({
          category: current.category,
          current,
        }))
      : matchStrings(sides, shownPaths.paths, options)
  const stringToExamplePath = new Map<HeapSnapshotStringDiff, number>()
  const examplePathOf = (string: HeapSnapshotStringDiff): number => {
    let path = stringToExamplePath.get(string)
    if (path === undefined) {
      const side = string.current ? `current` : `base`
      const { instanceOrdinals } = string[side]!
      ;({ path } = mostSharedPath(
        instanceOrdinals,
        sides[side],
        shownPaths.paths,
      ))
      stringToExamplePath.set(string, path)
    }
    return path
  }
  return formatRanking(view, {
    title: `Largest strings`,
    nouns: { singular: `string`, plural: `Strings` },
    description: `bytes`,
    improvement: BYTES_METRIC.improvement,
    entities: strings,
    valueOf: (string: MergedHeapSnapshotString) => string.selfSize,
    ranksZeros: true,
    categories: subsectionCategories(
      strings,
      options.minCategoryShare,
      ({ selfSize }) => selfSize,
    ),
    selfValueNoun: `self size`,
    compareTied: (left, right) =>
      compareStringNames(left, right) ||
      shownPaths.paths.compare(examplePathOf(left), examplePathOf(right)),
    formatEntities: (ranked, shown) =>
      formatRows(
        view,
        // Resolved across every shown string, so all the tables share a column.
        stringColumns(
          shown.some(({ base, current = base }) => current!.name !== undefined),
        ),
        ranked.map(string =>
          mapDiff(string, (merged, side) =>
            stringRowOf(merged, sides[side], shownPaths),
          ),
        ),
      ),
  })
}

const compareStringNames = compareDiffs<MergedHeapSnapshotString>(
  (left, right) => compareStrings(left.name ?? ``, right.name ?? ``),
)

/**
 * Merges the strings that share a value. Merges those without a known value only
 * when they share a size, a retainer path, and any placeholder, or they would all
 * be one row.
 */
const mergeShownStrings = ({
  sides: { current: snapshot },
  shownPaths,
  options: { showEntry },
}: HeapSnapshotView): MergedHeapSnapshotString[] => {
  const strings = snapshot.strings.filter(string =>
    showEntry(string, snapshot.context),
  )
  const pathOf = shownPaths.paths.pathOfNodeIn(snapshot)
  return [
    ...mergeStrings(
      strings.filter(string => !hasUnknownValue(string)),
      stringValueKey,
    ).values(),
    ...mergeStrings(
      strings.filter(hasUnknownValue),
      ({ id, name, selfSize }) => `${selfSize}:${pathOf(id)}:${name}`,
    ).values(),
  ]
}

const stringRowOf = (
  entity: MergedHeapSnapshotString,
  snapshot: AggregatedHeapSnapshot,
  shownPaths: ShownRetainerPaths,
): StringRow => ({
  name: entity.name,
  size: entity.selfSize,
  total: snapshot.heldSize,
  ...pathCellsOf(entity, entity.instanceOrdinals, snapshot, shownPaths),
})

const formatEntityName = (
  { hasLocation, options }: HeapSnapshotView,
  entity: {
    name: string
    nameLocation?: FileReference
    location?: SourceLocation
  },
): Phrase => {
  const name = formatRetainerName(entity, options)
  return hasLocation
    ? nameLocationPhrasing(
        name,
        inlineCode(formatSourceLocation(entity.location, options)),
      )
    : [inlineCode(name)]
}
