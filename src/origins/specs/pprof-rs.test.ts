import { describe, expect, test } from 'vitest'
import type { UncategorizedFunctionEntry } from '../../options.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { pprofRsOriginSpec } from './pprof-rs.ts'

describe(`detection`, () => {
  test.each<[string, UncategorizedFunctionEntry]>([
    [
      `a rustc toolchain path`,
      absoluteEntry(
        `f`,
        `file:///rustc/${`a`.repeat(40)}/library/std/src/rt.rs`,
      ),
    ],
    [`a mangled closure name`, relativeEntry(`compiler::run::{{closure}}`)],
  ])(`detects pprof-rs by %s`, (_description, entry) => {
    expect(determineOrigin({ format: `pprof`, entries: [entry] })).toBe(
      `pprof-rs`,
    )
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = pprofRsOriginSpec

  test(`drops the Unknown placeholder path`, () => {
    expect(
      normalizeStackFrame({
        name: `_main`,
        definition: { type: `file`, urlOrPath: `Unknown` },
      }),
    ).toStrictEqual({ name: `_main` })
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = pprofRsOriginSpec

  test.each([
    `file:///rustc/59807616e1fa2540724bfbac14d7976d7e4a3860/library/std/src/rt.rs`,
    `file:///home/u/.rustup/toolchains/stable/lib/rustlib/src/rust/library/core/src/ops/function.rs`,
  ])(`the %s stdlib source is stdlib`, url => {
    expect(categorizeFunction(absoluteEntry(`f`, url))).toBe(`stdlib`)
  })

  test(`Cargo registry dependencies are third-party`, () => {
    expect(
      categorizeFunction(
        absoluteEntry(
          `f`,
          `file:///home/u/.cargo/registry/src/index.crates.io-abc/lalrpop-0.20/src/lib.rs`,
        ),
      ),
    ).toBe(`third-party`)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = pprofRsOriginSpec

  test(`strips a registry crate's version`, () => {
    expect(
      matchEntry(
        absoluteEntry(
          `serde_json::de::from_str`,
          `file:///home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json-1.0.140/src/de.rs`,
        ),
      ),
    ).toStrictEqual({
      location: `file:///home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json/src/de.rs`,
    })
  })
})
