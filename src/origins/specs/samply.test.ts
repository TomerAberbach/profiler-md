import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { samplyOriginSpec } from './samply.ts'

describe(`detection`, () => {
  test(`markerless: detects samply by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `firefox-processed-profile`,
        entries: [relativeEntry(`main`, `/app/server`)],
        hint: `samply`,
      }),
    ).toBe(`samply`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = samplyOriginSpec

  test.each([
    {
      scenario: `a registry crate is third-party`,
      entry: relativeEntry(
        `find`,
        `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/lib.rs`,
      ),
      expected: `third-party`,
    },
    {
      scenario: `the Rust repository is stdlib`,
      entry: absoluteEntry(
        `lang_start`,
        `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747`,
      ),
      expected: `stdlib`,
    },
    {
      scenario: `a system library is native`,
      entry: relativeEntry(`read`, `/usr/lib/aarch64-linux-gnu/libc.so.6`),
      expected: `native`,
    },
    {
      scenario: `a macOS framework is native`,
      entry: relativeEntry(
        `CFRunLoopRunSpecific`,
        `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`,
      ),
      expected: `native`,
    },
    {
      scenario: `an address in the program is ours`,
      entry: relativeEntry(`0x5f800`, `/src/zstd/programs/zstd`),
      expected: `ours`,
    },
  ])(`$scenario`, ({ entry, expected }) => {
    expect(categorizeFunction(entry)).toBe(expected)
  })
})
