import { formatBytes } from '../../../helpers/format.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../../modalities/call-stack-profile/index.ts'
import { SAMPLED_HEAP_METRIC, SAMPLES } from '../../../modalities/metrics.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import {
  callFrameToStackFrame,
  makeStackFrameIndicesResolver,
} from '../common.ts'
import type { V8CallFrame } from '../common.ts'

/**
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/inspector/v8-heap-profiler-agent-impl.cc
 */
export type V8HeapProfile = {
  /** Root node of the allocation call tree. */
  head: V8HeapProfileNode

  /** Individual allocation samples, each referencing a node in the call tree. */
  samples: V8HeapProfileSample[]
}

export type V8HeapProfileNode = {
  /**
   * The allocating function and its definition position. V8's
   * `AllocationProfile::Node` documents the line the function starts at, not
   * the line of the allocation.
   */
  callFrame: V8CallFrame

  /**
   * Bytes this node allocated directly, excluding its callees (size × count).
   */
  selfSize: number

  /** Unique identifier used to correlate samples back to this node. */
  id: number
  children: V8HeapProfileNode[]
}

type V8HeapProfileSample = {
  /** Bytes attributed to this allocation sample (size × count). */
  size: number

  /** The node ID in the call tree where this allocation occurred. */
  nodeId: number

  /** Time-ordered sequence number. */
  ordinal: number
}

export const parseV8HeapProfile = (
  profile: V8HeapProfile,
  recordTally: RecordTally,
): CallStackProfile[] => {
  // The observations read the samples lazily, after auto-detection has moved
  // on.
  if (!Array.isArray(profile.samples)) {
    throw new FormatParseError(`samples must be an array`)
  }
  const { flatNodes, idToIndex, indexToParentIndex } = flattenCallTree(profile)
  const frames = flatNodes.map(nodeToStackFrame)

  return [
    {
      type: `call-stack-profile`,
      frames,
      metrics: [SAMPLED_HEAP_METRIC],
      countMetric: SAMPLES,
      observations: heapObservations(
        profile,
        idToIndex,
        indexToParentIndex,
        recordTally,
      ),
    },
  ]
}

/**
 * Flattens the call tree, reindexing each node's ID to its flattened position,
 * which doubles as its index in the parsed profile's `frames`, and returns the
 * flattened nodes with the mappings from original ID to position and from
 * position to parent position (`-1` for the root).
 */
const flattenCallTree = (
  profile: V8HeapProfile,
): {
  flatNodes: V8HeapProfileNode[]
  idToIndex: Map<number, number>
  indexToParentIndex: number[]
} => {
  const flatNodes: V8HeapProfileNode[] = []
  // An array would resolve a sample's node ID of `length` or `toString`.
  const idToIndex = new Map<number, number>()
  const indexToParentIndex: number[] = []

  const stack: { node: V8HeapProfileNode; parentIndex: number }[] = [
    { node: profile.head, parentIndex: -1 },
  ]
  do {
    const { node, parentIndex } = stack.pop()!

    const index = flatNodes.length
    idToIndex.set(node.id, index)
    node.id = index
    flatNodes.push(node)
    indexToParentIndex.push(parentIndex)

    for (const child of node.children) {
      stack.push({ node: child, parentIndex: index })
    }
  } while (stack.length > 0)

  return { flatNodes, idToIndex, indexToParentIndex }
}

const nodeToStackFrame = (node: V8HeapProfileNode) => {
  const frame = callFrameToStackFrame(node.callFrame)
  const name = VM_STATE_FRAME_NAMES.get(frame.name ?? ``)
  return name === undefined ? frame : { ...frame, name }
}

/**
 * V8's sampling heap profiler labels an allocation made outside JS execution
 * with the raw `VMState` tag (see v8's `sampling-heap-profiler.cc`). Mapped to
 * the lowercase labels the V8 CPU profiler uses (`(garbage collector)`) so a V8
 * heap profile and a V8 CPU profile format and categorize consistently.
 *
 * The three stages of V8's compilation pipeline share the `(compiler)` label,
 * the granularity every other runtime reports compilation at. `(ATOMICS_WAIT)`
 * becomes `(idle)` because a thread blocked in `Atomics.wait` is running
 * nothing. `(V8 API)` names no activity, because it records only that the
 * sample fell inside V8's embedder API. It keeps its own label and categorizes
 * by location like any other frame V8 wrote no location for.
 */
const VM_STATE_FRAME_NAMES: ReadonlyMap<string, string> = new Map([
  [`(GC)`, `(garbage collector)`],
  [`(PARSER)`, `(compiler)`],
  [`(COMPILER)`, `(compiler)`],
  [`(BYTECODE_COMPILER)`, `(compiler)`],
  [`(ATOMICS_WAIT)`, `(idle)`],
  [`(IDLE)`, `(idle)`],
  [`(V8 API)`, `(v8 api)`],
])

function* heapObservations(
  profile: V8HeapProfile,
  idToIndex: Map<number, number>,
  indexToParentIndex: number[],
  recordTally: RecordTally,
): Iterable<Observation> {
  const resolveFrameIndices = makeStackFrameIndicesResolver(indexToParentIndex)
  let missingNodeSamples = 0
  let missingNodeBytes = 0
  let sizelessSamples = 0
  for (const { size, nodeId } of profile.samples) {
    // V8's sampling heap profiler, which Node's `--heap-prof` writes, returns a
    // sample whose node the call tree omits:
    // https://issues.chromium.org/issues/566593637
    const nodeIndex = idToIndex.get(nodeId)
    if (nodeIndex === undefined) {
      missingNodeSamples++
      missingNodeBytes += typeof size === `number` ? size : 0
      continue
    }
    if (typeof size !== `number`) {
      sizelessSamples++
      continue
    }

    // The node index is a stable stack ID (a node always denotes the same
    // stack), so the aggregator memoizes repeat stacks by it.
    yield {
      id: nodeIndex,
      values: [size],
      frameIndices: resolveFrameIndices(nodeIndex),
    }
  }
  recordTally.skipped(
    `sample`,
    `referencing a missing node, whose ${formatBytes(missingNodeBytes)} stay out of the totals`,
    missingNodeSamples,
  )
  recordTally.skipped(`sample`, `without a size`, sizelessSamples)
}
