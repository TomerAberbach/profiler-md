import { expect, test } from 'vitest'
import { formatStringValue } from './string.ts'

test.each([
  {
    scenario: `as long as the limit`,
    value: `x`.repeat(50),
    shown: `x`.repeat(50),
  },
  {
    scenario: `past the limit`,
    value: `x`.repeat(51),
    shown: `${`x`.repeat(49)}…`,
  },
  {
    scenario: `whose emoji ends at the limit`,
    value: `${`x`.repeat(47)}😀${`y`.repeat(20)}`,
    shown: `${`x`.repeat(47)}😀…`,
  },
  {
    scenario: `whose emoji the limit falls within`,
    value: `${`x`.repeat(48)}😀${`y`.repeat(20)}`,
    shown: `${`x`.repeat(48)}…`,
  },
  {
    scenario: `with a line ending`,
    value: `a\nb`,
    shown: String.raw`a\nb`,
  },
])(`shows a string $scenario as $shown`, ({ value, shown }) => {
  expect(formatStringValue(value)).toBe(shown)
})
