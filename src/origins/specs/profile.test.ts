import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { profileOriginSpec } from './profile.ts'

test(`detects profile by the parser's origin hint`, () => {
  expect(
    determineOrigin({
      format: `pstats`,
      hint: `profile`,
      entries: [relativeEntry(`main`, `/src/app.py`)],
    }),
  ).toBe(`profile`)
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = profileOriginSpec

  test(`drops the placeholder file of a call profile simulates`, () => {
    expect(
      normalizeStackFrame({
        name: `main()`,
        definition: { type: `file`, urlOrPath: `profile` },
      }),
    ).toStrictEqual({ name: `main()` })
  })

  test(`keeps a source file`, () => {
    const input = {
      name: `main`,
      definition: { type: `file`, urlOrPath: `/src/profile.py` },
    } as const

    expect(normalizeStackFrame(input)).toStrictEqual(input)
  })
})
