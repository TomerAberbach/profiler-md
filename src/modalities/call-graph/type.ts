import type { UnresolvedSourceReference } from '../../location.ts'
import type { Metric } from '../metric.ts'
import type { StackFrame } from '../stack-frame.ts'

export type CallGraph = {
  type: `call-graph`

  /** @see {@link CallStackProfile.originHint} */
  originHint?: string

  /**
   * Must not be empty, because a call graph has no count to fall back on,
   * unlike a call stack profile.
   */
  metrics: Metric[]

  /**
   * The name the input records for each of {@link metrics}, by which an origin
   * overrides the metric with `OriginSpec.metric`. Absent where the format
   * itself defines what every metric measures.
   */
  metricNames?: string[]

  /**
   * What one unit of an arc's {@link CallGraphArc.callCount} measures, or
   * `null` when the call counts measure nothing (counts the profiler estimated
   * rather than recorded).
   */
  callCountMetric: Metric | null

  arcCosts: ArcCosts

  /**
   * Each function's frame record (name and definition location),
   * index-aligned with {@link CallGraph.functions}. The aggregator merges
   * functions whose normalized frame records share an identity.
   */
  frames: StackFrame[]

  /** The graph's functions, indexed by {@link CallGraphArc.callee}. */
  functions: CallGraphFunction[]
}

/**
 * Which calls' costs each arc's {@link CallGraphArc.totalValues} sum.
 *
 * - `all-calls`: every call's. A call's cost includes the calls nested in it,
 *   so the sum counts a recursive call again for each call of the arc it is
 *   nested in. Where every function states its own total, the Markdown shows
 *   the cost of an arc in a recursion cycle and notes that it may be
 *   overcounted. Derived totals exclude such an arc, so the Markdown shows its
 *   call count alone
 * - `outermost-calls`: those nested in no other call of the same arc, so the
 *   sum counts every cost once. Every function then states its own total
 * - `unrecorded`: none, because the profiler records how many calls an arc made
 *   and not what they cost. Every function then states its own total
 */
export type ArcCosts = `all-calls` | `outermost-calls` | `unrecorded`

/**
 * What each line of {@link CallGraphFunction.lineToValues} is.
 *
 * - `executing`: where the function was when it incurred the cost
 * - `definition`: where the function is defined. A function with self costs at
 *   several lines has no definition line
 * - `unrecorded`: nothing, because the profiler writes a constant
 */
export type SelfCostLine = `executing` | `definition` | `unrecorded`

export type CallGraphFunction = {
  /**
   * Indexed like {@link CallGraph.metrics}, as is every other array of values
   * in a call graph.
   */
  selfValues: number[]

  /**
   * The cost recorded in the function and its callees, counting a recursive
   * call's cost once. Omit it when the profiler records no such total, and the
   * aggregator derives one from the arcs.
   *
   * The total of functions that merge is the sum of theirs, limited to the
   * graph's, so it counts a cost again where one called another.
   */
  totalValues?: number[]

  /**
   * The number of recorded calls to the function, including recursive ones. Omit
   * it only where the function's incoming arcs sum to that number, which the
   * aggregator then sums.
   */
  callCount?: number

  /**
   * The self cost recorded at each 1-based line, which is an executing line
   * unless the origin's `selfCostLine` states otherwise.
   */
  lineToValues: Map<number, number[]>

  /**
   * The self cost of the code inlined into the function from other files, whose
   * lines {@link lineToValues} excludes.
   */
  inlinedLines?: CallGraphInlinedLines[]
  arcs: CallGraphArc[]
}

type CallGraphInlinedLines = {
  source: UnresolvedSourceReference

  /** The self cost recorded at each 1-based line of {@link source}. */
  lineToValues: Map<number, number[]>
}

type CallGraphArc = {
  /** The called function's index in {@link CallGraph.functions}. */
  callee: number

  callCount: number

  /**
   * The cost recorded in the callee and its callees during the calls, per
   * {@link CallGraph.arcCosts}.
   */
  totalValues: number[]
}
