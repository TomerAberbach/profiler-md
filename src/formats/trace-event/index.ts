import { anyIndex } from '../spec.ts'
import type { JsonFormatSpec } from '../spec.ts'
import { matchesTraceEvent } from './matches.ts'
import { parseTraceEvent } from './parse.ts'

export const traceEventFormatSpec = {
  id: `trace-event`,
  title: `Trace Event Format`,
  extension: `trace-event.json`,
  languages: [`c`, `cmake`, `dart`, `javascript`, `python`, `rocq`, `starlark`],
  // Chromium's trace viewer defines the format, and the other origins write it
  // to be openable there.
  fallbackOrigin: `chrome`,
  type: `json`,
  recordPaths: [[`traceEvents`, anyIndex], [anyIndex]],
  matches: matchesTraceEvent,
  parse: parseTraceEvent,
} as const satisfies JsonFormatSpec
