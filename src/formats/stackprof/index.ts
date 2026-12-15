import type { JsonFormatSpec } from '../spec.ts'
import { decodeMarshal } from './marshal.ts'
import {
  MARSHAL_SIGNATURE,
  matchesStackprof,
  matchesStackprofMarshal,
} from './matches.ts'
import { parseStackprof } from './parse.ts'

export const stackprofFormatSpec = {
  id: `stackprof`,
  title: `StackProf`,
  extension: `stackprof`,
  // StackProf's middleware writes `stackprof-<mode>-<pid>-<time>.dump`.
  filenamePattern: /^stackprof-.*\.dump$/u,
  languages: [`ruby`],
  fallbackOrigin: `stackprof`,
  type: `json`,
  recordPaths: [],
  matches: matchesStackprof,
  binaryEncoding: {
    signature: MARSHAL_SIGNATURE,
    matches: matchesStackprofMarshal,
    decode: decodeMarshal,
  },
  parse: parseStackprof,
} as const satisfies JsonFormatSpec
