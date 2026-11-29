import { expect, test } from 'vitest'
import { toVisible } from './visible.ts'

test.each([
  { scenario: `a C0 control character`, value: `\0`, expected: `\u{2400}` },
  {
    scenario: `the last C0 control character`,
    value: `\u{1F}`,
    expected: `\u{241F}`,
  },
  { scenario: `a vertical tab`, value: `\v`, expected: `\u{240B}` },
  { scenario: `DEL`, value: `\u{7F}`, expected: `\u{2421}` },
  {
    scenario: `the first C1 control character`,
    value: `\u{80}`,
    expected: `<U+0080>`,
  },
  {
    scenario: `the last C1 control character`,
    value: `\u{9F}`,
    expected: `<U+009F>`,
  },
  { scenario: `a line separator`, value: `\u{2028}`, expected: `<U+2028>` },
  {
    scenario: `a paragraph separator`,
    value: `\u{2029}`,
    expected: `<U+2029>`,
  },
  {
    scenario: `a bidirectional embedding`,
    value: `\u{202A}`,
    expected: `<U+202A>`,
  },
  {
    scenario: `a bidirectional override`,
    value: `\u{202E}`,
    expected: `<U+202E>`,
  },
  {
    scenario: `the first bidirectional isolate`,
    value: `\u{2066}`,
    expected: `<U+2066>`,
  },
  {
    scenario: `the last bidirectional isolate`,
    value: `\u{2069}`,
    expected: `<U+2069>`,
  },
  {
    scenario: `the first tag character`,
    value: `\u{E0000}`,
    expected: `<U+E0000>`,
  },
  {
    scenario: `the last tag character`,
    value: `\u{E007F}`,
    expected: `<U+E007F>`,
  },
  {
    scenario: `the first supplementary variation selector`,
    value: `\u{E0100}`,
    expected: `<U+E0100>`,
  },
  {
    scenario: `the last supplementary variation selector`,
    value: `\u{E01EF}`,
    expected: `<U+E01EF>`,
  },
  { scenario: `an Arabic letter mark`, value: `\u{61C}`, expected: `<U+061C>` },
  { scenario: `a left-to-right mark`, value: `\u{200E}`, expected: `<U+200E>` },
  { scenario: `a right-to-left mark`, value: `\u{200F}`, expected: `<U+200F>` },
  { scenario: `a word joiner`, value: `\u{2060}`, expected: `<U+2060>` },
  {
    scenario: `the last invisible operator`,
    value: `\u{2064}`,
    expected: `<U+2064>`,
  },
  { scenario: `a byte order mark`, value: `\u{FEFF}`, expected: `<U+FEFF>` },
])(`replaces $scenario`, ({ value, expected }) => {
  expect(toVisible(`a${value}b${value}c`)).toBe(`a${expected}b${expected}c`)
})

test.each([
  { scenario: `a tab`, value: `a\tb` },
  { scenario: `line endings`, value: `a\nb\r\nc` },
  { scenario: `printable ASCII`, value: ` ~` },
  { scenario: `a no-break space`, value: `a\u{A0}b` },
  { scenario: `a narrow no-break space`, value: `a\u{202F}b` },
  { scenario: `an emoji with a variation selector`, value: `\u{2764}\u{FE0F}` },
  { scenario: `a right-to-left name`, value: `\u{5E9}\u{5DC}` },
  { scenario: `a zero-width space`, value: `a\u{200B}b` },
  { scenario: `a zero-width non-joiner`, value: `a\u{200C}b` },
  { scenario: `a zero-width joiner`, value: `a\u{200D}b` },
  { scenario: `a soft hyphen`, value: `a\u{AD}b` },
])(`keeps $scenario`, ({ value }) => {
  expect(toVisible(value)).toBe(value)
})
