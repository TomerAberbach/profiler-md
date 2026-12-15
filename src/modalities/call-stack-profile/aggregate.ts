import { HASH_SEED, HashInterner, mixHash } from '../../helpers/intern.ts'
import type { SourceLocation } from '../../location.ts'
import type {
  AggregationProfileToMdOptions,
  FunctionCategory,
  ProfileEntryModule,
  ProfileToMdContext,
} from '../../options.ts'
import { resolveCountMetric } from '../../origins/index.ts'
import type { OriginDetector } from '../../origins/index.ts'
import type { InputAggregator, OtherSideInput } from '../aggregator.ts'
import { assignCategories } from '../function/index.ts'
import type { FunctionMetrics } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import {
  FunctionMerger,
  StackFrameTable,
  STACKLESS_FUNCTION,
} from '../stack-frame.ts'
import type {
  StackFrameFunction,
  StackFrameFunctionTable,
} from '../stack-frame.ts'
import type {
  CallStackProfile,
  Observation,
  ObservationLineMetrics,
} from './type.ts'

export type AggregatedCallStackProfile = {
  type: `call-stack-profile`

  /**
   * Match keys vary by origin, so build each diffed side's keys under that
   * side's own context. Sides that resolved different origins can normalize
   * match keys differently and miss matches.
   */
  context: ProfileToMdContext

  metrics: Metric[]

  /**
   * What one unit of {@link Observation.count} measures: a periodic sample of
   * the call stack, an entry into a function, an allocated object, a
   * microsecond of traced time.
   *
   * A time or size metric makes the count a quantity, which has no unit to
   * state a rate per. `null` when the counts measure nothing, so the profile
   * reports its metrics alone.
   */
  countMetric: Metric | null

  /** @see {@link CallStackProfile.duration} */
  duration: number | undefined

  totalCount: number

  /** The summed magnitudes of the observations' counts. */
  absoluteTotalCount: number

  /**
   * Indexed like {@link metrics}, as is every other array of values in an
   * aggregated profile.
   */
  totalValues: Float64Array

  /**
   * The summed magnitudes of the observations' values, which exceed
   * {@link totalValues} where a value is negative.
   */
  absoluteTotalValues: Float64Array

  /**
   * The average metric value per counted unit.
   *
   * Meaningless, and unreported, for a profile whose counts measure nothing or
   * that counted nothing.
   */
  rates: Float64Array

  categoryToMetrics: Map<FunctionCategory, FunctionMetrics>

  functions: AggregatedCallStackProfileFunction[]

  callStacks: AggregatedCallStackProfileCallStack[]
}

export class CallStackProfileAggregator implements InputAggregator<AggregatedCallStackProfile> {
  readonly #profile: CallStackProfile

  public constructor(profile: CallStackProfile) {
    this.#profile = profile
  }

  public detectOrigin(detector: OriginDetector): void {
    if (this.#profile.originHint !== undefined) {
      detector.hint(this.#profile.originHint)
    }
    StackFrameTable.for(this.#profile.frames).addToDetector(detector)
  }

  public linelessFunctionKeys(
    context: ProfileToMdContext,
  ): ReadonlySet<string> {
    return StackFrameTable.for(this.#profile.frames)
      .resolve(context)
      .linelessFunctionKeys()
  }

  public aggregate(
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSide?: OtherSideInput,
  ): AggregatedCallStackProfile {
    const { frames, observations, lineMetrics, duration } = this.#profile
    const { metrics, countMetric } = callStackProfileMeasuresOf(
      this.#profile,
      context,
    )

    const functions = StackFrameTable.for(frames).resolve(context)
    const aggregator = new ObservationsAggregator(
      metrics,
      countMetric,
      duration && Number.isFinite(duration) ? duration : undefined,
      functions,
      options,
      context,
      otherSide && otherSideFunctionKeys(otherSide),
    )
    for (const observation of observations) {
      aggregator.addObservation(observation)
    }
    for (const lineMetric of lineMetrics ?? []) {
      aggregator.addLineMetrics(lineMetric)
    }
    return aggregator.aggregate()
  }
}

export type CallStackProfileMeasures = Pick<
  CallStackProfile,
  `metrics` | `countMetric`
>

/** What a profile measures, with its count metric resolved for its origin. */
export const callStackProfileMeasuresOf = (
  { metrics, countMetric }: CallStackProfile,
  context: ProfileToMdContext,
): CallStackProfileMeasures => ({
  metrics,
  countMetric: resolveCountMetric(countMetric, context),
})

/** Returns none when the other side's input is another modality's. */
const otherSideFunctionKeys = ({
  aggregator,
  context,
}: OtherSideInput): ReadonlySet<string> =>
  aggregator instanceof CallStackProfileAggregator
    ? aggregator.linelessFunctionKeys(context)
    : new Set()

export type AggregatedCallStackProfileFunction = {
  type: `function`

  /** An index that uniquely identifies this function. */
  id: number

  name: string

  displayName: string

  location?: SourceLocation

  module?: ProfileEntryModule

  /**
   * Whether the function merges several functions of a diff side, so the entry
   * match names and locates it.
   */
  merged?: boolean

  category: FunctionCategory

  selfCount: number

  /** An observation whose call stack repeats the function counts once. */
  totalCount: number

  selfValues: Float64Array

  totalValues: Float64Array

  /** Keyed by 1-based line number. */
  lineToMetrics: Map<number, AggregatedCallStackProfileLineMetrics>

  callerIdToMetrics: Map<number, AggregatedCallStackProfileCallerMetrics>

  calleeIdToMetrics: Map<number, AggregatedCallStackProfileCalleeMetrics>
}

type AggregatedCallStackProfileLineMetrics = {
  count: number

  values: Float64Array
}

/**
 * The observations whose leaf frame is a function that {@link caller} called.
 */
type AggregatedCallStackProfileCallerMetrics = {
  caller: AggregatedCallStackProfileFunction

  selfCount: number

  selfValues: Float64Array
}

/**
 * The observations whose call stacks contain the function's call to
 * {@link callee}.
 */
type AggregatedCallStackProfileCalleeMetrics = {
  callee: AggregatedCallStackProfileFunction

  totalCount: number

  totalValues: Float64Array

  /**
   * The epoch of the last call stack counted into the totals, so a frame pair
   * that recurs within one call stack counts once.
   */
  lastSeenEpoch: number
}

export type AggregatedCallStackProfileCallStack = {
  /** In callee to caller order. */
  frames: AggregatedCallStackProfileFunction[]

  /** @see {@link Observation.truncated} */
  truncated: boolean

  selfCount: number

  selfValues: Float64Array
}

class ObservationsAggregator {
  readonly #metrics: Metric[]
  readonly #countMetric: Metric | null
  readonly #duration: number | undefined

  /** Indexed by {@link Observation.frameIndices}. */
  readonly #functions: StackFrameFunctionTable
  readonly #options: AggregationProfileToMdOptions
  readonly #context: ProfileToMdContext

  #totalCount: number
  #absoluteTotalCount = 0
  readonly #totalValues: Float64Array
  readonly #absoluteTotalValues: Float64Array

  // Call stacks are deduplicated by a numeric hash of their frames' function
  // IDs rather than a joined string key, whose building and hashing dominated
  // call stack creation. The interner owns the canonical call stack list.
  readonly #callStackInterner = new HashInterner<
    Pick<AggregatedCallStackProfileCallStack, `frames` | `truncated`>,
    AggregatedCallStackProfileCallStack
  >(
    ({ frames, truncated }) => {
      let hash = HASH_SEED
      for (const frame of frames) {
        hash = mixHash(hash, frame.id)
      }
      return truncated ? mixHash(hash, -1) : hash
    },
    (callStack, { frames, truncated }) =>
      callStack.truncated === truncated &&
      sameStackFrameIds(callStack.frames, frames),
  )

  /** Reused for every lookup, because the interner keeps no key. */
  readonly #callStackKey: Pick<
    AggregatedCallStackProfileCallStack,
    `frames` | `truncated`
  > = { frames: [], truncated: false }

  readonly #idToCallStack: AggregatedCallStackProfileCallStack[]
  readonly #keyToFunction: Map<
    number | string | symbol,
    AggregatedCallStackProfileFunction
  >

  readonly #frameIndexToFunction: AggregatedCallStackProfileFunction[]

  readonly #functionMerger: FunctionMerger

  public constructor(
    metrics: Metric[],
    countMetric: Metric | null,
    duration: number | undefined,
    functions: StackFrameFunctionTable,
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSideKeys: ReadonlySet<string> | undefined,
  ) {
    this.#metrics = metrics
    this.#countMetric = countMetric
    this.#duration = duration
    this.#functions = functions
    this.#options = options
    this.#context = context

    this.#totalCount = 0
    this.#totalValues = new Float64Array(this.#metrics.length)
    this.#absoluteTotalValues = new Float64Array(this.#metrics.length)

    this.#idToCallStack = []
    this.#keyToFunction = new Map()
    this.#frameIndexToFunction = []
    this.#functionMerger = new FunctionMerger(options, context, otherSideKeys)
  }

  /**
   * An empty {@link Observation.frameIndices} is a stackless observation,
   * attributed to {@link STACKLESS_FUNCTION}.
   *
   * Runs in time independent of {@link Observation.count}.
   */
  public addObservation({
    id,
    values,
    frameIndices,
    executingLine,
    count = 1,
    truncated = false,
  }: Observation): void {
    if (count === 0) {
      return
    }

    const callStack = this.#getOrCreateCallStack(frameIndices, truncated, id)
    const callee = callStack.frames[0]!

    // Line metrics aggregate per observation rather than per call stack in
    // `#propagateCallStackMetrics`: frames that normalize to the same function
    // intern to the same call stack while recording different executing lines.
    let leafLine = executingLine
    if (leafLine === undefined) {
      const leafIndex = frameIndices[0]
      leafLine =
        leafIndex === undefined
          ? undefined
          : this.#functions.executingLine(leafIndex)
    }

    const lineMetrics =
      leafLine === undefined ? undefined : this.#lineMetricsOf(callee, leafLine)

    this.#totalCount += count
    this.#absoluteTotalCount += Math.abs(count)
    callStack.selfCount += count
    if (lineMetrics) {
      lineMetrics.count += count
    }

    for (let i = 0; i < values.length; i++) {
      const value = values[i]! * count
      this.#totalValues[i]! += value
      this.#absoluteTotalValues[i]! += Math.abs(value)
      callStack.selfValues[i]! += value
      if (lineMetrics) {
        lineMetrics.values[i]! += value
      }
    }
  }

  public addLineMetrics({ frame, lines }: ObservationLineMetrics): void {
    const func = this.#getOrCreateFunction(frame)
    if (!func) {
      return
    }
    for (const { line, count, values } of lines) {
      const lineMetrics = this.#lineMetricsOf(func, line)
      lineMetrics.count += count
      for (let i = 0; i < values.length; i++) {
        lineMetrics.values[i]! += values[i]!
      }
    }
  }

  #lineMetricsOf(
    func: AggregatedCallStackProfileFunction,
    line: number,
  ): AggregatedCallStackProfileLineMetrics {
    let lineMetrics = func.lineToMetrics.get(line)
    if (!lineMetrics) {
      lineMetrics = { count: 0, values: new Float64Array(this.#metrics.length) }
      func.lineToMetrics.set(line, lineMetrics)
    }
    return lineMetrics
  }

  #getOrCreateCallStack(
    frameIndices: number[],
    truncated: boolean,
    id: number | undefined,
  ): AggregatedCallStackProfileCallStack {
    // Most observations repeat a call stack, and a call stack ID lets those
    // skip resolving frames and the hash-keyed lookup.
    if (id !== undefined) {
      const cached = this.#idToCallStack[id]
      if (cached) {
        return cached
      }
    }

    const hasMarker =
      frameIndices.length > 0 &&
      this.#functions.isTruncationMarker(frameIndices.at(-1)!)
    const rootEnd = frameIndices.length - (hasMarker ? 1 : 0)
    const frames: AggregatedCallStackProfileFunction[] = []
    for (let i = 0; i < rootEnd; i++) {
      const func = this.#getOrCreateFunction(frameIndices[i]!)
      if (func) {
        frames.push(func)
      }
    }
    if (hasMarker) {
      if (frames.length > 0) {
        truncated = true
      } else {
        // A marker with no frame below it is the only record of the call
        // stack, so it stays a frame rather than joining the stackless
        // observations.
        const marker = this.#getOrCreateFunction(frameIndices[rootEnd]!)
        if (marker) {
          frames.push(marker)
        }
      }
    }
    if (frames.length === 0) {
      frames.push(this.#getOrCreateStacklessFunction())
    }
    const callStack = this.#internCallStack(frames, truncated)

    // Distinct IDs can resolve to the same call stack, so memoize against
    // the canonical call stack the hash deduplicated to, not a fresh one.
    if (id !== undefined) {
      this.#idToCallStack[id] = callStack
    }
    return callStack
  }

  #getOrCreateStacklessFunction(): AggregatedCallStackProfileFunction {
    return (
      this.#keyToFunction.get(STACKLESS_FUNCTION_KEY) ??
      this.#registerFunction(STACKLESS_FUNCTION_KEY, STACKLESS_FUNCTION)
    )
  }

  #internCallStack(
    frames: AggregatedCallStackProfileFunction[],
    truncated: boolean,
  ): AggregatedCallStackProfileCallStack {
    const key = this.#callStackKey
    key.frames = frames
    key.truncated = truncated
    const index = this.#callStackInterner.intern(key, () => ({
      frames,
      truncated,
      selfCount: 0,
      selfValues: new Float64Array(this.#metrics.length),
    }))
    return this.#callStackInterner.items[index]!
  }

  /** Returns the frame's function, or `undefined` for a dropped frame. */
  #getOrCreateFunction(
    index: number,
  ): AggregatedCallStackProfileFunction | undefined {
    const cached = this.#frameIndexToFunction[index]
    if (cached) {
      return cached
    }

    // A function's identity is its normalized name and location, so frames that
    // normalize alike (e.g. one function recorded at several lines) merge into
    // one function.
    const frameFunction = this.#functions.function(index)
    if (!frameFunction) {
      return undefined
    }
    const func = this.#functionMerger.resolve(
      frameFunction,
      this.#keyToFunction,
      (key, func) => this.#registerFunction(key, func),
    )
    this.#frameIndexToFunction[index] = func
    return func
  }

  #registerFunction(
    key: number | string | symbol,
    { name, displayName, location, module }: StackFrameFunction,
  ): AggregatedCallStackProfileFunction {
    const func: AggregatedCallStackProfileFunction = {
      type: `function`,
      id: this.#keyToFunction.size,
      name,
      displayName,
      location,
      module,
      // `aggregate` assigns this in one pass over every function.
      category: `unknown`,
      selfCount: 0,
      totalCount: 0,
      selfValues: new Float64Array(this.#metrics.length),
      totalValues: new Float64Array(this.#metrics.length),
      lineToMetrics: new Map(),
      callerIdToMetrics: new Map(),
      calleeIdToMetrics: new Map(),
    }
    this.#keyToFunction.set(key, func)
    return func
  }

  public aggregate(): AggregatedCallStackProfile {
    this.#propagateCallStackMetrics()

    const rates = new Float64Array(this.#metrics.length)
    if (this.#totalCount !== 0) {
      for (let i = 0; i < rates.length; i++) {
        rates[i] = this.#totalValues[i]! / this.#totalCount
      }
    }

    const functions = [...this.#keyToFunction.values()]
    const callStacks = this.#callStackInterner.items

    return {
      type: `call-stack-profile`,
      context: this.#context,
      metrics: this.#metrics,
      countMetric: this.#countMetric,
      duration: this.#duration,
      totalCount: this.#totalCount,
      absoluteTotalCount: this.#absoluteTotalCount,
      totalValues: this.#totalValues,
      absoluteTotalValues: this.#absoluteTotalValues,
      rates,
      categoryToMetrics: assignCategories(
        functions,
        // Runs last, because the option receives every function.
        this.#options.categorizeFunctions(functions, this.#context),
      ),
      functions,
      callStacks,
    }
  }

  /**
   * Function, caller, and callee attributions depend only on a call stack's
   * frames, so summing each unique call stack's aggregated self metrics
   * reproduces the per-observation aggregation losslessly in one pass per
   * unique call stack, rather than one O(depth) pass per observation.
   */
  #propagateCallStackMetrics(): void {
    const callStacks = this.#callStackInterner.items
    const metricCount = this.#metrics.length
    const functionCount = this.#keyToFunction.size
    const functionIdToLastSeenEpoch = new Uint32Array(functionCount)

    // A function is called from few sites, so across call stacks a callee
    // repeats its previous caller more often than not. The cache then replaces
    // the frame pair's hash lookup with two indexed reads.
    const lastCallerIdByCalleeId = new Int32Array(functionCount).fill(-1)
    const lastMetricsByCalleeId = new Array<
      AggregatedCallStackProfileCalleeMetrics | undefined
    >(functionCount)

    for (let epoch = 1; epoch <= callStacks.length; epoch++) {
      const { frames, selfCount, selfValues } = callStacks[epoch - 1]!

      const leaf = frames[0]!
      leaf.selfCount += selfCount
      for (let i = 0; i < metricCount; i++) {
        leaf.selfValues[i]! += selfValues[i]!
      }

      const leafCaller = frames[1]
      if (leafCaller) {
        let callerMetrics = leaf.callerIdToMetrics.get(leafCaller.id)
        if (!callerMetrics) {
          callerMetrics = {
            caller: leafCaller,
            selfCount: 0,
            selfValues: new Float64Array(metricCount),
          }
          leaf.callerIdToMetrics.set(leafCaller.id, callerMetrics)
        }
        callerMetrics.selfCount += selfCount
        for (let i = 0; i < metricCount; i++) {
          callerMetrics.selfValues[i]! += selfValues[i]!
        }
      }

      // An epoch per call stack deduplicates functions that recur within it, so
      // their totals count it once. A per-pair epoch deduplicates a frame pair
      // that recurs (recursion) the same way.
      const lastIndex = frames.length - 1
      for (let i = 0; i <= lastIndex; i++) {
        const callee = frames[i]!

        if (functionIdToLastSeenEpoch[callee.id] !== epoch) {
          functionIdToLastSeenEpoch[callee.id] = epoch
          callee.totalCount += selfCount
          for (let j = 0; j < metricCount; j++) {
            callee.totalValues[j]! += selfValues[j]!
          }
        }

        if (i === lastIndex) {
          break
        }
        const caller = frames[i + 1]!

        let calleeMetrics: AggregatedCallStackProfileCalleeMetrics
        if (lastCallerIdByCalleeId[callee.id] === caller.id) {
          calleeMetrics = lastMetricsByCalleeId[callee.id]!
        } else {
          let metrics = caller.calleeIdToMetrics.get(callee.id)
          if (!metrics) {
            metrics = {
              callee,
              totalCount: 0,
              totalValues: new Float64Array(metricCount),
              lastSeenEpoch: 0,
            }
            caller.calleeIdToMetrics.set(callee.id, metrics)

            // Mirror the new frame pair on the callee, so its set of direct
            // callers is complete even when it never appears as a leaf. Its
            // self metrics then stay zero.
            if (!callee.callerIdToMetrics.has(caller.id)) {
              callee.callerIdToMetrics.set(caller.id, {
                caller,
                selfCount: 0,
                selfValues: new Float64Array(metricCount),
              })
            }
          }
          lastCallerIdByCalleeId[callee.id] = caller.id
          lastMetricsByCalleeId[callee.id] = metrics
          calleeMetrics = metrics
        }

        if (calleeMetrics.lastSeenEpoch === epoch) {
          continue
        }
        calleeMetrics.lastSeenEpoch = epoch

        calleeMetrics.totalCount += selfCount
        for (let j = 0; j < metricCount; j++) {
          calleeMetrics.totalValues[j]! += selfValues[j]!
        }
      }
    }
  }
}

const sameStackFrameIds = (
  left: AggregatedCallStackProfileFunction[],
  right: AggregatedCallStackProfileFunction[],
): boolean => {
  if (left.length !== right.length) {
    return false
  }
  for (let i = 0; i < left.length; i++) {
    if (left[i]!.id !== right[i]!.id) {
      return false
    }
  }
  return true
}

/** A symbol, so it never collides with a {@link StackFrameFunction.key}. */
const STACKLESS_FUNCTION_KEY = Symbol(`stackless`)
