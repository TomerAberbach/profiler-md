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
export const OBJECT_REFERENCE_TAG = 2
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
  if (readString(cursor) !== SIGNATURE) {
    throw new FormatParseError(`missing the ${SIGNATURE} signature`)
  }
}

/**
 * Reads an object's type and leaves {@link cursor} at the object's first field.
 * Returns `undefined` for a null reference in the object's place.
 *
 * A stream writes each type once. {@link types} contains the types read so far
 * by their offset, which a later object of the same type refers to.
 */
export const beginObject = (
  cursor: ByteCursor,
  types = new Map<number, SerializedType>(),
): SerializedType | undefined => {
  const tag = cursor.uint8()
  if (tag === NULL_REFERENCE_TAG) {
    return undefined
  }
  if (tag !== BEGIN_PRIVATE_OBJECT_TAG && tag !== BEGIN_OBJECT_TAG) {
    throw new FormatParseError(`expected the start of an object, got: ${tag}`)
  }

  const typeOffset = cursor.offset
  const typeTag = cursor.uint8()
  if (typeTag === OBJECT_REFERENCE_TAG) {
    return readReference(cursor, types)
  }
  if (typeTag !== BEGIN_PRIVATE_OBJECT_TAG && typeTag !== BEGIN_OBJECT_TAG) {
    throw new FormatParseError(
      `expected the type of an object, got: ${typeTag}`,
    )
  }
  // A type is an object whose own type is null.
  expectTag(cursor, NULL_REFERENCE_TAG)
  const version = cursor.int32()
  const minReaderVersion = cursor.int32()
  const name = readString(cursor) ?? ``
  expectTag(cursor, END_OBJECT_TAG)
  const type = { name, version, minReaderVersion }
  types.set(typeOffset, type)
  return type
}

/**
 * Reads the offset after an {@link OBJECT_REFERENCE_TAG} and returns the object
 * of {@link objects}, by offset, that starts there.
 */
export const readReference = <Value>(
  cursor: ByteCursor,
  objects: ReadonlyMap<number, Value>,
): Value => {
  const offset = cursor.uint32()
  const object = objects.get(offset)
  if (object === undefined) {
    throw new FormatParseError(
      `expected an object at the referenced offset, got: ${offset}`,
    )
  }
  return object
}

/**
 * Reads a string, or `undefined` for null.
 *
 * Its length counts UTF-16 code units, each encoded in UTF-8 by itself, so a
 * surrogate pair takes six bytes.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/FastSerialization/StreamReaderWriter.cs#L405-L436
 */
export const readString = (cursor: ByteCursor): string | undefined => {
  const length = cursor.int32()
  if (length === -1) {
    return undefined
  }

  // Every code unit takes at least one byte.
  if (length > cursor.remaining || isAscii(cursor, length)) {
    return cursor.utf8(length)
  }

  const codeUnits = new Uint16Array(length)
  for (let index = 0; index < length; index++) {
    codeUnits[index] = readCodeUnit(cursor)
  }
  return UTF_16_DECODER.decode(codeUnits)
}

const isAscii = ({ bytes, offset }: ByteCursor, length: number): boolean => {
  const end = offset + length
  while (offset < end && bytes[offset]! < 0x80) {
    offset++
  }
  return offset === end
}

const UTF_16_DECODER = new TextDecoder(`utf-16le`)

const readCodeUnit = (cursor: ByteCursor): number => {
  const first = cursor.uint8()
  if (first < 0x80) {
    return first
  }
  const second = cursor.uint8() & 0x3f
  return first < 0xe0
    ? ((first & 0x1f) << 6) | second
    : ((first & 0x0f) << 12) | (second << 6) | (cursor.uint8() & 0x3f)
}

export const expectTag = (cursor: ByteCursor, expected: number): void => {
  const tag = cursor.uint8()
  if (tag !== expected) {
    throw new FormatParseError(
      `expected the object tag ${expected}, got: ${tag}`,
    )
  }
}
