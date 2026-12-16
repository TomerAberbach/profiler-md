import { describe, expect, test } from 'vitest'
import { matchEntryFromRules } from './spec.ts'
import {
  rustRepositoryCategory,
  SYMBOL_SERVER_LOCATION_MATCH_RULES,
} from './symbol-servers.ts'
import { absoluteEntry } from './testing.ts'

describe(`SYMBOL_SERVER_LOCATION_MATCH_RULES`, () => {
  const matchEntry = matchEntryFromRules({
    location: SYMBOL_SERVER_LOCATION_MATCH_RULES,
  })

  test.each([
    {
      scenario: `a Git revision`,
      url: `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747`,
      expected: `git:github.com/rust-lang/rust:library/std/src/rt.rs`,
    },
    {
      scenario: `a Mercurial revision`,
      url: `hg:hg.mozilla.org/mozilla-central:js/src/jsapi.cpp:af35c5a76c`,
      expected: `hg:hg.mozilla.org/mozilla-central:js/src/jsapi.cpp`,
    },
    {
      scenario: `a generated source's digest`,
      url: `s3:gecko-generated-sources:5aa303c5/toolkit/metrics.rs:`,
      expected: `s3:gecko-generated-sources:toolkit/metrics.rs`,
    },
  ])(`strip $scenario`, ({ url, expected }) => {
    expect(matchEntry(absoluteEntry(`f`, url))).toStrictEqual({
      location: expected,
    })
  })

  test(`leave a page's URL unchanged`, () => {
    expect(
      matchEntry(absoluteEntry(`f`, `https://example.com/app.js`)),
    ).toBeUndefined()
  })
})

describe(`rustRepositoryCategory`, () => {
  test.each([
    {
      scenario: `a source of the Rust repository is stdlib`,
      url: `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747`,
      expected: `stdlib`,
    },
    {
      scenario: `another repository's source has no category`,
      url: `git:github.com/mozilla-firefox/firefox:js/src/jsapi.cpp:af35c5a7`,
      expected: undefined,
    },
  ])(`$scenario`, ({ url, expected }) => {
    expect(rustRepositoryCategory(absoluteEntry(`f`, url))).toBe(expected)
  })
})
