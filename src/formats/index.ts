import type { Logger } from '../logger.ts'
import type { AggregatedInput } from '../modalities/registry.ts'
import type {
  AggregationProfileToMdOptions,
  AsyncProfileData,
  ProfileData,
  ProfileInput,
  ProfileToMdOptions,
} from '../options.ts'
import {
  normalizeProfileInput,
  normalizeProfileToMdOptions,
} from '../options.ts'
import {
  aggregatePreparedInputs,
  aggregatePreparedSides,
  prefixInputName,
  prepareParsedInput,
} from './aggregate.ts'
import type { PreparedInputs } from './aggregate.ts'
import { withDecompressed, withDecompressedAsync } from './compression.ts'
import { detectInput, detectInputAsync } from './detect.ts'
import { formatAggregatedDiff, formatAggregatedInputs } from './format.ts'
import type { AggregatedInputPair } from './format.ts'
import { parseAsFormat, parseAsFormatAsync } from './parse.ts'
import { formatToSpec } from './registry.ts'

export { formatToSpec, formats } from './registry.ts'
export type { Format } from './registry.ts'

/**
 * Converts the given profile data to Markdown.
 *
 * See the [docs](https://github.com/TomerAberbach/profiler-md/blob/main/docs)
 * for supported formats and generation instructions.
 */
export const profileToMd = (
  input: ProfileInput<ProfileData>,
  options: ProfileToMdOptions = {},
): string => {
  const normalizedOptions = normalizeProfileToMdOptions(options)
  const aggregatedInputs = aggregateInput(input, normalizedOptions)
  warnIgnoredMatchEntry(options.matchEntry, normalizedOptions.logger)
  return formatAggregatedInputs(aggregatedInputs, normalizedOptions)
}

/**
 * Asynchronously converts the given profile data to Markdown.
 *
 * See the [docs](https://github.com/TomerAberbach/profiler-md/blob/main/docs)
 * for supported formats and generation instructions.
 */
export const profileToMdAsync = async (
  input: ProfileInput<AsyncProfileData>,
  options: ProfileToMdOptions = {},
): Promise<string> => {
  const normalizedOptions = normalizeProfileToMdOptions(options)
  const aggregatedInputs = await aggregateInputAsync(input, normalizedOptions)
  warnIgnoredMatchEntry(options.matchEntry, normalizedOptions.logger)
  return formatAggregatedInputs(aggregatedInputs, normalizedOptions)
}

const warnIgnoredMatchEntry = (
  matchEntry: ProfileToMdOptions[`matchEntry`],
  logger: Logger,
): void => {
  if (matchEntry) {
    logger.warn?.(
      `matchEntry ignored because it pairs entries only across a diff\n  hint: call diffProfiles to compare two profiles`,
    )
  }
}

/**
 * Diffs the given base and current profile data, returning the difference as
 * Markdown.
 *
 * Each side accepts the same input as {@link profileToMd}.
 *
 * See the [docs](https://github.com/TomerAberbach/profiler-md/blob/main/docs)
 * for supported formats and generation instructions.
 */
export const diffProfiles = (
  base: ProfileInput<ProfileData>,
  current: ProfileInput<ProfileData>,
  options: ProfileToMdOptions = {},
): string => {
  const normalizedOptions = normalizeProfileToMdOptions(options)
  return formatAggregatedDiff(
    aggregateDiffSides(base, current, normalizedOptions),
    normalizedOptions,
  )
}

/**
 * Asynchronously diffs the given base and current profile data, returning the
 * difference as Markdown.
 *
 * Each side accepts the same input as {@link profileToMdAsync}.
 *
 * See the [docs](https://github.com/TomerAberbach/profiler-md/blob/main/docs)
 * for supported formats and generation instructions.
 */
export const diffProfilesAsync = async (
  base: ProfileInput<AsyncProfileData>,
  current: ProfileInput<AsyncProfileData>,
  options: ProfileToMdOptions = {},
): Promise<string> => {
  const normalizedOptions = normalizeProfileToMdOptions(options)
  return formatAggregatedDiff(
    await aggregateDiffSidesAsync(base, current, normalizedOptions),
    normalizedOptions,
  )
}

export const aggregateInput = (
  input: ProfileInput<ProfileData>,
  options: AggregationProfileToMdOptions,
): AggregatedInput[] =>
  aggregatePreparedInputs(prepareInput(input, options), options)

const aggregateInputAsync = async (
  input: ProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<AggregatedInput[]> =>
  aggregatePreparedInputs(await prepareInputAsync(input, options), options)

/**
 * Aggregates the inputs a diff pairs after preparing both sides, because each
 * input merges its functions with no line that the input it pairs with lacks.
 */
export const aggregateDiffSides = (
  base: ProfileInput<ProfileData>,
  current: ProfileInput<ProfileData>,
  options: AggregationProfileToMdOptions,
): AggregatedInputPair[] =>
  aggregatePreparedSides(
    prepareInput(base, options),
    prepareInput(current, options),
    options,
  )

const aggregateDiffSidesAsync = async (
  base: ProfileInput<AsyncProfileData>,
  current: ProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<AggregatedInputPair[]> => {
  const [baseInputs, currentInputs] = await Promise.all([
    prepareInputAsync(base, options),
    prepareInputAsync(current, options),
  ])
  return aggregatePreparedSides(baseInputs, currentInputs, options)
}

const prepareInput = (
  input: ProfileInput<ProfileData>,
  options: AggregationProfileToMdOptions,
): PreparedInputs => {
  const { data, format, origin, name } = normalizeProfileInput(input)
  if (format) {
    options.logger.info?.(`specified format: ${format}`)
  }
  try {
    const parsed = format
      ? {
          ...withDecompressed(
            data,
            decompressed => parseAsFormat(formatToSpec[format], decompressed),
            options.maxDecompressedSize,
          ),
          format,
        }
      : detectInput(data, name, options)
    return prepareParsedInput(parsed, options, { origin, name })
  } catch (error: unknown) {
    throw prefixInputName(error, name)
  }
}

const prepareInputAsync = async (
  input: ProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<PreparedInputs> => {
  const { data, format, origin, name } = normalizeProfileInput(input)
  if (format) {
    options.logger.info?.(`specified format: ${format}`)
  }
  try {
    const parsed = format
      ? {
          ...(await withDecompressedAsync(
            data,
            decompressed =>
              parseAsFormatAsync(formatToSpec[format], decompressed),
            options.maxDecompressedSize,
          )),
          format,
        }
      : await detectInputAsync(data, name, options)
    return prepareParsedInput(parsed, options, { origin, name })
  } catch (error: unknown) {
    throw prefixInputName(error, name)
  }
}
