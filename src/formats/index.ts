import { ProfilerMdError } from '../error.ts'
import {
  JSON_PREFIX_LENGTH,
  maybeJson,
  startsJsonDocument,
} from '../helpers/json.ts'
import type { Logger } from '../logger.ts'
import type { AggregatedInput } from '../modalities/registry.ts'
import type {
  AggregationProfileToMdOptions,
  AsyncProfileData,
  NormalizedProfileInput,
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
  pairPreparedSides,
  prepareParseResult,
} from './aggregate.ts'
import type { PreparedInputs } from './aggregate.ts'
import {
  attemptBuffered,
  attemptBufferedAsync,
  bufferDecompressed,
  bufferDecompressedAsync,
  withDecompressed,
  withDecompressedAsync,
} from './compression.ts'
import type { Decompressed } from './compression.ts'
import {
  binaryFormatSpecs,
  detectFormatOf,
  fallbackFormatSpecOf,
  jsonFormatSpecs,
  toUndetectedFormatError,
  withFallbackRejection,
} from './detect.ts'
import type { DetectedInput } from './detect.ts'
import type { FormatRejectionError } from './error.ts'
import { formatAggregatedDiff, formatAggregatedInputs } from './format.ts'
import type { AggregatedInputPair } from './format.ts'
import {
  dataToBytes,
  parseAsFormat,
  parseAsFormatAsync,
  parseJson,
  parseJsonAsync,
  rethrowInputReadFailure,
} from './parse.ts'
import { formatToSpec } from './registry.ts'
import type { Format, RegisteredFormatSpec } from './registry.ts'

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
): AggregatedInput[] => aggregateSide(prepareInput(input, options), options)

const aggregateInputAsync = async (
  input: ProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<AggregatedInput[]> =>
  aggregateSide(await prepareInputAsync(input, options), options)

/**
 * Aggregates the inputs a diff pairs after preparing both sides, so each input
 * merges its functions by its pair's.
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
  const [baseSide, currentSide] = await Promise.all([
    prepareInputAsync(base, options),
    prepareInputAsync(current, options),
  ])
  return aggregatePreparedSides(baseSide, currentSide, options)
}

const aggregatePreparedSides = (
  baseSide: PreparedSide,
  currentSide: PreparedSide,
  options: AggregationProfileToMdOptions,
): AggregatedInputPair[] => {
  const paired = pairPreparedSides(
    baseSide.prepared,
    currentSide.prepared,
    options,
  )
  if (paired.type === `unpaired`) {
    // A side's parse failure explains why nothing pairs, so its rejection takes
    // precedence. Aggregating every input reads the records its tally checks.
    aggregateSide(baseSide, options)
    aggregateSide(currentSide, options)
    throw paired.error
  }

  const { pairs } = paired
  const pairedBase = selectInputs(
    baseSide,
    pairs.map(({ baseIndex }) => baseIndex),
  )
  const pairedCurrent = selectInputs(
    currentSide,
    pairs.map(({ currentIndex }) => currentIndex),
  )
  const baseInputs = aggregateSide(pairedBase, options, pairedCurrent)
  const currentInputs = aggregateSide(pairedCurrent, options, pairedBase)
  return pairs.map(({ match }, index) => ({
    base: baseInputs[index]!,
    current: currentInputs[index]!,
    match,
  }))
}

type PreparedSide = { name: string | undefined; prepared: PreparedInputs }

const selectInputs = (side: PreparedSide, indexes: number[]): PreparedSide => ({
  ...side,
  prepared: {
    ...side.prepared,
    parsed: indexes.map(index => side.prepared.parsed[index]!),
    aggregators: indexes.map(index => side.prepared.aggregators[index]!),
  },
})

const prepareInput = (
  input: ProfileInput<ProfileData>,
  options: AggregationProfileToMdOptions,
): PreparedSide => {
  const normalized = normalizeProfileInput(input)
  const { name } = normalized
  try {
    return { name, prepared: prepareNormalizedInput(normalized, options) }
  } catch (error: unknown) {
    throw prefixInputName(error, name)
  }
}

const prepareInputAsync = async (
  input: ProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<PreparedSide> => {
  const normalized = normalizeProfileInput(input)
  const { name } = normalized
  try {
    return {
      name,
      prepared: await prepareNormalizedInputAsync(normalized, options),
    }
  } catch (error: unknown) {
    throw prefixInputName(error, name)
  }
}

const aggregateSide = (
  { name, prepared }: PreparedSide,
  options: AggregationProfileToMdOptions,
  otherSide?: PreparedSide,
): AggregatedInput[] => {
  try {
    return aggregatePreparedInputs(prepared, options, otherSide?.prepared)
  } catch (error: unknown) {
    throw prefixInputName(
      withFallbackRejection(prepared.detectError, error),
      name,
    )
  }
}

const prepareNormalizedInput = (
  { data, format, origin, name }: NormalizedProfileInput<ProfileData>,
  options: AggregationProfileToMdOptions,
): PreparedInputs => {
  if (format) {
    logFormat(format, `specified`, options)

    const formatSpec = formatToSpec[format]
    const result = withDecompressed(
      data,
      decompressed => parseAsFormat(formatSpec, decompressed),
      options.maxDecompressedSize,
    )
    return prepareParseResult(result, options, format, origin)
  }

  const detected = detectInput(data, name, options)
  return {
    ...prepareParseResult(detected, options, detected.format, origin),
    detectError: detected.detectError,
  }
}

const prepareNormalizedInputAsync = async (
  { data, format, origin, name }: NormalizedProfileInput<AsyncProfileData>,
  options: AggregationProfileToMdOptions,
): Promise<PreparedInputs> => {
  if (format) {
    logFormat(format, `specified`, options)

    const formatSpec = formatToSpec[format]
    const result = await withDecompressedAsync(
      data,
      decompressed => parseAsFormatAsync(formatSpec, decompressed),
      options.maxDecompressedSize,
    )
    return prepareParseResult(result, options, format, origin)
  }

  const detected = await detectInputAsync(data, name, options)
  return {
    ...prepareParseResult(detected, options, detected.format, origin),
    detectError: detected.detectError,
  }
}

/**
 * Parses the input as the format its content identifies, or as the one its name
 * states when no format accepts the content. The content comes first because a
 * file can be misnamed.
 */
const detectInput = (
  data: ProfileData,
  name: string | undefined,
  options: AggregationProfileToMdOptions,
): DetectedInput => {
  const { maxDecompressedSize } = options
  const buffered = bufferDecompressed(data, maxDecompressedSize)
  try {
    const detected = attemptBuffered(
      buffered,
      decompressed => detectFormat(decompressed, options),
      maxDecompressedSize,
    )
    logFormat(detected.format, `detected`, options)
    return detected
  } catch (error: unknown) {
    const formatSpec = fallbackFormatSpecOf(name, buffered.data.length, error)
    if (!formatSpec) {
      throw error
    }
    return parseAsFallback(formatSpec, buffered, error, options)
  }
}

/** Parses the input as the format its name states, after detection failed. */
const parseAsFallback = (
  formatSpec: RegisteredFormatSpec,
  buffered: Decompressed<string | Uint8Array>,
  detectError: unknown,
  options: AggregationProfileToMdOptions,
): DetectedInput => {
  try {
    const result = attemptBuffered(
      buffered,
      decompressed => parseAsFormat(formatSpec, decompressed),
      options.maxDecompressedSize,
    )
    logFormat(formatSpec.id, `fallback`, options)
    return { ...result, format: formatSpec.id, detectError }
  } catch (error: unknown) {
    throw withFallbackRejection(detectError, error)
  }
}

const detectInputAsync = async (
  data: AsyncProfileData,
  name: string | undefined,
  options: AggregationProfileToMdOptions,
): Promise<DetectedInput> => {
  const { maxDecompressedSize } = options
  const buffered = await bufferDecompressedAsync(data, maxDecompressedSize)
  try {
    const detected = await attemptBufferedAsync(
      buffered,
      decompressed => detectFormatAsync(decompressed, options),
      maxDecompressedSize,
    )
    logFormat(detected.format, `detected`, options)
    return detected
  } catch (error: unknown) {
    const { data } = buffered
    const size = data instanceof Blob ? data.size : data.length
    const formatSpec = fallbackFormatSpecOf(name, size, error)
    if (!formatSpec) {
      throw error
    }
    return await parseAsFallbackAsync(formatSpec, buffered, error, options)
  }
}

const parseAsFallbackAsync = async (
  formatSpec: RegisteredFormatSpec,
  buffered: Decompressed<Blob | Uint8Array>,
  detectError: unknown,
  options: AggregationProfileToMdOptions,
): Promise<DetectedInput> => {
  try {
    const result = await attemptBufferedAsync(
      buffered,
      async decompressed =>
        decompressed instanceof Blob
          ? parseAsFormatAsync(formatSpec, decompressed)
          : parseAsFormat(formatSpec, decompressed),
      options.maxDecompressedSize,
    )
    logFormat(formatSpec.id, `fallback`, options)
    return { ...result, format: formatSpec.id, detectError }
  } catch (error: unknown) {
    throw withFallbackRejection(detectError, error)
  }
}

/**
 * Prefixes an error's message with the name of the input it came from, so a
 * diff states which of its two inputs failed. It returns an error the caller's
 * data threw unchanged, because the caller already knows which data it was
 * reading.
 */
const prefixInputName = (error: unknown, name: string | undefined): unknown =>
  name === undefined || !(error instanceof ProfilerMdError)
    ? error
    : new ProfilerMdError(`${name}: ${error.message}`, { cause: error })

const detectFormat = (
  buffered: string | Uint8Array,
  options: AggregationProfileToMdOptions,
): DetectedInput => {
  let json: unknown
  let jsonError: unknown
  if (maybeJson(buffered)) {
    try {
      json = parseJson(buffered)
    } catch (error: unknown) {
      // Report unusable JSON only for an input that opens a JSON document,
      // because `maybeJson` also admits text starting like a bare JSON value.
      jsonError = startsJsonDocument(buffered) ? error : undefined
    }
  }

  const rejections: FormatRejectionError[] = []
  const detected =
    (json === undefined
      ? undefined
      : detectFormatOf(jsonFormatSpecs, json, rejections, options)) ??
    detectFormatOf(
      binaryFormatSpecs,
      dataToBytes(buffered),
      rejections,
      options,
    )
  if (!detected) {
    throw toUndetectedFormatError(rejections, jsonError)
  }
  return detected
}

const detectFormatAsync = async (
  buffered: Blob | Uint8Array,
  options: AggregationProfileToMdOptions,
): Promise<DetectedInput> => {
  if (!(buffered instanceof Blob)) {
    return detectFormat(buffered, options)
  }

  let json: unknown
  let jsonError: unknown
  const prefix = await buffered.slice(0, JSON_PREFIX_LENGTH).bytes()
  if (maybeJson(prefix)) {
    try {
      json = await parseJsonAsync(buffered)
    } catch (error: unknown) {
      rethrowInputReadFailure(error)
      // Report unusable JSON only for an input that opens a JSON document,
      // because `maybeJson` also admits text starting like a bare JSON value.
      jsonError = startsJsonDocument(prefix) ? error : undefined
    }
  }

  const rejections: FormatRejectionError[] = []
  const detected =
    (json === undefined
      ? undefined
      : detectFormatOf(jsonFormatSpecs, json, rejections, options)) ??
    detectFormatOf(
      binaryFormatSpecs,
      await buffered.bytes(),
      rejections,
      options,
    )
  if (!detected) {
    throw toUndetectedFormatError(rejections, jsonError)
  }
  return detected
}

const logFormat = (
  format: Format,
  evidence: `specified` | `detected` | `fallback`,
  { logger }: AggregationProfileToMdOptions,
): void => {
  logger.info?.(`${evidence} format: ${format}`)
}
