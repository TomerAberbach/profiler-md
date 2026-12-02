import { constants as bufferConstants } from 'node:buffer'
import { Duplex } from 'node:stream'
import {
  brotliDecompressSync,
  createBrotliDecompress,
  createGunzip,
  gunzipSync,
} from 'node:zlib'
import type { ZlibOptions } from 'node:zlib'
import { SizeLimitError } from '../helpers/bytes.ts'
import { literal, object } from '../helpers/decode.ts'
import type { CompressionRuntime } from './compression.ts'

export const decompressGzip: CompressionRuntime[`decompressGzip`] = (
  bytes,
  maxSize,
) => decodeLimited(options => gunzipSync(bytes, options), maxSize)

export const decompressGzipStream: CompressionRuntime[`decompressGzipStream`] =
  stream => pipeThrough(stream, createGunzip({ chunkSize: CHUNK_SIZE }))

export const tryDecompressBrotli: CompressionRuntime[`tryDecompressBrotli`] = (
  bytes,
  maxSize,
) => {
  try {
    return decodeLimited(
      options => brotliDecompressSync(bytes, options),
      maxSize,
    )
  } catch (error: unknown) {
    if (error instanceof SizeLimitError) {
      throw error
    }
    return undefined
  }
}

export const decompressBrotliStream: CompressionRuntime[`decompressBrotliStream`] =
  stream =>
    pipeThrough(stream, createBrotliDecompress({ chunkSize: CHUNK_SIZE }))

/**
 * Runs {@link decode}, throwing a {@link SizeLimitError} where it would produce
 * more than {@link maxSize} bytes.
 */
const decodeLimited = (
  decode: (options: ZlibOptions) => Buffer,
  maxSize: number,
): Uint8Array => {
  // Zlib rejects a limit past the largest buffer, and fails with the same code
  // when the output outgrows that buffer.
  if (maxSize >= bufferConstants.MAX_LENGTH) {
    return toUint8Array(decode({}))
  }
  try {
    return toUint8Array(decode({ maxOutputLength: maxSize }))
  } catch (error: unknown) {
    throw isBufferTooLargeError(error) ? new SizeLimitError() : error
  }
}

const isBufferTooLargeError = object({ code: literal(`ERR_BUFFER_TOO_LARGE`) })

/**
 * The output buffer size for the decompression transforms. With zlib's 16 KiB
 * default, a transform emits a large decompressed input as thousands of
 * chunks, each delivered in a separate event-loop task. A larger buffer reduces
 * the number of tasks at the cost of one buffer's memory.
 */
const CHUNK_SIZE = 4 * 1024 * 1024

/** A plain `Uint8Array` view of a `Buffer`'s bytes, the type the input had. */
const toUint8Array = (buffer: Buffer): Uint8Array =>
  new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength)

const pipeThrough = (
  stream: ReadableStream<Uint8Array>,
  transform: Duplex,
): ReadableStream<Uint8Array> => stream.pipeThrough(Duplex.toWeb(transform))
