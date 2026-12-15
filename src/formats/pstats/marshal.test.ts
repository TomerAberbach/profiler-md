import { describe, expect, test } from 'vitest'
import { ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { MarshalReader, OPAQUE } from './marshal.ts'
import { bytesOfHex } from './testing.ts'

const read = (hex: string) => new MarshalReader(bytesOfHex(hex))

describe(`readValue`, () => {
  // Each hex string is what `marshal.dumps` returned for the value.
  test.each([
    { python: `None`, hex: `4e`, expected: null },
    { python: `True`, hex: `54`, expected: true },
    { python: `False`, hex: `46`, expected: false },
    { python: `...`, hex: `2e`, expected: OPAQUE },
    { python: `-2`, hex: `e9feffffff`, expected: -2 },
    {
      python: `2 ** 40`,
      hex: `ec03000000000000000004`,
      expected: 1_099_511_627_776,
    },
    {
      python: `-(2 ** 40)`,
      hex: `ecfdffffff000000000004`,
      expected: -1_099_511_627_776,
    },
    { python: `1.5`, hex: `e7000000000000f83f`, expected: 1.5 },
    { python: `1.5 in version 0`, hex: `6603312e35`, expected: 1.5 },
    {
      python: `1j`,
      hex: `f90000000000000000000000000000f03f`,
      expected: OPAQUE,
    },
    { python: `1j in version 0`, hex: `7801300131`, expected: OPAQUE },
    { python: `'ab'`, hex: `da026162`, expected: `ab` },
    {
      python: `'\\ufeffa'`,
      hex: `f504000000efbbbf61`,
      expected: `\u{FEFF}a`,
    },
    { python: `'é'`, hex: `f402000000c3a9`, expected: `é` },
    {
      python: `b'ab'`,
      hex: `f3020000006162`,
      expected: new Uint8Array([0x61, 0x62]),
    },
    { python: `(1, 2)`, hex: `a902e901000000e902000000`, expected: [1, 2] },
    {
      python: `(1, 2) in version 0`,
      hex: `280200000069010000006902000000`,
      expected: [1, 2],
    },
    { python: `[1]`, hex: `db01000000e901000000`, expected: [1] },
    {
      python: `frozenset({1})`,
      hex: `be01000000e901000000`,
      expected: [1],
    },
    {
      python: `(x, x)`,
      hex: `2902da036162637200000000`,
      expected: [`abc`, `abc`],
    },
    {
      python: `(x, x) in Python 2`,
      hex: `280200000074030000006162635200000000`,
      expected: [`abc`, `abc`],
    },
  ])(`reads $python`, ({ hex, expected }) => {
    expect(read(hex).readValue()).toStrictEqual(expected)
  })

  // Each is `compile('x', 'a.py', 'exec')` followed by the integer 7.
  test.each([
    {
      version: `2.7`,
      hex: `63000000000000000001000000400000007308000000650000016400005328010000004e28010000007401000000782800000000280000000028000000007304000000612e707974080000003c6d6f64756c653e010000007400000000`,
    },
    {
      version: `3.7`,
      hex: `e300000000000000000000000001000000400000007308000000650001006400530029014e2901da0178a90072020000007202000000fa04612e7079da083c6d6f64756c653e01000000f300000000`,
    },
    {
      version: `3.9`,
      hex: `e30000000000000000000000000000000001000000400000007308000000650001006400530029014e2901da0178a90072020000007202000000fa04612e7079da083c6d6f64756c653e01000000f300000000`,
    },
    {
      version: `3.12`,
      hex: `e30000000000000000000000000100000000000000f308000000970065000100790029014e2901da0178a900f300000000fa04612e7079da083c6d6f64756c653e7206000000010000007308000000f003010101da00017204000000`,
    },
  ])(`reads a code object of Python $version`, ({ hex }) => {
    const reader = read(`${hex}6907000000`)

    const code = reader.readValue()

    expect(code).toMatchObject({ name: `<module>` })
    expect(reader.readValue()).toBe(7)
  })

  test.each([
    { scenario: `a string longer than the input`, hex: `75ffffff7f61` },
    { scenario: `a tuple longer than the input`, hex: `28ffffff7f4e` },
    { scenario: `an integer longer than the input`, hex: `6cffffff7f0000` },
    { scenario: `a dictionary with no end`, hex: `7b4e4e` },
    { scenario: `an empty input`, hex: `` },
  ])(`throws at the end of the bytes for $scenario`, ({ hex }) => {
    expect(() => read(hex).readValue()).toThrow(ByteCursorEndError)
  })

  test.each([
    {
      scenario: `an unknown type code`,
      hex: `01`,
      message: `unrecognized marshal type code, got: 0x1`,
    },
    {
      scenario: `a negative length`,
      hex: `75ffffffff`,
      message: `negative marshal length, got: -1`,
    },
    {
      scenario: `a reference to a missing value`,
      hex: `7205000000`,
      message: `marshal reference to a missing value, got: 5`,
    },
    {
      scenario: `a null outside a dictionary`,
      hex: `290130`,
      message: `expected a marshal value, got: null`,
    },
    {
      scenario: `tuples nested past the limit`,
      hex: `2901`.repeat(100_000),
      message: `marshal data nested more than 500 levels deep`,
    },
    {
      scenario: `dictionaries nested past the limit`,
      hex: `7b`.repeat(100_000),
      message: `marshal data nested more than 500 levels deep`,
    },
  ])(`rejects $scenario`, ({ hex, message }) => {
    expect(() => read(hex).readValue()).toThrow(message)
  })
})
