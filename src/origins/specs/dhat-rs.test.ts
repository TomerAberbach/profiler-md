import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { dhatRsOriginSpec } from './dhat-rs.ts'

describe(`detection`, () => {
  test(`the dhat parser's mode origin hint resolves to dhat-rs`, () => {
    expect(
      determineOrigin({
        format: `dhat`,
        entries: [relativeEntry(`app::main`, `app/src/main.rs`)],
        hint: `dhat-rs`,
      }),
    ).toBe(`dhat-rs`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = dhatRsOriginSpec

  test.each([
    {
      scenario: `a standard library function`,
      entry: relativeEntry(`alloc::vec::Vec<T,A>::push`, `src/vec/mod.rs`),
      category: `stdlib`,
    },
    {
      scenario: `a standard library function without a location`,
      entry: relativeEntry(`std::sys::sync::once::Once::call`),
      category: `stdlib`,
    },
    {
      scenario: `a method of a standard library type in angle brackets`,
      entry: relativeEntry(`<alloc::vec::Vec<u8>>::push`, `src/vec/mod.rs`),
      category: `stdlib`,
    },
    {
      scenario: `a method of a program's type in angle brackets`,
      entry: relativeEntry(`<app::Scene>::draw`, `app/src/scene.rs`),
      category: `ours`,
    },
    {
      scenario: `a standard library trait for a standard library type`,
      entry: relativeEntry(
        `<alloc::alloc::Global as core::alloc::Allocator>::allocate`,
        `alloc/src/alloc.rs`,
      ),
      category: `stdlib`,
    },
    {
      scenario: `a program's trait for a standard library type`,
      entry: relativeEntry(
        `<alloc::vec::Vec<T> as app::Draw>::draw`,
        `app/src/draw.rs`,
      ),
      category: `ours`,
    },
    {
      scenario: `a standard library trait for a program's type`,
      entry: relativeEntry(
        `<app::Scene as core::clone::Clone>::clone`,
        `app/src/scene.rs`,
      ),
      category: `ours`,
    },
    {
      scenario: `a registry crate's function`,
      entry: relativeEntry(
        `serde_json::de::from_str`,
        `serde_json-1.0.140/src/de.rs`,
      ),
      category: `third-party`,
    },
    {
      scenario: `a function without a location`,
      entry: relativeEntry(`_start`),
      category: `native`,
    },
  ])(`$scenario is $category`, ({ entry, category }) => {
    expect(categorizeFunction(entry)).toBe(category)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = dhatRsOriginSpec

  test(`strips a registry crate's version`, () => {
    expect(
      matchEntry(
        relativeEntry(
          `serde_json::de::from_str`,
          `serde_json-1.0.140/src/de.rs`,
        ),
      ),
    ).toStrictEqual({ location: `serde_json/src/de.rs` })
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = dhatRsOriginSpec

  test.each([
    `<dhat::Alloc as core::alloc::global::GlobalAlloc>::alloc`,
    `dhat::ad_hoc_event`,
  ])(`drops the profiler's own %s`, name => {
    expect(normalizeStackFrame({ name })).toBeNull()
  })

  test.each([`app::dhat::draw`, `dhatch::draw`, undefined])(
    `keeps %s`,
    name => {
      const frame = { name }

      expect(normalizeStackFrame(frame)).toStrictEqual(frame)
    },
  )
})
