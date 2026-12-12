import { JumboJSON } from 'jumbo-json'
import type { PartialResult } from 'jumbo-json'
import {
  classifyStreamFailures,
  concatUint8Arrays,
  streamToUint8Array,
} from '../helpers/bytes.ts'
import type { ParsedInput } from '../modalities/registry.ts'
import type { AsyncProfileData, ProfileData } from '../options.ts'
import { FormatParseError, toFormatRejectionError } from './error.ts'
import { RecordTallyCounts } from './record-tally.ts'
import type {
  BinaryFormatSpec,
  FormatSpec,
  Parse,
  RecordTally,
} from './spec.ts'

export type ParseResult = {
  parsed: ParsedInput[]
  recordTally: RecordTallyCounts
}

/**
 * Parses the input as the format the caller specified, reporting a failure as
 * that format's rejection, so the caller receives the reason and the format
 * that rejected the input.
 *
 * A failure to read the input is the input's own error, and escapes unwrapped.
 */
export const parseAsFormat = (
  formatSpec: FormatSpec,
  data: ProfileData,
): ParseResult => {
  if (formatSpec.type === `binary`) {
    const bytes = dataToBytes(data)
    try {
      return parseDecoded(formatSpec, { value: bytes })
    } catch (error: unknown) {
      throw toFormatRejectionError(formatSpec, error)
    }
  }

  try {
    return parseDecoded(formatSpec, parseJsonDocument(data))
  } catch (error: unknown) {
    rethrowInputReadFailure(error)
    throw toFormatRejectionError(formatSpec, error)
  }
}

export const parseAsFormatAsync = async (
  formatSpec: FormatSpec,
  data: AsyncProfileData,
): Promise<ParseResult> => {
  try {
    return formatSpec.type === `json`
      ? parseDecoded(formatSpec, await parseJsonDocumentAsync(data))
      : await runParseAsync(formatSpec, recordTally =>
          parseBinaryStream(
            formatSpec,
            guardStreamReads(dataToStream(data)),
            recordTally,
          ),
        )
  } catch (error: unknown) {
    rethrowInputReadFailure(error)
    throw toFormatRejectionError(formatSpec, error)
  }
}

export const parseBinaryStream = async (
  formatSpec: BinaryFormatSpec,
  stream: ReadableStream<Uint8Array>,
  recordTally: RecordTally,
): Promise<ParsedInput[]> =>
  formatSpec.parseAsync
    ? formatSpec.parseAsync(stream, recordTally)
    : formatSpec.parse(await streamToUint8Array(stream), recordTally)

export type DecodedInput<Input> = {
  value: Input

  /**
   * What the input ends before, where decoding it found that it is cut short.
   * {@link DecodedInput.value} is then the part that decoded.
   */
  endsBefore?: string
}

export const parseDecoded = <Input>(
  formatSpec: FormatSpec & Parse<Input>,
  { value, endsBefore }: DecodedInput<Input>,
): ParseResult => {
  const recordTally = new RecordTallyCounts(formatSpec, endsBefore)
  try {
    return { parsed: formatSpec.parse(value, recordTally), recordTally }
  } catch (error: unknown) {
    throw recordTally.explainFailure(error)
  }
}

export const runParseAsync = async (
  formatSpec: FormatSpec,
  parse: (recordTally: RecordTally) => Promise<ParsedInput[]>,
): Promise<ParseResult> => {
  const recordTally = new RecordTallyCounts(formatSpec)
  return { parsed: await parse(recordTally), recordTally }
}

/**
 * Decodes JSON text that is complete, wrapping a decoding failure in a
 * {@link FormatParseError}.
 */
export const parseJson = (json: string): unknown => {
  try {
    return JumboJSON.parse(json)
  } catch (error: unknown) {
    throw toInvalidJsonError(error)
  }
}

/**
 * Decodes an input that is one JSON document, wrapping a decoding failure in a
 * {@link FormatParseError}. A document cut short decodes to the part before its
 * end, and one cut before its first value is rejected.
 *
 * A JSON format's parser cannot check anything before decoding succeeds, so a
 * decoding failure is the input's, however the decoder reports it. A failure to
 * read the data propagates as an {@link InputReadError} instead.
 */
export const parseJsonDocument = (
  data: string | Uint8Array | Iterable<Uint8Array>,
): DecodedInput<unknown> => {
  // Reading these cannot fail, and wrapping an array would hide the size
  // jumbo-json reads to parse it natively.
  const isBuffered =
    typeof data === `string` || ArrayBuffer.isView(data) || Array.isArray(data)
  try {
    return toDecodedJson(
      JumboJSON.parsePartial(isBuffered ? data : guardIterableReads(data)),
    )
  } catch (error: unknown) {
    throw toInvalidJsonError(error)
  }
}

export const parseJsonDocumentAsync = async (
  data: Blob | ReadableStream<Uint8Array>,
): Promise<DecodedInput<unknown>> => {
  try {
    return toDecodedJson(
      await JumboJSON.parsePartialAsync(guardStreamReads(dataToStream(data)), {
        sizeHint: data instanceof Blob ? data.size : undefined,
      }),
    )
  } catch (error: unknown) {
    throw toInvalidJsonError(error)
  }
}

const toDecodedJson = ({
  complete,
  value,
}: PartialResult<unknown>): DecodedInput<unknown> => {
  if (complete) {
    return { value }
  }
  if (value === undefined) {
    throw new FormatParseError(`the input ends before its JSON document starts`)
  }
  return { value, endsBefore: `the end of its JSON document` }
}

function* guardIterableReads(
  iterable: Iterable<Uint8Array>,
): Iterable<Uint8Array> {
  try {
    yield* iterable
  } catch (error: unknown) {
    throw new InputReadError(error)
  }
}

const guardStreamReads = (
  stream: ReadableStream<Uint8Array>,
): ReadableStream<Uint8Array> =>
  classifyStreamFailures(stream, error => new InputReadError(error))

/** Rethrows the error the caller's data threw, when the error stands in for one. */
export const rethrowInputReadFailure = (error: unknown): void => {
  if (error instanceof InputReadError) {
    throw error.cause
  }
}

const toInvalidJsonError = (error: unknown): unknown =>
  error instanceof InputReadError || error instanceof FormatParseError
    ? error
    : new FormatParseError(`invalid JSON`, { cause: error })

/**
 * Thrown in place of an error the caller's data threw while a parser read it,
 * so a failure to read the data is told apart from a failure to parse it.
 */
class InputReadError extends Error {
  public constructor(cause: unknown) {
    super(`failed to read the input`, { cause })
    this.name = `InputReadError`
  }
}

const dataToStream = (data: AsyncProfileData): ReadableStream<Uint8Array> =>
  data instanceof Blob ? data.stream() : data

let textEncoder: InstanceType<typeof TextEncoder> | undefined

export const dataToBytes = (data: ProfileData): Uint8Array => {
  if (typeof data === `string`) {
    return (textEncoder ??= new TextEncoder()).encode(data)
  }
  return ArrayBuffer.isView(data) ? data : concatUint8Arrays(data)
}
