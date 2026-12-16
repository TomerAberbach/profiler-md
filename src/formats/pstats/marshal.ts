import { ByteCursor } from '../../helpers/byte-cursor.ts'
import { FormatParseError } from '../error.ts'

/**
 * A value of Python's marshal serialization.
 *
 * A tuple, a list, and a set are arrays. A type with no counterpart here (e.g. a
 * complex number) is {@link OPAQUE}.
 */
export type MarshalValue =
  | null
  | boolean
  | number
  | string
  | Uint8Array
  | readonly MarshalValue[]
  | MarshalDict
  | MarshalCode
  | typeof OPAQUE

export const isMarshalArray = (
  value: unknown,
): value is readonly MarshalValue[] => Array.isArray(value)

export class MarshalDict {
  public readonly entries: MarshalDictEntry[] = []
}

export type MarshalDictEntry = readonly [key: MarshalValue, value: MarshalValue]

/** A Python code object, reduced to the name of the code it contains. */
export class MarshalCode {
  public name: MarshalValue = null
}

export const OPAQUE = Symbol(`opaque`)

/**
 * Reads the values `marshal.dump` writes in every version of the serialization,
 * 0 to 6. The bytes state no version, and each type code has one meaning across
 * them.
 *
 * A value the bytes end inside throws the error {@link ByteCursor} throws at its
 * end. No memory is allocated for a length the bytes left can't hold.
 *
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Python/marshal.c
 * @see https://github.com/python/cpython/blob/v2.7.18/Python/marshal.c
 */
export class MarshalReader {
  readonly #cursor: ByteCursor
  #depth = 0

  /** The values {@link FLAG_REF} marks, which `r` references by index. */
  readonly #references: MarshalValue[] = []

  /** Python 2's interned strings, which `R` references by index. */
  readonly #internedStrings: string[] = []

  public constructor(bytes: Uint8Array) {
    this.#cursor = new ByteCursor(bytes)
  }

  /**
   * Reads the start of a dictionary, whose entries {@link readDictEntry} then
   * reads. Returns whether the next value is one.
   */
  public openDict(): boolean {
    const code = this.#cursor.uint8()
    if ((code & ~FLAG_REF) !== TYPE_DICT) {
      return false
    }
    if (code & FLAG_REF) {
      this.#references.push(new MarshalDict())
    }
    return true
  }

  /** Returns `undefined` at the end of the dictionary. */
  public readDictEntry(): MarshalDictEntry | undefined {
    const key = this.readDictKey()
    return key === undefined ? undefined : [key, this.readValue()]
  }

  /**
   * Reads the key alone, which {@link readValue} then reads the value of.
   * Returns `undefined` at the end of the dictionary.
   */
  public readDictKey(): MarshalValue | undefined {
    const key = this.#value()
    return key === NULL ? undefined : key
  }

  public readValue(): MarshalValue {
    const value = this.#value()
    if (value === NULL) {
      throw new FormatParseError(`expected a marshal value, got: null`)
    }
    return value
  }

  #value(): MarshalValue | typeof NULL {
    if (this.#depth === MAX_DEPTH) {
      throw new FormatParseError(
        `marshal data nested more than ${MAX_DEPTH} levels deep`,
      )
    }
    this.#depth++
    const code = this.#cursor.uint8()
    const value = this.#valueOfType(code & ~FLAG_REF, (code & FLAG_REF) !== 0)
    this.#depth--
    return value
  }

  #valueOfType(
    type: number,
    isReferenced: boolean,
  ): MarshalValue | typeof NULL {
    switch (type) {
      case TYPE_NULL:
        return NULL
      case TYPE_REFERENCE:
        return this.#referenced(this.#references)
      case TYPE_STRING_REFERENCE:
        return this.#referenced(this.#internedStrings)

      case TYPE_SMALL_TUPLE:
        return this.#array(this.#cursor.uint8(), isReferenced)
      case TYPE_TUPLE:
      case TYPE_LIST:
      case TYPE_SET:
      case TYPE_FROZENSET:
        return this.#array(this.#length(), isReferenced)
      case TYPE_SLICE:
        this.#array(3, isReferenced)
        return OPAQUE
      case TYPE_DICT:
      case TYPE_FROZENDICT:
        return this.#dict(isReferenced)
      case TYPE_CODE:
        return this.#code(isReferenced)

      default: {
        const value = this.#scalar(type)
        if (isReferenced) {
          this.#references.push(value)
        }
        return value
      }
    }
  }

  #scalar(type: number): MarshalValue {
    switch (type) {
      case TYPE_NONE:
        return null
      case TYPE_TRUE:
        return true
      case TYPE_FALSE:
        return false
      case TYPE_STOP_ITERATION:
      case TYPE_ELLIPSIS:
        return OPAQUE

      case TYPE_INT:
        return this.#cursor.int32()
      case TYPE_INT64:
        return this.#cursor.int64()
      case TYPE_LONG:
        return this.#long()
      case TYPE_BINARY_FLOAT:
        return this.#cursor.float64()
      case TYPE_FLOAT:
        return Number(this.#string(this.#cursor.uint8()))
      case TYPE_BINARY_COMPLEX:
        this.#cursor.skip(16)
        return OPAQUE
      case TYPE_COMPLEX:
        this.#cursor.skip(this.#cursor.uint8())
        this.#cursor.skip(this.#cursor.uint8())
        return OPAQUE

      case TYPE_BYTES:
        return this.#bytes(this.#length())
      case TYPE_SHORT_ASCII:
      case TYPE_SHORT_ASCII_INTERNED:
        return this.#string(this.#cursor.uint8())
      case TYPE_ASCII:
      case TYPE_ASCII_INTERNED:
      case TYPE_UNICODE:
        return this.#string(this.#length())
      case TYPE_INTERNED: {
        const string = this.#string(this.#length())
        this.#internedStrings.push(string)
        return string
      }

      default:
        throw new FormatParseError(
          `unrecognized marshal type code, got: 0x${type.toString(16)}`,
        )
    }
  }

  #referenced(values: readonly MarshalValue[]): MarshalValue {
    const index = this.#cursor.int32()
    const value = values[index]
    if (value === undefined) {
      throw new FormatParseError(
        `marshal reference to a missing value, got: ${index}`,
      )
    }
    return value
  }

  #array(length: number, isReferenced: boolean): MarshalValue[] {
    const values: MarshalValue[] = []
    if (isReferenced) {
      this.#references.push(values)
    }
    for (let index = 0; index < length; index++) {
      values.push(this.readValue())
    }
    return values
  }

  #dict(isReferenced: boolean): MarshalDict {
    const dict = new MarshalDict()
    if (isReferenced) {
      this.#references.push(dict)
    }
    let entry
    while ((entry = this.readDictEntry())) {
      dict.entries.push(entry)
    }
    return dict
  }

  /**
   * Reads a code object, whose layout differs per Python version and states
   * none. The bytecode string after the leading integers tells how many there
   * are, and the type of the fifth value after them tells Python 3.11's layout,
   * which holds bytes there and one more value at the end, from the earlier
   * ones, which hold a tuple.
   */
  #code(isReferenced: boolean): MarshalCode {
    const code = new MarshalCode()
    if (isReferenced) {
      this.#references.push(code)
    }
    this.#cursor.skip(this.#codeIntegerCount() * 4)
    for (let index = 0; index < 4; index++) {
      this.readValue()
    }
    const isPython311 = this.readValue() instanceof Uint8Array
    if (!isPython311) {
      this.readValue() // Cell variables
    }
    this.readValue() // File name
    code.name = this.readValue()
    if (isPython311) {
      this.readValue() // Qualified name
    }
    this.#cursor.skip(4) // First line number
    this.readValue() // Line table
    if (isPython311) {
      this.readValue() // Exception table
    }
    return code
  }

  /**
   * The number of integers a code object starts with: 4 in Python 2, 6 in Python
   * 3.8 to 3.10, and 5 in every other Python 3.
   *
   * An integer's low byte can equal the type code of bytes. The 4 bytes after it
   * then end in the low byte of the code's flags or in a type code, so as a
   * length they exceed the bytes left.
   */
  #codeIntegerCount(): number {
    for (const count of [4, 5, 6]) {
      const lookahead = new ByteCursor(this.#cursor.bytes, this.#cursor.offset)
      lookahead.skip(count * 4)
      const type = lookahead.uint8() & ~FLAG_REF
      const length = lookahead.int32()
      if (type === TYPE_BYTES && length >= 0 && length <= lookahead.remaining) {
        return count
      }
    }
    throw new FormatParseError(`unrecognized marshal code object layout`)
  }

  /** Reads an integer of any size, as its sign and count of 15-bit digits. */
  #long(): number {
    const signedCount = this.#cursor.int32()
    const count = Math.abs(signedCount)
    const digits = this.#bytes(count * 2)
    let magnitude = 0
    for (let index = count - 1; index >= 0; index--) {
      const digit = digits[index * 2]! | (digits[index * 2 + 1]! << 8)
      magnitude = magnitude * 0x80_00 + digit
    }
    return signedCount < 0 ? -magnitude : magnitude
  }

  #string(length: number): string {
    return textDecoder.decode(this.#bytes(length))
  }

  #bytes(length: number): Uint8Array {
    const start = this.#cursor.skip(length)
    return this.#cursor.bytes.subarray(start, start + length)
  }

  #length(): number {
    const length = this.#cursor.int32()
    if (length < 0) {
      throw new FormatParseError(`negative marshal length, got: ${length}`)
    }
    return length
  }
}

/** The end of a dictionary, which marshal writes in place of a key. */
const NULL = Symbol(`null`)

/**
 * Reading the 2000 levels `marshal.dump` can write would overflow the call
 * stack. A pstats file nests deepest in a code object, whose constants take two
 * levels per function nested in its source, and Python allows 100 levels of
 * indentation.
 */
const MAX_DEPTH = 500

/** Set on the type code of a value that a later reference can name. */
const FLAG_REF = 0x80

const typeCode = (character: string): number => character.codePointAt(0)!

const TYPE_NULL = typeCode(`0`)
const TYPE_NONE = typeCode(`N`)
const TYPE_FALSE = typeCode(`F`)
const TYPE_TRUE = typeCode(`T`)
const TYPE_STOP_ITERATION = typeCode(`S`)
const TYPE_ELLIPSIS = typeCode(`.`)
const TYPE_INT = typeCode(`i`)
const TYPE_INT64 = typeCode(`I`)
const TYPE_LONG = typeCode(`l`)
const TYPE_FLOAT = typeCode(`f`)
const TYPE_BINARY_FLOAT = typeCode(`g`)
const TYPE_COMPLEX = typeCode(`x`)
const TYPE_BINARY_COMPLEX = typeCode(`y`)
const TYPE_BYTES = typeCode(`s`)
const TYPE_INTERNED = typeCode(`t`)
const TYPE_STRING_REFERENCE = typeCode(`R`)
const TYPE_UNICODE = typeCode(`u`)
const TYPE_ASCII = typeCode(`a`)
const TYPE_ASCII_INTERNED = typeCode(`A`)
const TYPE_SHORT_ASCII = typeCode(`z`)
const TYPE_SHORT_ASCII_INTERNED = typeCode(`Z`)
const TYPE_TUPLE = typeCode(`(`)
const TYPE_SMALL_TUPLE = typeCode(`)`)
const TYPE_LIST = typeCode(`[`)
const TYPE_SET = typeCode(`<`)
const TYPE_FROZENSET = typeCode(`>`)
const TYPE_SLICE = typeCode(`:`)
const TYPE_DICT = typeCode(`{`)
const TYPE_FROZENDICT = typeCode(`}`)
const TYPE_CODE = typeCode(`c`)
const TYPE_REFERENCE = typeCode(`r`)

const textDecoder = new TextDecoder(`utf-8`, { ignoreBOM: true })
