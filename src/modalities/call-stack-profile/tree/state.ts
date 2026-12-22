import {
  compareLargestFirst,
  roundSum,
  subtractSums,
} from '../../../helpers/compare.ts'
import { PERCENT_RESOLUTION } from '../../../helpers/format.ts'
import type { FormattingProfileToMdOptions } from '../../../options.ts'
import type { Measure } from '../../function/index.ts'
import type { Metric } from '../../metric.ts'
import { compareNamed } from '../../ranking.ts'
import { NEGLIGIBLE_SHARE, shareOf } from '../measure.ts'
import type { CallTreeInput } from './build.ts'
import {
  calleesOf,
  isCallTreeNode,
  isFunctionNode,
  keyOf,
  sidesOf,
  sideUndrawnValuesOf,
} from './node.ts'
import type {
  CallTreeNode,
  CallTreeRoot,
  FunctionNode,
  SideValues,
} from './node.ts'

export type DrawnCallTree = {
  root: CallTreeRoot

  /** The nodes of the hottest functions, whose paths the tree draws. */
  terminals: Set<FunctionNode>

  /** The frames a run would omit that have a line of their own instead. */
  named: Set<CallTreeNode>

  lineBudget: number

  metric: Metric

  /** @see {@link CallTreeInput.measures} */
  measures: readonly Measure[]

  sideFunctionsOf: CallTreeInput[`sideFunctionsOf`]
  options: FormattingProfileToMdOptions
}

/**
 * Whether {@link values}, one per side of the tree, are each less than
 * {@link NEGLIGIBLE_SHARE} of their side's total, so no line states them.
 */
export const areNegligible = (
  { measures }: DrawnCallTree,
  values: readonly number[],
): boolean =>
  values.every(
    (value, side) =>
      Math.abs(shareOf(value, measures[side]!)) < NEGLIGIBLE_SHARE,
  )

/**
 * The size of {@link node}'s {@link field} whatever its sign, or in a diff's
 * tree, the sum of its sizes on each side as shares of the side's total.
 */
export const magnitudeOf = (
  { measures }: DrawnCallTree,
  node: CallTreeNode,
  field: keyof SideValues,
): number =>
  node.current === undefined
    ? Math.abs(node[field])
    : Math.abs(shareOf(node[field], measures[0]!)) +
      Math.abs(shareOf(node.current[field], measures[1]!))

/** Compares nodes by the size of their value, largest first. */
export const compareNodes = (
  tree: DrawnCallTree,
  left: CallTreeNode,
  right: CallTreeNode,
): number =>
  compareLargestFirst(
    magnitudeOf(tree, left, `value`),
    magnitudeOf(tree, right, `value`),
  ) || compareTiedNodes(left, right)

/** Compares nodes by the innermost function that differs on their call paths. */
export const compareTiedNodes = (
  left: CallTreeNode,
  right: CallTreeNode,
): number => {
  let leftNode: CallTreeRoot = left
  let rightNode: CallTreeRoot = right
  while (
    leftNode !== rightNode &&
    isCallTreeNode(leftNode) &&
    isCallTreeNode(rightNode)
  ) {
    const order =
      keyOf(leftNode.func) === keyOf(rightNode.func)
        ? 0
        : compareNamed(leftNode.func, rightNode.func)
    if (order !== 0) {
      return order
    }
    leftNode = leftNode.caller
    rightNode = rightNode.caller
  }
  return Number(isCallTreeNode(leftNode)) - Number(isCallTreeNode(rightNode))
}

/** Whether a line stating {@link node}'s value would state `<0.1%` on every side. */
export const isBelowResolution = (
  { measures }: DrawnCallTree,
  node: CallTreeNode,
): boolean =>
  sidesOf(node, `value`).every(
    (value, side) =>
      Math.abs(shareOf(value, measures[side]!)) < PERCENT_RESOLUTION,
  )

/**
 * {@link node}'s undrawn callees' value on each side, where a summary line or a
 * lone callee's line states it, or nothing where it is negligible.
 */
export const summarizedValuesOf = (
  tree: DrawnCallTree,
  node: CallTreeRoot,
): number[] | undefined => {
  const values = sideUndrawnValuesOf(node)
  return areNegligible(tree, values) ? undefined : values
}

/** How many lines the tree formats to: one per run, and one per summary. */
export const countLines = (tree: DrawnCallTree): number => {
  let lineCount = Number(summarizedValuesOf(tree, tree.root) !== undefined)
  forEachRun(tree, ({ deepest }) => {
    lineCount += 1 + Number(summarizedValuesOf(tree, deepest) !== undefined)
  })
  return lineCount
}

export const forEachRun = (
  tree: DrawnCallTree,
  visit: (run: Run) => void,
): void => {
  const pending: CallTreeRoot[] = [tree.root]
  while (pending.length > 0) {
    for (const callee of pending.pop()!.drawnCallees) {
      const run = runFrom(callee, tree)
      visit(run)
      pending.push(run.deepest)
    }
  }
}

/**
 * The callers from a drawn frame down to the next frame with a line of its own,
 * and that frame, whose line omits them.
 *
 * The frames between are no function a reader came for, so one line omits them
 * however many they are.
 */
export type Run = {
  /** Never one caller, since a lone caller is named instead. */
  omitted: CallTreeNode[]
  deepest: CallTreeNode
}

/**
 * The run from {@link node} down to the first frame that is a hottest
 * function or {@link DrawnCallTree.named}, holds enough self value to state,
 * or leads to more than one drawn callee, or before the run leaves enough
 * undrawn to state.
 */
export const runFrom = (node: CallTreeNode, tree: DrawnCallTree): Run => {
  const { terminals, named } = tree
  const passed: CallTreeNode[] = []
  let deepest = node
  while (
    isFunctionNode(deepest) &&
    !terminals.has(deepest) &&
    !named.has(deepest) &&
    areNegligible(tree, sidesOf(deepest, `selfValue`)) &&
    deepest.drawnCallees.length === 1 &&
    // Each frame's undrawn callees may be too small to state, but the line
    // states only the deepest frame's value, so what the run leaves undrawn
    // must be too small to state in total.
    areNegligible(
      tree,
      sideDifferences(
        sidesOf(node, `value`),
        sidesOf(deepest.drawnCallees[0]!, `value`),
      ),
    )
  ) {
    passed.push(deepest)
    deepest = deepest.drawnCallees[0]!
  }

  // Hiding one frame saves no line, so it gets its own.
  return passed.length < 2
    ? { omitted: [], deepest: node }
    : { omitted: passed, deepest }
}

export const sideDifferences = (
  left: readonly number[],
  right: readonly number[],
): number[] => left.map((value, side) => subtractSums(value, right[side]!))

/**
 * The callees of a node on no drawn path: how many functions they are, and the
 * one with the largest value.
 *
 * A total alone states how much a reader is not seeing without stating what
 * any of it is, so the line states the branches worth following first.
 */
export type UndrawnBranches = {
  count: number
  hottest: CallTreeNode
}

export const undrawnBranchesOf = (
  tree: DrawnCallTree,
  caller: CallTreeRoot,
): UndrawnBranches | undefined => {
  let count = 0
  let hottest: CallTreeNode | undefined
  let hottestMagnitude = 0
  for (const callee of calleesOf(caller)) {
    if (callee.drawn) {
      continue
    }
    const magnitude = roundSum(magnitudeOf(tree, callee, `value`))
    // A recursion collapse can leave a node no stack's path kept, with no value.
    if (magnitude === 0) {
      continue
    }
    count++
    if (
      hottest === undefined ||
      magnitude > hottestMagnitude ||
      (magnitude === hottestMagnitude && compareTiedNodes(callee, hottest) < 0)
    ) {
      hottest = callee
      hottestMagnitude = magnitude
    }
  }
  return hottest && { count, hottest }
}
