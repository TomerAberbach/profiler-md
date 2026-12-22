import { isArray, isNumber, object } from '../../../helpers/decode.ts'

export const matchesFirefoxProcessedProfile = object({
  meta: object({ preprocessedProfileVersion: isNumber }),
  threads: isArray,
})
