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
import { isNumber, literal, object } from '../helpers/decode.ts'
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
      options => decompressWholeBrotli(bytes, options),
      maxSize,
    )
  } catch (error: unknown) {
    if (error instanceof SizeLimitError) {
      throw error
    }
    return undefined
  }
}

const decompressWholeBrotli = (
  bytes: Uint8Array,
  options: ZlibOptions,
): Buffer => {
  // The types omit that `info` changes the result.
  const result: unknown = brotliDecompressSync(bytes, {
    ...options,
    info: true,
  })
  if (!isDecodeInfo(result) || result.engine.bytesWritten !== bytes.length) {
    throw trailingBytesError()
  }
  return result.buffer
}

const isDecodeInfo = object({
  buffer: (value): value is Buffer => Buffer.isBuffer(value),
  engine: object({ bytesWritten: isNumber }),
})

export const decompressBrotliStream: CompressionRuntime[`decompressBrotliStream`] =
  (stream, size) => {
    const decoder = createBrotliDecompress({ chunkSize: CHUNK_SIZE })
    return pipeThrough(stream, decoder).pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        flush: () => {
          if (decoder.bytesWritten !== size) {
            throw trailingBytesError()
          }
        },
      }),
    )
  }

/** Zlib ignores what follows the end of a brotli stream instead of failing. */
const trailingBytesError = (): Error =>
  new Error(`bytes follow the end of the brotli stream`)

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
