import { ByteBuffer } from '../../helpers/testing.ts'

/**
 * A Python value to marshal: a number with no fraction is an `int`, a string a
 * `str`, an array a tuple, and a map a dictionary. Bytes are a value already
 * marshaled.
 */
export type PythonValue =
  | boolean
  | number
  | string
  | Uint8Array
  | readonly PythonValue[]
  | Map<PythonValue, PythonValue>

/** Marshals a value as Python 3 does, without back-references. */
export const marshalOf = (value: PythonValue): Uint8Array => {
  const writer = new ByteBuffer()
  writeValue(writer, value)
  return writer.toBytes()
}

const writeValue = (writer: ByteBuffer, value: PythonValue): void => {
  if (value instanceof Uint8Array) {
    writer.bytes(value)
  } else if (typeof value === `boolean`) {
    writer.bytes(ascii(value ? `T` : `F`))
  } else if (typeof value === `number`) {
    if (Number.isSafeInteger(value)) {
      writer.bytes(ascii(`i`))
      writer.uint32(value >>> 0)
    } else {
      writer.bytes(ascii(`g`))
      const bytes = new Uint8Array(8)
      new DataView(bytes.buffer).setFloat64(0, value, true)
      writer.bytes(bytes)
    }
  } else if (typeof value === `string`) {
    const bytes = new TextEncoder().encode(value)
    writer.bytes(ascii(`u`))
    writer.uint32(bytes.length)
    writer.bytes(bytes)
  } else if (value instanceof Map) {
    writer.bytes(ascii(`{`))
    for (const [key, entryValue] of value) {
      writeValue(writer, key)
      writeValue(writer, entryValue)
    }
    writer.bytes(ascii(`0`))
  } else {
    writer.bytes(ascii(`)`))
    writer.byte(value.length)
    for (const element of value) {
      writeValue(writer, element)
    }
  }
}

const ascii = (text: string): Uint8Array => new TextEncoder().encode(text)

/** A function of a pstats file, whose callers are keyed like {@link key}. */
export type PstatsFunctionValue = {
  key: readonly PythonValue[]

  /**
   * The primitive call count, the call count, the self seconds, and the total
   * seconds.
   */
  stats: readonly [number, number, number, number]
  callers?: [key: PythonValue, value: PythonValue][]
}

export const makePstats = (
  functions: readonly PstatsFunctionValue[],
  { isSampled = false }: { isSampled?: boolean } = {},
): Uint8Array =>
  marshalOf(
    new Map<PythonValue, PythonValue>([
      ...functions.map(
        ({ key, stats, callers = [] }): [PythonValue, PythonValue] => [
          key,
          [...stats, new Map(callers)],
        ],
      ),
      ...(isSampled
        ? [[[`__sampled__`], true] satisfies [PythonValue, PythonValue]]
        : []),
    ]),
  )

export const bytesOfHex = (hex: string): Uint8Array =>
  new Uint8Array(Buffer.from(hex, `hex`))
