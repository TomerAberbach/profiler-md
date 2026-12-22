import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { denoOriginSpec } from './deno.ts'

describe(`detection`, () => {
  test(`prefers Deno over Node when both markers are present`, () => {
    // Deno polyfills `node:` specifiers, so a `node:` entry alone shouldn't beat
    // Deno's `ext:` marker.
    expect(
      determineOrigin({
        format: `v8-cpu-profile`,
        entries: [
          absoluteEntry(`x`, `node:process`),
          absoluteEntry(`y`, `ext:core/01_core.js`),
        ],
      }),
    ).toBe(`deno`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = denoOriginSpec

  test.each([`ext:core/01_core.js`, `deno:runtime`, `node:fs`])(
    `the %s specifier is stdlib`,
    url => {
      expect(categorizeFunction(absoluteEntry(`f`, url))).toBe(`stdlib`)
    },
  )

  test.each([`npm:lodash`, `jsr:@std/path`])(
    `the %s specifier is third-party`,
    url => {
      expect(categorizeFunction(absoluteEntry(`f`, url))).toBe(`third-party`)
    },
  )

  test(`V8 regexp frames are regexp`, () => {
    expect(categorizeFunction(relativeEntry(`RegExp: /a/`))).toBe(`regexp`)
  })
})
