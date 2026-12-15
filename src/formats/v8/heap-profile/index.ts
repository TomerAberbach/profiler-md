import { anyIndex } from '../../spec.ts'
import type { JsonFormatSpec } from '../../spec.ts'
import { matchesV8HeapProfile } from './matches.ts'
import { parseV8HeapProfile } from './parse.ts'

export const v8HeapProfileFormatSpec = {
  id: `v8-heap-profile`,
  title: `V8 heap profile`,
  extension: `heapprofile`,
  languages: [`javascript`],
  // Chrome DevTools defines the format, and Node writes it to be openable
  // there.
  fallbackOrigin: `chrome`,
  type: `json`,
  recordPaths: [[`samples`, anyIndex]],
  matches: matchesV8HeapProfile,
  parse: parseV8HeapProfile,
} as const satisfies JsonFormatSpec
