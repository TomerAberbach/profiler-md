import { anyIndex } from '../spec.ts'
import type { JsonFormatSpec } from '../spec.ts'
import { matchesSpeedscope } from './matches.ts'
import { parseSpeedscope } from './parse.ts'

export const speedscopeFormatSpec = {
  id: `speedscope`,
  title: `Speedscope`,
  extension: `speedscope.json`,
  languages: [`csharp`, `php`, `powershell`, `python`, `ruby`],
  // The speedscope viewer defines the format and profiles nothing itself, so no
  // emitting origin is canonical. The parser sets an origin hint from the
  // file's `exporter` field.
  fallbackOrigin: `unknown`,
  type: `json`,
  recordPaths: [
    [`profiles`, anyIndex, `samples`, anyIndex],
    [`profiles`, anyIndex, `events`, anyIndex],
  ],
  matches: matchesSpeedscope,
  parse: parseSpeedscope,
} as const satisfies JsonFormatSpec
