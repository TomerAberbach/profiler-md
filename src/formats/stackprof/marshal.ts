import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { startsWith } from '../../helpers/bytes.ts'
import { isNumber, isString } from '../../helpers/decode.ts'
import { FormatParseError } from '../error.ts'
import type { DecodedInput } from '../spec.ts'

/** The encoding's major and minor version, which Ruby has written since 1.8. */
const MARSHAL_VERSION = new Uint8Array([4, 8])

/**
 * Decodes a Ruby `Marshal.dump` to the value its `JSON.generate` text would
 * decode to.
 *
 * A symbol decodes to a string, a hash to an object with a null prototype and
 * string keys, and an instance of a class to an object of its instance
 * variables. Bytes after the dumped value are ignored, because StackProf's
 * `--dump` flag writes a line break there.
 *
 * @see https://docs.ruby-lang.org/en/3.4/marshal_rdoc.html
 */
export const decodeMarshal = (bytes: Uint8Array): DecodedInput<unknown> => {
  if (!startsWith(bytes, MARSHAL_VERSION)) {
    throw new FormatParseError(
      `unsupported Marshal version, got: ${bytes.subarray(0, 2).join(`.`)}`,
    )
  }
  return new MarshalReader(bytes, MARSHAL_VERSION.length).read()
}

/** A value that contains other values, some of which are left to read. */
type OpenValue = {
  remaining: number

  receive: (value: unknown) => void

  /** Runs once every contained value has been received. */
  finish?: () => void

  /**
   * For an array or an object, the index or key of the contained value received
   * last.
   */
  lastKey?: () => string | number

  /**
   * For a value read for its parent, the numbers of the objects that decode to
   * it.
   */
  objectIndices?: number[]
}

/**
 * Reads values iteratively, so nesting of any depth cannot overflow the call
 * stack. The bytes present bound its time and memory, because each value takes
 * at least one byte whatever count the dump declares.
 */
class MarshalReader {
  readonly #cursor: ByteCursor

  /** The symbols read so far, in the order symbol links number them. */
  readonly #symbols: string[] = []

  /** The values read so far that object links number, in that order. */
  readonly #objects: unknown[] = []

  /** The values being read, each contained in the one before it. */
  readonly #openValues: OpenValue[] = []

  public constructor(bytes: Uint8Array, position: number) {
    this.#cursor = new ByteCursor(bytes, position)
  }

  public read(): DecodedInput<unknown> {
    let root: unknown
    this.#openValues.push({
      remaining: 1,
      receive: value => {
        root = value
      },
    })
    try {
      this.#readOpenValues()
    } catch (error: unknown) {
      if (!(error instanceof ByteCursorEndError)) {
        throw error
      }
      if (root === undefined) {
        throw new FormatParseError(`the input ends before its Marshal value`)
      }
      return {
        value: root,
        cutShort: {
          endsBefore: `the end of its Marshal dump`,
          openPath: this.#openPath(),
        },
      }
    }
    return { value: root }
  }

  #openPath(): (string | number)[] {
    return this.#openValues
      .flatMap(({ lastKey }) => lastKey ?? [])
      .slice(0, -1)
      .map(lastKey => lastKey())
  }

  #readOpenValues(): void {
    for (
      let innermost = this.#openValues.at(-1);
      innermost;
      innermost = this.#openValues.at(-1)
    ) {
      if (innermost.remaining > 0) {
        this.#readValue(innermost)
      } else {
        this.#openValues.pop()
        innermost.finish?.()
      }
    }
  }

  #readValue(parent: OpenValue): void {
    const type = this.#readType()
    switch (type) {
      case TYPE_NIL:
        deliver(parent, null)
        break
      case TYPE_TRUE:
        deliver(parent, true)
        break
      case TYPE_FALSE:
        deliver(parent, false)
        break
      case TYPE_FIXNUM:
        deliver(parent, this.#readInteger())
        break
      case TYPE_BIGNUM:
        this.#deliverObject(parent, this.#readBignum())
        break
      case TYPE_FLOAT:
        this.#deliverObject(
          parent,
          Number.parseFloat(decodeText(this.#readByteSequence())),
        )
        break
      case TYPE_SYMBOL_LINK:
        deliver(parent, this.#readLink(this.#symbols, `symbol`))
        break
      case TYPE_OBJECT_LINK:
        deliver(parent, this.#readLink(this.#objects, `object`))
        break
      case TYPE_ARRAY:
        this.#readArray(parent)
        break
      case TYPE_HASH:
        this.#readHash(parent, 0)
        break
      case TYPE_HASH_WITH_DEFAULT:
        this.#readHash(parent, 1)
        break
      case TYPE_OBJECT:
      case TYPE_STRUCT:
        this.#readFields(parent)
        break
      case TYPE_USER_CLASS:
      case TYPE_EXTENDED:
        // The parent is still open, so it receives the value after the name.
        this.#readClassNameThen(() => {})
        break
      case TYPE_USER_MARSHAL:
      case TYPE_DATA:
        this.#readClassNameThen(() => {
          const index = this.#reserveObject()
          if (parent.objectIndices) {
            parent.objectIndices.push(index)
          } else {
            this.#readOneFor(parent, [index])
          }
        })
        break
      case TYPE_INSTANCE_VARIABLES:
        this.#readWithInstanceVariables(parent)
        break
      default:
        this.#readText(parent, type, false)
    }
  }

  /**
   * Delivers the array before its elements, so a dump cut short inside it
   * keeps the ones read.
   */
  #readArray(parent: OpenValue): void {
    const remaining = this.#readCount()
    const array: unknown[] = []
    this.#deliverObject(parent, array)
    this.#openValues.push({
      remaining,
      receive: value => array.push(value),
      lastKey: () => array.length - 1,
    })
  }

  /**
   * Delivers the hash before its entries, so a dump cut short inside it keeps
   * the ones read. A default value follows the entries, where it reads as a key
   * with no value.
   */
  #readHash(parent: OpenValue, defaultCount: 0 | 1): void {
    const remaining = this.#readCount() * 2 + defaultCount
    const hash = createRecord()
    this.#deliverObject(parent, hash)
    this.#openValues.push(recordEntries(hash, remaining))
  }

  /** Reads an object's instance variables or a struct's members. */
  #readFields(parent: OpenValue): void {
    const index = this.#reserveObject()
    this.#readClassNameThen(() => {
      const remaining = this.#readCount() * 2
      const fields = createRecord()
      this.#objects[index] = fields
      deliver(parent, fields)
      this.#openValues.push(recordEntries(fields, remaining))
    })
  }

  /** Reads a value and then its instance variables. */
  #readWithInstanceVariables(parent: OpenValue): void {
    const { bytes, offset } = this.#cursor
    const type = String.fromCodePoint(bytes[offset] ?? 0)
    if (
      type === TYPE_STRING ||
      type === TYPE_SYMBOL ||
      type === TYPE_REGEXP ||
      type === TYPE_USER_DEFINED
    ) {
      this.#cursor.skip(1)
      this.#readText(parent, type, true)
      return
    }
    this.#readOneFor(parent, parent.objectIndices, () =>
      this.#openValues.push({
        remaining: this.#readCount() * 2,
        receive: () => {},
      }),
    )
  }

  /**
   * Reads the next value for the parent, and decodes the objects numbered
   * {@link objectIndices} to it.
   *
   * The value goes to the parent's {@link OpenValue.receive} rather than
   * through {@link deliver}. Where the parent was itself opened here, the two
   * share one `receive`, so nested values do not nest calls.
   */
  #readOneFor(
    parent: OpenValue,
    objectIndices: number[] | undefined,
    finish?: () => void,
  ): void {
    parent.remaining--
    const receive =
      objectIndices && objectIndices !== parent.objectIndices
        ? (value: unknown) => {
            for (const index of objectIndices) {
              this.#objects[index] = value
            }
            parent.receive(value)
          }
        : parent.receive
    this.#openValues.push({ remaining: 1, receive, finish, objectIndices })
  }

  #readText(
    parent: OpenValue,
    type: string,
    hasInstanceVariables: boolean,
  ): void {
    switch (type) {
      case TYPE_SYMBOL: {
        const bytes = this.#readByteSequence()
        const index = this.#symbols.push(``) - 1
        this.#decodeTextThen(bytes, hasInstanceVariables, text => {
          this.#symbols[index] = text
          deliver(parent, text)
        })
        break
      }
      case TYPE_STRING:
      case TYPE_REGEXP:
      case TYPE_CLASS:
      case TYPE_MODULE:
      case TYPE_CLASS_OR_MODULE: {
        const bytes = this.#readByteSequence()
        if (type === TYPE_REGEXP) {
          // The regular expression's options
          this.#cursor.uint8()
        }
        const index = this.#reserveObject()
        this.#decodeTextThen(bytes, hasInstanceVariables, text => {
          this.#objects[index] = text
          deliver(parent, text)
        })
        break
      }
      case TYPE_USER_DEFINED:
        this.#readClassNameThen(() =>
          // Ruby numbers such an object after its instance variables.
          this.#decodeTextThen(
            this.#readByteSequence(),
            hasInstanceVariables,
            text => this.#deliverObject(parent, text),
          ),
        )
        break
      default:
        throw new FormatParseError(
          `unknown Marshal type, got: ${JSON.stringify(type)}`,
        )
    }
  }

  /** An instance variable of text can state the text's encoding. */
  #decodeTextThen(
    bytes: Uint8Array,
    hasInstanceVariables: boolean,
    onText: (text: string) => void,
  ): void {
    if (!hasInstanceVariables) {
      onText(decodeText(bytes))
      return
    }
    const variables = createRecord()
    this.#openValues.push({
      ...recordEntries(variables, this.#readCount() * 2),
      finish: () => onText(decodeText(bytes, variables.encoding)),
      lastKey: undefined,
    })
  }

  #readClassNameThen(onClassName: () => void): void {
    this.#openValues.push({
      remaining: 1,
      receive: () => {},
      finish: onClassName,
    })
  }

  #deliverObject(parent: OpenValue, value: unknown): void {
    this.#objects.push(value)
    deliver(parent, value)
  }

  /** Numbers an object whose value is not read yet. */
  #reserveObject(): number {
    return this.#objects.push(null) - 1
  }

  #readLink<Value>(values: readonly Value[], noun: string): Value {
    const index = this.#readInteger()
    if (index < 0 || index >= values.length) {
      throw new FormatParseError(
        `link references a missing Marshal ${noun}, got: ${index}`,
      )
    }
    return values[index]!
  }

  /** Reads an integer's magnitude, approximated past 2^53. */
  #readBignum(): number {
    const isNegative = this.#cursor.uint8() === CHAR_MINUS
    const digits = this.#readSlice(this.#readCount() * 2)
    let magnitude = 0
    for (let index = digits.length - 1; index >= 0; index--) {
      magnitude = magnitude * 256 + digits[index]!
    }
    return isNegative ? -magnitude : magnitude
  }

  #readByteSequence(): Uint8Array {
    return this.#readSlice(this.#readCount())
  }

  #readCount(): number {
    const count = this.#readInteger()
    if (count < 0) {
      throw new FormatParseError(`negative Marshal length, got: ${count}`)
    }
    return count
  }

  /**
   * Reads an integer of up to 32 bits. Its first byte holds a small integer
   * offset by 5, or how many bytes follow, negated for a negative integer.
   */
  #readInteger(): number {
    const first = (this.#cursor.uint8() << 24) >> 24
    if (first === 0) {
      return 0
    }
    if (first > 4) {
      return first - 5
    }
    if (first < -4) {
      return first + 5
    }
    const size = Math.abs(first)
    let integer = first < 0 ? -(256 ** size) : 0
    for (let index = 0; index < size; index++) {
      integer += this.#cursor.uint8() * 256 ** index
    }
    return integer
  }

  #readType(): string {
    return String.fromCodePoint(this.#cursor.uint8())
  }

  #readSlice(length: number): Uint8Array {
    const start = this.#cursor.skip(length)
    return this.#cursor.bytes.subarray(start, start + length)
  }
}

const deliver = (parent: OpenValue, value: unknown): void => {
  parent.remaining--
  parent.receive(value)
}

type MarshalRecord = Record<string, unknown>

// A plain object would resolve a key such as `toString` to a member of
// `Object.prototype`.
const createRecord = (): MarshalRecord =>
  // `Object.create` returns `any`.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  Object.create(null) as MarshalRecord

/** Receives alternating keys and values into {@link record}. */
const recordEntries = (
  record: MarshalRecord,
  remaining: number,
): OpenValue & Required<Pick<OpenValue, `lastKey`>> => {
  let key = ``
  let isKey = true
  return {
    remaining,
    receive: value => {
      if (isKey) {
        key = recordKey(value)
      } else {
        record[key] = value
      }
      isKey = !isKey
    },
    lastKey: () => key,
  }
}

/** Converts a key as `JSON.generate` does, except for an array or object. */
const recordKey = (value: unknown): string => {
  if (isString(value)) {
    return value
  }
  return isNumber(value) ? String(value) : ``
}

const decodeText = (bytes: Uint8Array, encoding?: unknown): string => {
  if (isString(encoding)) {
    try {
      return new TextDecoder(encoding).decode(bytes)
    } catch {
      // Ruby supports encodings that `TextDecoder` does not.
    }
  }
  return UTF_8_DECODER.decode(bytes)
}

const UTF_8_DECODER = new TextDecoder()

const TYPE_NIL = `0`
const TYPE_TRUE = `T`
const TYPE_FALSE = `F`
const TYPE_FIXNUM = `i`
const TYPE_BIGNUM = `l`
const TYPE_FLOAT = `f`
const TYPE_SYMBOL = `:`
const TYPE_SYMBOL_LINK = `;`
const TYPE_OBJECT_LINK = `@`
const TYPE_INSTANCE_VARIABLES = `I`
const TYPE_STRING = `"`
const TYPE_REGEXP = `/`
const TYPE_ARRAY = `[`
const TYPE_HASH = `{`
const TYPE_HASH_WITH_DEFAULT = `}`
const TYPE_OBJECT = `o`
const TYPE_STRUCT = `S`
const TYPE_USER_CLASS = `C`
const TYPE_EXTENDED = `e`
const TYPE_USER_DEFINED = `u`
const TYPE_USER_MARSHAL = `U`
const TYPE_DATA = `d`
const TYPE_CLASS = `c`
const TYPE_MODULE = `m`
const TYPE_CLASS_OR_MODULE = `M`

const CHAR_MINUS = 0x2d
