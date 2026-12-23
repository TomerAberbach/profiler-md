import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { gperftoolsOriginSpec } from './gperftools.ts'

describe(`detection`, () => {
  test(`markerless: an undetected pprof input falls back past gperftools`, () => {
    expect(
      determineOrigin({
        format: `pprof`,
        entries: [relativeEntry(`main`, `/home/user/app/main.cc`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = gperftoolsOriginSpec

  // A toolchain header is the standard library's own source.
  test(`a system-include source is stdlib`, () => {
    expect(
      categorizeFunction(
        relativeEntry(`std::string::size`, `/usr/include/c++/12/string`),
      ),
    ).toBe(`stdlib`)
  })

  test.each([
    { mapping: `[vdso]`, expected: `kernel` },
    { mapping: `[anon:jit]`, expected: `jit` },
  ])(
    `an address in the $mapping mapping is $expected`,
    ({ mapping, expected }) => {
      expect(categorizeFunction(logicalEntry(`0x1000`, mapping))).toBe(expected)
    },
  )

  test(`a Zig toolchain source is stdlib`, () => {
    expect(
      categorizeFunction(
        relativeEntry(`mem.copyForwards`, `/opt/zig/lib/std/mem.zig`),
      ),
    ).toBe(`stdlib`)
  })
})
