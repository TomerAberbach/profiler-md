import {
  isArray,
  isNumber,
  isUnknown,
  object,
  optional,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import type {
  CallStackProfile,
  Observation,
  ObservationLineMetrics,
} from '../../../modalities/call-stack-profile/index.ts'
import { MICROSECONDS_METRIC, SAMPLES } from '../../../modalities/metrics.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import {
  callFrameToStackFrame,
  isV8CallFrame,
  makeStackFrameIndicesResolver,
} from '../common.ts'

/**
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/profile-generator.cc#937
 */
const isV8CpuProfile = object({
  /** The {@link V8CpuProfileNode}s forming the call tree. */
  nodes: isArray,

  /** Microseconds, on the clock `endTime` reads. */
  startTime: isNumber,

  endTime: isNumber,

  /**
   * Node IDs in temporal order. Besides a sample per tick, V8 records one at
   * each deoptimization and one when the profile starts.
   */
  samples: optional(isArray),

  /** Microseconds between consecutive samples. */
  timeDeltas: isUnknown,
})

export type V8CpuProfile = Decoded<typeof isV8CpuProfile>

const isV8CpuProfileNode = object({
  id: isNumber,

  /** Number of sampler ticks whose leaf frame is this node. */
  hitCount: optional(isNumber),

  callFrame: isV8CallFrame,

  /** Child node IDs. */
  children: optional(isArray),

  /** The ticks V8 attributed to a line, which {@link isPositionTick} decodes. */
  positionTicks: optional(isArray),
})

export type V8CpuProfileNode = Decoded<typeof isV8CpuProfileNode>

const isPositionTick = object({
  /** The 1-based line number of the code corresponding to this position. */
  line: isNumber,

  ticks: isNumber,
})

/**
 * Derives every time from tick counts, as Chrome DevTools does. One tick is
 * worth the profile's duration divided by its total ticks. A node's self time
 * is its `hitCount` ticks, and a line's time is its `positionTicks` ticks. V8
 * increments both counts on the same sampler tick, so a node's lines sum to
 * its self time, less the ticks V8 attributed to no line.
 *
 * `timeDeltas` cannot provide these times, because V8 also records a sample at
 * each deoptimization, which increments neither count. That sample is taken
 * partway through a sampler interval, so its delta moves part of the interval
 * from the node the next tick hits to the node that deoptimized. A function
 * that deoptimizes often then reports many times the time it ran for. The
 * input does not record which of a node's samples are ticks, so no share of a
 * node's deltas is the time of its ticks.
 *
 * @see https://github.com/ChromeDevTools/devtools-frontend/blob/main/front_end/models/cpu_profile/CPUProfileDataModel.ts
 * @see https://github.com/ChromeDevTools/devtools-frontend/blob/main/front_end/ui/legacy/components/perf_ui/LineLevelProfile.ts
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/profile-generator.cc#527
 */
export const parseV8CpuProfile = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isV8CpuProfile(profile)) {
    throw new FormatParseError(
      `nodes must be an array and startTime and endTime must be numbers`,
    )
  }

  const { nodes, idToIndex } = readNodes(profile, recordTally)
  const indexToParentIndex = makeIndexToParentIndex(
    nodes,
    idToIndex,
    recordTally,
  )

  const frames = nodes.map(node => callFrameToStackFrame(node.callFrame))

  const indexToHitCount = makeIndexToHitCount(
    profile,
    nodes,
    idToIndex,
    recordTally,
  )
  let totalHitCount = 0
  for (const hitCount of indexToHitCount) {
    totalHitCount += hitCount
  }
  // Bun's `--cpu-prof` takes no sample while the event loop waits, so a Bun
  // profile's ticks span less than its duration and each tick's time includes a
  // share of the waits: https://github.com/oven-sh/bun/issues/44077
  const tickTime = (profile.endTime - profile.startTime) / totalHitCount

  return [
    {
      type: `call-stack-profile`,
      frames,
      metrics: [MICROSECONDS_METRIC],
      countMetric: SAMPLES,
      observations: cpuObservations(
        indexToHitCount,
        indexToParentIndex,
        tickTime,
      ),
      lineMetrics: cpuLineMetrics(
        nodes,
        indexToHitCount,
        tickTime,
        recordTally,
      ),
    },
  ]
}

/**
 * Returns the nodes, each of whose position is its index in the parsed
 * profile's `frames`, and the mapping from ID to position.
 */
const readNodes = (
  profile: V8CpuProfile,
  recordTally: RecordTally,
): { nodes: V8CpuProfileNode[]; idToIndex: number[] } => {
  const nodes: V8CpuProfileNode[] = []
  const idToIndex: number[] = []
  for (const node of profile.nodes) {
    if (!isV8CpuProfileNode(node)) {
      recordTally.skipped(`node`, `of another shape`)
      continue
    }
    idToIndex[node.id] = nodes.length
    nodes.push(node)
  }
  return { nodes, idToIndex }
}

const makeIndexToParentIndex = (
  nodes: V8CpuProfileNode[],
  idToIndex: number[],
  recordTally: RecordTally,
): Int32Array => {
  const indexToParentIndex = new Int32Array(nodes.length).fill(-1)
  let missingChildren = 0
  for (const [index, { children }] of nodes.entries()) {
    if (!children) {
      continue
    }
    for (const childId of children) {
      const childIndex = isNumber(childId) ? idToIndex[childId] : undefined
      if (childIndex === undefined) {
        missingChildren++
        continue
      }
      indexToParentIndex[childIndex] = index
    }
  }
  recordTally.skipped(`child reference`, `to a missing node`, missingChildren)
  recordTally.skipped(
    `child reference`,
    `making a node its own ancestor`,
    breakCycles(indexToParentIndex),
  )
  return indexToParentIndex
}

/**
 * Makes a root of each node whose ancestors include it, so following parents
 * from any node reaches a root. Returns how many it made.
 */
const breakCycles = (indexToParentIndex: Int32Array): number => {
  let cycleCount = 0
  // The walk that visited each node, from 1.
  const indexToWalk = new Int32Array(indexToParentIndex.length)
  for (let start = 0; start < indexToParentIndex.length; start++) {
    const walk = start + 1
    let index = start
    while (index !== -1 && indexToWalk[index] === 0) {
      indexToWalk[index] = walk
      index = indexToParentIndex[index]!
    }
    if (index !== -1 && indexToWalk[index] === walk) {
      indexToParentIndex[index] = -1
      cycleCount++
    }
  }
  return cycleCount
}

/**
 * Each node's ticks. Where the nodes state no `hitCount`, which the protocol
 * leaves optional, a node's ticks are its samples, as Chrome DevTools counts
 * them.
 */
const makeIndexToHitCount = (
  { samples }: V8CpuProfile,
  nodes: V8CpuProfileNode[],
  idToIndex: number[],
  recordTally: RecordTally,
): Float64Array => {
  const indexToHitCount = new Float64Array(nodes.length)
  if (typeof nodes[0]?.hitCount === `number`) {
    for (let index = 0; index < nodes.length; index++) {
      indexToHitCount[index] = nodes[index]!.hitCount ?? 0
    }
    return indexToHitCount
  }

  if (!samples) {
    throw new FormatParseError(
      `samples must be an array because the nodes have no hitCount`,
    )
  }
  let skippedSamples = 0
  for (const id of samples) {
    const index = isNumber(id) ? idToIndex[id] : undefined
    if (index === undefined) {
      skippedSamples++
      continue
    }
    indexToHitCount[index]!++
  }
  recordTally.skipped(`sample`, `referencing a missing node`, skippedSamples)
  return indexToHitCount
}

function* cpuObservations(
  indexToHitCount: Float64Array,
  indexToParentIndex: Int32Array,
  tickTime: number,
): Iterable<Observation> {
  const resolveFrameIndices = makeStackFrameIndicesResolver(indexToParentIndex)
  for (let index = 0; index < indexToHitCount.length; index++) {
    const hitCount = indexToHitCount[index]!
    if (!hitCount) {
      continue
    }
    yield {
      values: [tickTime],
      frameIndices: resolveFrameIndices(index),
      count: hitCount,
    }
  }
}

function* cpuLineMetrics(
  nodes: V8CpuProfileNode[],
  indexToHitCount: Float64Array,
  tickTime: number,
  recordTally: RecordTally,
): Iterable<ObservationLineMetrics> {
  let skippedTicks = 0
  let undecodedTicks = 0
  for (const [frame, { positionTicks }] of nodes.entries()) {
    if (!positionTicks) {
      continue
    }
    // A line's ticks are among its node's, so a node with none has no function
    // time for its lines to be a share of.
    if (!indexToHitCount[frame]) {
      skippedTicks += positionTicks.length
      continue
    }

    // Bun's `--cpu-prof` omits the tick of a sample taken in optimized code, so
    // a Bun node's lines sum to less than its self time:
    // https://github.com/oven-sh/bun/issues/44158
    const lines: ObservationLineMetrics[`lines`] = []
    for (const tick of positionTicks) {
      if (!isPositionTick(tick)) {
        undecodedTicks++
        continue
      }
      const { line, ticks } = tick
      lines.push({ line, count: ticks, values: [ticks * tickTime] })
    }
    yield { frame, lines }
  }
  recordTally.skipped(`position tick`, `on a node with no hits`, skippedTicks)
  recordTally.skipped(`position tick`, `of another shape`, undecodedTicks)
}
