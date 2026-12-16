import { anyIndex } from '../spec.ts'
import type { JsonFormatSpec } from '../spec.ts'
import { matchesDhat } from './matches.ts'
import { parseDhat } from './parse.ts'

export const dhatFormatSpec = {
  id: `dhat`,
  title: `DHAT`,
  extension: `dhat.json`,
  // Valgrind's `dhat.out.<pid>`, with the suffix it adds when the name exists,
  // and dhat-rs's `dhat-heap.json` and `dhat-ad-hoc.json`.
  filenamePattern: /^dhat(?:\.out\.\d+(?:\.\d+)?|-heap\.json|-ad-hoc\.json)$/u,
  languages: [`c`, `rust`],
  fallbackOrigin: `valgrind`,
  type: `json`,
  recordPaths: [[`pps`, anyIndex]],
  matches: matchesDhat,
  parse: parseDhat,
} as const satisfies JsonFormatSpec
