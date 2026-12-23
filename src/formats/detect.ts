import { reasonOf } from '../error.ts'
import { formatConjunction } from '../helpers/format.ts'
import {
  JSON_PREFIX_LENGTH,
  maybeJson,
  startsJsonDocument,
} from '../helpers/json.ts'
import type {
  AggregationProfileToMdOptions,
  AsyncProfileData,
  ProfileData,
} from '../options.ts'
import {
  bufferDecompressed,
  bufferDecompressedAsync,
  stripCompressionExtension,
} from './compression.ts'
import {
  FormatDetectError,
  FormatParseError,
  FormatRejectionError,
  toFormatRejectionError,
} from './error.ts'
import {
  dataToBytes,
  matchesBytes,
  parseAsFormat,
  parseBytes,
  parseDecoded,
  parseJsonDocument,
  parseJsonDocumentAsync,
  readsBytes,
  rethrowInputReadFailure,
} from './parse.ts'
import type { ParseResult } from './parse.ts'
import { endsBeforeReason } from './record-tally.ts'
import { formats, formatSpecs } from './registry.ts'
import type { Format, RegisteredFormatSpec } from './registry.ts'
import type { DecodedInput, FormatSpec } from './spec.ts'

/** A parsed input, and the format it was specified for or detected as. */
export type ParsedAsFormat = ParseResult & {
  format: Format

  /** Why no format accepted the content, when the format is the fallback format. */
  detectError?: unknown
}

/**
 * Parses the input as the format its content identifies, or as the one its name
 * states when no format accepts the content. The content comes first because a
 * file can be misnamed.
 */
export const detectInput = (
  data: ProfileData,
  name: string | undefined,
  options: AggregationProfileToMdOptions,
): ParsedAsFormat =>
  detectBuffered(
    bufferDecompressed(data, options.maxDecompressedSize),
    name,
    options,
  )

export const detectInputAsync = async (
  data: AsyncProfileData,
  name: string | undefined,
  options: AggregationProfileToMdOptions,
): Promise<ParsedAsFormat> => {
  const buffered = await bufferDecompressedAsync(
    data,
    options.maxDecompressedSize,
  )
  if (!(buffered instanceof Blob)) {
    return detectBuffered(buffered, name, options)
  }
  try {
    return await detectBlobFormat(buffered, options)
  } catch (error: unknown) {
    const formatSpec = fallbackFormatSpecOf(name, buffered.size, error)
    return parseAsFallback(formatSpec, await buffered.bytes(), error, options)
  }
}

const detectBuffered = (
  buffered: string | Uint8Array,
  name: string | undefined,
  options: AggregationProfileToMdOptions,
): ParsedAsFormat => {
  try {
    return detectFormat(buffered, options)
  } catch (error: unknown) {
    const formatSpec = fallbackFormatSpecOf(name, buffered.length, error)
    return parseAsFallback(formatSpec, buffered, error, options)
  }
}

const detectFormat = (
  buffered: string | Uint8Array,
  options: AggregationProfileToMdOptions,
): ParsedAsFormat => {
  let json: DecodedInput<unknown> | undefined
  let jsonError: unknown
  if (maybeJson(buffered)) {
    try {
      json = parseJsonDocument(buffered)
    } catch (error: unknown) {
      jsonError = error
    }
  }

  const rejections: FormatRejectionError[] = []
  return (
    detectJsonFormat(json, rejections, options) ??
    detectBytesFormat(
      dataToBytes(buffered),
      rejections,
      unusableJsonError(buffered, json, jsonError),
      options,
    )
  )
}

/** Like {@link detectFormat}, without holding the blob's bytes beside its JSON. */
const detectBlobFormat = async (
  blob: Blob,
  options: AggregationProfileToMdOptions,
): Promise<ParsedAsFormat> => {
  let json: DecodedInput<unknown> | undefined
  let jsonError: unknown
  const prefix = await blob.slice(0, JSON_PREFIX_LENGTH).bytes()
  if (maybeJson(prefix)) {
    try {
      json = await parseJsonDocumentAsync(blob)
    } catch (error: unknown) {
      rethrowInputReadFailure(error)
      jsonError = error
    }
  }

  const rejections: FormatRejectionError[] = []
  return (
    detectJsonFormat(json, rejections, options) ??
    detectBytesFormat(
      await blob.bytes(),
      rejections,
      unusableJsonError(prefix, json, jsonError),
      options,
    )
  )
}

/**
 * Detects and parses a decoded JSON document with the first JSON format that
 * accepts it, recording a rejection for each that matches it but fails to
 * parse it.
 */
const detectJsonFormat = (
  json: DecodedInput<unknown> | undefined,
  rejections: FormatRejectionError[],
  options: AggregationProfileToMdOptions,
): ParsedAsFormat | undefined =>
  json &&
  detectFormatOf(
    jsonFormatSpecs,
    {
      matches: formatSpec => formatSpec.matches(json.value),
      parse: formatSpec => parseDecoded(formatSpec, json),
    },
    rejections,
    options,
  )

/**
 * Like {@link detectJsonFormat}, for bytes in a binary format or in a JSON
 * format's binary encoding, and throws when no format accepts them.
 */
const detectBytesFormat = (
  bytes: Uint8Array,
  rejections: FormatRejectionError[],
  jsonError: unknown,
  options: AggregationProfileToMdOptions,
): ParsedAsFormat => {
  const detected = detectFormatOf(
    bytesFormatSpecs,
    {
      matches: formatSpec => matchesBytes(formatSpec, bytes),
      parse: formatSpec => parseBytes(formatSpec, bytes),
    },
    rejections,
    options,
  )
  if (!detected) {
    throw toUndetectedFormatError(rejections, jsonError)
  }
  return detected
}

const detectFormatOf = <Spec extends FormatSpec & { id: Format }>(
  formatSpecs: readonly Spec[],
  {
    matches,
    parse,
  }: {
    matches: (formatSpec: Spec) => boolean
    parse: (formatSpec: Spec) => ParseResult
  },
  rejections: FormatRejectionError[],
  { logger }: AggregationProfileToMdOptions,
): ParsedAsFormat | undefined => {
  for (const formatSpec of formatSpecs) {
    if (!matches(formatSpec)) {
      continue
    }
    try {
      const parsed = { ...parse(formatSpec), format: formatSpec.id }
      logger.info?.(`detected format: ${formatSpec.id}`)
      return parsed
    } catch (error: unknown) {
      logger.debug?.(
        `${formatSpec.id} recognized the input but rejected it: ${reasonOf(error)}`,
      )
      rejections.push(toFormatRejectionError(formatSpec, error))
    }
  }
  return undefined
}

const jsonFormatSpecs = formatSpecs.filter(
  formatSpec => formatSpec.type === `json`,
)

const bytesFormatSpecs = formatSpecs.filter(formatSpec =>
  readsBytes(formatSpec),
)

/** Why the input is unusable as JSON, when no format recognized it. */
const unusableJsonError = (
  prefix: string | Uint8Array,
  json: DecodedInput<unknown> | undefined,
  jsonError: unknown,
): unknown => {
  // `maybeJson` also admits an input that starts with only whitespace.
  if (!startsJsonDocument(prefix)) {
    return undefined
  }
  return json?.cutShort === undefined
    ? jsonError
    : new FormatParseError(endsBeforeReason(json.cutShort.endsBefore))
}

/**
 * The spec of the format to parse an input as when detection failed with
 * {@link error}: the one its name states. Throws the error when that format
 * already rejected the input, or the input is empty.
 */
const fallbackFormatSpecOf = (
  name: string | undefined,
  size: number,
  error: unknown,
): RegisteredFormatSpec => {
  // Some parsers accept an empty input as a profile with no records, though a
  // profiler that failed leaves an empty file too.
  if (
    name === undefined ||
    size === 0 ||
    !(error instanceof FormatDetectError)
  ) {
    throw error
  }
  const formatSpec = formatSpecOfFilename(name)
  if (
    !formatSpec ||
    error.rejections.some(({ format }) => format === formatSpec.id)
  ) {
    throw error
  }
  return formatSpec
}

/** Parses the input as the format its name states, after detection failed. */
const parseAsFallback = (
  formatSpec: RegisteredFormatSpec,
  buffered: string | Uint8Array,
  detectError: unknown,
  { logger }: AggregationProfileToMdOptions,
): ParsedAsFormat => {
  try {
    const result = parseAsFormat(formatSpec, buffered)
    logger.info?.(`fallback format: ${formatSpec.id}`)
    return { ...result, format: formatSpec.id, detectError }
  } catch (error: unknown) {
    throw withFallbackRejection(detectError, error)
  }
}

/**
 * The spec of the format whose files are named like {@link name}, a filename
 * or a path.
 */
export const formatSpecOfFilename = (
  name: string,
): RegisteredFormatSpec | undefined => {
  const filename = stripCompressionExtension(
    name.replace(DIRECTORY, ``),
  ).toLowerCase()
  return formatSpecs.find(
    (formatSpec: RegisteredFormatSpec & FormatSpec) =>
      // The leading dot makes a whole filename (e.g. `perf.data`) an extension.
      `.${filename}`.endsWith(`.${formatSpec.extension}`) ||
      formatSpec.filenamePattern?.test(filename),
  )
}

const DIRECTORY = /^.*[/\\]/su

/**
 * Combines the error detection failed with and the rejection of the
 * fallback format. Returns any other error unchanged.
 */
export const withFallbackRejection = (
  detectError: unknown,
  error: unknown,
): unknown => {
  if (
    !(detectError instanceof FormatDetectError) ||
    !(error instanceof FormatRejectionError)
  ) {
    return error
  }

  // Detection failed on invalid JSON, which explains the failure better than a
  // binary format's reason for rejecting JSON.
  const isInvalidJson =
    detectError.rejections.length === 0 && detectError.cause !== undefined
  return isInvalidJson && !jsonFormatSpecs.some(({ id }) => id === error.format)
    ? detectError
    : toUndetectedFormatError([...detectError.rejections, error])
}

/**
 * Reports why auto-detection resolved no format.
 *
 * A single rejection is reported as that format's failure, because the input's
 * content or name states that format. Several rejections name each format, and
 * the error's rejections state each one's reason. No rejection means no format
 * recognized the input.
 */
const toUndetectedFormatError = (
  rejections: readonly FormatRejectionError[],
  jsonError?: unknown,
): FormatDetectError => {
  if (rejections.length > 1) {
    return new FormatDetectError(
      `could not detect the profile format, rejected by ${formatConjunction(
        rejections.map(({ format }) => format),
      )}`,
      rejections,
    )
  }

  const [rejection] = rejections
  if (rejection !== undefined) {
    return new FormatDetectError(rejection.message, rejections, {
      cause: rejection,
    })
  }

  return jsonError === undefined
    ? new FormatDetectError(
        `could not detect the profile format, expected one of: ${formats.join(`, `)}`,
        [],
      )
    : new FormatDetectError(
        `could not detect the profile format, the input reads as JSON but is invalid JSON`,
        [],
        { cause: jsonError },
      )
}
