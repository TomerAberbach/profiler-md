import { isArray, isNumber, isRecord } from '../../helpers/decode.ts'
import { isWebKitTarget } from './parse.ts'

export const matchesWebKitTimelineRecording = (json: unknown): boolean => {
  if (!isRecord(json) || !isNumber(json.version) || !isRecord(json.recording)) {
    return false
  }

  const { samples, sampleStackTraces, sampleDurations } = json.recording
  // `samples` is a common key, so a target's shape keeps a near-miss JSON from
  // another tool in auto-detection instead of claiming it and reporting it as
  // unusable. `sampleStackTraces` and `sampleDurations` are the layout
  // `samples` replaced.
  return isArray(samples)
    ? samples[0] === undefined || isWebKitTarget(samples[0])
    : isArray(sampleStackTraces) && isArray(sampleDurations)
}
