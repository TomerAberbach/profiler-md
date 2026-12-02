import { isArray, isNumber, isRecord } from '../../../helpers/decode.ts'

export const matchesGhcJsonProfile = (json: unknown): boolean =>
  isRecord(json) &&
  isArray(json.cost_centres) &&
  isNumber(json.total_ticks) &&
  isRecord(json.profile) &&
  !isArray(json.profile)
