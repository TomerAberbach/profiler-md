import { anyIndex } from '../../spec.ts'
import type { JsonFormatSpec } from '../../spec.ts'
import { matchesGhcJsonProfile } from './matches.ts'
import { parseGhcJsonProfile } from './parse.ts'

export const ghcJsonProfileFormatSpec = {
  id: `ghc-json-profile`,
  title: `GHC JSON profile`,
  // The runtime writes the JSON report to `<program>.prof`, the same name it
  // uses for the text report, so the examples spell the JSON out.
  extension: `prof.json`,
  languages: [`haskell`],
  fallbackOrigin: `ghc`,
  type: `json`,
  recordPaths: [[`cost_centres`, anyIndex]],
  matches: matchesGhcJsonProfile,
  parse: parseGhcJsonProfile,
} as const satisfies JsonFormatSpec
