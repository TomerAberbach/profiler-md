import { anyIndex } from '../../spec.ts'
import type { JsonFormatSpec } from '../../spec.ts'
import { matchesGeckoProfile } from './matches.ts'
import { parseGeckoProfile } from './parse.ts'

export const geckoProfileFormatSpec = {
  id: `gecko-profile`,
  title: `Gecko profile`,
  extension: `gecko-profile.json`,
  languages: [`javascript`],
  // Firefox's profiler defines the format.
  fallbackOrigin: `firefox`,
  type: `json`,
  recordPaths: [
    [`threads`, anyIndex],
    [`processes`, anyIndex],
    [`processes`, anyIndex, `threads`, anyIndex],
  ],
  matches: matchesGeckoProfile,
  parse: parseGeckoProfile,
} as const satisfies JsonFormatSpec
