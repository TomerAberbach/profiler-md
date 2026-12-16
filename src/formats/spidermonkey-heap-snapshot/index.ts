import type { BinaryFormatSpec } from '../spec.ts'
import { matchesSpiderMonkeyHeapSnapshot } from './matches.ts'
import { parseSpiderMonkeyHeapSnapshot } from './parse.ts'

export const spiderMonkeyHeapSnapshotFormatSpec = {
  id: `spidermonkey-heap-snapshot`,
  title: `SpiderMonkey heap snapshot`,
  extension: `fxsnapshot`,
  languages: [`javascript`],
  // Firefox defines the format and its developer tools read it.
  fallbackOrigin: `firefox`,
  type: `binary`,
  matches: matchesSpiderMonkeyHeapSnapshot,
  parse: parseSpiderMonkeyHeapSnapshot,
} as const satisfies BinaryFormatSpec
