import { HASH_SEED, HashInterner, mixHash } from '../../helpers/intern.ts'
import { totalObservations } from '../../modalities/call-stack-profile/index.ts'
import type { CallStackProfile } from '../../modalities/call-stack-profile/index.ts'
import { metricWithPhrases } from '../../modalities/metric.ts'
import { CALLS, MICROSECONDS_METRIC } from '../../modalities/metrics.ts'
import type { TraceSpan } from '../../modalities/trace/index.ts'

/**
 * Whether a span of the declared category is a call of a function, named by the
 * function.
 *
 * VizTracer's command writes `fee`, and its class `FEE`:
 * https://github.com/gaogaotiantian/viztracer/blob/1.1.1/src/viztracer/modules/snaptrace.c
 */
export const isFunctionCallCategory = (category: unknown): boolean =>
  category === `fee` || category === `FEE`

/**
 * Sums the calls of each call tree node: their count and their self time.
 *
 * Each call's parent is the position of the call it was made in, which precedes
 * it.
 */
export const functionCallStackProfile = (
  calls: readonly TraceSpan[],
): CallStackProfile => {
  const tree = new CallTree()
  const callToNode = new Int32Array(calls.length)
  for (const [position, { name, parent, duration = 0 }] of calls.entries()) {
    callToNode[position] = tree.addCall(
      parent === undefined ? ROOT : callToNode[parent]!,
      name,
      duration,
    )
  }

  return {
    type: `call-stack-profile`,
    metrics: EXECUTION_TIME,
    countMetric: CALLS,
    ...tree.build(),
  }
}

const EXECUTION_TIME = [
  metricWithPhrases(MICROSECONDS_METRIC, { titleNoun: `execution time` }),
]

const ROOT = -1

/**
 * The call tree the calls' nesting records, whose nodes each store once the
 * calls that share a call stack.
 */
class CallTree {
  readonly #nameToFrame = new Map<string, number>()
  readonly #nodes = new HashInterner<CallTreeNodeKey, CallTreeNode>(
    ({ parent, frame }) => mixHash(mixHash(HASH_SEED, parent), frame),
    (item, key) => item.parent === key.parent && item.frame === key.frame,
  )

  /** Returns the call's node, whose time leaves {@link parent}'s self time. */
  public addCall(parent: number, name: string, duration: number): number {
    const key = { parent, frame: this.#frameOf(name) }
    const index = this.#nodes.intern(key, () => ({
      ...key,
      count: 0,
      selfTime: 0,
    }))
    const nodes = this.#nodes.items
    const node = nodes[index]!
    node.count++
    node.selfTime += duration
    if (parent !== ROOT) {
      nodes[parent]!.selfTime -= duration
    }
    return index
  }

  #frameOf(name: string): number {
    let frame = this.#nameToFrame.get(name)
    if (frame === undefined) {
      frame = this.#nameToFrame.size
      this.#nameToFrame.set(name, frame)
    }
    return frame
  }

  /** Keeps none of the lookups that only {@link addCall} reads. */
  public build(): Pick<CallStackProfile, `frames` | `observations`> {
    const nodes = this.#nodes.items
    return {
      frames: Array.from(this.#nameToFrame.keys(), name => ({ name })),
      observations: {
        *[Symbol.iterator]() {
          for (const [index, { count, selfTime }] of nodes.entries()) {
            yield* totalObservations({
              id: index,
              values: [selfTime],
              frameIndices: callStackOf(nodes, index),
              count,
            })
          }
        },
      },
    }
  }
}

type CallTreeNodeKey = { parent: number; frame: number }

type CallTreeNode = CallTreeNodeKey & {
  count: number

  /** In microseconds. */
  selfTime: number
}

/** The frames from the node's own to its root's. */
const callStackOf = (
  nodes: readonly CallTreeNode[],
  node: number,
): number[] => {
  const callStack: number[] = []
  for (let index = node; index !== ROOT; index = nodes[index]!.parent) {
    callStack.push(nodes[index]!.frame)
  }
  return callStack
}
