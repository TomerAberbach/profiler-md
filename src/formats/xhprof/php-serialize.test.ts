import { describe, expect, test } from 'vitest'
import { FormatParseError } from '../error.ts'
import {
  arrayEnd,
  arrayStart,
  PhpSerializeEndError,
  PhpSerializeReader,
} from './php-serialize.ts'

const readerOf = (text: string): PhpSerializeReader =>
  new PhpSerializeReader(new TextEncoder().encode(text))

describe(`readValue`, () => {
  test.each([
    { type: `an integer`, text: `i:42;`, value: 42 },
    { type: `a negative integer`, text: `i:-7;`, value: -7 },
    { type: `a float`, text: `d:0.5;`, value: 0.5 },
    { type: `a float with an exponent`, text: `d:1.0E+25;`, value: 1e25 },
    { type: `infinity`, text: `d:INF;`, value: Infinity },
    { type: `negative infinity`, text: `d:-INF;`, value: -Infinity },
    { type: `a float that is not a number`, text: `d:NAN;`, value: Number.NaN },
    { type: `true`, text: `b:1;`, value: true },
    { type: `false`, text: `b:0;`, value: false },
    { type: `null`, text: `N;`, value: null },
    { type: `an empty string`, text: `s:0:"";`, value: `` },
    {
      type: `a string measured in bytes`,
      text: `s:7:"żółw";`,
      value: `żółw`,
    },
    {
      type: `a string containing a quote and a semicolon`,
      text: `s:4:"a";b";`,
      value: `a";b`,
    },
  ])(`reads $type`, ({ text, value }) => {
    expect(readerOf(text).readValue()).toBe(value)
  })

  test.each([
    { scenario: `an object`, text: `O:8:"stdClass":0:{}` },
    { scenario: `a reference`, text: `R:1;` },
    { scenario: `an integer with trailing text`, text: `i:4x;` },
    {
      scenario: `an integer longer than any number`,
      text: `i:${`1`.repeat(2000)}`,
    },
    { scenario: `a string longer than its length`, text: `s:1:"ab";` },
    { scenario: `a negative length`, text: `s:-1:"";` },
    { scenario: `other text`, text: `hello` },
  ])(`throws for $scenario`, ({ text }) => {
    expect(() => readerOf(text).readValue()).toThrow(FormatParseError)
    expect(() => readerOf(text).readValue()).not.toThrow(PhpSerializeEndError)
  })

  test.each([
    { scenario: `nothing`, text: `` },
    { scenario: `half an integer`, text: `i:4` },
    {
      scenario: `a string shorter than its length`,
      text: `s:99999999999:"a";`,
    },
  ])(`throws an end error for $scenario`, ({ text }) => {
    expect(() => readerOf(text).readValue()).toThrow(PhpSerializeEndError)
  })
})

describe(`readKey`, () => {
  test(`reads an array's keys up to its end, whatever length it declares`, () => {
    const reader = readerOf(`a:1:{i:5;N;s:9:"__proto__";N;}`)

    const read = [
      reader.readValue(),
      reader.readKey(),
      reader.readValue(),
      reader.readKey(),
      reader.readValue(),
      reader.readKey(),
    ]

    expect(read).toStrictEqual([
      arrayStart,
      5,
      null,
      `__proto__`,
      null,
      arrayEnd,
    ])
  })

  test(`throws for a key of another type`, () => {
    const reader = readerOf(`a:1:{d:0.5;N;}`)
    reader.readValue()

    expect(() => reader.readKey()).toThrow(
      `the serialized PHP data must have an array key at byte 5`,
    )
  })
})

describe(`skipArray`, () => {
  test(`skips arrays nested deeper than the call stack`, () => {
    const depth = 100_000
    const reader = readerOf(
      `a:2:{i:0;${`a:1:{i:0;`.repeat(depth)}N;${`}`.repeat(depth)}i:1;i:8;}`,
    )
    reader.readValue()
    reader.readKey()
    reader.readValue()

    reader.skipArray()

    expect([reader.readKey(), reader.readValue()]).toStrictEqual([1, 8])
  })
})
