import { isArray, isString, object } from '../../helpers/decode.ts'
import { isTraceEventFile } from './parse.ts'

export const matchesTraceEvent = (json: unknown): boolean =>
  isArray(json)
    ? // An empty array is valid, but so is every other format's empty array.
      isEvent(json[0])
    : isTraceEventFile(json)

const isEvent = object({ ph: isString })
