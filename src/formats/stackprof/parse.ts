import {
  isNumber,
  isNumberArray,
  isRecord,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type {
  CallGraph,
  CallGraphFunction,
} from '../../modalities/call-graph/index.ts'
import type {
  CallStackProfile,
  Observation,
  ObservationLineMetrics,
} from '../../modalities/call-stack-profile/index.ts'
import { countMetricOf } from '../../modalities/metric.ts'
import type { CountMetric } from '../../modalities/metric.ts'
import {
  qualifiedSamples,
  SAMPLES,
  WALL_TIME_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { STACKLESS_FUNCTION_NAME } from '../../origins/categorize.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

const isStackprofDump = object({
  version: isUnknown,

  /** The event StackProf samples on: `wall`, `cpu`, `object`, or `custom`. */
  mode: isString,

  /**
   * Microseconds between samples in `wall` and `cpu` mode, allocations per
   * sample in `object` mode, and `nil` in `custom` mode.
   */
  interval: isUnknown,

  samples: isNumber,

  /** The {@link samples} taken during a garbage collection. */
  gc_samples: optional(isNumber),

  /** The signals or allocations that produced no sample. */
  missed_samples: isUnknown,

  /**
   * The {@link StackprofFrame} of each ID, an address or, in a dump StackProf's
   * CLI combined from several, a hash of the frame.
   */
  frames: isRecord,

  /**
   * Runs of consecutive samples with one call stack, for a dump of a run with
   * `raw: true`. Each run is the call stack's length, its frame IDs from the
   * root, and the number of samples.
   */
  raw: optional(isNumberArray),

  /**
   * {@link raw} with each frame's executing line in place of its ID, or 0 where
   * Ruby knew none. StackProf 0.2.26 added it.
   */
  raw_lines: optional(isNumberArray),

  /** A monotonic clock's microseconds at each sample of {@link raw}. */
  raw_sample_timestamps: isUnknown,

  /**
   * The microseconds from recording the previous sample to taking each sample
   * of {@link raw}. StackProf 0.2.11 added it.
   */
  raw_timestamp_deltas: optional(isNumberArray),
})

type StackprofDump = Decoded<typeof isStackprofDump>

const isStackprofFrame = object({
  name: optional(isString),

  /** The source path, empty for StackProf's own garbage collection frames. */
  file: optional(isString),

  /** The line the method is defined at. */
  line: optional(isNumber),

  /** The samples whose call stack contains the frame, counted once each. */
  total_samples: isNumber,

  /** The samples whose call stack's leaf is the frame. */
  samples: isNumber,

  /**
   * The number of times each frame ID follows the frame in a sampled call
   * stack.
   */
  edges: optional(isRecord),

  /** The {@link StackprofLineSamples} at each executing line. */
  lines: optional(isRecord),
})

type StackprofFrame = Decoded<typeof isStackprofFrame>

/** The total and the self samples at a line. */
type StackprofLineSamples = readonly [total: number, self: number]

/**
 * Parses a dump into a call stack profile where it recorded its call stacks,
 * with `raw: true`, and into a call graph of its frames' samples otherwise.
 */
export const parseStackprof = (
  dump: unknown,
  recordTally: RecordTally,
): (CallStackProfile | CallGraph)[] => {
  if (!isStackprofDump(dump)) {
    throw new FormatParseError(
      `mode must be a string, samples a number, frames a hash, and raw and its lines and deltas arrays of numbers`,
    )
  }
  const frames = readFrames(dump.frames, recordTally)
  return [
    dump.raw
      ? callStackProfile(dump, dump.raw, frames, recordTally)
      : callGraph(dump, frames, recordTally),
  ]
}

type DumpFrames = {
  frames: StackprofFrame[]

  /** Keyed by the string each ID decodes to as a hash key. */
  idToIndex: ReadonlyMap<string, number>

  /** Whether {@link frames} excludes one of the dump's. */
  hasSkippedFrames: boolean
}

const readFrames = (
  idToFrame: StackprofDump[`frames`],
  recordTally: RecordTally,
): DumpFrames => {
  const frames: StackprofFrame[] = []
  const idToIndex = new Map<string, number>()
  const readHashes = new Set<StackprofFrame[`edges` | `lines`]>()
  let hasSkippedFrames = false
  for (const [id, frame] of Object.entries(idToFrame)) {
    if (!isStackprofFrame(frame)) {
      recordTally.skipped(`frame`, `of another shape`)
      hasSkippedFrames = true
      continue
    }
    const { edges, lines } = frame
    // A few bytes of Marshal can link to one hash from every frame, so reading
    // it for each would take memory quadratic in the input's size.
    if ((edges && readHashes.has(edges)) || (lines && readHashes.has(lines))) {
      recordTally.skipped(`frame`, `sharing its edges or lines with another`)
      hasSkippedFrames = true
      continue
    }
    readHashes.add(edges)
    readHashes.add(lines)
    idToIndex.set(id, frames.length)
    frames.push(frame)
  }
  return { frames, idToIndex, hasSkippedFrames }
}

const callStackProfile = (
  dump: StackprofDump,
  raw: readonly number[],
  { frames, idToIndex }: DumpFrames,
  recordTally: RecordTally,
): CallStackProfile => {
  let runSampleCount = 0
  let runsEnd = 0
  for (const { sampleCount, end } of sampleRuns(raw)) {
    runSampleCount += sampleCount
    runsEnd = end
  }
  // The deltas elapse on a monotonic clock in every mode, so they measure what
  // StackProf sampled only in `wall` mode. A complete dump has one per sample
  // of its runs.
  const wallDeltas =
    dump.mode === `wall` && dump.raw_timestamp_deltas?.length === runSampleCount
      ? dump.raw_timestamp_deltas
      : undefined
  const lines =
    dump.raw_lines?.length === raw.length ? dump.raw_lines : undefined
  const unattributed = unattributedSamples(
    dump,
    { samples: runSampleCount, isComplete: runsEnd === raw.length },
    frames,
    recordTally,
  )
  return {
    type: `call-stack-profile`,
    frames: [...frames.map(stackFrameOf), GARBAGE_COLLECTOR_FRAME],
    metrics: wallDeltas ? [WALL_TIME_METRIC] : [],
    countMetric: countMetricOfMode(dump),
    observations: runObservations(
      {
        raw,
        runsEnd,
        lines,
        wallDeltas,
        idToIndex: rawIdToIndex(idToIndex),
        unattributed,
        garbageCollectorFrameIndex: frames.length,
      },
      recordTally,
    ),
    // A frame's lines count its samples and not their wall time.
    ...(!lines &&
      !wallDeltas && { lineMetrics: lineMetricsOf(frames, recordTally) }),
  }
}

/** Keys the indexes by the numbers {@link StackprofDump.raw} contains. */
const rawIdToIndex = (
  idToIndex: DumpFrames[`idToIndex`],
): ReadonlyMap<number, number> =>
  new Map(Array.from(idToIndex, ([id, index]) => [Number(id), index]))

/** Consecutive samples with one call stack. */
type SampleRun = {
  /** The indexes into {@link StackprofDump.raw} of its root and leaf frames. */
  rootIndex: number
  leafIndex: number
  sampleCount: number

  /** The index into {@link StackprofDump.raw} after the run. */
  end: number
}

/** Yields the runs before the first one that {@link raw} ends inside. */
function* sampleRuns(raw: readonly number[]): Iterable<SampleRun> {
  let start = 0
  while (start < raw.length) {
    const length = raw[start]!
    if (!Number.isSafeInteger(length) || length < 0) {
      throw new FormatParseError(
        `raw call stack with an invalid length, got: ${length}`,
      )
    }
    const end = start + length + 2
    if (end > raw.length) {
      return
    }
    yield {
      rootIndex: start + 1,
      leafIndex: start + length,
      sampleCount: raw[end - 1]!,
      end,
    }
    start = end
  }
}

function* runObservations(
  {
    raw,
    runsEnd,
    lines,
    wallDeltas,
    idToIndex,
    unattributed,
    garbageCollectorFrameIndex,
  }: {
    raw: readonly number[]
    runsEnd: number
    lines: readonly number[] | undefined
    wallDeltas: readonly number[] | undefined
    idToIndex: ReadonlyMap<number, number>
    unattributed: UnattributedSamples
    garbageCollectorFrameIndex: number
  },
  recordTally: RecordTally,
): Iterable<Observation> {
  let sampleIndex = 0
  let missingFrameSampleCount = 0
  for (const { rootIndex, leafIndex, sampleCount } of sampleRuns(raw)) {
    let wallTime = 0
    if (wallDeltas) {
      const runEnd = Math.min(sampleIndex + sampleCount, wallDeltas.length)
      while (sampleIndex < runEnd) {
        wallTime += wallDeltas[sampleIndex++]!
      }
    }

    const frameIndices = frameIndicesOf(
      raw,
      { rootIndex, leafIndex },
      idToIndex,
    )
    if (!frameIndices) {
      missingFrameSampleCount += sampleCount
      continue
    }

    const leafLine = lines?.[leafIndex]
    yield {
      frameIndices,
      // The aggregator multiplies a value by the count.
      values: wallDeltas
        ? [sampleCount === 0 ? 0 : wallTime / sampleCount]
        : [],
      count: sampleCount,
      executingLine: leafLine === 0 ? undefined : leafLine,
    }
  }
  recordTally.skipped(
    `sample`,
    `referencing a missing frame`,
    missingFrameSampleCount,
  )
  if (runsEnd < raw.length && !recordTally.isCutShort) {
    recordTally.skipped(`call stack`, `missing its end`)
  }

  yield* unattributedObservations(
    unattributed,
    garbageCollectorFrameIndex,
    wallDeltas ? [0] : [],
  )
}

/** Returns `undefined` where one of the run's frames is missing. */
const frameIndicesOf = (
  raw: readonly number[],
  { rootIndex, leafIndex }: Pick<SampleRun, `rootIndex` | `leafIndex`>,
  idToIndex: ReadonlyMap<number, number>,
): number[] | undefined => {
  const frameIndices: number[] = []
  for (let index = leafIndex; index >= rootIndex; index--) {
    const frameIndex = idToIndex.get(raw[index]!)
    if (frameIndex === undefined) {
      return undefined
    }
    frameIndices.push(frameIndex)
  }
  return frameIndices
}

function* unattributedObservations(
  { garbageCollection, stackless }: UnattributedSamples,
  garbageCollectorFrameIndex: number,
  values: number[],
): Iterable<Observation> {
  if (garbageCollection > 0) {
    yield {
      frameIndices: [garbageCollectorFrameIndex],
      values,
      count: garbageCollection,
    }
  }
  if (stackless > 0) {
    yield { frameIndices: [], values, count: stackless }
  }
}

/**
 * The samples a dump counts without recording them in a frame. None where the
 * parser skipped a frame or a call stack, because the samples it did not read
 * are then not told apart from those.
 */
type UnattributedSamples = {
  /**
   * Those taken during a garbage collection, for which StackProf before 0.2.11
   * records no frame.
   */
  garbageCollection: number

  /** Those taken while Ruby reported no frames. */
  stackless: number
}

const unattributedSamples = (
  { samples, gc_samples: garbageCollectionSamples }: StackprofDump,
  attributed: { samples: number; isComplete: boolean },
  frames: readonly StackprofFrame[],
  recordTally: RecordTally,
): UnattributedSamples => {
  if (
    recordTally.isCutShort ||
    !attributed.isComplete ||
    attributed.samples >= samples
  ) {
    return { garbageCollection: 0, stackless: 0 }
  }
  const unattributed = samples - attributed.samples
  const garbageCollection = frames.some(isGarbageCollectionFrame)
    ? 0
    : Math.min(garbageCollectionSamples ?? 0, unattributed)
  return { garbageCollection, stackless: unattributed - garbageCollection }
}

function* lineMetricsOf(
  frames: readonly StackprofFrame[],
  recordTally: RecordTally,
): Iterable<ObservationLineMetrics> {
  for (const [frame, { lines }] of frames.entries()) {
    yield {
      frame,
      lines: Array.from(selfLines(lines, recordTally), ([line, count]) => ({
        line,
        count,
        values: [],
      })),
    }
  }
}

const callGraph = (
  dump: StackprofDump,
  { frames, idToIndex, hasSkippedFrames }: DumpFrames,
  recordTally: RecordTally,
): CallGraph => {
  const functions = frames.map(
    ({ samples, total_samples, lines, edges }): CallGraphFunction => ({
      selfValues: [samples],
      totalValues: [total_samples],
      lineToValues: new Map(
        Array.from(selfLines(lines, recordTally), ([line, count]) => [
          line,
          [count],
        ]),
      ),
      arcs: arcsOf(edges, idToIndex, recordTally),
    }),
  )
  const stackFrames = frames.map(stackFrameOf)

  const { garbageCollection, stackless } = unattributedSamples(
    dump,
    {
      samples: frames.reduce((sum, { samples }) => sum + samples, 0),
      isComplete: !hasSkippedFrames,
    },
    frames,
    recordTally,
  )
  for (const [frame, samples] of [
    [GARBAGE_COLLECTOR_FRAME, garbageCollection],
    [{ name: STACKLESS_FUNCTION_NAME }, stackless],
  ] as const) {
    if (samples > 0) {
      stackFrames.push(frame)
      functions.push({
        selfValues: [samples],
        totalValues: [samples],
        lineToValues: new Map(),
        arcs: [],
      })
    }
  }

  return {
    type: `call-graph`,
    metrics: [countMetricOfMode(dump)],
    // An edge counts samples, and StackProf counts no calls.
    callCountMetric: null,
    // StackProf adds a sample to an edge once per call of it on the call stack.
    arcCosts: `all-calls`,
    frames: stackFrames,
    functions,
  }
}

const arcsOf = (
  edges: StackprofFrame[`edges`],
  idToIndex: DumpFrames[`idToIndex`],
  recordTally: RecordTally,
): CallGraphFunction[`arcs`] => {
  const arcs: CallGraphFunction[`arcs`] = []
  for (const [id, samples] of Object.entries(edges ?? {})) {
    const callee = idToIndex.get(id)
    if (callee === undefined) {
      recordTally.skipped(`edge`, `to a missing frame`)
    } else if (isNumber(samples)) {
      arcs.push({ callee, callCount: 0, totalValues: [samples] })
    } else {
      recordTally.skipped(`edge`, `of another shape`)
    }
  }
  return arcs
}

/** Yields each executing line with its self samples, where it has any. */
function* selfLines(
  lines: StackprofFrame[`lines`],
  recordTally: RecordTally,
): Iterable<[line: number, samples: number]> {
  for (const [line, samples] of Object.entries(lines ?? {})) {
    if (!isStackprofLineSamples(samples)) {
      recordTally.skipped(`line`, `of another shape`)
    } else if (samples[1] > 0) {
      yield [Number(line), samples[1]]
    }
  }
}

const isStackprofLineSamples = (
  value: unknown,
): value is StackprofLineSamples => isNumberArray(value) && value.length === 2

/** What one sample of the dump's mode is. */
const countMetricOfMode = ({ mode, interval }: StackprofDump): CountMetric => {
  switch (mode) {
    case `wall`:
      return WALL_CLOCK_SAMPLES
    case `cpu`:
      return CPU_SAMPLES
    case `object`:
      // At an interval of 1, StackProf samples every allocation.
      return interval === 1 ? ALLOCATED_OBJECTS : SAMPLED_OBJECTS
    default:
      return SAMPLES
  }
}

const WALL_CLOCK_SAMPLES = qualifiedSamples(`wall clock`)
const CPU_SAMPLES = qualifiedSamples(`CPU`)
const ALLOCATED_OBJECTS = countMetricOf(`allocated object`, {
  improvement: `decrease`,
})
const SAMPLED_OBJECTS = countMetricOf(`sampled object`, {
  improvement: `decrease`,
})

const stackFrameOf = (frame: StackprofFrame): StackFrame => {
  if (isGarbageCollectionFrame(frame)) {
    return GARBAGE_COLLECTOR_FRAME
  }
  const { name, file, line } = frame
  if (!file) {
    return { name: name ?? undefined }
  }
  return {
    name: name ?? undefined,
    definition: {
      type: `file`,
      urlOrPath: file,
      ...(line && { position: { line } }),
    },
  }
}

/** StackProf gives only the frames it invents an empty path. */
const isGarbageCollectionFrame = ({ name, file }: StackprofFrame): boolean =>
  !file && name === `(garbage collection)`

/** Spelled like every format's garbage collection frame. */
const GARBAGE_COLLECTOR_FRAME: StackFrame = { name: `(garbage collector)` }
