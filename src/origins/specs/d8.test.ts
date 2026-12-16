import { describe, expect, test } from 'vitest'
import { determineOrigin } from '../testing.ts'

describe(`detection`, () => {
  test(`detects d8 by its origin hint`, () => {
    expect(
      determineOrigin({ format: `trace-event`, entries: [], hint: `d8` }),
    ).toBe(`d8`)
  })

  test(`markerless: an unhinted trace falls back past d8`, () => {
    expect(determineOrigin({ format: `trace-event`, entries: [] })).toBe(
      `chrome`,
    )
  })
})
