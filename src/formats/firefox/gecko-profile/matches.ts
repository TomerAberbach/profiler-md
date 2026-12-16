import { isArray, isNumber, isRecord, object } from '../../../helpers/decode.ts'

/**
 * Matches a profile whose first thread stores its samples as rows under a
 * schema, or the profile Firefox writes when it sampled no thread of its parent
 * process.
 */
export const matchesGeckoProfile = (input: unknown): boolean =>
  hasGeckoVersion(input) &&
  (input.threads.length === 0
    ? hasChildProcesses(input)
    : hasSampleSchema(input.threads[0]))

const hasGeckoVersion = object({
  meta: object({ version: isNumber }),
  threads: isArray,
})

const hasSampleSchema = object({ samples: object({ schema: isRecord }) })

const hasChildProcesses = object({ processes: isArray })
