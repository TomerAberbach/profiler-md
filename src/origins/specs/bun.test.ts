import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { bunOriginSpec } from './bun.ts'

describe(`detection`, () => {
  test(`detects Bun by its JavaScriptCore module-loader builtins`, () => {
    expect(
      determineOrigin({
        format: `v8-cpu-profile`,
        entries: [relativeEntry(`linkAndEvaluateModule`)],
      }),
    ).toBe(`bun`)
  })

  test(`a user function sharing a JSC builtin name doesn't trigger Bun`, () => {
    // The native builtins have no location; a user function named `loadModule`
    // carries one, so a Node profile isn't misdetected as Bun.
    expect(
      determineOrigin({
        format: `v8-cpu-profile`,
        entries: [
          absoluteEntry(`loadModule`, `file:///app/src/loader.ts`),
          absoluteEntry(`x`, `node:fs`),
        ],
      }),
    ).toBe(`node`)
  })

  test.each([`jsc-heap-snapshot`, `v8-heap-snapshot`] as const)(
    `detects Bun in a %s by its runtime classes`,
    format => {
      expect(
        determineOrigin({
          format,
          entries: [
            relativeEntry(`Object`),
            relativeEntry(`InternalModuleRegistry`),
          ],
        }),
      ).toBe(`bun`)
    },
  )

  test(`a plausible user class name doesn't trigger Bun`, () => {
    // Snapshot nodes are mostly location-less, including instances of
    // user-defined classes, so a name a user might define is not a marker even
    // without a location.
    expect(
      determineOrigin({
        format: `v8-heap-snapshot`,
        entries: [
          relativeEntry(`FileSink`),
          relativeEntry(`NextTickQueue`),
          absoluteEntry(`Socket`, `file:///app/node_modules/ws/lib/socket.js`),
        ],
      }),
    ).toBe(`node`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = bunOriginSpec

  test(`a regular expression's literal is regexp`, () => {
    expect(categorizeFunction(relativeEntry(String.raw`/a\/b+/gu`))).toBe(
      `regexp`,
    )
  })

  test.each([`node:fs`, `bun:sqlite`, `bun:ffi`])(
    `the %s builtin is stdlib`,
    url => {
      expect(categorizeFunction(absoluteEntry(`f`, url))).toBe(`stdlib`)
    },
  )

  test.each([`internal:primordials`, `internal:fs/streams`])(
    `the %s bundled runtime module is stdlib`,
    url => {
      expect(categorizeFunction(absoluteEntry(`f`, url))).toBe(`stdlib`)
    },
  )
})

describe(`heapSnapshotStringValueType`, () => {
  const { heapSnapshotStringValueType } = bunOriginSpec

  test.each([
    {
      scenario: `a concatenated string`,
      value: `ab`,
      category: `concatenated-string`,
      expected: `whole`,
    },
    {
      scenario: `a sliced string`,
      value: `ab`,
      category: `sliced-string`,
      expected: `whole`,
    },
    {
      scenario: `a concatenated string too long to flatten`,
      value: `(concatenated string)`,
      category: `concatenated-string`,
      expected: `unknown`,
    },
    {
      scenario: `a sliced string too long to flatten`,
      value: `(concatenated string)`,
      category: `sliced-string`,
      expected: `unknown`,
    },
    {
      scenario: `a string as long as the limit`,
      value: `x`.repeat(1024),
      category: `string`,
      expected: `prefix`,
    },
  ] as const)(
    `the value of $scenario is $expected`,
    ({ value, category, expected }) => {
      expect(heapSnapshotStringValueType(value, category)).toBe(expected)
    },
  )
})
