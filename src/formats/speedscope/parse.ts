import {
  isArray,
  isNumber,
  isString,
  isUnknown,
  literal,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { parseMetric, SAMPLES } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * A group of speedscope profiles.
 *
 * @see https://github.com/jlfwong/speedscope/blob/main/src/lib/file-format-spec.ts
 */
const isSpeedscopeProfile = object({
  $schema: isUnknown,

  /** The name of the tool that exported the file, if it identifies itself. */
  exporter: isUnknown,

  /**
   * Each a {@link SpeedscopeSampledProfile} or a
   * {@link SpeedscopeEventedProfile}.
   */
  profiles: isArray,

  shared: object({
    /** The {@link SpeedscopeFrame}s. */
    frames: isArray,
  }),
})

export type SpeedscopeProfile = Decoded<typeof isSpeedscopeProfile>

const isSampledProfile = object({
  type: literal(`sampled`),

  /** A name for this profile (e.g. the name of the process). */
  name: isUnknown,

  /** A {@link SpeedscopeValueUnit}. */
  unit: isString,

  /**
   * The samples observed, where each element is a stack of frame indices in
   * caller-to-callee order.
   */
  samples: isArray,

  /** The weight (time or count) for each sample. */
  weights: isArray,
})

export type SpeedscopeSampledProfile = Decoded<typeof isSampledProfile>

const isEventedProfile = object({
  type: literal(`evented`),

  /** A name for this profile (e.g. the name of the process). */
  name: isUnknown,

  /** A {@link SpeedscopeValueUnit}. */
  unit: isString,

  /** The {@link SpeedscopeEvent}s. */
  events: isArray,
})

export type SpeedscopeEventedProfile = Decoded<typeof isEventedProfile>

export type SpeedscopeValueUnit =
  `nanoseconds` | `microseconds` | `milliseconds` | `seconds` | `bytes` | `none`

const isSpeedscopeEvent = object({
  /** Open or close. */
  type: literal(`O`, `C`),

  /** The value at which this event occurred (unit determined by profile). */
  at: isNumber,

  /** The index of the frame that was opened or closed. */
  frame: isNumber,
})

export type SpeedscopeEvent = Decoded<typeof isSpeedscopeEvent>

/** A unique location within a function. */
const isSpeedscopeFrame = object({
  name: isString,

  /** The path to the file where the function was defined. */
  file: optional(isString),

  /** The 1-based line in the function, if known. */
  line: optional(isNumber),

  /** The 1-based column in the line in the function, if known. */
  col: optional(isNumber),
})

export type SpeedscopeFrame = Decoded<typeof isSpeedscopeFrame>

export const parseSpeedscope = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isSpeedscopeProfile(profile)) {
    throw new FormatParseError(`profiles and shared.frames must be arrays`)
  }

  const originHint = isString(profile.exporter) ? profile.exporter : undefined
  // Speedscope samples reference frames by their index in the shared table, so
  // it doubles as the distinct frames, shared across the file's profiles.
  const frames = profile.shared.frames.map(frame => {
    if (isSpeedscopeFrame(frame)) {
      return frameToStackFrame(frame)
    }
    recordTally.skipped(`frame`, `of another shape`)
    // The frames after it keep their indices.
    return {}
  })
  const callStackProfiles: CallStackProfile[] = []
  for (const subProfile of profile.profiles) {
    let callStackProfile: CallStackProfile
    if (isSampledProfile(subProfile)) {
      callStackProfile = parseSampled(frames, subProfile, recordTally)
    } else if (isEventedProfile(subProfile)) {
      callStackProfile = parseEvented(frames, subProfile, recordTally)
    } else {
      recordTally.skipped(`profile`, `of another shape`)
      continue
    }
    callStackProfiles.push({
      ...(originHint && { originHint }),
      ...callStackProfile,
    })
  }
  return callStackProfiles
}

// The `line`/`col` are read as the function's definition position, matching
// speedscope's own importer, which keys each frames-array entry as a distinct
// frame. Some profilers (py-spy, rbspy) instead emit one frame per executing
// line, so their origins' `normalizeStackFrame` moves the line into the
// executing slot (see `normalizeSpeedscopeExecutingLine` in
// `src/origins/spec.ts`).
//
// A definition position is a position within its source, so the parser drops
// a `line` without a `file`.
const frameToStackFrame = (frame: SpeedscopeFrame): StackFrame => {
  if (!frame.file) {
    return { name: frame.name }
  }
  const position = isNumber(frame.line)
    ? { line: frame.line, column: frame.col ?? undefined }
    : undefined
  return {
    name: frame.name,
    definition: {
      type: `file`,
      urlOrPath: frame.file,
      ...(position && { position }),
    },
  }
}

const parseSampled = (
  frames: StackFrame[],
  profile: SpeedscopeSampledProfile,
  recordTally: RecordTally,
): CallStackProfile => ({
  type: `call-stack-profile`,
  frames,
  metrics: [parseMetric({ name: profile.unit, unit: profile.unit })],
  countMetric: SAMPLES,
  observations: sampledObservations(profile, frames.length, recordTally),
})

function* sampledObservations(
  profile: SpeedscopeSampledProfile,
  frameCount: number,
  recordTally: RecordTally,
): Iterable<Observation> {
  const sampleCount = Math.min(profile.samples.length, profile.weights.length)
  let undecodedCount = 0
  let missingFrameCount = 0
  let missingWeightCount = profile.samples.length - sampleCount
  for (let index = 0; index < sampleCount; index++) {
    const weight = profile.weights[index]
    if (!isNumber(weight)) {
      missingWeightCount++
      continue
    }
    const sample = profile.samples[index]
    if (!isArray(sample)) {
      undecodedCount++
      continue
    }
    // A zero-weight or empty-stack record still counts: dropping it would
    // make the count (and, for an empty stack, the total value) disagree with
    // other presentations of the same recording. The aggregator attributes an
    // empty stack to a shared anonymous function.
    const frameIndices = decodeFrameIndices(sample, frameCount)
    if (!frameIndices) {
      missingFrameCount++
      continue
    }
    yield { values: [weight], frameIndices }
  }
  recordTally.skipped(`sample`, `of another shape`, undecodedCount)
  recordTally.skipped(
    `sample`,
    `referencing a missing frame`,
    missingFrameCount,
  )
  recordTally.skipped(`sample`, `without a weight`, missingWeightCount)
}

/**
 * A sample's frame indices in callee-to-caller order, or undefined where one is
 * no frame's. Speedscope's are in caller-to-callee order.
 */
const decodeFrameIndices = (
  sample: readonly unknown[],
  frameCount: number,
): number[] | undefined => {
  const frameIndices = new Array<number>(sample.length)
  for (let index = 0; index < sample.length; index++) {
    const frame = sample[index]
    if (!isNumber(frame) || !isFrameIndex(frame, frameCount)) {
      return undefined
    }
    frameIndices[sample.length - 1 - index] = frame
  }
  return frameIndices
}

const parseEvented = (
  frames: StackFrame[],
  profile: SpeedscopeEventedProfile,
  recordTally: RecordTally,
): CallStackProfile => ({
  type: `call-stack-profile`,
  frames,
  metrics: [parseMetric({ name: profile.unit, unit: profile.unit })],
  // The observations are reconstructed intervals rather than anything the
  // profiler recorded, so counting them would report a rate per record it
  // never measured.
  countMetric: null,
  observations: eventedObservations(profile, frames.length, recordTally),
})

/**
 * Reconstructs observations from open/close events: each frame's self time (the
 * gap since its last callee closed) becomes one record of the current stack.
 */
function* eventedObservations(
  profile: SpeedscopeEventedProfile,
  frameCount: number,
  recordTally: RecordTally,
): Iterable<Observation> {
  const stack: { frame: number; lastCalleeClosed: number }[] = []

  function* emitLeafSelfTime(at: number): Iterable<Observation> {
    if (stack.length === 0) {
      return
    }
    const leaf = stack.at(-1)!
    const selfTime = at - leaf.lastCalleeClosed
    if (selfTime <= 0) {
      return
    }
    // `stack` is caller-to-callee, and an observation's is callee-to-caller.
    yield {
      values: [selfTime],
      frameIndices: stack.map(entry => entry.frame).reverse(),
    }
    leaf.lastCalleeClosed = at
  }

  // Without an event, the stack is unknown from there on, so only the last one
  // can be skipped.
  const skipLast = (index: number, reason: string): boolean => {
    const isLast = index === profile.events.length - 1
    if (isLast) {
      recordTally.skipped(`event`, reason)
    }
    return isLast
  }

  for (const [index, event] of profile.events.entries()) {
    if (!isSpeedscopeEvent(event)) {
      if (skipLast(index, `of another shape`)) {
        return
      }
      throw new FormatParseError(
        `event must have an O or C type, a numeric at, and a numeric frame`,
      )
    }
    if (!isFrameIndex(event.frame, frameCount)) {
      if (skipLast(index, `referencing a missing frame`)) {
        return
      }
      throw new FormatParseError(
        `event references a missing frame, got: ${event.frame}`,
      )
    }

    yield* emitLeafSelfTime(event.at)
    if (event.type === `O`) {
      stack.push({ frame: event.frame, lastCalleeClosed: event.at })
    } else {
      stack.pop()
      if (stack.length > 0) {
        stack.at(-1)!.lastCalleeClosed = event.at
      }
    }
  }
}

const isFrameIndex = (frame: number, frameCount: number): boolean =>
  Number.isSafeInteger(frame) && frame >= 0 && frame < frameCount
