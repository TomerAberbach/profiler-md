import { isArray, isNumber, object } from '../../helpers/decode.ts'

export const matchesDhat = object({ dhatFileVersion: isNumber, pps: isArray })
