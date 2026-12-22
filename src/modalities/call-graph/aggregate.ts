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
  ProfileEntryModule,
  ProfileToMdContext,
} from '../../options.ts'
import {
  originSpecOf,
  resolveCountMetric,
  resolveMetrics,
} from '../../origins/index.ts'
import type { OriginDetector } from '../../origins/index.ts'
import type { InputAggregator } from '../aggregator.ts'
import { assignCategories } from '../function/index.ts'
import type { FunctionMetrics } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import {
  ANONYMOUS_STACK_FRAME_FUNCTION,
  StackFrameTable,
} from '../stack-frame.ts'
import type {
  StackFrame,
  StackFrameFunction,
  StackFrameFunctionTable,
} from '../stack-frame.ts'
import type { ArcCosts, CallGraph, CallGraphFunction } from './type.ts'

export type AggregatedCallGraph = {
  type: `call-graph`

  /** @see {@link AggregatedCallStackProfile.context} */
  context: ProfileToMdContext
  metrics: Metric[]

  /** @see {@link CallGraph.callCountMetric} */
  callCountMetric: Metric | null

  /** @see {@link CallGraph.arcCosts} */
  arcCosts: ArcCosts

  /** Whether the profiler recorded each function's total. */
  hasRecordedTotals: boolean

  /**
   * The sum of every function's self values.
   *
   * Indexed like {@link metrics}, as is every other array of values in an
   * aggregated call graph.
   */
  totalValues: Float64Array

  /**
   * The summed magnitudes of the functions' self values, which exceed
   * {@link totalValues} where one is negative.
   */
  absoluteTotalValues: Float64Array

  categoryToMetrics: Map<FunctionCategory, FunctionMetrics>
  functions: AggregatedCallGraphFunction[]
}

export type AggregatedCallGraphFunction = {
  type: `function`

  /** An index that uniquely identifies this function. */
  id: number

  name: string

  displayName: string

  location?: SourceLocation

  module?: ProfileEntryModule

  category: FunctionCategory

  selfValues: Float64Array

  /**
   * The total the profiler recorded, or else the function's self values plus
   * its outgoing arcs' total values, excluding the arcs to functions in its own
   * recursion cycle, which re-count the same work.
   */
  totalValues: Float64Array

  /**
   * Whether {@link totalValues} may count a cost again, because it sums the
   * totals recorded for several functions and the function is recursive.
   */
  mayOvercountTotal: boolean

  /** Keyed by 1-based line number. */
  lineToMetrics: Map<number, FunctionMetrics>

  /** The lines of the code inlined into the function from each other file. */
  inlinedLines: AggregatedCallGraphInlinedLines[]

  callerIdToMetrics: Map<number, AggregatedCallGraphArc>

  calleeIdToMetrics: Map<number, AggregatedCallGraphArc>
}

type AggregatedCallGraphInlinedLines = {
  location: SourceLocation
  lineToMetrics: Map<number, FunctionMetrics>
}

/** The calls from {@link caller} to {@link callee}, which both functions reference. */
export type AggregatedCallGraphArc = {
  caller: AggregatedCallGraphFunction
  callee: AggregatedCallGraphFunction
  callCount: number

  /**
   * Whether no call has a cost, because the profiler recorded none, or because
   * each is within a recursion cycle that counts its cost again and that the
   * functions' derived totals exclude.
   */
  lacksCost: boolean

  /** Whether {@link totalValues} may count a call nested in another again. */
  mayOvercount: boolean

  /** Excludes the calls that lack a cost. */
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
      StackFrameTable.for(this.#frames(context)).resolve(context),
      options,
      context,
    ).aggregate()
  }

  #frames({ origin }: ProfileToMdContext): StackFrame[] {
    const { frames, functions } = this.#graph
    return originSpecOf(origin).selfCostLine === `definition`
      ? frames.map((frame, index) =>
          withDefinitionLine(frame, functions[index]!.lineToValues),
        )
      : frames
  }
}

const withDefinitionLine = (
  frame: StackFrame,
  lineToValues: CallGraphFunction[`lineToValues`],
): StackFrame => {
  if (!frame.definition || lineToValues.size !== 1) {
    return frame
  }
  const [line] = lineToValues.keys()
  return {
    ...frame,
    definition: { ...frame.definition, position: { line: line! } },
  }
}

class FunctionsAggregator {
  readonly #metrics: Metric[]
  readonly #callCountMetric: Metric | null
  readonly #arcCosts: ArcCosts
  readonly #functions: CallGraphFunction[]
  readonly #hasRecordedTotals: boolean

  /** Indexed like {@link CallGraph.functions}. */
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

  /**
   * Per parsed function index, its recursion cycle's index.
   *
   * The cycles are the merged functions' where each has a recorded total,
   * because a total or a cost summed from functions that merge counts a cost
   * again where they are nested. They are the parsed functions' where the
   * totals are derived, for the reason
   * {@link FunctionsAggregator.#computeTotals} states.
   */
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
    this.#arcCosts = graph.arcCosts
    this.#functions = graph.functions
    this.#hasRecordedTotals = graph.functions.every(func => func.totalValues)
    this.#frameFunctions = frameFunctions
    this.#options = options
    this.#context = context

    this.#mergedFunctions = this.#mergeFunctions()
    this.#cycleArcs = this.#cycleAnalysisArcs()
    this.#componentIndices = this.#hasRecordedTotals
      ? this.#mergedComponentIndices()
      : stronglyConnectedComponents(this.#cycleArcs, arc => arc.callee)
    this.#totalValues = new Float64Array(metrics.length)
    this.#absoluteTotalValues = new Float64Array(metrics.length)
  }

  /**
   * A function's identity is its display name and location, so parsed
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
    { name, displayName, location, module }: StackFrameFunction,
  ): AggregatedCallGraphFunction {
    const func: AggregatedCallGraphFunction = {
      type: `function`,
      id: this.#keyToFunction.size,
      name,
      displayName,
      location,
      module,
      // `aggregate` assigns this in one pass over every function.
      category: `unknown`,
      selfValues: new Float64Array(this.#metrics.length),
      totalValues: new Float64Array(this.#metrics.length),
      mayOvercountTotal: false,
      lineToMetrics: new Map(),
      inlinedLines: [],
      callerIdToMetrics: new Map(),
      calleeIdToMetrics: new Map(),
    }
    this.#keyToFunction.set(key, func)
    return func
  }

  /**
   * Omits the outgoing arcs of a function whose origin marks them
   * runtime-inserted, so a runtime's arcs cannot join the functions they
   * intersperse into one cycle.
   *
   * Only the cycle analysis may read these. The omitted arcs still count toward
   * totals and appear in the caller and callee metrics.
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

  /** Returns, per parsed function index, its merged function's component. */
  #mergedComponentIndices(): number[] {
    const idToCalleeIds = Array.from(
      this.#keyToFunction.values(),
      (): number[] => [],
    )
    for (const [index, arcs] of this.#cycleArcs.entries()) {
      const calleeIds = idToCalleeIds[this.#mergedFunctions[index]!.id]!
      for (const { callee } of arcs) {
        calleeIds.push(this.#mergedFunctions[callee]!.id)
      }
    }
    const idToComponent = stronglyConnectedComponents(idToCalleeIds, id => id)
    return this.#mergedFunctions.map(({ id }) => idToComponent[id]!)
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
      arcCosts: this.#arcCosts,
      hasRecordedTotals: this.#hasRecordedTotals,
      totalValues: this.#totalValues,
      absoluteTotalValues: this.#absoluteTotalValues,
      categoryToMetrics: assignCategories(
        functions,
        // Runs last, because the option receives every function.
        this.#options.categorizeFunctions(functions, this.#context),
      ),
      functions,
    }
  }

  #aggregateCosts(): void {
    const recordsExecutingLines =
      originSpecOf(this.#context.origin).selfCostLine === `executing`
    for (const [index, parsed] of this.#functions.entries()) {
      const func = this.#mergedFunctions[index]!

      addValues(func.selfValues, parsed.selfValues)
      addValues(this.#totalValues, parsed.selfValues)
      addAbsoluteValues(this.#absoluteTotalValues, parsed.selfValues)
      if (recordsExecutingLines) {
        this.#aggregateLines(func, parsed)
      }

      for (const arc of parsed.arcs) {
        this.#aggregateArc(index, arc)
      }
    }
  }

  #aggregateLines(
    func: AggregatedCallGraphFunction,
    { lineToValues, inlinedLines = [] }: CallGraphFunction,
  ): void {
    this.#aggregateLineCosts(func.lineToMetrics, lineToValues)
    for (const { source, lineToValues } of inlinedLines) {
      const location = this.#normalizedLocation(source)
      if (location) {
        this.#aggregateLineCosts(
          this.#inlinedLineToMetrics(func, location),
          lineToValues,
        )
      }
    }
  }

  #inlinedLineToMetrics(
    func: AggregatedCallGraphFunction,
    location: SourceLocation,
  ): Map<number, FunctionMetrics> {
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
    lineToMetrics: Map<number, FunctionMetrics>,
    lineToValues: CallGraphFunction[`lineToValues`],
  ): void {
    for (const [line, values] of lineToValues) {
      let lineMetrics = lineToMetrics.get(line)
      if (!lineMetrics) {
        lineMetrics = { values: new Float64Array(this.#metrics.length) }
        lineToMetrics.set(line, lineMetrics)
      }
      addValues(lineMetrics.values, values)
    }
  }

  #aggregateArc(index: number, arc: CallGraphFunction[`arcs`][number]): void {
    const func = this.#mergedFunctions[index]!
    const callee = this.#mergedFunctions[arc.callee]!
    const isRecounted =
      this.#arcCosts === `all-calls` && this.#isRecursiveArc(index, arc)
    const lacksCost =
      this.#arcCosts === `unrecorded` ||
      (isRecounted && !this.#hasRecordedTotals)
    const metrics = this.#arcOf(func, callee)
    metrics.callCount += arc.callCount
    if (!lacksCost) {
      metrics.lacksCost = false
      metrics.mayOvercount ||= isRecounted
      addValues(metrics.totalValues, arc.totalValues)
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

  #arcOf(
    caller: AggregatedCallGraphFunction,
    callee: AggregatedCallGraphFunction,
  ): AggregatedCallGraphArc {
    let arc = caller.calleeIdToMetrics.get(callee.id)
    if (!arc) {
      arc = {
        caller,
        callee,
        callCount: 0,
        lacksCost: true,
        mayOvercount: false,
        totalValues: new Float64Array(this.#metrics.length),
      }
      caller.calleeIdToMetrics.set(callee.id, arc)
      callee.callerIdToMetrics.set(caller.id, arc)
    }
    return arc
  }

  /**
   * Computes each merged function's total values.
   *
   * A function's total is the one the profiler recorded. Functions that merge
   * sum theirs, because a profiler can record one function as many (StackProf
   * records one per method entry), and the largest would leave out the rest.
   * The sum counts a cost again where one of them called another, so the
   * graph's cost limits it. A total recorded above the graph's cost, as
   * cProfile's can be, stays as recorded. So does one below the function's self
   * cost, where a callee's cost is negative because it freed memory.
   *
   * Any other function's total is its self cost plus its outgoing arcs' total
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
   *   total, floored at its (summed) self cost, which that total can be below.
   *   The total of any other function stays below its self cost where a callee's
   *   cost is negative.
   */
  #computeTotals(): void {
    const recursiveFunctions = this.#recursiveFunctions()
    const enteringValues = this.#cycleEnteringValues()
    for (let index = 0; index < this.#functions.length; index++) {
      const func = this.#mergedFunctions[index]!
      const { totalValues } = func
      const { totalValues: recordedValues } = this.#functions[index]!
      if (recordedValues) {
        func.mayOvercountTotal ||=
          recursiveFunctions.has(func) &&
          totalValues.some(value => value !== 0) &&
          recordedValues.some(value => value !== 0)
        addTotalValues(totalValues, recordedValues, this.#absoluteTotalValues)
        continue
      }
      raiseValues(totalValues, this.#acyclicTotalValues(index))
      const entering = enteringValues.get(index)
      if (entering) {
        raiseValues(totalValues, entering)
      }
    }

    if (!this.#hasRecordedTotals) {
      this.#floorMergedTotals()
    }
  }

  #floorMergedTotals(): void {
    if (this.#keyToFunction.size === this.#functions.length) {
      return
    }
    const idToParsedCount = new Uint32Array(this.#keyToFunction.size)
    for (const { id } of this.#mergedFunctions) {
      idToParsedCount[id]!++
    }
    for (const func of this.#keyToFunction.values()) {
      if (idToParsedCount[func.id]! > 1) {
        floorValues(func.totalValues, func.selfValues)
      }
    }
  }

  /** Returns the functions with an arc within a recursion cycle. */
  #recursiveFunctions(): Set<AggregatedCallGraphFunction> {
    const recursive = new Set<AggregatedCallGraphFunction>()
    for (const [index, { arcs }] of this.#functions.entries()) {
      if (arcs.some(arc => this.#isRecursiveArc(index, arc))) {
        recursive.add(this.#mergedFunctions[index]!)
      }
    }
    return recursive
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
}

export type CallGraphMeasures = Pick<CallGraph, `metrics` | `callCountMetric`>

/** What a call graph measures, with its metrics resolved for its origin. */
export const callGraphMeasuresOf = (
  { metrics, metricNames, callCountMetric }: CallGraph,
  context: ProfileToMdContext,
): CallGraphMeasures => ({
  metrics: resolveMetrics(metrics, metricNames, context),
  callCountMetric: resolveCountMetric(callCountMetric, context),
})

/**
 * The key of the function that every dropped frame merges into. A symbol, so it
 * never collides with a function's identity key.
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

/**
 * Adds {@link values} to {@link target}, and limits each sum's magnitude to the
 * {@link limit}'s, or to the larger addend's where that exceeds it.
 */
const addTotalValues = (
  target: Float64Array,
  values: ArrayLike<number>,
  limit: Float64Array,
): void => {
  for (let i = 0; i < target.length; i++) {
    const current = target[i]!
    const value = values[i] ?? 0
    const magnitude = Math.max(limit[i]!, Math.abs(current), Math.abs(value))
    target[i] = Math.max(-magnitude, Math.min(current + value, magnitude))
  }
}

/**
 * Replaces each value of {@link target} with {@link values}' where that is
 * larger in magnitude.
 */
const raiseValues = (target: Float64Array, values: ArrayLike<number>): void => {
  for (let i = 0; i < target.length; i++) {
    const value = values[i] ?? 0
    if (Math.abs(value) > Math.abs(target[i]!)) {
      target[i] = value
    }
  }
}
