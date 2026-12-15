import type { ByteCursor } from '../helpers/byte-cursor.ts'
import { FormatParseError } from './error.ts'

/**
 * The string that names TraceEvent's FastSerialization encoding at the start of
 * every stream in it, after the string's length.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/FastSerialization/FastSerialization.cs
 */
const SIGNATURE = `!FastSerialization.1`

const NULL_REFERENCE_TAG = 1
const BEGIN_OBJECT_TAG = 4
const BEGIN_PRIVATE_OBJECT_TAG = 5
export const END_OBJECT_TAG = 6

/** The type that begins an object. */
export type SerializedType = {
  name: string

  /** The oldest version of the type's reader that can read the object. */
  minReaderVersion: number

  version: number
}

export const readFastSerializationHeader = (cursor: ByteCursor): void => {
  if (cursor.utf8(cursor.int32()) !== SIGNATURE) {
    throw new FormatParseError(`missing the ${SIGNATURE} signature`)
  }
}

/**
 * Reads an object's type and leaves {@link cursor} at the object's first field.
 * Returns `undefined` for a null reference in the object's place.
 */
export const beginObject = (cursor: ByteCursor): SerializedType | undefined => {
  const tag = cursor.uint8()
  if (tag === NULL_REFERENCE_TAG) {
    return undefined
  }
  if (tag !== BEGIN_PRIVATE_OBJECT_TAG && tag !== BEGIN_OBJECT_TAG) {
    throw new FormatParseError(`expected the start of an object, got: ${tag}`)
  }

  expectTag(cursor, BEGIN_PRIVATE_OBJECT_TAG)
  // A type is an object whose own type is null.
  expectTag(cursor, NULL_REFERENCE_TAG)
  const version = cursor.int32()
  const minReaderVersion = cursor.int32()
  const name = cursor.utf8(cursor.int32())
  expectTag(cursor, END_OBJECT_TAG)
  return { name, version, minReaderVersion }
}

export const expectTag = (cursor: ByteCursor, expected: number): void => {
  const tag = cursor.uint8()
  if (tag !== expected) {
    throw new FormatParseError(
      `expected the object tag ${expected}, got: ${tag}`,
    )
  }
}
