import { ProfilerMdError } from '../error.ts'
import {
  classifyStreamFailures,
  concatUint8Arrays,
  limitStreamSize,
  SizeLimitError,
  startsWith,
  streamChunks,
  streamToUint8Array,
} from '../helpers/bytes.ts'
import {
  decompressLz4Frame,
  decompressLz4FrameStream,
  isLz4Frame,
} from '../helpers/lz4.ts'
import type { AsyncProfileData, ProfileData } from '../options.ts'
import { dataToBytes } from './parse.ts'
import * as runtime from '#compression'

/** The decoders a runtime provides for the codecs this package leaves to it. */
export type CompressionRuntime = {
  /** Throws a {@link SizeLimitError} past `maxSize` bytes. */
  decompressGzip: (bytes: Uint8Array, maxSize: number) => Uint8Array
  decompressGzipStream: (
    stream: ReadableStream<Uint8Array>,
  ) => ReadableStream<Uint8Array>

  /** Throws a {@link SizeLimitError} past `maxSize` bytes. */
  tryDecompressBrotli: (
    bytes: Uint8Array,
    maxSize: number,
  ) => Uint8Array | undefined

  /** Throws where the runtime cannot decode brotli, like a failed decode. */
  decompressBrotliStream: (
    stream: ReadableStream<Uint8Array>,
  ) => ReadableStream<Uint8Array>
}

/**
 * Runs {@link attempt} on {@link data} with its compression stripped.
 *
 * Because a brotli retry reads the data a second time, it runs only for data
 * that can be read twice. A generator or other `Iterable` that is its own
 * iterator can be read only once, so it streams into the attempt as
 * {@link withDecompressedAsync} streams a `ReadableStream`. Any other
 * `Iterable` returns a fresh iterator each time and is buffered like bytes.
 * Use {@link withBufferedDecompressed} where the attempt itself reads the data
 * several times. A string is passed through, because a compressed input
 * arrives as bytes.
 *
 * Throws where the data decompresses to more than {@link maxSize} bytes.
 */
export const withDecompressed = <Result>(
  data: ProfileData,
  attempt: (data: ProfileData) => Result,
  maxSize: number = Number.POSITIVE_INFINITY,
): Result => {
  if (!isOneShot(data)) {
    return withBufferedDecompressed(data, attempt, maxSize)
  }

  try {
    const { head, chunks } = peekIterator(data, MAGIC_LENGTH)
    const rest = (function* (): Iterable<Uint8Array> {
      yield* chunks
      yield* data
    })()
    return isGzip(head) || isLz4Frame(head)
      ? withBufferedDecompressed(rest, attempt, maxSize)
      : attempt(rest)
  } finally {
    // Closes the iterator wherever the attempt stopped reading it, so a
    // generator's `finally` block runs.
    data.return?.()
  }
}

/** Whether {@link data} is its own iterator, so it can be read only once. */
const isOneShot = (
  data: ProfileData,
): data is Iterable<Uint8Array> & Iterator<Uint8Array, unknown> =>
  typeof data !== `string` &&
  !ArrayBuffer.isView(data) &&
  !Array.isArray(data) &&
  (data[Symbol.iterator]() as object) === data

/**
 * The {@link withDecompressed} version for an attempt that reads the data
 * several times, buffering an `Iterable` so every read returns the same bytes.
 */
export const withBufferedDecompressed = <Result>(
  data: ProfileData,
  attempt: (data: string | Uint8Array) => Result,
  maxSize: number = Number.POSITIVE_INFINITY,
): Result =>
  attemptBuffered(bufferDecompressed(data, maxSize), attempt, maxSize)

/**
 * Strips the compression {@link data}'s magic bytes identify, and buffers the
 * rest so that several calls of {@link attemptBuffered} can read it.
 */
export const bufferDecompressed = (
  data: ProfileData,
  maxSize: number,
): Decompressed<string | Uint8Array> =>
  typeof data === `string`
    ? { data, compressed: false }
    : decompressIdentified(dataToBytes(data), maxSize)

/** Runs {@link attempt}, retrying it on the data decoded as brotli. */
export const attemptBuffered = <Result>(
  { data, compressed }: Decompressed<string | Uint8Array>,
  attempt: (data: string | Uint8Array) => Result,
  maxSize: number,
): Result => {
  try {
    return attempt(data)
  } catch (error: unknown) {
    if (compressed || typeof data === `string`) {
      throw error
    }
    return retryAsBrotli(data, error, attempt, maxSize)
  }
}

/**
 * The async version of {@link withDecompressed}, streaming the data through
 * the decoder.
 *
 * A brotli retry re-reads the data, so it runs only for an uncompressed
 * `Blob`. Use {@link bufferDecompressedAsync} where the attempt itself reads
 * the data several times.
 */
export const withDecompressedAsync = async <Result>(
  data: AsyncProfileData,
  attempt: (data: AsyncProfileData) => Promise<Result>,
  maxSize: number = Number.POSITIVE_INFINITY,
): Promise<Result> => {
  const { data: decompressed, compressed } = await decompressIdentifiedAsync(
    data,
    maxSize,
  )
  try {
    return await attempt(decompressed)
  } catch (error: unknown) {
    if (compressed || !(decompressed instanceof Blob)) {
      await cancelUnread(decompressed)
      throw error
    }
    return await retryAsBrotliAsync(decompressed, error, attempt, maxSize)
  }
}

/**
 * The async version of {@link bufferDecompressed}. A `Blob` is left unread,
 * because it can be read several times.
 */
export const bufferDecompressedAsync = async (
  data: AsyncProfileData,
  maxSize: number,
): Promise<Decompressed<Blob | Uint8Array>> => {
  const { data: decompressed, compressed } = await decompressIdentifiedAsync(
    data,
    maxSize,
  )
  return {
    data:
      decompressed instanceof Blob
        ? decompressed
        : await streamToUint8Array(decompressed),
    compressed,
  }
}

/** The async version of {@link attemptBuffered}. */
export const attemptBufferedAsync = async <Result>(
  { data, compressed }: Decompressed<Blob | Uint8Array>,
  attempt: (data: Blob | Uint8Array) => Promise<Result>,
  maxSize: number,
): Promise<Result> => {
  try {
    return await attempt(data)
  } catch (error: unknown) {
    if (compressed) {
      throw error
    }
    return await retryAsBrotliAsync(data, error, attempt, maxSize)
  }
}

/**
 * Cancels a stream an attempt left unread, releasing the decoder behind it. A
 * stream the attempt is still reading is locked, and its reader cancels it.
 */
const cancelUnread = async (data: AsyncProfileData): Promise<void> => {
  if (data instanceof Blob || data.locked) {
    return
  }
  await data.cancel()
}

/**
 * The result of stripping the compression the magic bytes identified.
 *
 * `compressed` states whether a codec was stripped, so an attempt that fails
 * on data known to be gzip or LZ4 skips the brotli retry.
 */
export type Decompressed<Data> = { data: Data; compressed: boolean }

export const decompressIdentified = (
  bytes: Uint8Array,
  maxSize: number = Number.POSITIVE_INFINITY,
): Decompressed<Uint8Array> => {
  if (isGzip(bytes)) {
    return { data: decompressGzip(bytes, maxSize), compressed: true }
  }
  return isLz4Frame(bytes)
    ? { data: decompressLz4(bytes, maxSize), compressed: true }
    : { data: bytes, compressed: false }
}

/**
 * The async version of {@link decompressIdentified}.
 *
 * A compressed input streams through its decoder, so the decompressed bytes
 * are never held whole. The decoder reports a truncation only when the stream
 * is read to its end, so an attempt that stops reading early misses one past
 * the bytes it read. The stream returned for an uncompressed input begins with
 * the bytes read to identify it.
 */
const decompressIdentifiedAsync = async (
  data: AsyncProfileData,
  maxSize: number,
): Promise<Decompressed<AsyncProfileData>> => {
  if (data instanceof Blob) {
    const head = new Uint8Array(await data.slice(0, MAGIC_LENGTH).arrayBuffer())
    if (isGzip(head)) {
      return {
        data: decompressGzipStream(data.stream(), maxSize),
        compressed: true,
      }
    }
    return isLz4Frame(head)
      ? { data: decompressLz4Stream(data.stream(), maxSize), compressed: true }
      : { data, compressed: false }
  }

  const { head, chunks } = await peekStream(data, MAGIC_LENGTH)
  const stream = prependChunks(chunks, data)
  if (isGzip(head)) {
    return { data: decompressGzipStream(stream, maxSize), compressed: true }
  }
  return isLz4Frame(head)
    ? { data: decompressLz4Stream(stream, maxSize), compressed: true }
    : { data: stream, compressed: false }
}

/**
 * Decodes gzip, reporting a decoder failure as the input's. A runtime that
 * cannot decode gzip synchronously reports that itself.
 */
const decompressGzip = (bytes: Uint8Array, maxSize: number): Uint8Array => {
  try {
    return runtime.decompressGzip(bytes, maxSize)
  } catch (error: unknown) {
    throw error instanceof ProfilerMdError
      ? error
      : decompressionError(`gzip`, error, maxSize)
  }
}

const decompressGzipStream = (
  stream: ReadableStream<Uint8Array>,
  maxSize: number,
): ReadableStream<Uint8Array> =>
  classifyStreamFailures(
    limitStreamSize(runtime.decompressGzipStream(stream), maxSize),
    error => decompressionError(`gzip`, error, maxSize),
  )

const decompressLz4 = (bytes: Uint8Array, maxSize: number): Uint8Array => {
  try {
    return decompressLz4Frame(bytes, maxSize)
  } catch (error: unknown) {
    throw decompressionError(`LZ4`, error, maxSize)
  }
}

const decompressLz4Stream = (
  stream: ReadableStream<Uint8Array>,
  maxSize: number,
): ReadableStream<Uint8Array> =>
  classifyStreamFailures(decompressLz4FrameStream(stream, maxSize), error =>
    decompressionError(`LZ4`, error, maxSize),
  )

const decompressionError = (
  codec: string,
  error: unknown,
  maxSize: number,
): ProfilerMdError =>
  error instanceof SizeLimitError
    ? sizeLimitError(maxSize)
    : new ProfilerMdError(`cannot decompress the ${codec} input`, {
        cause: error,
      })

const sizeLimitError = (maxSize: number): ProfilerMdError =>
  new ProfilerMdError(
    `the decompressed input must be at most maxDecompressedSize bytes, got: more than ${maxSize} bytes`,
  )

/**
 * Retries {@link attempt} on the bytes decoded as brotli, once it has failed
 * on them as they are. Brotli has no magic bytes to identify it by, and a
 * decoder accepts some bytes that are not brotli.
 */
const retryAsBrotli = <Result>(
  bytes: Uint8Array,
  failure: unknown,
  attempt: (bytes: Uint8Array) => Result,
  maxSize: number,
): Result => {
  const brotli = tryDecompressBrotli(bytes, maxSize)
  if (brotli === undefined) {
    throw failure
  }
  try {
    return attempt(brotli)
  } catch {
    throw failure
  }
}

const retryAsBrotliAsync = async <Result>(
  data: Blob | Uint8Array,
  failure: unknown,
  attempt: (data: Blob) => Promise<Result>,
  maxSize: number,
): Promise<Result> => {
  const brotli = await tryDecompressBrotliAsync(data, maxSize)
  if (brotli === undefined) {
    throw failure
  }
  try {
    return await attempt(brotli)
  } catch {
    throw failure
  }
}

/**
 * Decodes {@link bytes} as brotli, or returns `undefined` when they are not a
 * brotli stream or the runtime cannot decode one.
 *
 * A decoder accepts some bytes that are not brotli: an uncompressed profile can
 * decode to nothing, because its first byte reads as an empty stream. An empty
 * result therefore counts as not brotli.
 */
export const tryDecompressBrotli = (
  bytes: Uint8Array,
  maxSize: number = Number.POSITIVE_INFINITY,
): Uint8Array | undefined => {
  let decompressed: Uint8Array | undefined
  try {
    decompressed = runtime.tryDecompressBrotli(bytes, maxSize)
  } catch (error: unknown) {
    throw error instanceof SizeLimitError ? sizeLimitError(maxSize) : error
  }
  return decompressed?.length ? decompressed : undefined
}

/**
 * The async version of {@link tryDecompressBrotli}. A failure anywhere in the
 * stream, except passing {@link maxSize}, means the bytes are not brotli.
 */
const tryDecompressBrotliAsync = async (
  data: Blob | Uint8Array,
  maxSize: number,
): Promise<Blob | undefined> => {
  const blob = data instanceof Blob ? data : new Blob([data])
  let decompressed
  try {
    decompressed = await collectBlob(
      limitStreamSize(runtime.decompressBrotliStream(blob.stream()), maxSize),
    )
  } catch (error: unknown) {
    if (error instanceof SizeLimitError) {
      throw sizeLimitError(maxSize)
    }
    return undefined
  }
  return decompressed.size > 0 ? decompressed : undefined
}

/** {@link filename} without the extension of a codec this package strips. */
export const stripCompressionExtension = (filename: string): string =>
  filename.replace(/\.(?:br|gz|lz4)$/iu, ``)

const isGzip = (bytes: Uint8Array): boolean => startsWith(bytes, GZIP_MAGIC)

const GZIP_MAGIC = Uint8Array.from([0x1f, 0x8b])

/** LZ4's magic, the longest of any codec's. */
const MAGIC_LENGTH = 4

/**
 * The sync version of {@link peekStream}, reading chunks from {@link iterator}
 * until they hold {@link length} bytes or the iterator ends.
 */
const peekIterator = (
  iterator: Iterator<Uint8Array, unknown>,
  length: number,
): { head: Uint8Array; chunks: Uint8Array[] } => {
  const chunks: Uint8Array[] = []
  let read = 0
  while (read < length) {
    const { done, value } = iterator.next()
    if (done) {
      break
    }
    chunks.push(value)
    read += value.length
  }
  return { head: headOf(chunks, length), chunks }
}

/**
 * Reads chunks from {@link stream} until they hold {@link length} bytes or the
 * stream ends. The reader is released, so the stream's remaining chunks can
 * still be read.
 */
const peekStream = async (
  stream: ReadableStream<Uint8Array>,
  length: number,
): Promise<{ head: Uint8Array; chunks: Uint8Array[] }> => {
  const chunks: Uint8Array[] = []
  let read = 0
  for await (const chunk of streamChunks(stream)) {
    chunks.push(chunk)
    read += chunk.length
    if (read >= length) {
      break
    }
  }
  return { head: headOf(chunks, length), chunks }
}

const headOf = (chunks: Uint8Array[], length: number): Uint8Array =>
  chunks.length === 1
    ? chunks[0]!.subarray(0, length)
    : concatUint8Arrays(
        chunks.map(chunk => chunk.subarray(0, length)),
      ).subarray(0, length)

const prependChunks = (
  chunks: Uint8Array[],
  stream: ReadableStream<Uint8Array>,
): ReadableStream<Uint8Array> => {
  const reader = stream.getReader()
  let index = 0
  return new ReadableStream<Uint8Array>({
    pull: async controller => {
      if (index < chunks.length) {
        controller.enqueue(chunks[index++]!)
        return
      }
      const { done, value } = await reader.read()
      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
    cancel: reason => reader.cancel(reason),
  })
}

const collectBlob = (stream: ReadableStream<Uint8Array>): Promise<Blob> =>
  new Response(stream).blob()
