export const streamOf = (...chunks: Uint8Array[]): ReadableStream<Uint8Array> =>
  new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(chunk)
      }
      controller.close()
    },
  })

export const streamToUint8Array = async (
  stream: ReadableStream<Uint8Array>,
): Promise<Uint8Array> => {
  const chunks: Uint8Array[] = await Array.fromAsync(streamChunks(stream))
  return concatUint8Arrays(chunks)
}

/**
 * Yields {@link stream}'s chunks, releasing the stream without canceling it.
 *
 * Some browsers' streams are not async iterable.
 */
export async function* streamChunks(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<Uint8Array> {
  const reader = stream.getReader()
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        return
      }
      yield value
    }
  } finally {
    reader.releaseLock()
  }
}

export const concatUint8Arrays = (arrays: Iterable<Uint8Array>): Uint8Array => {
  const arrayArray: Uint8Array[] = Array.isArray(arrays)
    ? // `Array.isArray` narrows an iterable to an array of `any`.
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      (arrays as Uint8Array[])
    : [...arrays]
  const concatenated = new Uint8Array(
    arrayArray.reduce((size, array) => size + array.length, 0),
  )
  let offset = 0
  for (const array of arrayArray) {
    concatenated.set(array, offset)
    offset += array.length
  }
  return concatenated
}

/** Thrown by a decoder that would produce more bytes than its caller allows. */
export class SizeLimitError extends Error {
  public constructor() {
    super(`size limit exceeded`)
    this.name = `SizeLimitError`
  }
}

/**
 * Wraps {@link stream} so it fails with a {@link SizeLimitError} once it yields
 * more than {@link maxSize} bytes.
 */
export const limitStreamSize = (
  stream: ReadableStream<Uint8Array>,
  maxSize: number,
): ReadableStream<Uint8Array> => {
  if (maxSize === Number.POSITIVE_INFINITY) {
    return stream
  }

  let size = 0
  return stream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform: (chunk, controller) => {
        size += chunk.length
        if (size > maxSize) {
          throw new SizeLimitError()
        }
        controller.enqueue(chunk)
      },
    }),
  )
}

/**
 * Wraps {@link stream} so an error it throws is replaced with the error
 * {@link toError} builds from it.
 *
 * The source is read on the first pull, so a wrapper nothing reads leaves the
 * source unlocked and cancellable.
 */
export const classifyStreamFailures = (
  stream: ReadableStream<Uint8Array>,
  toError: (error: unknown) => Error,
): ReadableStream<Uint8Array> => {
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined
  return new ReadableStream<Uint8Array>({
    pull: async controller => {
      let result
      try {
        result = await (reader ??= stream.getReader()).read()
      } catch (error: unknown) {
        throw toError(error)
      }
      if (result.done) {
        controller.close()
      } else {
        controller.enqueue(result.value)
      }
    },
    cancel: async reason => await (reader ?? stream).cancel(reason),
  })
}

/**
 * Lazily decodes {@link bytes} as UTF-8 and yields its lines, splitting on `\n`
 * and stripping a trailing `\r`. Yields a trailing empty line when the input
 * ends with a newline.
 *
 * Decodes in bounded chunks so the full text is never held as a single string,
 * sidestepping the ~512 MiB maximum string length that
 * `new TextDecoder().decode(bytes)` would hit on a large input. Decoding is
 * correct across multi-byte sequences split at a chunk boundary.
 *
 * Replaces an invalid sequence, including a truncated trailing one, with
 * U+FFFD.
 */
export function* decodeUtf8Lines(
  bytes: Uint8Array,
  chunkSize: number = DECODE_CHUNK_SIZE,
): Iterable<string> {
  const decoder = new Utf8LineDecoder()
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    yield* decoder.push(bytes.subarray(offset, offset + chunkSize))
  }
  yield* decoder.flush()
}

/**
 * Lazily decodes {@link stream} as UTF-8 and yields its lines, splitting on
 * `\n` and stripping a trailing `\r`. Yields a trailing empty line when the
 * input ends with a newline.
 *
 * Discards raw bytes as it decodes, so peak memory is the lines a caller
 * retains rather than the whole input. Decoding is correct across multi-byte
 * sequences split at a chunk boundary.
 *
 * Replaces an invalid sequence, including a truncated trailing one, with
 * U+FFFD.
 */
export async function* decodeUtf8LinesAsync(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<string> {
  const decoder = new Utf8LineDecoder()
  for await (const chunk of streamChunks(stream)) {
    yield* decoder.push(chunk)
  }
  yield* decoder.flush()
}

/**
 * Lazily decodes the lines of {@link bytes} for format detection, or yields none
 * for a binary input, whose leading bytes contain a NUL. Decodes in small chunks
 * because detection reads few lines.
 */
export function* detectionLines(bytes: Uint8Array): Iterable<string> {
  if (!hasLeadingNulByte(bytes)) {
    yield* decodeUtf8Lines(bytes, DETECTION_CHUNK_SIZE)
  }
}

const DETECTION_CHUNK_SIZE = 64 * 1024

export const startsWith = (bytes: Uint8Array, prefix: Uint8Array): boolean => {
  if (bytes.length < prefix.length) {
    return false
  }
  for (let index = 0; index < prefix.length; index++) {
    if (bytes[index] !== prefix[index]) {
      return false
    }
  }
  return true
}

/**
 * Whether a NUL byte appears within the input's leading bytes.
 *
 * Text never contains a NUL, while a binary input stores one within its first
 * bytes, in a magic number, a length field, or padding. Bounding the scan
 * rejects a binary input at constant cost instead of reading a large text
 * input end to end.
 */
const hasLeadingNulByte = (bytes: Uint8Array): boolean =>
  bytes.subarray(0, NUL_SCAN_LENGTH).includes(0)

const NUL_SCAN_LENGTH = 4096

/**
 * Large enough to amortize decode calls, and small enough that a chunk's
 * decoded string stays far below the maximum string length.
 */
const DECODE_CHUNK_SIZE = 64 * 1024 * 1024

class Utf8LineDecoder {
  // A streaming decoder buffers bytes across chunks, so sharing one would
  // corrupt interleaved iterations
  readonly #decoder = new TextDecoder(`utf-8`)
  #pending = ``

  public *push(bytes: Uint8Array): Iterable<string> {
    const lines = this.#decoder.decode(bytes, { stream: true }).split(`\n`)
    lines[0] = this.#pending + lines[0]!
    // The last element is an unterminated line, which the next push or flush
    // completes
    this.#pending = lines.pop()!
    for (const line of lines) {
      yield stripCarriageReturn(line)
    }
  }

  public *flush(): Iterable<string> {
    this.#pending += this.#decoder.decode()
    yield stripCarriageReturn(this.#pending)
  }
}

const stripCarriageReturn = (line: string): string =>
  line.endsWith(`\r`) ? line.slice(0, -1) : line

/**
 * A FIFO byte buffer that accumulates a stream's reads and hands back whole
 * chunks. Header fields are read in place from the buffered prefix. Taking a
 * chunk drops it from the queue, so only the bytes not yet formed into a chunk
 * are retained.
 */
export class ByteQueue {
  readonly #parts: Uint8Array[] = []
  #length = 0

  public get length(): number {
    return this.#length
  }

  public push(part: Uint8Array): void {
    if (part.length > 0) {
      this.#parts.push(part)
      this.#length += part.length
    }
  }

  /** Requires `length > offset`. */
  public uint8(offset: number): number {
    return this.#head(offset + 1)[offset]!
  }

  /**
   * Reads a uint32 at `offset`, big-endian by default. Requires
   * `length >= offset + 4`.
   */
  public uint32(offset: number, littleEndian = false): number {
    return new DataView(this.#head(offset + 4).buffer).getUint32(
      offset,
      littleEndian,
    )
  }

  /**
   * Reads a big-endian signed 64-bit integer at `offset` as a number. Requires
   * `length >= offset + 8`.
   */
  public int64(offset: number): number {
    return Number(
      new DataView(this.#head(offset + 8).buffer).getBigInt64(offset),
    )
  }

  /**
   * Removes and returns the first `size` bytes. Requires `length >= size`.
   *
   * The bytes are a view of the pushed part when one part holds them all, and
   * a copy otherwise.
   */
  public take(size: number): Uint8Array {
    const first = this.#parts[0]
    if (first !== undefined && first.length >= size) {
      if (first.length === size) {
        this.#parts.shift()
      } else {
        this.#parts[0] = first.subarray(size)
      }
      this.#length -= size
      return first.subarray(0, size)
    }

    const chunk = new Uint8Array(size)
    let written = 0
    while (written < size) {
      const part = this.#parts[0]!
      const count = Math.min(part.length, size - written)
      chunk.set(part.subarray(0, count), written)
      if (count === part.length) {
        this.#parts.shift()
      } else {
        this.#parts[0] = part.subarray(count)
      }
      written += count
    }
    this.#length -= size
    return chunk
  }

  #head(count: number): Uint8Array {
    const head = new Uint8Array(count)
    let written = 0
    for (const part of this.#parts) {
      if (written >= count) {
        break
      }
      const slice = part.subarray(0, count - written)
      head.set(slice, written)
      written += slice.length
    }
    return head
  }
}
