export const arrayStart = Symbol(`arrayStart`)
export const arrayEnd = Symbol(`arrayEnd`)

export type PhpScalar = string | number | boolean | null

/**
 * Reads the output of PHP's `serialize()` one key or value at a time, for data
 * made of arrays and scalars.
 *
 * An array is read as {@link arrayStart}, its alternating keys and values, and
 * {@link arrayEnd}, so nesting costs neither stack depth nor memory. The bytes
 * alone bound every read, because the reader ignores the number of elements an
 * array declares.
 *
 * Throws {@link PhpSerializeError} for malformed data, an object, or a
 * reference, and its subclass {@link PhpSerializeEndError} where the bytes end
 * too early.
 */
export class PhpSerializeReader {
  readonly #bytes: Uint8Array
  #offset = 0

  public constructor(bytes: Uint8Array) {
    this.#bytes = bytes
  }

  /** Reads an array's next key, or {@link arrayEnd} after its last element. */
  public readKey(): string | number | typeof arrayEnd {
    switch (this.#peek()) {
      case CLOSE_BRACE:
        this.#offset++
        return arrayEnd
      case LOWER_I:
        return this.#readInteger()
      case LOWER_S:
        return this.#readString()
      default:
        throw this.#malformed(`an array key`)
    }
  }

  public readValue(): PhpScalar | typeof arrayStart {
    switch (this.#peek()) {
      case LOWER_A:
        return this.#readArrayStart()
      case LOWER_B:
        return this.#readNumber(BOOLEAN, `a boolean`) === `1`
      case LOWER_D:
        return this.#readFloat()
      case LOWER_I:
        return this.#readInteger()
      case LOWER_S:
        return this.#readString()
      case UPPER_N:
        this.#offset++
        this.#expect(SEMICOLON, `a semicolon`)
        return null
      default:
        throw this.#malformed(`an array or a scalar`)
    }
  }

  /** Reads the rest of the array whose start or last element was just read. */
  public skipArray(): void {
    let depth = 1
    while (depth > 0) {
      if (this.readKey() === arrayEnd) {
        depth--
      } else if (this.readValue() === arrayStart) {
        depth++
      }
    }
  }

  #readArrayStart(): typeof arrayStart {
    this.#readLength()
    this.#expect(OPEN_BRACE, `an opening brace`)
    return arrayStart
  }

  #readInteger(): number {
    return Number(this.#readNumber(INTEGER, `an integer`))
  }

  #readFloat(): number {
    const text = this.#readNumber(FLOAT, `a float`)
    return FLOAT_CONSTANTS.get(text) ?? Number(text)
  }

  /** Reads a type, a colon, and the text up to a semicolon. */
  #readNumber(pattern: RegExp, expected: string): string {
    const start = this.#offset
    this.#offset++
    this.#expect(COLON, `a colon`)
    const text = this.#readUntil(SEMICOLON)
    if (!pattern.test(text)) {
      this.#offset = start
      throw this.#malformed(expected)
    }
    return text
  }

  #readString(): string {
    const length = this.#readLength()
    this.#expect(QUOTE, `a quote`)
    const end = this.#offset + length
    if (end > this.#bytes.length) {
      throw new PhpSerializeEndError()
    }
    const value = decodeUtf8(this.#bytes, this.#offset, end)
    this.#offset = end
    this.#expect(QUOTE, `a quote`)
    this.#expect(SEMICOLON, `a semicolon`)
    return value
  }

  /** Reads a type, a colon, an unsigned length, and a colon. */
  #readLength(): number {
    const start = this.#offset
    this.#offset++
    this.#expect(COLON, `a colon`)
    const text = this.#readUntil(COLON)
    if (!LENGTH.test(text)) {
      this.#offset = start
      throw this.#malformed(`a length`)
    }
    return Number(text)
  }

  /**
   * Returns the text up to {@link terminator}, and moves past the terminator.
   * A longer text than any number's is malformed, so a missing terminator never
   * makes the reader search the rest of the bytes.
   */
  #readUntil(terminator: number): string {
    const start = this.#offset
    const limit = Math.min(start + MAX_NUMBER_LENGTH, this.#bytes.length)
    let text = ``
    while (this.#offset < limit) {
      const byte = this.#bytes[this.#offset++]!
      if (byte === terminator) {
        return text
      }
      text += String.fromCodePoint(byte)
    }
    if (limit === this.#bytes.length) {
      throw new PhpSerializeEndError()
    }
    this.#offset = start
    throw this.#malformed(`a number`)
  }

  #expect(byte: number, expected: string): void {
    if (this.#peek() !== byte) {
      throw this.#malformed(expected)
    }
    this.#offset++
  }

  #peek(): number {
    const byte = this.#bytes[this.#offset]
    if (byte === undefined) {
      throw new PhpSerializeEndError()
    }
    return byte
  }

  #malformed(expected: string): PhpSerializeError {
    return new PhpSerializeError(
      `the serialized PHP data must have ${expected} at byte ${this.#offset}`,
    )
  }
}

export class PhpSerializeError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = `PhpSerializeError`
  }
}

/** Thrown where the bytes end inside a value or before an array's end. */
export class PhpSerializeEndError extends PhpSerializeError {
  public constructor(options?: ErrorOptions) {
    super(`the serialized PHP data ends early`, options)
    this.name = `PhpSerializeEndError`
  }
}

/** Decodes short ASCII text directly, because a `TextDecoder` call costs more. */
const decodeUtf8 = (bytes: Uint8Array, start: number, end: number): string => {
  if (end - start > MAX_DIRECT_DECODE_LENGTH) {
    return textDecoder.decode(bytes.subarray(start, end))
  }
  let text = ``
  for (let index = start; index < end; index++) {
    const byte = bytes[index]!
    if (byte > 0x7f) {
      return textDecoder.decode(bytes.subarray(start, end))
    }
    text += String.fromCodePoint(byte)
  }
  return text
}

const textDecoder = new TextDecoder(`utf-8`, { ignoreBOM: true })
const MAX_DIRECT_DECODE_LENGTH = 16

const LENGTH = /^\d+$/u
const BOOLEAN = /^[01]$/u
const INTEGER = /^[+-]?\d+$/u
const FLOAT = /^(?:-?INF|NAN|[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)$/u

/** PHP's spellings of the floats JavaScript spells differently. */
const FLOAT_CONSTANTS: ReadonlyMap<string, number> = new Map([
  [`INF`, Infinity],
  [`-INF`, -Infinity],
  [`NAN`, Number.NaN],
])

/**
 * `serialize()` writes a float with `serialize_precision` significant digits.
 * PHP caps that setting at no documented value, so this leaves ample room above
 * the 24 characters its default needs.
 */
const MAX_NUMBER_LENGTH = 1024

const QUOTE = 0x22
const COLON = 0x3a
const SEMICOLON = 0x3b
const UPPER_N = 0x4e
const LOWER_A = 0x61
const LOWER_B = 0x62
const LOWER_D = 0x64
const LOWER_I = 0x69
const LOWER_S = 0x73
const OPEN_BRACE = 0x7b
const CLOSE_BRACE = 0x7d
