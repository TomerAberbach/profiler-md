import { ProfilerMdError } from '../error.ts'
import {
  classifyStreamFailures,
  concatUint8Arrays,
  limitStreamSize,
  SizeLimitError,
  startsWith,
  streamChunks,
  streamOf,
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

  /**
   * Returns `undefined` unless the bytes are one whole brotli stream. Throws a
   * {@link SizeLimitError} past `maxSize` bytes.
   */
  tryDecompressBrotli: (
    bytes: Uint8Array,
    maxSize: number,
  ) => Uint8Array | undefined

  /**
   * Fails unless the stream's `size` bytes are one whole brotli stream. Throws
   * where the runtime cannot decode brotli.
   */
  decompressBrotliStream: (
    stream: ReadableStream<Uint8Array>,
    size: number,
  ) => ReadableStream<Uint8Array>
}

/**
 * Runs {@link attempt} on {@link data} with its compression stripped.
 *
 * A generator or other `Iterable` that is its own iterator can be read only
 * once, so an uncompressed one streams into the attempt, as
 * {@link withDecompressedAsync} streams a `ReadableStream`. Brotli has no magic
 * bytes to identify it by, so the attempt receives a one-shot iterable of
 * brotli as it is. Any other data is buffered.
 *
 * Throws where the data decompresses to more than {@link maxSize} bytes.
 */
export const withDecompressed = <Result>(
  data: ProfileData,
  attempt: (data: ProfileData) => Result,
  maxSize: number = Number.POSITIVE_INFINITY,
): Result => {
  if (!isOneShot(data)) {
    return attempt(bufferDecompressed(data, maxSize))
  }

  try {
    const { head, chunks } = peekIterator(data, MAGIC_LENGTH)
    const rest = (function* (): Iterable<Uint8Array> {
      yield* chunks
      yield* data
    })()
    return attempt(
      isGzip(head) || isLz4Frame(head)
        ? bufferDecompressed(rest, maxSize)
        : rest,
    )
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
 * Strips {@link data}'s compression and buffers the rest, so it can be read
 * several times. A string is never compressed, because a compressed input
 * arrives as bytes.
 *
 * Drops a string's leading byte order mark, as decoding the input's bytes would.
 */
export const bufferDecompressed = (
  data: ProfileData,
  maxSize: number = Number.POSITIVE_INFINITY,
): string | Uint8Array =>
  typeof data === `string`
    ? data.replace(/^\u{FEFF}/u, ``)
    : decompress(dataToBytes(data), maxSize)

/**
 * The async version of {@link withDecompressed}, streaming gzip and LZ4 through
 * their decoders.
 *
 * Brotli is stripped only from a `Blob`, because identifying it reads the data
 * an extra time. Use {@link bufferDecompressedAsync} to strip it from a stream.
 */
export const withDecompressedAsync = async <Result>(
  data: AsyncProfileData,
  attempt: (data: AsyncProfileData) => Promise<Result>,
  maxSize: number = Number.POSITIVE_INFINITY,
): Promise<Result> => {
  const { data: decompressed } = await decompressAsync(data, maxSize)
  try {
    return await attempt(decompressed)
  } catch (error: unknown) {
    await cancelUnread(decompressed)
    throw error
  }
}

/**
 * The async version of {@link bufferDecompressed}. A `Blob` stays a `Blob` unless
 * it is gzip or LZ4, because it can be read several times.
 */
export const bufferDecompressedAsync = async (
  data: AsyncProfileData,
  maxSize: number = Number.POSITIVE_INFINITY,
): Promise<Blob | Uint8Array> => {
  const { data: decompressed, mayBeBrotli } = await decompressAsync(
    data,
    maxSize,
  )
  if (decompressed instanceof Blob) {
    return decompressed
  }
  const bytes = await streamToUint8Array(decompressed)
  return mayBeBrotli
    ? ((await tryDecompressBrotliAsync(
        streamOf(bytes),
        bytes.length,
        maxSize,
      )) ?? bytes)
    : bytes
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

/** Strips the compression of {@link bytes}, or returns them when they have none. */
export const decompress = (
  bytes: Uint8Array,
  maxSize: number = Number.POSITIVE_INFINITY,
): Uint8Array => {
  if (isGzip(bytes)) {
    return decompressGzip(bytes, maxSize)
  }
  return isLz4Frame(bytes)
    ? decompressLz4(bytes, maxSize)
    : (tryDecompressBrotli(bytes, maxSize) ?? bytes)
}

/**
 * The async version of {@link decompress}. `mayBeBrotli` is set for a stream
 * whose first bytes identify no codec, because identifying brotli requires
 * reading the whole stream.
 *
 * Gzip and LZ4 stream through their decoders, so the decompressed bytes are
 * never held whole. The decoder reports a truncation only when the stream is
 * read to its end, so an attempt that stops reading early misses one past the
 * bytes it read. The stream returned for an uncompressed stream begins with the
 * bytes read to identify it.
 */
const decompressAsync = async (
  data: AsyncProfileData,
  maxSize: number,
): Promise<{ data: AsyncProfileData; mayBeBrotli: boolean }> => {
  if (data instanceof Blob) {
    const head = new Uint8Array(await data.slice(0, MAGIC_LENGTH).arrayBuffer())
    return {
      data:
        decompressIdentifiedStream(head, () => data.stream(), maxSize) ??
        (await tryDecompressBrotliAsync(data.stream(), data.size, maxSize)) ??
        data,
      mayBeBrotli: false,
    }
  }

  const { head, chunks } = await peekStream(data, MAGIC_LENGTH)
  const stream = prependChunks(chunks, data)
  const decompressed = decompressIdentifiedStream(head, () => stream, maxSize)
  return {
    data: decompressed ?? stream,
    mayBeBrotli: decompressed === undefined,
  }
}

/** Decodes the stream with the codec the magic bytes in {@link head} identify. */
const decompressIdentifiedStream = (
  head: Uint8Array,
  openStream: () => ReadableStream<Uint8Array>,
  maxSize: number,
): ReadableStream<Uint8Array> | undefined => {
  if (isGzip(head)) {
    return decompressGzipStream(openStream(), maxSize)
  }
  return isLz4Frame(head)
    ? decompressLz4Stream(openStream(), maxSize)
    : undefined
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
 * Decodes {@link bytes} as brotli, or returns `undefined` when they are not a
 * brotli stream or the runtime cannot decode one.
 */
const tryDecompressBrotli = (
  bytes: Uint8Array,
  maxSize: number,
): Uint8Array | undefined => {
  try {
    return runtime.tryDecompressBrotli(bytes, maxSize)
  } catch (error: unknown) {
    throw error instanceof SizeLimitError ? sizeLimitError(maxSize) : error
  }
}

/**
 * The async version of {@link tryDecompressBrotli}. A failure anywhere in the
 * stream, except passing {@link maxSize}, means the bytes are not brotli.
 */
const tryDecompressBrotliAsync = async (
  stream: ReadableStream<Uint8Array>,
  size: number,
  maxSize: number,
): Promise<Blob | undefined> => {
  try {
    return await collectBlob(
      limitStreamSize(runtime.decompressBrotliStream(stream, size), maxSize),
    )
  } catch (error: unknown) {
    if (error instanceof SizeLimitError) {
      throw sizeLimitError(maxSize)
    }
    return undefined
  }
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
