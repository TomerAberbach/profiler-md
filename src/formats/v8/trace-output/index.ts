import { lineParsers } from '../../lines.ts'
import type { BinaryFormatSpec } from '../../spec.ts'
import { matchesV8TraceOutput } from './matches.ts'
import { V8TraceOutputBuilder } from './parse.ts'

export const v8TraceOutputFormatSpec = {
  id: `v8-trace-output`,
  title: `V8 trace output`,
  extension: `v8-trace.txt`,
  languages: [`javascript`],
  fallbackOrigin: `unknown`,
  type: `binary`,
  matches: matchesV8TraceOutput,
  ...lineParsers(V8TraceOutputBuilder),
} as const satisfies BinaryFormatSpec
