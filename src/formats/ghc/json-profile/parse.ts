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
import type { Metric } from '../../../modalities/metric.ts'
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
  /** The profiled program's name. */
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

/** A cost centre's definition within a {@link GhcJsonProfile}. */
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

  /** The ticks sampled in this cost-centre stack. */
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

  return [
    {
      type: `call-stack-profile`,
      frames,
      // The RTS tick timer runs on real time and samples every capability,
      // whether or not it is running Haskell, which is what the built-in `IDLE`
      // cost centre collects.
      metrics: [WALL_TIME_METRIC],
      countMetric: SAMPLES,
      observations: timeObservations(
        root,
        idToFrameIndex,
        tickInterval,
        recordTally,
      ),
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
      observations: allocationObservations(root, idToFrameIndex, recordTally),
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
const ENTRIES: Metric = {
  type: `count`,
  proseUnit: `entry`,
  improvement: `decrease`,
  phrases: {
    titleNoun: `entries`,
    columnNoun: `entries`,
    proseNoun: `entries`,
    pastTenseVerb: `recorded`,
    pastParticipleVerbPhrase: `entries recorded`,
  },
}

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
  root: unknown,
  idToFrameIndex: Map<number, number>,
  tickInterval: number,
  recordTally: RecordTally,
): Iterable<Observation> {
  let skippedTickCount = 0
  let undecodedNodeCount = 0
  for (const { node, id, path, resolved } of costCentreStacks(
    root,
    idToFrameIndex,
    () => undecodedNodeCount++,
  )) {
    if (node.ticks === 0) {
      continue
    }
    if (!resolved) {
      skippedTickCount += node.ticks
      continue
    }
    yield {
      id,
      // The aggregator scales values by the sample count, so a value is what
      // one tick measured.
      values: [tickInterval],
      frameIndices: path.toReversed(),
      count: node.ticks,
    }
  }
  recordTally.skipped(
    `sample`,
    `of a stack referencing a missing cost centre`,
    skippedTickCount,
  )
  recordTally.skipped(
    `cost-centre stack`,
    `of another shape`,
    undecodedNodeCount,
  )
}

/**
 * The bytes and the entries a stack recorded, each summed as the runtime
 * counted it. A stack contributes to the profile when it recorded either, since
 * the runtime counts them independently.
 */
function* allocationObservations(
  root: unknown,
  idToFrameIndex: Map<number, number>,
  recordTally: RecordTally,
): Iterable<Observation> {
  let skippedStackCount = 0
  for (const { node, id, path, resolved } of costCentreStacks(
    root,
    idToFrameIndex,
    // The time observations tally these.
    () => {},
  )) {
    if (node.alloc === 0 && node.entries === 0) {
      continue
    }
    if (!resolved) {
      skippedStackCount++
      continue
    }
    yield {
      id,
      values: [node.alloc, node.entries],
      frameIndices: path.toReversed(),
    }
  }
  recordTally.skipped(
    `cost-centre stack`,
    `referencing a missing cost centre`,
    skippedStackCount,
  )
}

/** A cost-centre stack tree node paired with the call stack it represents. */
type CostCentreStack = {
  node: GhcJsonProfileNode

  /**
   * The node's visit order, a stable ID for the call stack it represents. The
   * aggregator memoizes the resolved stack by this ID.
   */
  id: number

  /**
   * The stack's frame indices, outermost first, valid until the walk moves on.
   *
   * The walk mutates one array rather than copying the path per node, so a
   * consumer that keeps the stack must copy it, and only for the nodes it
   * keeps. Copying every node's path costs the tree's size times its depth.
   */
  path: readonly number[]

  /** Whether every cost centre in the stack is one the profile defines. */
  resolved: boolean
}

/**
 * Walks the cost-centre stack tree depth first, pairing each node with the
 * call stack it represents.
 *
 * The walk is iterative, so a deeply recursive program's tree cannot overflow
 * the stack. Because it stores one root-to-node path at a time, memory stays
 * proportional to the tree's depth rather than its size.
 */
function* costCentreStacks(
  root: unknown,
  idToFrameIndex: Map<number, number>,
  onUndecodedNode: () => void,
): Iterable<CostCentreStack> {
  if (!isGhcJsonProfileNode(root)) {
    onUndecodedNode()
    return
  }

  const path: number[] = []
  // The path entries that resolve to no frame. A node below one represents a
  // stack containing the undefined cost centre too.
  let missingFrameCount = 0
  const stack: {
    node: GhcJsonProfileNode
    visited: boolean
    childIndex: number
  }[] = [{ node: root, visited: false, childIndex: 0 }]
  let id = 0

  while (stack.length > 0) {
    const top = stack.at(-1)!

    if (!top.visited) {
      top.visited = true
      const frameIndex = idToFrameIndex.get(top.node.id)
      if (frameIndex === undefined) {
        missingFrameCount++
        path.push(MISSING_FRAME)
      } else {
        path.push(frameIndex)
      }
      yield { node: top.node, id, path, resolved: missingFrameCount === 0 }
      id++
    }

    const { children } = top.node
    if (children && top.childIndex < children.length) {
      const child = children[top.childIndex++]
      if (isGhcJsonProfileNode(child)) {
        stack.push({ node: child, visited: false, childIndex: 0 })
      } else {
        onUndecodedNode()
      }
    } else {
      stack.pop()
      if (path.pop() === MISSING_FRAME) {
        missingFrameCount--
      }
    }
  }
}

const MISSING_FRAME = -1
