import type { JsonFormatSpec } from '../spec.ts'
import { matchesSpeedscope } from './matches.ts'
import { parseSpeedscope } from './parse.ts'

export const speedscopeFormatSpec = {
  id: `speedscope`,
  title: `Speedscope`,
  extension: `speedscope.json`,
  languages: [`csharp`, `php`, `python`, `ruby`],
  // The speedscope viewer defines the format and profiles nothing itself, so no
  // emitting origin is canonical. The parser sets an origin hint from the
  // file's `exporter` field.
  fallbackOrigin: `unknown`,
  type: `json`,
  matches: matchesSpeedscope,
  parse: parseSpeedscope,
} as const satisfies JsonFormatSpec
