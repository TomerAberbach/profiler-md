import { lineParsers } from '../../lines.ts'
import type { BinaryFormatSpec } from '../../spec.ts'
import { matchesV8Log } from './matches.ts'
import { V8LogBuilder } from './parse.ts'

export const v8LogFormatSpec = {
  id: `v8-log`,
  title: `V8 log`,
  extension: `v8.log`,
  // V8 names a log after its isolate's address, which Windows writes without the
  // `0x`, and the process ID.
  filenamePattern: /^(?:isolate-(?:0x)?[\dA-Fa-f]+-\d+-)?v8\.log$/u,
  languages: [`javascript`],
  fallbackOrigin: `unknown`,
  type: `binary`,
  matches: matchesV8Log,
  ...lineParsers(V8LogBuilder),
} as const satisfies BinaryFormatSpec
