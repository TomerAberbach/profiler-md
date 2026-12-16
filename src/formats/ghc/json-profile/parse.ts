import {
  isArray,
  isNumber,
  isString,
  isUnknown,
  object,
  optional,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../../modalities/call-stack-profile/index.ts'
import { countMetricOf, metricWithPhrases } from '../../../modalities/metric.ts'
import {
  parseMetric,
  SAMPLES,
  WALL_TIME_METRIC,
} from '../../../modalities/metrics.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import { costCentreStackFrame } from '../cost-centre.ts'

/**
 * A GHC JSON profile, written by a program run with `+RTS -pj`.
 *
 * @see https://downloads.haskell.org/ghc/latest/docs/users_guide/profiling.html
 */
const isGhcJsonProfile = object({
  program: isUnknown,

  arguments: isUnknown,

  /** The runtime's arguments. */
  rts_arguments: isUnknown,

  /** Seconds of profiled time: {@link total_ticks} at {@link tick_interval}. */
  total_time: isUnknown,

  /** The number of ticks the profiler sampled. */
  total_ticks: isUnknown,

  /** Microseconds between ticks. */
  tick_interval: isNumber,

  /** The bytes the program allocated. */
  total_alloc: isUnknown,

  /** Every {@link GhcJsonCostCentre} the program was compiled with. */
  cost_centres: isArray,

  /**
   * The tree of cost-centre stacks the ticks and allocation are attributed to,
   * each a {@link GhcJsonProfileNode}.
   */
  profile: isUnknown,
})

export type GhcJsonProfile = Decoded<typeof isGhcJsonProfile>

const isGhcJsonCostCentre = object({
  /** The ID a {@link GhcJsonProfileNode} references the cost centre by. */
  id: isNumber,

  /** The binding the cost centre covers. */
  label: isString,

  /** The module defining the binding. */
  module: isString,

  /** GHC's source span for the binding, or a placeholder. */
  src_loc: isString,

  /** Whether the binding is a constant applicative form. */
  is_caf: isUnknown,
})

export type GhcJsonCostCentre = Decoded<typeof isGhcJsonCostCentre>

/**
 * One cost-centre stack: the stack is the path from the tree's root to this
 * node, and the costs are the ones attributed to that stack alone, excluding
 * the children extending it.
 */
const isGhcJsonProfileNode = object({
  /** The {@link GhcJsonCostCentre.id} of the stack's innermost cost centre. */
  id: isNumber,

  /** The number of times the program entered this cost-centre stack. */
  entries: isNumber,

  ticks: isNumber,

  /** The bytes allocated in this cost-centre stack. */
  alloc: isNumber,

  /** The cost-centre stacks extending this one. */
  children: optional(isArray),
})

export type GhcJsonProfileNode = Decoded<typeof isGhcJsonProfileNode>

/**
 * Parses the profile into one call stack profile of time and one of
 * allocation.
 *
 * The runtime samples ticks and counts allocation and entries exactly, so the
 * metrics have their own counts and cannot share one call stack profile's
 * observations. A tick is one sample of time, while a cost-centre stack the
 * profiler never sampled still allocated.
 */
export const parseGhcJsonProfile = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isGhcJsonProfile(profile)) {
    throw new FormatParseError(
      `cost_centres must be an array and tick_interval must be a number`,
    )
  }
  const {
    cost_centres: costCentres,
    profile: root,
    tick_interval: tickInterval,
  } = profile
  const { frames, idToFrameIndex } = costCentreFrames(costCentres, recordTally)
  const stacks = costCentreStacks(root, idToFrameIndex, recordTally)

  return [
    {
      type: `call-stack-profile`,
      frames,
      // The RTS tick timer runs on real time and samples every capability,
      // whether or not it is running Haskell, which is what the built-in `IDLE`
      // cost centre collects.
      metrics: [WALL_TIME_METRIC],
      countMetric: SAMPLES,
      observations: timeObservations(stacks, tickInterval, recordTally),
    },
    {
      type: `call-stack-profile`,
      frames,
      metrics: [ALLOCATED_BYTES, ENTRIES],
      // Entries are a quantity the runtime measured alongside the bytes rather
      // than the count those bytes were recorded over: a stack the program
      // entered no times still allocates, and one it entered many times may
      // allocate nothing.
      countMetric: null,
      observations: allocationObservations(stacks, recordTally),
    },
  ]
}

const ALLOCATED_BYTES = parseMetric({
  name: `alloc_space`,
  unit: `bytes`,
})

/**
 * The times the program entered a cost-centre stack, which the runtime counts
 * exactly.
 */
const ENTRIES = metricWithPhrases(
  countMetricOf(`entry`, { improvement: `decrease` }),
  { titleNoun: `entries` },
)

const costCentreFrames = (
  costCentres: readonly unknown[],
  recordTally: RecordTally,
): { frames: StackFrame[]; idToFrameIndex: Map<number, number> } => {
  const frames: StackFrame[] = []
  const idToFrameIndex = new Map<number, number>()
  for (const costCentre of costCentres) {
    if (!isGhcJsonCostCentre(costCentre)) {
      recordTally.skipped(`cost centre`, `of another shape`)
      continue
    }
    idToFrameIndex.set(costCentre.id, frames.length)
    frames.push(
      costCentreStackFrame({
        label: costCentre.label,
        module: costCentre.module,
        srcLoc: costCentre.src_loc,
      }),
    )
  }

  return { frames, idToFrameIndex }
}

/** A tick is one sample, so a stack's ticks are its count. */
function* timeObservations(
  stacks: readonly CostCentreStack[],
  tickInterval: number,
  recordTally: RecordTally,
): Iterable<Observation> {
  let skippedTickCount = 0
  for (const stack of stacks) {
    const { ticks } = stack.node
    if (ticks === 0) {
      continue
    }
    const frameIndices = frameIndicesOf(stack)
    if (!frameIndices) {
      skippedTickCount += ticks
      continue
    }
    // The aggregator scales values by the sample count, so a value is what one
    // tick measured.
    yield { values: [tickInterval], frameIndices, count: ticks }
  }
  recordTally.skipped(
    `sample`,
    `of a stack referencing a missing cost centre`,
    skippedTickCount,
  )
}

/**
 * The bytes and the entries a stack recorded, each summed as the runtime
 * counted it. A stack contributes to the profile when it recorded either, since
 * the runtime counts them independently.
 */
function* allocationObservations(
  stacks: readonly CostCentreStack[],
  recordTally: RecordTally,
): Iterable<Observation> {
  let skippedStackCount = 0
  for (const stack of stacks) {
    const { alloc, entries } = stack.node
    if (alloc === 0 && entries === 0) {
      continue
    }
    const frameIndices = frameIndicesOf(stack)
    if (!frameIndices) {
      skippedStackCount++
      continue
    }
    yield { values: [alloc, entries], frameIndices }
  }
  recordTally.skipped(
    `cost-centre stack`,
    `referencing a missing cost centre`,
    skippedStackCount,
  )
}

type CostCentreStack = {
  node: GhcJsonProfileNode

  /** Undefined where the profile doesn't define the node's cost centre. */
  frameIndex: number | undefined

  /** The stack this one extends. */
  parent: CostCentreStack | undefined
}

/**
 * The stack of each node of the tree, depth first.
 *
 * The walk is iterative, so a deeply recursive program's tree cannot overflow
 * the stack.
 */
const costCentreStacks = (
  root: unknown,
  idToFrameIndex: Map<number, number>,
  recordTally: RecordTally,
): CostCentreStack[] => {
  const stacks: CostCentreStack[] = []
  const pending: { node: unknown; parent: CostCentreStack | undefined }[] = [
    { node: root, parent: undefined },
  ]
  for (let next = pending.pop(); next; next = pending.pop()) {
    const { node, parent } = next
    if (!isGhcJsonProfileNode(node)) {
      recordTally.skipped(`cost-centre stack`, `of another shape`)
      continue
    }
    const stack = { node, frameIndex: idToFrameIndex.get(node.id), parent }
    stacks.push(stack)
    for (const child of node.children?.toReversed() ?? []) {
      pending.push({ node: child, parent: stack })
    }
  }
  return stacks
}

/** Returns undefined where a cost centre of the stack is missing. */
const frameIndicesOf = (stack: CostCentreStack): number[] | undefined => {
  const frameIndices: number[] = []
  for (
    let ancestor: CostCentreStack | undefined = stack;
    ancestor;
    ancestor = ancestor.parent
  ) {
    if (ancestor.frameIndex === undefined) {
      return undefined
    }
    frameIndices.push(ancestor.frameIndex)
  }
  return frameIndices
}
