import {
  isArray,
  isNumber,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { SAMPLES, SECONDS_METRIC } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * Web Inspector writes the samples per target under `samples`. Before `samples`
 * replaced it, it wrote them as the root-level
 * `sampleStackTraces`/`sampleDurations` pair, and it still reads that layout on
 * its compatibility path. The serialization version stayed 1 across the change.
 */
const isWebKitTimelineRecording = object({
  version: isUnknown,

  recording: object({
    /** Seconds, or null for a recording of no records. */
    startTime: isUnknown,

    /** Seconds. */
    endTime: isUnknown,

    /**
     * The periods between a stop of the recording and its resumption, which
     * {@link isWebKitDiscontinuity} decodes.
     */
    discontinuities: optional(isArray),

    /**
     * The samples per profiled target (the page and each worker), which
     * {@link isWebKitTarget} decodes.
     */
    samples: optional(isArray),

    /**
     * The call stacks observed in the recording, in the layout `samples`
     * replaced, which {@link isWebKitStackTrace} decodes.
     *
     * Parallel to `sampleDurations`.
     */
    sampleStackTraces: optional(isArray),

    /**
     * The duration in seconds of each sample, in the layout `samples`
     * replaced.
     *
     * Parallel to `sampleStackTraces`.
     */
    sampleDurations: optional(isArray),
  }),
})

export type WebKitTimelineRecording = Decoded<typeof isWebKitTimelineRecording>

/** Times are in seconds. */
const isWebKitDiscontinuity = object({ startTime: isNumber, endTime: isNumber })

export const isWebKitTarget = object({
  /**
   * The call stacks the target's samples observed, which
   * {@link isWebKitStackTrace} decodes.
   *
   * Parallel to `durations`.
   */
  stackTraces: isArray,

  /**
   * The duration in seconds of each of the target's samples.
   *
   * Parallel to `stackTraces`.
   */
  durations: isArray,
})

/**
 * A sample's call stack, with its {@link WebKitStackFrame}s in callee-to-caller
 * order.
 */
const isWebKitStackTrace = object({ stackFrames: isArray })

const isWebKitStackFrame = object({
  /**
   * WebKit's internal unique identifier for the script that contains the
   * function.
   */
  sourceID: isUnknown,

  name: isString,

  /**
   * The 1-based line number of the function definition location, or -1 if
   * unknown.
   */
  line: isNumber,

  /**
   * The 1-based column number of the function definition location, or -1 if
   * unknown.
   */
  column: isNumber,

  url: isString,

  /**
   * The location of the executing expression within this frame, which
   * {@link isWebKitExpressionLocation} decodes, or absent if unknown. For the
   * innermost frame, this is the point of execution in the function body. For
   * outer frames, this is the call site of the callee.
   */
  expressionLocation: isUnknown,
})

export type WebKitStackFrame = Decoded<typeof isWebKitStackFrame>

const isWebKitExpressionLocation = object({ line: isNumber, column: isUnknown })

export const parseWebKitTimelineRecording = (
  recording: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isWebKitTimelineRecording(recording)) {
    throw new FormatParseError(
      `samples, sampleStackTraces, and sampleDurations must be arrays`,
    )
  }
  const { samples, sampleStackTraces, sampleDurations } = recording.recording
  const { frames, intern } = createStackFrameInterner()
  const observations: Observation[] = []
  // The legacy layout is the current one with a single target. Every target
  // samples the same recording, so their samples aggregate into one profile,
  // like any profiler's threads.
  const targets = samples ?? [
    { stackTraces: sampleStackTraces ?? [], durations: sampleDurations ?? [] },
  ]
  let durationlessSamples = 0
  let undecodedSamples = 0
  for (const target of targets) {
    if (!isWebKitTarget(target)) {
      recordTally.skipped(`target`, `of another shape`)
      continue
    }
    const { stackTraces, durations } = target
    const sampleCount = Math.min(stackTraces.length, durations.length)
    durationlessSamples += stackTraces.length - sampleCount
    for (let index = 0; index < sampleCount; index++) {
      const duration = durations[index]
      if (!isNumber(duration)) {
        durationlessSamples++
        continue
      }
      const stackFrames = decodeStackFrames(stackTraces[index])
      if (!stackFrames) {
        undecodedSamples++
        continue
      }
      // A sample without frames is a stackless observation, which Web
      // Inspector counts at the root of its call tree.
      const leaf = stackFrames[0]
      observations.push({
        values: [duration],
        frameIndices: stackFrames.map(intern),
        ...(leaf && { executingLine: executingLine(leaf) }),
      })
    }
  }
  const duration = recordedDuration(recording.recording, recordTally)
  recordTally.skipped(`sample`, `without a duration`, durationlessSamples)
  recordTally.skipped(`sample`, `of another shape`, undecodedSamples)

  return [
    {
      type: `call-stack-profile`,
      frames,
      metrics: [SECONDS_METRIC],
      countMetric: SAMPLES,
      duration,
      observations,
    },
  ]
}

/** Returns milliseconds, excluding the periods the recording was stopped. */
const recordedDuration = (
  { startTime, endTime, discontinuities }: WebKitTimelineRecording[`recording`],
  recordTally: RecordTally,
): number | undefined => {
  if (!isNumber(startTime) || !isNumber(endTime)) {
    return undefined
  }
  let seconds = endTime - startTime
  for (const discontinuity of discontinuities ?? []) {
    if (!isWebKitDiscontinuity(discontinuity)) {
      recordTally.skipped(`discontinuity`, `of another shape`)
      continue
    }
    // `endTime` is the last record's, which a resumption that recorded nothing
    // leaves before the discontinuity.
    seconds -= Math.max(
      0,
      Math.min(discontinuity.endTime, endTime) - discontinuity.startTime,
    )
  }
  return seconds * 1000
}

const decodeStackFrames = (
  stackTrace: unknown,
): readonly WebKitStackFrame[] | undefined =>
  isWebKitStackTrace(stackTrace) &&
  stackTrace.stackFrames.every(isWebKitStackFrame)
    ? stackTrace.stackFrames
    : undefined

/**
 * Frames are inlined per record rather than in a shared table, so dedup them
 * by identity. A frame's index is its position in `frames`.
 */
const createStackFrameInterner = (): {
  frames: StackFrame[]
  intern: (frame: WebKitStackFrame) => number
} => {
  const indexByFrame = new Map<string, number>()
  const frames: StackFrame[] = []
  return {
    frames,
    intern: frame => {
      const key = frameKey(frame)
      let index = indexByFrame.get(key)
      if (index === undefined) {
        index = frames.length
        indexByFrame.set(key, index)
        frames.push(frameToStackFrame(frame))
      }
      return index
    },
  }
}

const frameKey = (frame: WebKitStackFrame): string =>
  `${frame.name}|${frame.url}|${frame.line}|${frame.column}`

// The frame's own position is where the function is defined. The parser drops
// a position without a URL (a host or builtin frame) along with the missing
// source.
const frameToStackFrame = (frame: WebKitStackFrame): StackFrame => {
  if (!frame.url) {
    return { name: frame.name }
  }
  const position =
    frame.line === -1
      ? undefined
      : {
          line: frame.line,
          column: frame.column === -1 ? undefined : frame.column,
        }
  return {
    name: frame.name,
    definition: {
      type: `file`,
      urlOrPath: frame.url,
      ...(position && { position }),
    },
  }
}

const executingLine = (leafFrame: WebKitStackFrame): number | undefined => {
  const { expressionLocation } = leafFrame
  return isWebKitExpressionLocation(expressionLocation) &&
    expressionLocation.line !== -1
    ? expressionLocation.line
    : undefined
}
