import { describe, expect, test } from 'vitest'
import { RUST_LOCATION_MATCH_RULES } from './rust.ts'
import { matchEntryFromRules } from './spec.ts'
import { relativeEntry } from './testing.ts'

describe(`RUST_LOCATION_MATCH_RULES`, () => {
  const matchEntry = matchEntryFromRules({
    location: RUST_LOCATION_MATCH_RULES,
  })

  test.each([
    {
      scenario: `a registry crate's version`,
      path: `/home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json-1.0.140/src/de.rs`,
      expected: `/home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json/src/de.rs`,
    },
    {
      scenario: `a registry crate's pre-release version`,
      path: `/home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/tokio-util-0.8.0-alpha.1/src/codec.rs`,
      expected: `/home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/tokio-util/src/codec.rs`,
    },
    {
      scenario: `a Cargo build script's hash`,
      path: `/app/target/release/build/web-compiler-${`a`.repeat(16)}/out/parser.rs`,
      expected: `/app/target/release/build/web-compiler/out/parser.rs`,
    },
    {
      scenario: `a rustc commit hash`,
      path: `/rustc/${`a`.repeat(40)}/library/std/src/rt.rs`,
      expected: `/rustc/library/std/src/rt.rs`,
    },
  ])(`strip $scenario`, ({ path, expected }) => {
    expect(matchEntry(relativeEntry(`f`, path))).toStrictEqual({
      location: expected,
    })
  })

  test(`leave a hashed build directory Cargo did not write unchanged`, () => {
    const path = `/app/build/main-${`a`.repeat(16)}/index.js`

    expect(matchEntry(relativeEntry(`f`, path))).toBeUndefined()
  })
})
