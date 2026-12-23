import type { RootContent } from 'mdast'
import { subtractSums } from '../../../helpers/compare.ts'
import { code, paragraph } from '../../../helpers/markdown.ts'
import { isSyntheticEntry } from '../../../options.ts'
import type { FormattingProfileToMdOptions } from '../../../options.ts'
import { selfValueOf } from '../../function/index.ts'
import type { DiffMeasure } from '../../function/index.ts'
import { phraseOf } from '../../measure.ts'
import {
  compareNamed,
  selectLargestChanges,
  unchangedDiffSentence,
} from '../../ranking.ts'
import type { AggregatedCallStackProfileDiff } from '../diff.ts'
import { sideSelfValueOf } from '../measure.ts'
import type { ShownFrameNotation } from '../table.ts'
import { buildCallTree } from './build.ts'
import type { CallTreeInput } from './build.ts'
import {
  draw,
  drawHottestFunctions,
  drawLargestBranches,
  expandRuns,
  nameLoneCallees,
} from './draw.ts'
import { formatCallTreeLines } from './lines.ts'
import type { FormattedCallTree } from './lines.ts'
import { calleesOf, sidesOf } from './node.ts'
import type { CallTreeRoot, FunctionNode, TreeFunction } from './node.ts'
import { areNegligible } from './state.ts'
import type { DrawnCallTree } from './state.ts'

export { calleesOf, undrawnValueOf } from './node.ts'
export type { CallTreeRoot } from './node.ts'

/**
 * How many lines one profile's tree may fill: two per entry a ranking shows,
 * since a path to a function costs about two lines, the frame's and the total
 * of what the path leaves undrawn.
 */
export const lineBudgetOf = ({ topN }: { topN: number }): number => 2 * topN

type CallTreeArgs = {
  diff: AggregatedCallStackProfileDiff

  /** Whether each function diff shows on either side. */
  shownByIndex: readonly boolean[]
  measure: DiffMeasure
  options: FormattingProfileToMdOptions
}

/**
 * Formats nothing when no path is drawn. Records the frame notation the tree
 * uses in {@link notation}.
 *
 * A diff's tree is over both sides' call stacks.
 */
export const formatCallTree = ({
  notation,
  ...args
}: CallTreeArgs & { notation: ShownFrameNotation }): RootContent[] => {
  const { root, formatted } = drawCallTree(args)
  const { diff, measure } = args
  if (formatted.lines.length === 0) {
    return []
  }
  if (diff.type === `diff` && !hasChangedNode(root)) {
    return [
      paragraph(
        unchangedDiffSentence(
          `call path`,
          phraseOf(measure.metric, `pastParticipleVerbPhrase`),
        ),
      ),
    ]
  }

  notation.omitsFrames ||= formatted.notation.omitsFrames
  notation.showsTruncated ||= formatted.notation.showsTruncated
  return [
    paragraph(
      `Call paths to the ${diff.type === `single` ? `hottest` : `hottest and most changed`} functions.`,
    ),
    code(formatted.lines),
  ]
}

const hasChangedNode = (root: CallTreeRoot): boolean => {
  const pending: CallTreeRoot[] = [root]
  while (pending.length > 0) {
    for (const callee of calleesOf(pending.pop()!)) {
      if (subtractSums(callee.current!.value, callee.value) !== 0) {
        return true
      }
      pending.push(callee)
    }
  }
  return false
}

export type CallTree = {
  root: CallTreeRoot
  terminals: ReadonlySet<FunctionNode>
  formatted: FormattedCallTree
}

/**
 * Each tree function stands for a function diff, with the function diff's index
 * as its ID.
 */
const callTreeInput = ({
  diff,
  shownByIndex,
  measure,
  options,
}: CallTreeArgs): CallTreeInput => {
  const treeFunctions = diff.functions.map(
    ({ name, displayName, location }, id): TreeFunction => ({
      type: `function`,
      id,
      name,
      displayName,
      location,
    }),
  )
  const sides =
    diff.type === `single`
      ? ([`current`] as const)
      : ([`base`, `current`] as const)
  // Reused across call stacks, so mapping a stack's frames allocates nothing.
  const frames: TreeFunction[] = []
  return {
    measures: sides.map(side => measure[side]),
    functionCount: treeFunctions.length,
    hottest: largestSelfChanges(
      diff,
      treeFunctions.filter((_, index) => shownByIndex[index]),
      measure,
      lineBudgetOf(options),
    ),
    isShown: func => shownByIndex[func.id]!,
    isSynthetic: ({ id }) => {
      const { base, current = base } = diff.functions[id]!
      return isSyntheticEntry(current!)
    },
    forEachCallStack: visit => {
      for (const [side, name] of sides.entries()) {
        const sideMeasure = measure[name]
        const sideIdToIndex = diff.functionIdIndexes[name]
        for (const callStack of diff[name].callStacks) {
          frames.length = 0
          for (const frame of callStack.frames) {
            frames.push(treeFunctions[sideIdToIndex[frame.id]!]!)
          }
          visit(
            side,
            frames,
            callStack.truncated,
            selfValueOf(sideMeasure, callStack),
          )
        }
      }
    },
    sideFunctionsOf: ({ id }) => sides.map(side => diff.functions[id]![side]),
  }
}

const largestSelfChanges = (
  { functions }: AggregatedCallStackProfileDiff,
  treeFunctions: TreeFunction[],
  measure: DiffMeasure,
  limit: number,
): TreeFunction[] =>
  selectLargestChanges(
    treeFunctions,
    limit,
    ({ id }) => {
      const { base, current } = functions[id]!
      return subtractSums(
        sideSelfValueOf(measure.current, current),
        sideSelfValueOf(measure.base, base),
      )
    },
    compareNamed,
  )

export const drawCallTree = (args: CallTreeArgs): CallTree => {
  const { options } = args
  const input = callTreeInput(args)
  const { measures, sideFunctionsOf } = input
  const lineBudget = lineBudgetOf(options)
  const { root, hiddenStacks, nodesOfHottest } = buildCallTree(input)
  const tree: DrawnCallTree = {
    root,
    terminals: new Set(),
    named: new Set(),
    lineBudget,
    metric: args.measure.metric,
    measures,
    sideFunctionsOf,
    options,
  }
  // The root has no line of its own to mark them on as omitted callees.
  if (
    hiddenStacks !== undefined &&
    !areNegligible(tree, sidesOf(hiddenStacks, `value`))
  ) {
    draw(hiddenStacks)
  }
  // Half the lines map where the profile's value goes, so the paths to the
  // hottest functions are drawn against branches already stated.
  const structureLines = Math.floor(lineBudget / 2)
  drawLargestBranches(tree, structureLines)
  nameLoneCallees(tree, structureLines)
  drawHottestFunctions(tree, nodesOfHottest)
  drawLargestBranches(tree, lineBudget)
  nameLoneCallees(tree, lineBudget)
  expandRuns(tree)
  return {
    root,
    terminals: tree.terminals,
    formatted: formatCallTreeLines(tree),
  }
}
