import { reasonOf } from '../error.ts'
import { formatConjunction } from '../helpers/format.ts'
import type { AggregationProfileToMdOptions } from '../options.ts'
import { FormatDetectError, toFormatRejectionError } from './error.ts'
import type { FormatRejectionError } from './error.ts'
import { runParse } from './parse.ts'
import type { ParseResult } from './parse.ts'
import { formats, formatSpecs } from './registry.ts'
import type { Format } from './registry.ts'
import type { Detect, FormatSpec, Parse } from './spec.ts'

/** An input a format recognized and parsed during auto-detection. */
export type DetectedInput = ParseResult & { format: Format }

/**
 * Detects and parses {@link input} with the first of {@link formatSpecs} that
 * accepts it, recording a rejection for each that matches it but fails to
 * parse it.
 */
export const detectFormatOf = <Input>(
  formatSpecs: readonly (Detect<Input> &
    Parse<Input> &
    FormatSpec & { id: Format })[],
  input: Input,
  rejections: FormatRejectionError[],
  { logger }: AggregationProfileToMdOptions,
): DetectedInput | undefined => {
  for (const formatSpec of formatSpecs) {
    if (!formatSpec.matches(input)) {
      continue
    }
    try {
      const result = runParse(formatSpec, recordTally =>
        formatSpec.parse(input, recordTally),
      )
      return { ...result, format: formatSpec.id }
    } catch (error: unknown) {
      logger.debug?.(
        `${formatSpec.id} recognized the input but rejected it: ${reasonOf(error)}`,
      )
      rejections.push(toFormatRejectionError(formatSpec, error))
    }
  }
  return undefined
}

export const jsonFormatSpecs = formatSpecs.filter(
  formatSpec => formatSpec.type === `json`,
)

export const binaryFormatSpecs = formatSpecs.filter(
  formatSpec => formatSpec.type === `binary`,
)

/**
 * Reports why auto-detection resolved no format.
 *
 * A single rejection is reported as that format's failure, because the input
 * is that format and failed to parse. Several rejections name each format, and
 * the error's rejections state each one's reason. No rejection means no format
 * recognized the input.
 */
export const toUndetectedFormatError = (
  rejections: readonly FormatRejectionError[],
  jsonError: unknown,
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
