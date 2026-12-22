import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { memrayOriginSpec } from './memray.ts'

describe(`detection`, () => {
  test(`markerless: a capture's own frames resolve it as the format's fallback`, () => {
    expect(
      determineOrigin({
        format: `memray`,
        entries: [relativeEntry(`main`, `/src/app/main.py`)],
      }),
    ).toBe(`memray`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = memrayOriginSpec

  test(`an installed package's frame is third-party`, () => {
    expect(
      categorizeFunction(
        relativeEntry(
          `format_str`,
          `/venv/lib/python3.11/site-packages/black/__init__.py`,
        ),
      ),
    ).toBe(`third-party`)
  })
})
