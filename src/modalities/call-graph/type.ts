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
   * What one unit of an arc's {@link CallGraphArc.callCount} measures, or
   * `null` when the call counts measure nothing (counts the profiler estimated
   * rather than recorded).
   */
  callCountMetric: Metric | null

  /**
   * Each function's frame record (name and definition location),
   * index-aligned with {@link CallGraph.functions}. The aggregator merges
   * functions whose normalized frame records share an identity.
   */
  frames: StackFrame[]

  /** The graph's functions, indexed by {@link CallGraphArc.callee}. */
  functions: CallGraphFunction[]
}

export type CallGraphFunction = {
  /**
   * Indexed like {@link CallGraph.metrics}, as is every other array of values
   * in a call graph.
   */
  selfValues: number[]

  /** The self cost recorded at each 1-based line. */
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

  /** The cost recorded in the callee and its callees during the calls. */
  totalValues: number[]
}
