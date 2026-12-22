import {
  isArray,
  isNumber,
  isRecord,
  object,
  optional,
} from '../../../helpers/decode.ts'

/**
 * Also matches a raw Gecko profile, which Firefox writes and the Firefox
 * Profiler turns into a processed profile, so detection reports how to convert
 * one.
 */
export const matchesFirefoxProcessedProfile = (input: unknown): boolean =>
  isProcessedProfile(input) || isRawGeckoProfile(input)

const isProcessedProfile = object({
  meta: object({ preprocessedProfileVersion: isNumber }),
  threads: isArray,
})

const hasGeckoVersion = object({
  meta: object({ version: isNumber }),
  threads: isArray,
})

/**
 * Whether a profile's first thread stores its samples as rows under a schema,
 * the raw Gecko form of every table, or the profile is the object Firefox
 * writes for a parent process none of whose threads it sampled.
 */
export const isRawGeckoProfile = (input: unknown): boolean =>
  hasGeckoVersion(input) &&
  !isProcessedProfile(input) &&
  (input.threads.length === 0
    ? hasSubprocesses(input)
    : hasSampleSchema(input.threads[0]))

const hasSampleSchema = object({
  samples: object({ schema: isRecord }),
  stackTable: optional(isRecord),
})

const hasSubprocesses = object({ processes: isArray })
