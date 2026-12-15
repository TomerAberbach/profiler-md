import { anyIndex } from '../../spec.ts'
import type { JsonFormatSpec } from '../../spec.ts'
import { matchesV8CpuProfile } from './matches.ts'
import { parseV8CpuProfile } from './parse.ts'

export const v8CpuProfileFormatSpec = {
  id: `v8-cpu-profile`,
  title: `V8 CPU profile`,
  extension: `cpuprofile`,
  languages: [`javascript`],
  // Chrome DevTools defines the format, and the other V8 runtimes write it to
  // be openable there.
  fallbackOrigin: `chrome`,
  type: `json`,
  recordPaths: [[`nodes`, anyIndex]],
  matches: matchesV8CpuProfile,
  parse: parseV8CpuProfile,
} as const satisfies JsonFormatSpec
