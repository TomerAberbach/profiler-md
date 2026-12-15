import { describe, expect, test } from 'vitest'
import { ByteCursor } from '../helpers/byte-cursor.ts'
import {
  beginObject,
  readFastSerializationHeader,
  readString,
} from './fast-serialization.ts'
import type { SerializedType } from './fast-serialization.ts'

const cursorOver = (...bytes: number[]): ByteCursor =>
  new ByteCursor(Uint8Array.from(bytes))

const int32 = (value: number): number[] => [value, 0, 0, 0]

const text = (value: string): number[] => [
  ...int32(value.length),
  ...new TextEncoder().encode(value),
]

describe(`readFastSerializationHeader`, () => {
  test(`reads the signature`, () => {
    const cursor = cursorOver(...text(`!FastSerialization.1`))

    readFastSerializationHeader(cursor)

    expect(cursor.remaining).toBe(0)
  })

  test(`rejects another signature`, () => {
    const cursor = cursorOver(...text(`!FastSerialization.2`))

    expect(() => readFastSerializationHeader(cursor)).toThrow(
      `missing the !FastSerialization.1 signature`,
    )
  })
})

describe(`beginObject`, () => {
  test(`reads the type and stops at the first field`, () => {
    const cursor = cursorOver(
      5,
      5,
      1,
      ...int32(4),
      ...int32(2),
      ...text(`Trace`),
      6,
      42,
    )

    expect(beginObject(cursor)).toStrictEqual({
      name: `Trace`,
      version: 4,
      minReaderVersion: 2,
    })
    expect(cursor.uint8()).toBe(42)
  })

  test(`reads a type the stream wrote for an earlier object`, () => {
    const type = [5, 1, ...int32(4), ...int32(2), ...text(`Trace`), 6]
    const cursor = cursorOver(5, ...type, 4, 2, ...int32(1), 42)
    const types = new Map<number, SerializedType>()
    const earlierType = beginObject(cursor, types)

    expect(beginObject(cursor, types)).toBe(earlierType)
    expect(cursor.uint8()).toBe(42)
  })

  test(`returns undefined for a null reference`, () => {
    expect(beginObject(cursorOver(1))).toBeUndefined()
  })

  test.each([
    [[9], `expected the start of an object, got: 9`],
    [[5, 9], `expected the type of an object, got: 9`],
    [[5, 5, 5], `expected the object tag 1, got: 5`],
    [
      [5, 2, ...int32(7)],
      `expected an object at the referenced offset, got: 7`,
    ],
  ])(`rejects the tags %j`, (tags, reason) => {
    expect(() => beginObject(cursorOver(...tags))).toThrow(reason)
  })
})

describe(`readString`, () => {
  test.each([
    { scenario: `null`, bytes: [255, 255, 255, 255], value: undefined },
    { scenario: `an empty string`, bytes: int32(0), value: `` },
    { scenario: `ASCII characters`, bytes: text(`Trace`), value: `Trace` },
    {
      scenario: `characters of two and three bytes, counted once each`,
      bytes: [...int32(3), 0x61, 0xc3, 0xb6, 0xe6, 0x97, 0xa5],
      value: `aö日`,
    },
    {
      scenario: `a surrogate pair of three bytes each`,
      bytes: [...int32(2), 0xed, 0xa0, 0xbd, 0xed, 0xb8, 0x80],
      value: `\u{1F600}`,
    },
  ])(`reads $scenario`, ({ bytes, value }) => {
    const cursor = cursorOver(...bytes)

    expect(readString(cursor)).toBe(value)
    expect(cursor.remaining).toBe(0)
  })
})
