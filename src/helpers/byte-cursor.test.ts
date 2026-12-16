import { describe, expect, test } from 'vitest'
import { ByteCursor, ByteCursorEndError } from './byte-cursor.ts'

const cursorOver = (...bytes: number[]): ByteCursor =>
  new ByteCursor(Uint8Array.from(bytes))

describe(`fixed-width numbers`, () => {
  test.each([
    [`uint8`, [0xff], 255],
    [`uint16`, [0x01, 0x80], 0x80_01],
    [`int32`, [0xff, 0xff, 0xff, 0xff], -1],
    [`uint32`, [0xff, 0xff, 0xff, 0xff], 2 ** 32 - 1],
    [`float32`, [0, 0, 0x20, 0x40], 2.5],
    [`float64`, [0, 0, 0, 0, 0, 0, 0x04, 0x40], 2.5],
    [`int64`, [1, 0, 0, 0, 1, 0, 0, 0], 2 ** 32 + 1],
    [`int64`, [0xfe, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff], -2],
  ] as const)(`%s reads %j as %i`, (read, bytes, expected) => {
    const cursor = cursorOver(...bytes)

    expect(cursor[read]()).toBe(expected)
    expect(cursor.remaining).toBe(0)
  })
})

describe(`variable-length integers`, () => {
  test.each([
    [`varUint32`, [0x7f], 127],
    [`varUint32`, [0x80, 0x01], 128],
    [`varUint32`, [0xff, 0xff, 0xff, 0xff, 0x0f], 2 ** 32 - 1],
    [`varInt64`, [0x80, 0x80, 0x80, 0x80, 0x10], 2 ** 32],
    [`varInt64`, [0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x08], 2 ** 52],
    [
      `varInt64`,
      [0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0x01],
      -1,
    ],
  ] as const)(`%s reads %j as %i`, (read, bytes, expected) => {
    const cursor = cursorOver(...bytes)

    expect(cursor[read]()).toBe(expected)
    expect(cursor.remaining).toBe(0)
  })

  test.each([
    [`varUint32`, 5],
    [`varInt64`, 10],
  ] as const)(
    `%s stops an integer without an end at %i bytes`,
    (read, size) => {
      const cursor = new ByteCursor(new Uint8Array(100).fill(0xff))

      expect(() => cursor[read]()).toThrow(
        `cannot read an integer of more than ${size} bytes`,
      )
    },
  )
})

describe(`strings`, () => {
  test(`utf8 reads a string of a byte length`, () => {
    const bytes = new TextEncoder().encode(`é!`)

    expect(new ByteCursor(bytes).utf8(2)).toBe(`é`)
  })

  test(`nullTerminatedUtf16 reads up to the null character and skips it`, () => {
    // A character whose low byte is zero, then one whose high byte is.
    const cursor = cursorOver(0x00, 0x01, 0x41, 0x00, 0x00, 0x00, 0x07)

    expect(cursor.nullTerminatedUtf16()).toBe(`\u{100}A`)
    expect(cursor.uint8()).toBe(7)
  })
})

describe(`the end of the range`, () => {
  test.each([
    [`an integer`, (cursor: ByteCursor) => cursor.uint32()],
    [`a string longer than the range`, (cursor: ByteCursor) => cursor.utf8(4)],
    [
      `a string without a null character`,
      (cursor: ByteCursor) => cursor.nullTerminatedUtf16(),
    ],
    [`a negative count`, (cursor: ByteCursor) => cursor.skip(-1)],
    [`a range past the bytes`, (cursor: ByteCursor) => cursor.seek(0, 9)],
  ])(`throws for %s`, (_, read) => {
    const bytes = Uint8Array.of(1, 1, 1, 1, 1, 1)
    const cursor = new ByteCursor(bytes, 1, 4)

    expect(() => read(cursor)).toThrow(ByteCursorEndError)
  })
})
