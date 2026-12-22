import { anyIndex } from '../../spec.ts'
import type { JsonFormatSpec } from '../../spec.ts'
import { matchesFirefoxProcessedProfile } from './matches.ts'
import { parseFirefoxProcessedProfile } from './parse.ts'

export const firefoxProcessedProfileFormatSpec = {
  id: `firefox-processed-profile`,
  title: `Firefox processed profile`,
  extension: `firefox-profile.json`,
  languages: [`c`, `javascript`, `lean`, `python`, `ruby`, `rust`],
  // The Firefox Profiler web app defines the format and profiles nothing
  // itself, so no emitting origin is canonical. The parser sets an origin hint
  // from the profile's `meta`.
  fallbackOrigin: `unknown`,
  type: `json`,
  recordPaths: [[`threads`, anyIndex]],
  matches: matchesFirefoxProcessedProfile,
  parse: parseFirefoxProcessedProfile,
} as const satisfies JsonFormatSpec
