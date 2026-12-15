import { describe, expect, test } from 'vitest'
import { ByteCursor } from '../helpers/byte-cursor.ts'
import {
  beginObject,
  readFastSerializationHeader,
} from './fast-serialization.ts'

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

  test(`returns undefined for a null reference`, () => {
    expect(beginObject(cursorOver(1))).toBeUndefined()
  })

  test.each([
    [[9], `expected the start of an object, got: 9`],
    [[5, 5, 5], `expected the object tag 1, got: 5`],
  ])(`rejects the tags %j`, (tags, reason) => {
    expect(() => beginObject(cursorOver(...tags))).toThrow(reason)
  })
})
