import type {
  CallGraph,
  CallGraphFunction,
} from '../../modalities/call-graph/index.ts'
import { metricWithPhrases } from '../../modalities/metric.ts'
import { CALLS, MICROSECONDS_METRIC } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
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
 * Sums the calls of each function and of each pair of functions.
 *
 * Each call's parent is the position of the call it was made in, which precedes
 * it, and every call nested in a call follows it before any other does.
 */
export const functionCallGraph = (calls: readonly TraceSpan[]): CallGraph => {
  const functions = new CalledFunctions()
  /** The calls the current one is nested in, outermost first. */
  const open: OpenCall[] = []
  for (const [position, { name, parent, duration = 0 }] of calls.entries()) {
    while (open.length > 0 && open.at(-1)!.position !== parent) {
      close(open.pop()!)
    }

    const callee = functions.of(name)
    callee.self += duration
    if (callee.openCount++ === 0) {
      callee.total += duration
    }

    const caller = open.at(-1)?.callee
    const arc = caller && arcTo(caller, callee)
    if (arc) {
      caller.self -= duration
      arc.callCount++
      if (arc.openCount++ === 0) {
        arc.total += duration
      }
    }
    open.push({ position, callee, arc })
  }

  return {
    type: `call-graph`,
    metrics: EXECUTION_TIME,
    callCountMetric: CALLS,
    arcCosts: `outermost-calls`,
    ...functions.build(),
  }
}

const EXECUTION_TIME = [
  metricWithPhrases(MICROSECONDS_METRIC, { titleNoun: `execution time` }),
]

class CalledFunctions {
  readonly #nameToFunction = new Map<string, CalledFunction>()

  public of(name: string): CalledFunction {
    let func = this.#nameToFunction.get(name)
    if (!func) {
      func = {
        index: this.#nameToFunction.size,
        self: 0,
        total: 0,
        openCount: 0,
        calleeIndexToArc: new Map(),
      }
      this.#nameToFunction.set(name, func)
    }
    return func
  }

  public build(): { frames: StackFrame[]; functions: CallGraphFunction[] } {
    return {
      frames: Array.from(this.#nameToFunction.keys(), name => ({ name })),
      functions: Array.from(
        this.#nameToFunction.values(),
        ({ self, total, calleeIndexToArc }) => ({
          selfValues: [self],
          totalValues: [total],
          lineToValues: new Map(),
          arcs: Array.from(
            calleeIndexToArc,
            ([callee, { callCount, total }]) => ({
              callee,
              callCount,
              totalValues: [total],
            }),
          ),
        }),
      ),
    }
  }
}

type CalledFunction = {
  index: number

  /** In microseconds, like every other time here. */
  self: number

  /** The time of the calls nested in no other call of the function. */
  total: number

  /** How many of the calls the current one is nested in are of the function. */
  openCount: number
  calleeIndexToArc: Map<number, CalledArc>
}

type CalledArc = {
  callCount: number

  /** The time of the calls nested in no other call of the arc. */
  total: number

  /** How many of the calls the current one is nested in are of the arc. */
  openCount: number
}

type OpenCall = {
  position: number
  callee: CalledFunction
  arc: CalledArc | undefined
}

const arcTo = (
  { calleeIndexToArc }: CalledFunction,
  { index }: CalledFunction,
): CalledArc => {
  let arc = calleeIndexToArc.get(index)
  if (!arc) {
    arc = { callCount: 0, total: 0, openCount: 0 }
    calleeIndexToArc.set(index, arc)
  }
  return arc
}

const close = ({ callee, arc }: OpenCall): void => {
  callee.openCount--
  if (arc) {
    arc.openCount--
  }
}
