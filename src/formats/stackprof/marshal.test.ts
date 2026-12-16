import { describe, expect, test } from 'vitest'
import { FormatParseError } from '../error.ts'
import { decodeMarshal } from './marshal.ts'

const bytesOf = (dump: string): Uint8Array =>
  Uint8Array.from(dump, char => char.codePointAt(0)!)

/** Clones the value, whose objects have a null prototype, to plain objects. */
const decodedClone = (dump: string): unknown =>
  structuredClone(decodeMarshal(bytesOf(dump)).value)

// Ruby 3.4 wrote each dump. A dump that ends with a string and a link to it
// shows that the types before it number their objects as Ruby does.
test.each([
  {
    type: `nil, true, and false`,
    dump: `\u{4}\u{8}[\u{8}0TF`,
    value: [null, true, false],
  },
  {
    type: `integers`,
    dump: `\u{4}\u{8}[\u{C}i\u{0}i\u{7F}i\u{80}i\u{1}{i\u{FF}\u{84}i\u{3}\u{0}\u{0}\u{1}i\u{FD}\u{FF}\u{FF}\u{FE}`,
    value: [0, 122, -123, 123, -124, 65_536, -65_537],
  },
  {
    type: `integers past 31 bits`,
    dump: `\u{4}\u{8}[\u{7}l+\u{8}\u{0}\u{0}\u{0}\u{0}\u{0}\u{1}l-\u{8}\u{0}\u{0}\u{0}\u{0}\u{0}\u{1}`,
    value: [2 ** 40, -(2 ** 40)],
  },
  {
    type: `floats`,
    dump: `\u{4}\u{8}[\u{7}f\u{8}1.5f\u{A}-0.25`,
    value: [1.5, -0.25],
  },
  {
    type: `symbols and a link to one`,
    dump: `\u{4}\u{8}[\u{8}:\u{6}a;\u{0}I:\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET`,
    value: [`a`, `a`, `é`],
  },
  {
    type: `strings of several encodings`,
    dump: `\u{4}\u{8}[\u{7}I"\u{6}\u{E9}\u{6}:\u{D}encoding"\u{F}ISO-8859-1I"\u{7}\u{93}\u{FA}\u{6};\u{0}"\u{E}Shift_JIS`,
    value: [`é`, `日`],
  },
  {
    type: `a hash with string, symbol, and integer keys`,
    dump: `\u{4}\u{8}{\u{8}I"\u{9}name\u{6}:\u{6}ETi\u{6}:\u{9}sizei\u{7}i\u{8}i\u{9}`,
    value: { name: 1, size: 2, 3: 4 },
  },
  {
    type: `a hash with a default value`,
    dump: `\u{4}\u{8}}\u{6}:\u{9}sizei\u{6}i\u{0}`,
    value: { size: 1 },
  },
  {
    type: `a struct`,
    dump: `\u{4}\u{8}[\u{8}S:\u{6}S\u{6}:\u{9}sizei\u{6}I"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{7}`,
    value: [{ size: 1 }, `é`, `é`],
  },
  {
    type: `an object`,
    dump: `\u{4}\u{8}[\u{8}o:\u{6}O\u{6}:\u{7}@vi\u{6}I"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{7}`,
    value: [{ '@v': 1 }, `é`, `é`],
  },
  {
    type: `an object with marshal_dump`,
    dump: `\u{4}\u{8}[\u{8}U:\u{7}UM[\u{6}i\u{6}I"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{8}`,
    value: [[1], `é`, `é`],
  },
  {
    type: `an object with _dump`,
    dump: `\u{4}\u{8}[\u{8}Iu:\u{7}UD\u{7}ud\u{6}:\u{6}ETI"\u{7}\u{C3}\u{A9}\u{6};\u{6}T@\u{7}`,
    value: [`ud`, `é`, `é`],
  },
  {
    type: `an instance of a Hash subclass`,
    dump: `\u{4}\u{8}[\u{8}C:\u{7}H2{\u{6}i\u{6}i\u{7}I"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{7}`,
    value: [{ 1: 2 }, `é`, `é`],
  },
  {
    type: `an array extended with a module`,
    dump: `\u{4}\u{8}[\u{8}e:\u{6}M[\u{6}i\u{6}I"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{7}`,
    value: [[1], `é`, `é`],
  },
  {
    type: `an array with instance variables`,
    dump: `\u{4}\u{8}[\u{7}I[\u{6}i\u{C}\u{6}:\u{7}@yI"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{7}`,
    value: [[7], `é`],
  },
  {
    type: `a regular expression`,
    dump: `\u{4}\u{8}[\u{8}I/\u{6}a\u{1}\u{6}:\u{6}EFI"\u{7}\u{C3}\u{A9}\u{6};\u{0}T@\u{7}`,
    value: [`a`, `é`, `é`],
  },
  {
    type: `a class and a module`,
    dump: `\u{4}\u{8}[\u{9}c\u{B}Stringm\u{B}KernelI"\u{7}\u{C3}\u{A9}\u{6}:\u{6}ET@\u{8}`,
    value: [`String`, `Kernel`, `é`, `é`],
  },
])(`decodes $type`, ({ dump, value }) => {
  expect(decodedClone(dump)).toStrictEqual(value)
})

test(`decodes an array that contains itself`, () => {
  const { value } = decodeMarshal(bytesOf(`\u{4}\u{8}[\u{6}@\u{0}`))

  const array: unknown[] = []
  array.push(array)
  expect(value).toStrictEqual(array)
})

test.each([
  { type: `arrays`, start: `[\u{6}`, end: `` },
  { type: `modules extending an object`, start: `e:\u{6}M`, end: `` },
  { type: `instances of a Hash subclass`, start: `C:\u{6}H`, end: `` },
  { type: `objects with marshal_dump`, start: `U:\u{6}U`, end: `` },
  { type: `objects with instance variables`, start: `I`, end: `\u{0}` },
  {
    type: `objects with marshal_dump and instance variables`,
    start: `IU:\u{6}U`,
    end: `\u{0}`,
  },
])(`decodes nesting of $type deeper than the call stack`, ({ start, end }) => {
  const depth = 200_000

  const { cutShort } = decodeMarshal(
    bytesOf(
      `\u{4}\u{8}[\u{7}${start.repeat(depth)}[\u{0}${end.repeat(depth)}T`,
    ),
  )

  expect(cutShort).toBeUndefined()
})

test(`decodes links to nested objects with marshal_dump to the value they dump`, () => {
  expect(
    decodedClone(
      `\u{4}\u{8}[\u{9}U:\u{6}UIU;\u{0}[\u{6}i\u{6}\u{0}@\u{6}@\u{7}T`,
    ),
  ).toStrictEqual([[1], [1], [1], true])
})

test(`reads a key named like a member of Object.prototype as a key`, () => {
  const { value } = decodeMarshal(
    bytesOf(`\u{4}\u{8}{\u{6}:\u{E}__proto__{\u{6}:\u{6}aT`),
  )

  expect(Object.keys(value as object)).toStrictEqual([`__proto__`])
  expect(({} as { a?: unknown }).a).toBeUndefined()
})

test(`ignores the bytes after the value`, () => {
  expect(decodeMarshal(bytesOf(`\u{4}\u{8}T\n`))).toStrictEqual({ value: true })
})

describe(`a dump cut short`, () => {
  test(`decodes to the values before its end`, () => {
    expect(
      decodeMarshal(
        bytesOf(`\u{4}\u{8}[\u{8}T[\u{8}T{\u{7}:\u{9}sizeT:\u{6}bi`),
      ),
    ).toMatchObject({
      value: [true, [true, { size: true }]],
      cutShort: {
        endsBefore: `the end of its Marshal dump`,
        openPath: [1, 1],
      },
    })
  })

  test.each([
    { scenario: `an array`, dump: `[\u{4}\u{FF}\u{FF}\u{FF}\u{7F}`, value: [] },
    { scenario: `a hash`, dump: `{\u{4}\u{FF}\u{FF}\u{FF}\u{7F}`, value: {} },
  ])(
    `decodes $scenario whose length exceeds the bytes to what it contains`,
    ({ dump, value }) => {
      expect(decodedClone(`\u{4}\u{8}${dump}`)).toStrictEqual(value)
    },
  )
})

test.each([
  {
    scenario: `another version`,
    dump: `\u{4}\u{9}0`,
    reason: `unsupported Marshal version, got: 4.9`,
  },
  {
    scenario: `an unknown type`,
    dump: `\u{4}\u{8}[\u{6}?`,
    reason: `unknown Marshal type, got: "?"`,
  },
  {
    scenario: `a link to a missing object`,
    dump: `\u{4}\u{8}[\u{6}@\u{6}`,
    reason: `link references a missing Marshal object, got: 1`,
  },
  {
    scenario: `a link to a missing symbol`,
    dump: `\u{4}\u{8};\u{0}`,
    reason: `link references a missing Marshal symbol, got: 0`,
  },
  {
    scenario: `a negative length`,
    dump: `\u{4}\u{8}[\u{FA}`,
    reason: `negative Marshal length, got: -1`,
  },
  {
    scenario: `a string longer than the bytes`,
    dump: `\u{4}\u{8}"\u{4}\u{FF}\u{FF}\u{FF}\u{7F}`,
    reason: `the input ends before its Marshal value`,
  },
])(`rejects $scenario`, ({ dump, reason }) => {
  expect(() => decodeMarshal(bytesOf(dump))).toThrow(
    new FormatParseError(reason),
  )
})
