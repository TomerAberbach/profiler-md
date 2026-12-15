import { reasonOf } from '../error.ts'
import { formatConjunction } from '../helpers/format.ts'
import type { AggregationProfileToMdOptions } from '../options.ts'
import { stripCompressionExtension } from './compression.ts'
import {
  FormatDetectError,
  FormatRejectionError,
  toFormatRejectionError,
} from './error.ts'
import { matchesBytes, parseBytes, parseDecoded, readsBytes } from './parse.ts'
import type { ParseResult } from './parse.ts'
import { formats, formatSpecs } from './registry.ts'
import type { Format, RegisteredFormatSpec } from './registry.ts'
import type { DecodedInput, FormatSpec } from './spec.ts'

export type DetectedInput = ParseResult & {
  format: Format

  /** Why no format accepted the content, when the format is the fallback format. */
  detectError?: unknown
}

/**
 * Detects and parses a decoded JSON document with the first JSON format that
 * accepts it, recording a rejection for each that matches it but fails to
 * parse it.
 */
export const detectJsonFormat = (
  json: DecodedInput<unknown>,
  rejections: FormatRejectionError[],
  options: AggregationProfileToMdOptions,
): DetectedInput | undefined =>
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
 * format's binary encoding.
 */
export const detectBytesFormat = (
  bytes: Uint8Array,
  rejections: FormatRejectionError[],
  options: AggregationProfileToMdOptions,
): DetectedInput | undefined =>
  detectFormatOf(
    bytesFormatSpecs,
    {
      matches: formatSpec => matchesBytes(formatSpec, bytes),
      parse: formatSpec => parseBytes(formatSpec, bytes),
    },
    rejections,
    options,
  )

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
): DetectedInput | undefined => {
  for (const formatSpec of formatSpecs) {
    if (!matches(formatSpec)) {
      continue
    }
    try {
      return { ...parse(formatSpec), format: formatSpec.id }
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

/**
 * The spec of the format to parse an input as when detection failed with
 * {@link error}: the one its name states, unless that format already rejected
 * it or the input is empty.
 */
export const fallbackFormatSpecOf = (
  name: string | undefined,
  size: number,
  error: unknown,
): RegisteredFormatSpec | undefined => {
  // Some parsers accept an empty input as a profile with no records, though a
  // profiler that failed leaves an empty file too.
  if (
    name === undefined ||
    size === 0 ||
    !(error instanceof FormatDetectError)
  ) {
    return undefined
  }
  const formatSpec = formatSpecOfFilename(name)
  return error.rejections.some(({ format }) => format === formatSpec?.id)
    ? undefined
    : formatSpec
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
export const toUndetectedFormatError = (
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
