import { stronglyConnectedComponents } from '../../helpers/graph.ts'
import {
  makeSourceLocation,
  normalizeSourceLocation,
  sourceReferenceId,
} from '../../location.ts'
import type {
  SourceLocation,
  UnresolvedSourceReference,
} from '../../location.ts'
import type {
  AggregationProfileToMdOptions,
  FunctionCategory,
  ProfileToMdContext,
} from '../../options.ts'
import { originSpecOf, resolveCountMetric } from '../../origins/index.ts'
import type { OriginDetector } from '../../origins/index.ts'
import type { InputAggregator } from '../aggregator.ts'
import type { Metric } from '../metric.ts'
import {
  ANONYMOUS_STACK_FRAME_FUNCTION,
  StackFrameTable,
} from '../stack-frame.ts'
import type {
  StackFrameFunction,
  StackFrameFunctionTable,
} from '../stack-frame.ts'
import type { CallGraph, CallGraphFunction } from './type.ts'

export type AggregatedCallGraph = {
  type: `call-graph`

  /** @see {@link AggregatedCallStackProfile.context} */
  context: ProfileToMdContext
  metrics: Metric[]

  /** @see {@link CallGraph.callCountMetric} */
  callCountMetric: Metric | null

  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the whole
   * input's recorded cost: the sum of every function's self values.
   */
  totalValues: Float64Array

  /**
   * For each metric, the summed magnitudes of the functions' self values, which
   * exceeds {@link totalValues} where one is negative.
   */
  absoluteTotalValues: Float64Array

  /** Function category to the summed self values of that category. */
  categoryToMetrics: Map<FunctionCategory, AggregatedCallGraphCategoryMetrics>
  functions: AggregatedCallGraphFunction[]
}

export type AggregatedCallGraphCategoryMetrics = {
  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the summed self
   * values of functions with this category.
   */
  values: Float64Array
}

export type AggregatedCallGraphFunction = {
  type: `function`

  /** An index that uniquely identifies this function. */
  id: number

  name: string

  /** Where the function was defined. */
  location?: SourceLocation

  category: FunctionCategory

  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the cost recorded
   * directly in the function's body, excluding its callees.
   */
  selfValues: Float64Array

  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the cost recorded
   * in the function's body and all its callees: its self values plus its
   * outgoing arcs' total values, excluding the arcs to functions in its own
   * recursion cycle, which re-count the same work.
   */
  totalValues: Float64Array

  /** 1-based line number to the self values recorded at that line. */
  lineToMetrics: Map<number, Float64Array>

  /** The lines of the code inlined into the function from each other file. */
  inlinedLines: AggregatedCallGraphInlinedLines[]

  /** Direct caller ID to the costs recorded during that caller's calls. */
  callerIdToMetrics: Map<number, AggregatedCallGraphCallerMetrics>

  /** Direct callee ID to the costs recorded during calls to that callee. */
  calleeIdToMetrics: Map<number, AggregatedCallGraphCalleeMetrics>
}

type AggregatedCallGraphInlinedLines = {
  location: SourceLocation
  lineToMetrics: Map<number, Float64Array>
}

/** One function's recorded costs during calls from a given direct caller. */
type AggregatedCallGraphCallerMetrics = {
  caller: AggregatedCallGraphFunction

  /** The number of calls the arc records. */
  callCount: number

  /** Whether every call is within a recursion cycle, so none has a cost. */
  isRecursive: boolean

  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the cost recorded
   * in the function and its callees during calls from this caller, excluding
   * the calls within a recursion cycle.
   */
  totalValues: Float64Array
}

/** One function's recorded costs during its calls to a given direct callee. */
type AggregatedCallGraphCalleeMetrics = {
  callee: AggregatedCallGraphFunction

  /** The number of calls the arc records. */
  callCount: number

  /** Whether every call is within a recursion cycle, so none has a cost. */
  isRecursive: boolean

  /**
   * For each metric in {@link AggregatedCallGraph.metrics}, the cost recorded
   * in the callee and its callees during this function's calls to it, excluding
   * the calls within a recursion cycle.
   */
  totalValues: Float64Array
}

export class CallGraphAggregator implements InputAggregator<AggregatedCallGraph> {
  readonly #graph: CallGraph

  public constructor(graph: CallGraph) {
    this.#graph = graph
  }

  public detectOrigin(detector: OriginDetector): void {
    if (this.#graph.originHint !== undefined) {
      detector.hint(this.#graph.originHint)
    }
    StackFrameTable.for(this.#graph.frames).addToDetector(detector)
  }

  public aggregate(
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
  ): AggregatedCallGraph {
    return new FunctionsAggregator(
      this.#graph,
      StackFrameTable.for(this.#graph.frames).resolve(context),
      options,
      context,
    ).aggregate()
  }
}

class FunctionsAggregator {
  readonly #metrics: Metric[]
  readonly #callCountMetric: Metric | null
  readonly #functions: CallGraphFunction[]

  /**
   * The normalized frames' functions. A parsed function's index into
   * {@link CallGraph.functions} is its index into the table.
   */
  readonly #frameFunctions: StackFrameFunctionTable
  readonly #options: AggregationProfileToMdOptions
  readonly #context: ProfileToMdContext

  readonly #keyToFunction = new Map<
    string | symbol,
    AggregatedCallGraphFunction
  >()

  /** Per function ID and source reference ID, the lines inlined from there. */
  readonly #keyToInlinedLines = new Map<
    string,
    AggregatedCallGraphInlinedLines
  >()

  /** Per parsed function index, the merged function it aggregates into. */
  readonly #mergedFunctions: AggregatedCallGraphFunction[]

  /**
   * Per parsed function index, the outgoing arcs the cycle analysis walks,
   * empty for a function whose origin marks them runtime-inserted.
   */
  readonly #cycleArcs: CallGraphFunction[`arcs`][]

  /** Per parsed function index, its recursion cycle's index. */
  readonly #componentIndices: number[]

  readonly #totalValues: Float64Array
  readonly #absoluteTotalValues: Float64Array

  public constructor(
    graph: CallGraph,
    frameFunctions: StackFrameFunctionTable,
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
  ) {
    const { metrics, callCountMetric } = callGraphMeasuresOf(graph, context)
    this.#metrics = metrics
    this.#callCountMetric = callCountMetric
    this.#functions = graph.functions
    this.#frameFunctions = frameFunctions
    this.#options = options
    this.#context = context

    this.#mergedFunctions = this.#mergeFunctions()
    this.#cycleArcs = this.#cycleAnalysisArcs()
    this.#componentIndices = stronglyConnectedComponents(
      this.#cycleArcs,
      arc => arc.callee,
    )
    this.#totalValues = new Float64Array(metrics.length)
    this.#absoluteTotalValues = new Float64Array(metrics.length)
  }

  /**
   * A function's identity is its normalized name and location, so parsed
   * functions that normalize alike (e.g. callgrind's `fn` and its
   * recursion-separated `fn'2`) merge into one function. A frame the origin
   * dropped merges into a single shared anonymous function.
   *
   * A diff side keeps apart the functions with no line that share a match key,
   * unlike a call stack profile's, and the diff pairs them in order. A merged
   * function's total would need to know whether its members' subtrees overlap,
   * as when one lambda calls another, or add, as when two run apart. A call
   * graph records arcs but no call stacks, so it cannot tell, and either
   * choice would report a total the profiler did not measure.
   */
  #mergeFunctions(): AggregatedCallGraphFunction[] {
    return this.#functions.map((_, index) => {
      const frameFunction = this.#frameFunctions.function(index)
      const key = frameFunction?.key ?? ANONYMOUS_FUNCTION_KEY
      return (
        this.#keyToFunction.get(key) ??
        this.#registerFunction(
          key,
          frameFunction ?? ANONYMOUS_STACK_FRAME_FUNCTION,
        )
      )
    })
  }

  #registerFunction(
    key: string | symbol,
    { name, location }: StackFrameFunction,
  ): AggregatedCallGraphFunction {
    const func: AggregatedCallGraphFunction = {
      type: `function`,
      id: this.#keyToFunction.size,
      name,
      location,
      // `aggregate` assigns categories at the end, in one pass over the full
      // set of functions.
      category: `unknown`,
      selfValues: new Float64Array(this.#metrics.length),
      totalValues: new Float64Array(this.#metrics.length),
      lineToMetrics: new Map(),
      inlinedLines: [],
      callerIdToMetrics: new Map(),
      calleeIdToMetrics: new Map(),
    }
    this.#keyToFunction.set(key, func)
    return func
  }

  /**
   * A function's outgoing calls are runtime-inserted when they come from its
   * runtime rather than the profiled program.
   *
   * Only the cycle analysis reads these, so a runtime's arcs cannot join the
   * functions they intersperse into one cycle. Every other stage reads the
   * parsed arcs, so the arcs still count toward totals and appear in the
   * caller/callee metrics.
   */
  #cycleAnalysisArcs(): CallGraphFunction[`arcs`][] {
    const runtimeInserted = new Set<AggregatedCallGraphFunction>()
    const { hasRuntimeInsertedArcs } = originSpecOf(this.#context.origin)
    for (const func of this.#keyToFunction.values()) {
      if (hasRuntimeInsertedArcs(func)) {
        runtimeInserted.add(func)
      }
    }
    return this.#functions.map((parsed, index) =>
      runtimeInserted.has(this.#mergedFunctions[index]!) ? [] : parsed.arcs,
    )
  }

  public aggregate(): AggregatedCallGraph {
    this.#aggregateCosts()
    this.#computeTotals()

    const functions = [...this.#keyToFunction.values()]
    return {
      type: `call-graph`,
      context: this.#context,
      metrics: this.#metrics,
      callCountMetric: this.#callCountMetric,
      totalValues: this.#totalValues,
      absoluteTotalValues: this.#absoluteTotalValues,
      categoryToMetrics: this.#categorize(functions),
      functions,
    }
  }

  #aggregateCosts(): void {
    for (const [index, parsed] of this.#functions.entries()) {
      const func = this.#mergedFunctions[index]!

      addValues(func.selfValues, parsed.selfValues)
      addValues(this.#totalValues, parsed.selfValues)
      addAbsoluteValues(this.#absoluteTotalValues, parsed.selfValues)
      this.#aggregateLineCosts(func.lineToMetrics, parsed.lineToValues)
      for (const { source, lineToValues } of parsed.inlinedLines ?? []) {
        const location = this.#normalizedLocation(source)
        if (location) {
          this.#aggregateLineCosts(
            this.#inlinedLineToMetrics(func, location),
            lineToValues,
          )
        }
      }

      for (const arc of parsed.arcs) {
        this.#aggregateArc(index, arc)
      }
    }
  }

  /** The lines inlined into {@link func} from the file at {@link location}. */
  #inlinedLineToMetrics(
    func: AggregatedCallGraphFunction,
    location: SourceLocation,
  ): Map<number, Float64Array> {
    const key = `${func.id}\0${sourceReferenceId(location)}`
    let inlined = this.#keyToInlinedLines.get(key)
    if (!inlined) {
      inlined = { location, lineToMetrics: new Map() }
      this.#keyToInlinedLines.set(key, inlined)
      func.inlinedLines.push(inlined)
    }
    return inlined.lineToMetrics
  }

  #normalizedLocation(
    source: UnresolvedSourceReference,
  ): SourceLocation | undefined {
    const location = makeSourceLocation(source)
    const { normalizeSourceReference } = originSpecOf(this.#context.origin)
    return (
      location && normalizeSourceLocation(location, normalizeSourceReference)
    )
  }

  #aggregateLineCosts(
    lineToMetrics: Map<number, Float64Array>,
    lineToValues: CallGraphFunction[`lineToValues`],
  ): void {
    for (const [line, values] of lineToValues) {
      let lineMetrics = lineToMetrics.get(line)
      if (!lineMetrics) {
        lineMetrics = new Float64Array(this.#metrics.length)
        lineToMetrics.set(line, lineMetrics)
      }
      addValues(lineMetrics, values)
    }
  }

  #aggregateArc(index: number, arc: CallGraphFunction[`arcs`][number]): void {
    const func = this.#mergedFunctions[index]!
    const callee = this.#mergedFunctions[arc.callee]!
    const isRecursive = this.#isRecursiveArc(index, arc)
    for (const metrics of [
      this.#calleeMetricsOf(func, callee),
      this.#callerMetricsOf(func, callee),
    ]) {
      metrics.callCount += arc.callCount
      if (!isRecursive) {
        metrics.isRecursive = false
        addValues(metrics.totalValues, arc.totalValues)
      }
    }
  }

  /**
   * Whether an arc is within a recursion cycle. A call's total cost includes the
   * calls nested in it, so summing the calls of such an arc counts the nested
   * ones again, and Callgrind's manual calls the sum meaningless:
   * https://valgrind.org/docs/manual/cl-manual.html#cl-manual.cycles
   */
  #isRecursiveArc(
    index: number,
    arc: CallGraphFunction[`arcs`][number],
  ): boolean {
    return this.#componentIndices[arc.callee] === this.#componentIndices[index]
  }

  #calleeMetricsOf(
    func: AggregatedCallGraphFunction,
    callee: AggregatedCallGraphFunction,
  ): AggregatedCallGraphCalleeMetrics {
    let calleeMetrics = func.calleeIdToMetrics.get(callee.id)
    if (!calleeMetrics) {
      calleeMetrics = {
        callee,
        callCount: 0,
        isRecursive: true,
        totalValues: new Float64Array(this.#metrics.length),
      }
      func.calleeIdToMetrics.set(callee.id, calleeMetrics)
    }
    return calleeMetrics
  }

  #callerMetricsOf(
    func: AggregatedCallGraphFunction,
    callee: AggregatedCallGraphFunction,
  ): AggregatedCallGraphCallerMetrics {
    let callerMetrics = callee.callerIdToMetrics.get(func.id)
    if (!callerMetrics) {
      callerMetrics = {
        caller: func,
        callCount: 0,
        isRecursive: true,
        totalValues: new Float64Array(this.#metrics.length),
      }
      callee.callerIdToMetrics.set(func.id, callerMetrics)
    }
    return callerMetrics
  }

  /**
   * Computes each merged function's total values.
   *
   * A function's total is its self cost plus its outgoing arcs' total
   * costs, with exceptions handled on the parsed graph, before the identity
   * merge, because an origin that separates recursion levels (callgrind's
   * `fn'2`) keeps the parsed graph acyclic where the merged graph is not:
   *
   * - Totals exclude the arcs within a recursion cycle
   *   ({@link FunctionsAggregator.#isRecursiveArc}). That leaves out what a
   *   function costs through the rest of its cycle, so its total is at least
   *   the cost of the calls to it from outside the cycle, none of which is
   *   nested in another. Totalling a cycle as one unit, the standard
   *   alternative, fails on real inputs. The calls between libc's own functions
   *   join many unrelated functions into one cycle, and every function in it
   *   would then report the whole program's cost.
   * - When several parsed functions merge into one function, their subtrees
   *   overlap rather than add: a recursion level's cost is already inside the
   *   outer level's arcs. The merged function reports the largest instance's
   *   total, floored at its (summed) self cost so no total falls below its
   *   self cost.
   */
  #computeTotals(): void {
    const enteringValues = this.#cycleEnteringValues()
    for (let index = 0; index < this.#functions.length; index++) {
      const { totalValues } = this.#mergedFunctions[index]!
      raiseValues(totalValues, this.#acyclicTotalValues(index))
      const entering = enteringValues.get(index)
      if (entering) {
        raiseValues(totalValues, entering)
      }
    }

    for (const func of this.#keyToFunction.values()) {
      floorValues(func.totalValues, func.selfValues)
    }
  }

  /**
   * Returns, per index of a parsed function in a recursion cycle, the summed
   * cost of the calls to it from outside the cycle.
   */
  #cycleEnteringValues(): Map<number, Float64Array> {
    const componentSizes: number[] = []
    for (const component of this.#componentIndices) {
      componentSizes[component] = (componentSizes[component] ?? 0) + 1
    }

    const indexToValues = new Map<number, Float64Array>()
    // A runtime-inserted arc can be nested in the cycle it enters.
    for (const [index, arcs] of this.#cycleArcs.entries()) {
      for (const arc of arcs) {
        const isInCycle =
          componentSizes[this.#componentIndices[arc.callee]!]! > 1
        if (!isInCycle || this.#isRecursiveArc(index, arc)) {
          continue
        }
        let values = indexToValues.get(arc.callee)
        if (!values) {
          values = new Float64Array(this.#metrics.length)
          indexToValues.set(arc.callee, values)
        }
        addValues(values, arc.totalValues)
      }
    }
    return indexToValues
  }

  #acyclicTotalValues(index: number): Float64Array {
    const totalValues = new Float64Array(this.#metrics.length)
    addValues(totalValues, this.#functions[index]!.selfValues)
    for (const arc of this.#functions[index]!.arcs) {
      if (!this.#isRecursiveArc(index, arc)) {
        addValues(totalValues, arc.totalValues)
      }
    }
    return totalValues
  }

  /**
   * Assigns each function's category and builds the graph's category metrics
   * from the functions' self values. It runs at the end so
   * {@link ProfileToMdOptions.categorizeFunctions} receives the full set of
   * functions. Skips a function with no recorded self cost so it can't
   * introduce an otherwise-empty category.
   */
  #categorize(
    functions: AggregatedCallGraphFunction[],
  ): Map<FunctionCategory, AggregatedCallGraphCategoryMetrics> {
    const categories = this.#options.categorizeFunctions(
      functions,
      this.#context,
    )
    const categoryToMetrics = new Map<
      FunctionCategory,
      AggregatedCallGraphCategoryMetrics
    >()

    for (const [index, func] of functions.entries()) {
      const category = categories[index]!
      func.category = category

      if (!func.selfValues.some(value => value !== 0)) {
        continue
      }

      let metrics = categoryToMetrics.get(category)
      if (!metrics) {
        metrics = { values: new Float64Array(this.#metrics.length) }
        categoryToMetrics.set(category, metrics)
      }
      addValues(metrics.values, func.selfValues)
    }

    return categoryToMetrics
  }
}

/** What a call graph measures. */
export type CallGraphMeasures = Pick<CallGraph, `metrics` | `callCountMetric`>

/**
 * What a call graph measures, with its call count metric resolved for its
 * origin.
 */
export const callGraphMeasuresOf = (
  { metrics, callCountMetric }: CallGraph,
  context: ProfileToMdContext,
): CallGraphMeasures => ({
  metrics,
  callCountMetric: resolveCountMetric(callCountMetric, context),
})

/**
 * Key for the single shared anonymous function that dropped frames merge
 * into. A symbol so it can never collide with a function identity key.
 */
const ANONYMOUS_FUNCTION_KEY = Symbol(`anonymous`)

const addValues = (target: Float64Array, values: ArrayLike<number>): void => {
  for (let i = 0; i < target.length; i++) {
    target[i]! += values[i] ?? 0
  }
}

const addAbsoluteValues = (
  target: Float64Array,
  values: ArrayLike<number>,
): void => {
  for (let i = 0; i < target.length; i++) {
    target[i]! += Math.abs(values[i] ?? 0)
  }
}

/** Raises each positive value of {@link target} to at least {@link floor}'s. */
const floorValues = (target: Float64Array, floor: Float64Array): void => {
  for (let i = 0; i < target.length; i++) {
    if (target[i]! >= 0) {
      target[i] = Math.max(target[i]!, floor[i]!)
    }
  }
}

/** Replaces each value of {@link target} with {@link values}' if that is larger. */
const raiseValues = (target: Float64Array, values: ArrayLike<number>): void => {
  for (let i = 0; i < target.length; i++) {
    const value = values[i] ?? 0
    if (Math.abs(value) > Math.abs(target[i]!)) {
      target[i] = value
    }
  }
}
