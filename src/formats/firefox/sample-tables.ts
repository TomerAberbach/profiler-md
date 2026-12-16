import {
  isArray,
  isNumber,
  isRecord,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import { totalObservations } from '../../modalities/call-stack-profile/index.ts'
import type { Observation } from '../../modalities/call-stack-profile/index.ts'
import type { Metric } from '../../modalities/metric.ts'
import {
  CPU_CYCLES_METRIC,
  CPU_TIME_METRIC,
  SAMPLES,
} from '../../modalities/metrics.ts'
import type { RecordTally } from '../spec.ts'
import type { ThreadTables } from './thread-tables.ts'

/** A table of columns, each with one element per row. */
export const isSampleTable = object({
  /** Each row's index into the stack table, or `null` for none. */
  stack: isArray,

  /** What each row counts for, defaulting to 1. */
  weight: optional(isArray),

  /** `samples`, `tracing-ms`, or `bytes`. */
  weightType: isUnknown,

  /**
   * The name of {@link weight} in an allocation table before processed
   * profile version 29.
   */
  duration: optional(isArray),

  time: optional(isArray),

  /** Replaces {@link time} since processed profile version 50. */
  timeDeltas: optional(isArray),

  /** The CPU time or cycles the thread spent since its previous sample. */
  threadCPUDelta: optional(isArray),

  /** The address each native allocation returned or deallocation freed. */
  memoryAddress: optional(isArray),
})

export type SampleTable = Decoded<typeof isSampleTable>

/** A table of samples, and the thread's call stacks it references. */
export type SampleSource = { table: SampleTable; tables: ThreadTables }

/** Adds what a table's row measures to the sums of the row's call stack. */
type Weigh = (
  table: SampleTable,
) => (
  row: number,
  weight: number,
  sums: CallStackSums,
  callStack: number,
) => void

type CallStackSums = { counts: Float64Array; values: Float64Array[] }

/** A profile of every row of some tables. */
export type TableProfile = {
  sources: readonly SampleSource[]
  metrics: Metric[]
  countMetric: Metric | null
  weigh: Weigh
}

/**
 * A profile of samples taken of every thread on a schedule, whether or not the
 * thread was running. The CPU time each thread spent since its previous sample
 * separates the two, so both measures rank the functions.
 */
export const sampledProfile = (
  sources: readonly SampleSource[],
  sampleUnits: unknown,
): TableProfile => {
  const cpuUnit = hasCpuUnit(sampleUnits)
    ? CPU_UNITS.get(sampleUnits.threadCPUDelta)
    : undefined
  const hasCpuDeltas =
    cpuUnit !== undefined &&
    sources.some(({ table }) => table.threadCPUDelta?.some(isPositive))
  if (!hasCpuDeltas) {
    return {
      sources,
      metrics: [],
      countMetric: SAMPLES,
      weigh: () => (_row, weight, sums, callStack) => {
        sums.counts[callStack]! += weight
      },
    }
  }

  const { metric, scale } = cpuUnit
  return {
    sources,
    metrics: [metric, SAMPLES],
    countMetric: null,
    weigh:
      ({ threadCPUDelta }) =>
      (row, weight, { values }, callStack) => {
        // The specification ignores a thread's first delta, which has no
        // previous sample to start from. Firefox writes `null` for a sample
        // taken before it could read the thread's CPU time.
        const cpuDelta = row > 0 ? threadCPUDelta?.[row] : undefined
        values[0]![callStack]! += isNumber(cpuDelta) ? cpuDelta * scale : 0
        values[1]![callStack]! += weight
      },
  }
}

// Wasmtime's command line passes a delta of 0 for each sample instead of
// measuring one.
const isPositive = (value: unknown): boolean => isNumber(value) && value > 0

const hasCpuUnit = object({ threadCPUDelta: isString })

const CPU_UNITS: ReadonlyMap<string, { metric: Metric; scale: number }> =
  new Map([
    [`ns`, { metric: CPU_TIME_METRIC, scale: 1 }],
    [`µs`, { metric: CPU_TIME_METRIC, scale: 1000 }],
    [`variable CPU cycles`, { metric: CPU_CYCLES_METRIC, scale: 1 }],
  ])

/** One observation per distinct call stack, with its rows' measures summed. */
export function* observations(
  { sources, metrics, countMetric, weigh }: TableProfile,
  recordTally: RecordTally,
): Iterable<Observation> {
  const tablesToSources = Map.groupBy(sources, ({ tables }) => tables)

  let missingWeightCount = 0
  let missingStackCount = 0
  for (const [tables, tablesSources] of tablesToSources) {
    // The slot after the last call stack is for rows without one.
    const stackless = tables.callStackCount
    const isObserved = new Uint8Array(stackless + 1)
    const sums: CallStackSums = {
      counts: new Float64Array(stackless + 1),
      values: metrics.map(() => new Float64Array(stackless + 1)),
    }
    for (const { table } of tablesSources) {
      const weights = table.weight ?? table.duration
      const weighRow = weigh(table)
      for (let row = 0; row < table.stack.length; row++) {
        const weight = weights ? weights[row] : 1
        if (!isNumber(weight)) {
          missingWeightCount++
          continue
        }
        const callStack = table.stack[row] ?? stackless
        if (
          !isNumber(callStack) ||
          (callStack !== stackless && !tables.hasCallStack(callStack))
        ) {
          missingStackCount++
          continue
        }
        isObserved[callStack] = 1
        weighRow(row, weight, sums, callStack)
      }
    }

    for (let callStack = 0; callStack <= stackless; callStack++) {
      if (!isObserved[callStack]) {
        continue
      }
      // A profile whose counts measure nothing has one observation per call
      // stack.
      const count = countMetric === null ? 1 : sums.counts[callStack]!
      // Every row of the call stack is a deallocation.
      if (count === 0) {
        continue
      }
      const values = sums.values.map(columns => columns[callStack]!)
      const frameIndices =
        callStack === stackless ? [] : tables.frameIndices(callStack)
      if (values.length === 0) {
        yield { count, values, frameIndices }
      } else {
        yield* totalObservations({ count, values, frameIndices })
      }
    }
  }
  recordTally.skipped(`sample`, `without a weight`, missingWeightCount)
  recordTally.skipped(
    `sample`,
    `referencing a missing call stack`,
    missingStackCount,
  )
}

/**
 * The milliseconds from the start of the recording to its end, which only
 * Firefox states, or the time the samples span.
 */
export const recordedDuration = (
  meta: Readonly<{
    profilingStartTime?: unknown
    profilingEndTime?: unknown
    sampleUnits?: unknown
  }>,
  sources: readonly SampleSource[],
): number | undefined => {
  if (isNumber(meta.profilingStartTime) && isNumber(meta.profilingEndTime)) {
    return meta.profilingEndTime - meta.profilingStartTime
  }
  // A size profile's times are offsets into a file.
  if (hasByteTimes(meta.sampleUnits)) {
    return undefined
  }

  let start = Infinity
  let end = -Infinity
  for (const { table } of sources) {
    let time = 0
    const times = table.time ?? table.timeDeltas ?? []
    for (const value of times) {
      if (isNumber(value)) {
        time = table.time ? value : time + value
        start = Math.min(start, time)
        end = Math.max(end, time)
      }
    }
  }
  return end > start ? end - start : undefined
}

const hasByteTimes = (sampleUnits: unknown): boolean =>
  isRecord(sampleUnits) && sampleUnits.time === `bytes`
