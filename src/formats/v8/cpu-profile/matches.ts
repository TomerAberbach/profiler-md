import { isArray, isNumber, isRecord } from '../../../helpers/decode.ts'

// The protocol requires `startTime` and leaves `timeDeltas` optional. An input
// with `timeDeltas` alone is still the format, which the parser rejects with the
// reason.
export const matchesV8CpuProfile = (json: unknown): boolean =>
  isRecord(json) &&
  isArray(json.nodes) &&
  (isNumber(json.startTime) || isArray(json.timeDeltas))
