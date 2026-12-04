import {
  isArray,
  isNumber,
  isUnknown,
  object,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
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
  isV8CallFrame,
  makeStackFrameIndicesResolver,
} from '../common.ts'

/**
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/inspector/v8-heap-profiler-agent-impl.cc
 */
const isV8HeapProfile = object({
  /**
   * Root {@link V8HeapProfileNode} of the allocation call tree.
   */
  head: isUnknown,

  /**
   * Individual allocation samples, which {@link isV8HeapProfileSample} decodes,
   * each referencing a node in the call tree.
   */
  samples: isArray,
})

type V8HeapProfile = Decoded<typeof isV8HeapProfile>

const isV8HeapProfileNode = object({
  /**
   * The allocating function and its definition position. V8's
   * `AllocationProfile::Node` documents the line the function starts at, not
   * the line of the allocation.
   */
  callFrame: isV8CallFrame,

  /**
   * Bytes this node allocated directly, excluding its callees (size × count).
   */
  selfSize: isUnknown,

  /** Unique identifier used to correlate samples back to this node. */
  id: isNumber,

  /** The {@link V8HeapProfileNode}s this node called. */
  children: isArray,
})

export type V8HeapProfileNode = Decoded<typeof isV8HeapProfileNode>

const isV8HeapProfileSample = object({
  /** Bytes attributed to this allocation sample (size × count). */
  size: isUnknown,

  /** The node ID in the call tree where this allocation occurred. */
  nodeId: isUnknown,

  /** Time-ordered sequence number. */
  ordinal: isUnknown,
})

export const parseV8HeapProfile = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isV8HeapProfile(profile)) {
    throw new FormatParseError(`samples must be an array`)
  }
  const { flatNodes, idToIndex, indexToParentIndex } = flattenCallTree(
    profile,
    recordTally,
  )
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
 * Flattens the call tree, where each node's position is its index in the parsed
 * profile's `frames`, and returns the flattened nodes with the mappings from ID
 * to position and from position to parent position (`-1` for the root).
 */
const flattenCallTree = (
  profile: V8HeapProfile,
  recordTally: RecordTally,
): {
  flatNodes: V8HeapProfileNode[]
  idToIndex: number[]
  indexToParentIndex: number[]
} => {
  const flatNodes: V8HeapProfileNode[] = []
  const idToIndex: number[] = []
  const indexToParentIndex: number[] = []

  const stack: { node: unknown; parentIndex: number }[] = [
    { node: profile.head, parentIndex: -1 },
  ]
  do {
    const { node, parentIndex } = stack.pop()!
    if (!isV8HeapProfileNode(node)) {
      recordTally.skipped(`node`, `of another shape`)
      continue
    }

    const index = flatNodes.length
    idToIndex[node.id] = index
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
  idToIndex: number[],
  indexToParentIndex: number[],
  recordTally: RecordTally,
): Iterable<Observation> {
  const resolveFrameIndices = makeStackFrameIndicesResolver(indexToParentIndex)
  let missingNodeSamples = 0
  let missingNodeBytes = 0
  let sizelessSamples = 0
  let undecodedSamples = 0
  for (const sample of profile.samples) {
    if (!isV8HeapProfileSample(sample)) {
      undecodedSamples++
      continue
    }
    const { size, nodeId } = sample
    // V8's sampling heap profiler, which Node's `--heap-prof` writes, returns a
    // sample whose node the call tree omits:
    // https://issues.chromium.org/issues/566593637
    const nodeIndex = isNumber(nodeId) ? idToIndex[nodeId] : undefined
    if (nodeIndex === undefined) {
      missingNodeSamples++
      missingNodeBytes += isNumber(size) ? size : 0
      continue
    }
    if (!isNumber(size)) {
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
  recordTally.skipped(`sample`, `of another shape`, undecodedSamples)
}
