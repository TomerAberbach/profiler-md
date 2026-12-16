import {
  arrayEnd,
  arrayStart,
  PhpSerializeEndError,
  PhpSerializeError,
  PhpSerializeReader,
} from '../../helpers/php-serialize.ts'
import type {
  CallGraph,
  CallGraphFunction,
} from '../../modalities/call-graph/type.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/type.ts'
import { countMetricOf, metricWithPhrases } from '../../modalities/metric.ts'
import type { Metric } from '../../modalities/metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  BYTES_METRIC,
  CALLS,
  MICROSECONDS_METRIC,
  SAMPLES,
  WALL_TIME_METRIC,
} from '../../modalities/metrics.ts'
import type { ParsedInput } from '../../modalities/registry.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * Parses the serialized array `xhprof_disable()` or `xhprof_sample_disable()`
 * returns.
 *
 * The former maps each `caller==>callee` pair to the sums of its calls, and the
 * latter maps each sample's time to its call stack. An array can contain both
 * only when a program merged two of them, and then converts to both.
 */
export const parseXhprof = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): ParsedInput[] => {
  const reader = new PhpSerializeReader(bytes)
  const callGraph = new CallGraphBuilder()
  const samples = new SamplesBuilder()
  try {
    readEntries(reader, callGraph, samples, recordTally)
  } catch (error: unknown) {
    if (!(error instanceof PhpSerializeError)) {
      throw error
    }
    // Each sample stands alone, but a function's self cost needs every pair
    // that the function is in.
    if (
      !(error instanceof PhpSerializeEndError) ||
      samples.isEmpty ||
      !callGraph.isEmpty
    ) {
      throw new FormatParseError(error.message, { cause: error })
    }
    recordTally.endsBefore(`the end of the array`)
  }
  return [callGraph, samples].flatMap(builder =>
    builder.isEmpty ? [] : [builder.build()],
  )
}

const readEntries = (
  reader: PhpSerializeReader,
  callGraph: CallGraphBuilder,
  samples: SamplesBuilder,
  recordTally: RecordTally,
): void => {
  if (reader.readValue() !== arrayStart) {
    throw new FormatParseError(
      `the serialized PHP data must be an array, as the profiler returns once it has profiled something`,
    )
  }
  let nonFiniteCount = 0
  let otherCount = 0
  for (let key = reader.readKey(); key !== arrayEnd; key = reader.readKey()) {
    const value = reader.readValue()
    if (typeof value === `string`) {
      samples.add(value)
    } else if (value === arrayStart) {
      const statistics = readStatistics(reader, recordTally)
      if (!statistics.isFinite) {
        nonFiniteCount++
      } else if (typeof key === `string` && statistics.values.size > 0) {
        callGraph.add(key, statistics)
      } else {
        otherCount++
      }
    } else {
      otherCount++
    }
  }
  recordTally.skipped(
    `entry`,
    `with a statistic that is not a finite number`,
    nonFiniteCount,
  )
  recordTally.skipped(`entry`, `without statistics or a call stack`, otherCount)
}

/** What a profile records about the calls of one caller and callee. */
type Statistics = {
  callCount: number | undefined
  values: Map<Metric, number>
  isFinite: boolean
}

/** Reads the rest of an array of statistics whose start was just read. */
const readStatistics = (
  reader: PhpSerializeReader,
  recordTally: RecordTally,
): Statistics => {
  const statistics: Statistics = {
    callCount: undefined,
    values: new Map(),
    isFinite: true,
  }
  for (let key = reader.readKey(); key !== arrayEnd; key = reader.readKey()) {
    const value = reader.readValue()
    if (value === arrayStart) {
      reader.skipArray()
    }
    const metric = STATISTIC_METRICS.get(key)
    if (key !== CALL_COUNT_KEY && !metric) {
      recordTally.skipped(`statistic`, `with an unknown name`)
      continue
    }
    if (typeof value !== `number` || !Number.isFinite(value)) {
      statistics.isFinite = false
    } else if (metric) {
      statistics.values.set(metric, value)
    } else {
      statistics.callCount = value
    }
  }
  return statistics
}

class CallGraphBuilder {
  readonly #symbolToIndex = new Map<string, number>()
  readonly #symbols: FunctionSymbol[] = []
  readonly #nameToFunction = new Map<string, number>()
  readonly #frames: StackFrame[] = []
  readonly #calls: Calls[] = []
  readonly #metrics = new Set<Metric>()
  #hasCallCounts = false

  public get isEmpty(): boolean {
    return this.#calls.length === 0
  }

  public add(key: string, { callCount, values }: Statistics): void {
    // The outermost function's key is its own symbol.
    const separator = key.indexOf(SEPARATOR)
    const caller =
      separator > 0 ? this.#symbolOf(key.slice(0, separator)) : undefined
    const callee = this.#symbolOf(
      separator === -1 ? key : key.slice(separator + SEPARATOR.length),
    )
    callee.isCalled = true
    this.#calls.push({ caller, callee, callCount: callCount ?? 0, values })
    for (const metric of values.keys()) {
      this.#metrics.add(metric)
    }
    this.#hasCallCounts ||= callCount !== undefined
  }

  public build(): CallGraph {
    const metrics = [...STATISTIC_METRICS.values()].filter(metric =>
      this.#metrics.has(metric),
    )
    return {
      type: `call-graph`,
      ...(this.#metrics.has(ALLOCATIONS_METRIC) ||
      this.#metrics.has(DEALLOCATIONS_METRIC) ||
      this.#metrics.has(ALLOCATED_HEAP_METRIC)
        ? { originHint: `tideways` }
        : {}),
      metrics,
      callCountMetric: this.#hasCallCounts ? CALLS : null,
      arcCosts: `outermost-calls`,
      frames: this.#frames,
      functions: this.#buildFunctions(metrics),
    }
  }

  /**
   * Merges the symbols of each function. Their self costs add, and the total of
   * the outermost one includes the rest, because each call of `visit@2` is nested
   * in a call of `visit@1`.
   */
  #buildFunctions(metrics: Metric[]): CallGraphFunction[] {
    const zeros = (): number[] => new Array<number>(metrics.length).fill(0)
    const functions = Array.from(this.#frames, () => ({
      selfValues: zeros(),
      totalValues: zeros(),
      lineToValues: new Map<number, number[]>(),
      arcs: [] as CallGraphFunction[`arcs`],
    }))
    const outermostDepths = new Array<number>(functions.length).fill(Infinity)
    for (const { func, recursionDepth } of this.#symbols) {
      outermostDepths[func] = Math.min(outermostDepths[func]!, recursionDepth)
    }
    const isOutermost = ({ func, recursionDepth }: FunctionSymbol): boolean =>
      recursionDepth === outermostDepths[func]

    const nestedCalls = findNestedCalls(this.#calls, functions.length)
    for (const calls of this.#calls) {
      const { caller, callee, callCount } = calls
      const values = metrics.map(metric => calls.values.get(metric) ?? 0)
      const { selfValues, totalValues } = functions[callee.func]!
      addTo(selfValues, values, 1)
      if (isOutermost(callee)) {
        addTo(totalValues, values, 1)
      }
      if (!caller) {
        continue
      }

      const callerFunction = functions[caller.func]!
      callerFunction.arcs.push({
        callee: callee.func,
        callCount,
        totalValues: nestedCalls.has(calls) ? zeros() : values,
      })
      if (caller.isCalled) {
        addTo(callerFunction.selfValues, values, -1)
      } else if (isOutermost(caller)) {
        // The profile lacks the cost of a function that no entry calls, such as
        // one that was running when the profiler started, so its known total is
        // the cost of the calls it made.
        addTo(callerFunction.totalValues, values, 1)
      }
    }
    return functions
  }

  #symbolOf(symbol: string): FunctionSymbol {
    let index = this.#symbolToIndex.get(symbol)
    if (index === undefined) {
      index = this.#symbols.length
      this.#symbolToIndex.set(symbol, index)
      const { name, recursionDepth } = parseSymbol(symbol)
      this.#symbols.push({
        func: this.#functionOf(name),
        recursionDepth,
        isCalled: false,
      })
    }
    return this.#symbols[index]!
  }

  #functionOf(name: string): number {
    let index = this.#nameToFunction.get(name)
    if (index === undefined) {
      index = this.#frames.length
      this.#nameToFunction.set(name, index)
      this.#frames.push({ name })
    }
    return index
  }
}

/** A function at one recursion depth, which the profiler records apart. */
type FunctionSymbol = {
  /** The function's index in {@link CallGraph.functions}. */
  func: number

  /** How many outer calls of the function its calls are nested in. */
  recursionDepth: number

  /** Whether an entry records the symbol's own cost. */
  isCalled: boolean
}

/** The calls of one symbol by another, or of the outermost function. */
type Calls = {
  caller: FunctionSymbol | undefined
  callee: FunctionSymbol
  callCount: number

  /** Includes the cost of the callee's own callees. */
  values: Map<Metric, number>
}

/**
 * Returns the calls that can be nested in other calls between the same two
 * functions.
 *
 * A nested call has both a deeper caller and a deeper callee than the call it is
 * nested in, so calls that no other calls are shallower than on both sides never
 * nest in each other. The reverse does not hold. In `main()==>visit==>log` and
 * `main()==>log==>visit==>visit@1==>log@1`, the second call of `log` by `visit`
 * is in no other, and the profile records it like one that is.
 */
const findNestedCalls = (calls: Calls[], functionCount: number): Set<Calls> => {
  const arcOf = (caller: FunctionSymbol, callee: FunctionSymbol): number =>
    caller.func * functionCount + callee.func

  // Only an arc with a nested caller and a nested callee can have nested calls,
  // and few do.
  const arcToCalls = new Map<number, Calls[]>()
  for (const { caller, callee } of calls) {
    if (caller && caller.recursionDepth > 0 && callee.recursionDepth > 0) {
      arcToCalls.set(arcOf(caller, callee), [])
    }
  }
  if (arcToCalls.size === 0) {
    return new Set()
  }
  for (const call of calls) {
    if (call.caller) {
      arcToCalls.get(arcOf(call.caller, call.callee))?.push(call)
    }
  }

  const nestedCalls = new Set<Calls>()
  for (const arcCalls of arcToCalls.values()) {
    // Calls with the same caller depth come deepest callee first, so the
    // shallowest callee so far is shallower only in a shallower caller.
    arcCalls.sort(
      (calls1, calls2) =>
        calls1.caller!.recursionDepth - calls2.caller!.recursionDepth ||
        calls2.callee.recursionDepth - calls1.callee.recursionDepth,
    )
    let shallowestCallee = Infinity
    for (const call of arcCalls) {
      const { recursionDepth } = call.callee
      if (shallowestCallee < recursionDepth) {
        nestedCalls.add(call)
      } else {
        shallowestCallee = recursionDepth
      }
    }
  }
  return nestedCalls
}

const addTo = (sums: number[], values: number[], sign: 1 | -1): void => {
  for (let index = 0; index < sums.length; index++) {
    sums[index]! += sign * values[index]!
  }
}

class SamplesBuilder {
  readonly #nameToIndex = new Map<string, number>()
  readonly #frames: StackFrame[] = []
  readonly #observations: Observation[] = []

  public get isEmpty(): boolean {
    return this.#observations.length === 0
  }

  /** Adds a sample from its symbols, joined from the outermost to the leaf. */
  public add(callStack: string): void {
    const names = callStack
      .split(SEPARATOR)
      .map(symbol => parseSymbol(symbol).name)
    this.#observations.push({
      values: [],
      frameIndices: names.map(name => this.#indexOf(name)).reverse(),
      // `xhprof.sampling_depth` keeps only that many of the innermost frames.
      truncated: names[0] !== OUTERMOST_FUNCTION_NAME,
    })
  }

  public build(): CallStackProfile {
    return {
      type: `call-stack-profile`,
      frames: this.#frames,
      metrics: [],
      countMetric: SAMPLES,
      observations: this.#observations,
    }
  }

  #indexOf(name: string): number {
    let index = this.#nameToIndex.get(name)
    if (index === undefined) {
      index = this.#frames.length
      this.#nameToIndex.set(name, index)
      this.#frames.push({ name })
    }
    return index
  }
}

/**
 * Splits a symbol into a function's name and how many outer calls of the
 * function the call is nested in, which the profiler appends (`visit@2`).
 */
const parseSymbol = (
  symbol: string,
): { name: string; recursionDepth: number } => {
  const match = RECURSION_SUFFIX.exec(symbol)
  return match
    ? {
        name: symbol.slice(0, match.index),
        recursionDepth: Number(match.groups!.depth),
      }
    : { name: symbol, recursionDepth: 0 }
}

const RECURSION_SUFFIX = /@(?<depth>\d+)$/u

const SEPARATOR = `==>`

/** The profiler's name for the code that was running when it started. */
const OUTERMOST_FUNCTION_NAME = `main()`

const CALL_COUNT_KEY = `ct`

const CPU_MICROSECONDS_METRIC: Metric = metricWithPhrases(
  { ...MICROSECONDS_METRIC, clock: `cpu` },
  {
    columnNoun: `CPU time`,
    pastTenseVerb: `kept the CPU busy for`,
    pastParticipleVerbPhrase: `CPU time spent`,
  },
)

const USER_TIME_METRIC: Metric = metricWithPhrases(CPU_MICROSECONDS_METRIC, {
  titleNoun: `user time`,
  columnNoun: `user time`,
  pastTenseVerb: `ran in user mode for`,
  pastParticipleVerbPhrase: `user time spent`,
})

const SYSTEM_TIME_METRIC: Metric = metricWithPhrases(CPU_MICROSECONDS_METRIC, {
  titleNoun: `system time`,
  columnNoun: `system time`,
  pastTenseVerb: `ran in the kernel for`,
  pastParticipleVerbPhrase: `system time spent`,
})

/**
 * How much more memory PHP's allocator had in use after the calls than before
 * them. It is negative where the calls freed more than they allocated.
 */
const MEMORY_GROWTH_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `memory growth`,
  columnNoun: `memory growth`,
  proseNoun: `memory growth`,
  pastTenseVerb: `raised memory use by`,
  pastParticipleVerbPhrase: `memory growth`,
})

/** How far the calls raised the highest memory use so far. */
const PEAK_MEMORY_GROWTH_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `peak memory growth`,
  columnNoun: `peak memory growth`,
  proseNoun: `peak memory growth`,
  pastTenseVerb: `raised peak memory use by`,
  pastParticipleVerbPhrase: `peak memory growth`,
})

const ALLOCATIONS_METRIC: Metric = countMetricOf(`allocation`, {
  improvement: `decrease`,
})

/** More deallocations can mean less retained memory or more churn. */
const DEALLOCATIONS_METRIC: Metric = countMetricOf(`deallocation`, {
  improvement: `unknown`,
})

/**
 * The metric of each statistic but the call count, in the order the Markdown
 * shows them. XHProf's reports define the ones other than `mem.*`, see
 * https://github.com/longxinH/xhprof/blob/157fb0928e6189233291e3deb1fa4c36711912ab/xhprof_lib/utils/xhprof_lib.php.
 * Tideways defines those, see
 * https://github.com/tideways/php-xhprof-extension/blob/7877082945fcccced12676749676af1736a00f65/tracing.c.
 */
const STATISTIC_METRICS: ReadonlyMap<string | number, Metric> = new Map([
  [`wt`, WALL_TIME_METRIC],
  [`cpu`, CPU_MICROSECONDS_METRIC],
  [`ut`, USER_TIME_METRIC],
  [`st`, SYSTEM_TIME_METRIC],
  [`mu`, MEMORY_GROWTH_METRIC],
  [`pmu`, PEAK_MEMORY_GROWTH_METRIC],
  [`mem.aa`, ALLOCATED_HEAP_METRIC],
  [`mem.na`, ALLOCATIONS_METRIC],
  [`mem.nf`, DEALLOCATIONS_METRIC],
  [`samples`, SAMPLES],
])

export const isStatisticKey = (key: unknown): boolean =>
  key === CALL_COUNT_KEY ||
  (typeof key === `string` && STATISTIC_METRICS.has(key))
