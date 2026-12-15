import { JumboJSON } from 'jumbo-json'
import type { PartialResult } from 'jumbo-json'
import {
  classifyStreamFailures,
  concatUint8Arrays,
  startsWith,
  streamToUint8Array,
} from '../helpers/bytes.ts'
import { isRecord } from '../helpers/decode.ts'
import type { ParsedInput } from '../modalities/registry.ts'
import type { AsyncProfileData, ProfileData } from '../options.ts'
import { FormatParseError, toFormatRejectionError } from './error.ts'
import { RecordTallyCounts } from './record-tally.ts'
import { anyIndex } from './spec.ts'
import type {
  BinaryFormatSpec,
  DecodedInput,
  FormatSpec,
  JsonFormatSpec,
  Parse,
  RecordPath,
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
  if (readsBytes(formatSpec)) {
    const bytes = dataToBytes(data)
    try {
      return parseBytes(formatSpec, bytes)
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
    if (formatSpec.type === `json`) {
      return readsBytes(formatSpec)
        ? parseBytes(
            formatSpec,
            await streamToUint8Array(guardStreamReads(dataToStream(data))),
          )
        : parseDecoded(formatSpec, await parseJsonDocumentAsync(data))
    }
    return await runParseAsync(formatSpec, recordTally =>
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

/**
 * A format whose parse can start from bytes that are not JSON text: a binary
 * format, or a JSON format whose document has a binary encoding too.
 */
export type BytesFormatSpec =
  | BinaryFormatSpec
  | (JsonFormatSpec & Required<Pick<JsonFormatSpec, `binaryEncoding`>>)

export const readsBytes = (
  formatSpec: FormatSpec,
): formatSpec is BytesFormatSpec =>
  formatSpec.type === `binary` || formatSpec.binaryEncoding !== undefined

/** Whether the bytes are in the format's binary form. */
export const matchesBytes = (
  formatSpec: BytesFormatSpec,
  bytes: Uint8Array,
): boolean =>
  formatSpec.type === `binary`
    ? formatSpec.matches(bytes)
    : formatSpec.binaryEncoding.matches(bytes)

/**
 * Parses the bytes as the format. The bytes of a JSON format are JSON text
 * where they don't start with its binary encoding's signature.
 */
export const parseBytes = (
  formatSpec: BytesFormatSpec,
  bytes: Uint8Array,
): ParseResult => {
  if (formatSpec.type === `binary`) {
    return parseDecoded(formatSpec, { value: bytes })
  }
  const { binaryEncoding } = formatSpec
  return parseDecoded(
    formatSpec,
    startsWith(bytes, binaryEncoding.signature)
      ? binaryEncoding.decode(bytes)
      : parseJsonDocument(bytes),
  )
}

export const parseBinaryStream = async (
  formatSpec: BinaryFormatSpec,
  stream: ReadableStream<Uint8Array>,
  recordTally: RecordTally,
): Promise<ParsedInput[]> =>
  formatSpec.parseAsync
    ? formatSpec.parseAsync(stream, recordTally)
    : formatSpec.parse(await streamToUint8Array(stream), recordTally)

/**
 * Parses a decoded input as the format, without the record it was cut short
 * inside. Restores that record when the format rejects the input, because
 * detection passes the same value to the next format.
 */
export const parseDecoded = <Input>(
  formatSpec: FormatSpec & Parse<Input>,
  { value, cutShort }: DecodedInput<Input>,
): ParseResult => {
  const recordTally = new RecordTallyCounts(formatSpec, cutShort?.endsBefore)
  const restoreCutRecord =
    cutShort && formatSpec.type === `json`
      ? dropCutRecord(value, cutShort.openPath, formatSpec.recordPaths)
      : undefined
  try {
    return { parsed: formatSpec.parse(value, recordTally), recordTally }
  } catch (error: unknown) {
    restoreCutRecord?.()
    throw recordTally.explainFailure(error)
  }
}

const dropCutRecord = (
  value: unknown,
  openPath: readonly (string | number)[],
  recordPaths: readonly RecordPath[],
): (() => void) | undefined => {
  const recordPath = deepestRecordPathOn(openPath, recordPaths)
  if (!recordPath) {
    return undefined
  }

  let records: unknown = value
  for (const key of openPath.slice(0, recordPath.length - 1)) {
    if (!isRecord(records)) {
      return undefined
    }
    records = records[key]
  }
  if (!Array.isArray(records)) {
    return undefined
  }
  const array: unknown[] = records
  // The cut leaves the record it is inside last in its array
  const record = array.pop()
  return () => array.push(record)
}

const deepestRecordPathOn = (
  openPath: readonly (string | number)[],
  recordPaths: readonly RecordPath[],
): RecordPath | undefined =>
  recordPaths
    .filter(recordPath => isOnRecordPath(openPath, recordPath))
    .reduce<RecordPath | undefined>(
      (deepest, recordPath) =>
        deepest && deepest.length >= recordPath.length ? deepest : recordPath,
      undefined,
    )

const isOnRecordPath = (
  openPath: readonly (string | number)[],
  recordPath: RecordPath,
): boolean =>
  recordPath.length <= openPath.length &&
  recordPath.every((step, index) =>
    step === anyIndex
      ? typeof openPath[index] === `number`
      : step === openPath[index],
  )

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

const toDecodedJson = (
  result: PartialResult<unknown>,
): DecodedInput<unknown> => {
  if (result.complete) {
    return { value: result.value }
  }
  const { value, path } = result
  if (value === undefined) {
    throw new FormatParseError(`the input ends before its JSON document starts`)
  }
  return {
    value,
    cutShort: { endsBefore: `the end of its JSON document`, openPath: path },
  }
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
