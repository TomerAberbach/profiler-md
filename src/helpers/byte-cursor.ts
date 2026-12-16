const UTF_8_DECODER = new TextDecoder()
const UTF_16_DECODER = new TextDecoder(`utf-16le`)

/** A read past the end of the bytes a {@link ByteCursor} is limited to. */
export class ByteCursorEndError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = `ByteCursorEndError`
  }
}

/**
 * Reads little-endian values from a range of bytes, throwing a
 * {@link ByteCursorEndError} instead of reading past the end of the range.
 */
export class ByteCursor {
  readonly #bytes: Uint8Array
  readonly #view: DataView
  #offset: number
  #end: number

  public constructor(bytes: Uint8Array, offset = 0, end = bytes.length) {
    this.#bytes = bytes
    this.#view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    this.#offset = offset
    this.#end = end
  }

  public get bytes(): Uint8Array {
    return this.#bytes
  }

  public get offset(): number {
    return this.#offset
  }

  public get remaining(): number {
    return this.#end - this.#offset
  }

  /** Moves to the range from {@link offset} to {@link end}. */
  public seek(offset: number, end: number): void {
    if (end > this.#bytes.length || offset > end) {
      throw new ByteCursorEndError(
        `cannot read the range ${offset} to ${end} of ${this.#bytes.length} bytes`,
      )
    }
    this.#offset = offset
    this.#end = end
  }

  /** Skips {@link count} bytes and returns the offset of the first. */
  public skip(count: number): number {
    const offset = this.#offset
    // Also false for a count that is not a number.
    if (!(count >= 0 && count <= this.#end - offset)) {
      throw new ByteCursorEndError(
        `cannot read ${count} bytes with ${this.#end - offset} remaining`,
      )
    }
    this.#offset = offset + count
    return offset
  }

  public uint8(): number {
    return this.#bytes[this.skip(1)]!
  }

  public uint16(): number {
    return this.#view.getUint16(this.skip(2), true)
  }

  public int32(): number {
    return this.#view.getInt32(this.skip(4), true)
  }

  public uint32(): number {
    return this.#view.getUint32(this.skip(4), true)
  }

  /** Reads a signed 64-bit integer, exact up to a magnitude of 2^53. */
  public int64(): number {
    const offset = this.skip(8)
    return (
      this.#view.getInt32(offset + 4, true) * 2 ** 32 +
      this.#view.getUint32(offset, true)
    )
  }

  public float32(): number {
    return this.#view.getFloat32(this.skip(4), true)
  }

  public float64(): number {
    return this.#view.getFloat64(this.skip(8), true)
  }

  /** Reads an unsigned LEB128 integer of at most 32 bits. */
  public varUint32(): number {
    let value = 0
    for (let shift = 0; shift < 35; shift += 7) {
      const byte = this.uint8()
      value |= (byte & 0x7f) << shift
      if (byte < 0x80) {
        return value >>> 0
      }
    }
    throw new ByteCursorEndError(`cannot read an integer of more than 5 bytes`)
  }

  /**
   * Reads an unsigned LEB128 integer of at most 64 bits as the signed integer
   * with the same bits, exact up to a magnitude of 2^53.
   */
  public varInt64(): number {
    const first = this.uint8()
    if (first < 0x80) {
      return first
    }

    // Each part holds 28 bits, so every shift stays within 32 bits.
    let low = first & 0x7f
    let middle = 0
    let high = 0
    for (let index = 1; index < 10; index++) {
      const byte = this.uint8()
      const bits = byte & 0x7f
      if (index < 4) {
        low |= bits << (index * 7)
      } else if (index < 8) {
        middle |= bits << ((index - 4) * 7)
      } else {
        high |= bits << ((index - 8) * 7)
      }
      if (byte < 0x80) {
        const signedHigh = (high << 24) >> 24
        return signedHigh * 2 ** 56 + middle * 2 ** 28 + low
      }
    }
    throw new ByteCursorEndError(`cannot read an integer of more than 10 bytes`)
  }

  /** Reads {@link count} bytes as a view of the cursor's bytes. */
  public take(count: number): Uint8Array {
    const offset = this.skip(count)
    return this.#bytes.subarray(offset, offset + count)
  }

  public utf8(byteLength: number): string {
    return UTF_8_DECODER.decode(this.take(byteLength))
  }

  /** Reads a UTF-8 string and the null byte that ends it. */
  public nullTerminatedUtf8(): string {
    const start = this.#offset
    let end = start
    while (end < this.#end && this.#bytes[end] !== 0) {
      end++
    }
    const value = this.utf8(end - start)
    this.skip(1)
    return value
  }

  public utf16(byteLength: number): string {
    return UTF_16_DECODER.decode(this.take(byteLength))
  }

  /** Reads a UTF-16 string and the null character that ends it. */
  public nullTerminatedUtf16(): string {
    const start = this.#offset
    const bytes = this.#bytes
    let end = start
    while (end + 1 < this.#end && (bytes[end]! | bytes[end + 1]!) !== 0) {
      end += 2
    }
    const value = this.utf16(end - start)
    this.skip(2)
    return value
  }
}
