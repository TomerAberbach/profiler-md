import { HASH_SEED, HashInterner, mixHash } from '../../helpers/intern.ts'
import type {
  AggregationProfileToMdOptions,
  FunctionCategory,
  ProfileToMdContext,
} from '../../options.ts'
import { resolveCountMetric } from '../../origins/index.ts'
import type { OriginDetector } from '../../origins/index.ts'
import type { InputAggregator, OtherSideInput } from '../aggregator.ts'
import { assignCategories } from '../function/index.ts'
import type { FunctionMetrics } from '../function/index.ts'
import type { Metric } from '../metric.ts'
import {
  FunctionRegistry,
  StackFrameTable,
  STACKLESS_FUNCTION,
} from '../stack-frame.ts'
import type {
  RegisteredFunction,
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
      otherSide,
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

export type AggregatedCallStackProfileFunction = RegisteredFunction & {
  selfCount: number

  /** An observation whose call stack repeats the function counts once. */
  totalCount: number

  selfValues: Float64Array

  totalValues: Float64Array

  /** Keyed by 1-based line number. */
  lineToMetrics: Map<number, AggregatedCallStackProfileLineMetrics>

  callerIdToMetrics: Map<number, AggregatedCallStackProfileFramePair>

  calleeIdToMetrics: Map<number, AggregatedCallStackProfileFramePair>
}

type AggregatedCallStackProfileLineMetrics = {
  count: number

  values: Float64Array
}

/** The observations whose call stacks contain {@link caller}'s call to {@link callee}. */
type AggregatedCallStackProfileFramePair = {
  caller: AggregatedCallStackProfileFunction
  callee: AggregatedCallStackProfileFunction

  /** Counts the observations whose leaf frame is {@link callee}. */
  selfCount: number

  selfValues: Float64Array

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
  readonly #frameFunctions: StackFrameFunctionTable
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
  readonly #functions: FunctionRegistry<AggregatedCallStackProfileFunction>

  public constructor(
    metrics: Metric[],
    countMetric: Metric | null,
    duration: number | undefined,
    frameFunctions: StackFrameFunctionTable,
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSide: OtherSideInput | undefined,
  ) {
    this.#metrics = metrics
    this.#countMetric = countMetric
    this.#duration = duration
    this.#frameFunctions = frameFunctions
    this.#options = options
    this.#context = context

    this.#totalCount = 0
    this.#totalValues = new Float64Array(this.#metrics.length)
    this.#absoluteTotalValues = new Float64Array(this.#metrics.length)

    this.#idToCallStack = []
    this.#functions = new FunctionRegistry(
      frameFunctions,
      func => this.#newFunction(func),
      options,
      context,
      otherSide,
    )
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
          : this.#frameFunctions.executingLine(leafIndex)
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
    const func = this.#functions.ofFrame(frame)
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

    const hasTruncationFrame =
      frameIndices.length > 0 &&
      this.#frameFunctions.isTruncationFrame(frameIndices.at(-1)!)
    const rootEnd = frameIndices.length - (hasTruncationFrame ? 1 : 0)
    const frames: AggregatedCallStackProfileFunction[] = []
    for (let i = 0; i < rootEnd; i++) {
      const func = this.#functions.ofFrame(frameIndices[i]!)
      if (func) {
        frames.push(func)
      }
    }
    if (hasTruncationFrame) {
      if (frames.length > 0) {
        truncated = true
      } else {
        // A truncation frame with no frame below it is the only record of the
        // call stack, so it stays a frame rather than joining the stackless
        // observations.
        const truncationFrame = this.#functions.ofFrame(frameIndices[rootEnd]!)
        if (truncationFrame) {
          frames.push(truncationFrame)
        }
      }
    }
    if (frames.length === 0) {
      frames.push(
        this.#functions.ofKey(STACKLESS_FUNCTION_KEY, STACKLESS_FUNCTION),
      )
    }
    const callStack = this.#internCallStack(frames, truncated)

    // Distinct IDs can resolve to the same call stack, so memoize against
    // the canonical call stack the hash deduplicated to, not a fresh one.
    if (id !== undefined) {
      this.#idToCallStack[id] = callStack
    }
    return callStack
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

  #newFunction(func: RegisteredFunction): AggregatedCallStackProfileFunction {
    return {
      ...func,
      selfCount: 0,
      totalCount: 0,
      selfValues: new Float64Array(this.#metrics.length),
      totalValues: new Float64Array(this.#metrics.length),
      lineToMetrics: new Map(),
      callerIdToMetrics: new Map(),
      calleeIdToMetrics: new Map(),
    }
  }

  public aggregate(): AggregatedCallStackProfile {
    this.#propagateCallStackMetrics()

    const rates = new Float64Array(this.#metrics.length)
    if (this.#totalCount !== 0) {
      for (let i = 0; i < rates.length; i++) {
        rates[i] = this.#totalValues[i]! / this.#totalCount
      }
    }

    const functions = this.#functions.functions()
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
    const functionCount = this.#functions.size
    const functionIdToLastSeenEpoch = new Uint32Array(functionCount)

    // A function is called from few sites, so across call stacks a callee
    // repeats its previous caller more often than not. The cache then replaces
    // the frame pair's hash lookup with two indexed reads.
    const lastCallerIdByCalleeId = new Int32Array(functionCount).fill(-1)
    const lastPairByCalleeId = new Array<
      AggregatedCallStackProfileFramePair | undefined
    >(functionCount)

    for (let epoch = 1; epoch <= callStacks.length; epoch++) {
      const { frames, selfCount, selfValues } = callStacks[epoch - 1]!

      const leaf = frames[0]!
      leaf.selfCount += selfCount
      for (let i = 0; i < metricCount; i++) {
        leaf.selfValues[i]! += selfValues[i]!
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

        let pair: AggregatedCallStackProfileFramePair
        if (lastCallerIdByCalleeId[callee.id] === caller.id) {
          pair = lastPairByCalleeId[callee.id]!
        } else {
          pair = framePairOf(caller, callee, metricCount)
          lastCallerIdByCalleeId[callee.id] = caller.id
          lastPairByCalleeId[callee.id] = pair
        }

        if (i === 0) {
          pair.selfCount += selfCount
          for (let j = 0; j < metricCount; j++) {
            pair.selfValues[j]! += selfValues[j]!
          }
        }
        if (pair.lastSeenEpoch === epoch) {
          continue
        }
        pair.lastSeenEpoch = epoch

        pair.totalCount += selfCount
        for (let j = 0; j < metricCount; j++) {
          pair.totalValues[j]! += selfValues[j]!
        }
      }
    }
  }
}

const framePairOf = (
  caller: AggregatedCallStackProfileFunction,
  callee: AggregatedCallStackProfileFunction,
  metricCount: number,
): AggregatedCallStackProfileFramePair => {
  let pair = caller.calleeIdToMetrics.get(callee.id)
  if (!pair) {
    pair = {
      caller,
      callee,
      selfCount: 0,
      selfValues: new Float64Array(metricCount),
      totalCount: 0,
      totalValues: new Float64Array(metricCount),
      lastSeenEpoch: 0,
    }
    caller.calleeIdToMetrics.set(callee.id, pair)
    callee.callerIdToMetrics.set(caller.id, pair)
  }
  return pair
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
