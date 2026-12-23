import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../modalities/stack-frame.ts'
import {
  nativeMatchEntry,
  nativeNormalizeStackFrame,
  nativeToolchainCategory,
} from './native.ts'
import { absoluteEntry, relativeEntry } from './testing.ts'

const RUSTC_COMMIT = `59807616e1fa2540724bfbac14d7976d7e4a3860`

describe(`nativeToolchainCategory`, () => {
  test.each([
    {
      code: `the Rust standard library`,
      name: `core::iter::range::next`,
      path: `/rustc/${RUSTC_COMMIT}/library/core/src/iter/range.rs`,
      expected: `stdlib`,
    },
    {
      code: `a Cargo dependency in a system directory`,
      name: `serde_json::de::from_str`,
      path: `/usr/local/lib/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json-1.0.140/src/de.rs`,
      expected: `third-party`,
    },
    {
      code: `a Go module in the module cache`,
      name: `github.com/spf13/cobra.(*Command).Execute`,
      path: `/root/go/pkg/mod/github.com/spf13/cobra@v1.9.1/command.go`,
      expected: `third-party`,
    },
    {
      code: `a Go standard library in the module cache`,
      name: `runtime.mallocgc`,
      path: `/root/go/pkg/mod/golang.org/toolchain@v0.0.1-go1.24.0.linux-arm64/src/runtime/malloc.go`,
      expected: `stdlib`,
    },
    {
      code: `the Zig standard library in a system directory`,
      name: `mem.eql`,
      path: `/usr/lib/zig/lib/std/mem.zig`,
      expected: `stdlib`,
    },
    {
      code: `a Swift standard library specialization`,
      name: `$sSayxGSTsST12makeIteratorSTQzyFTW`,
      path: `/src/main.swift`,
      expected: `stdlib`,
    },
  ])(`$code is $expected`, ({ name, path, expected }) => {
    expect(nativeToolchainCategory(relativeEntry(name, path))).toBe(expected)
  })

  test(`the Rust standard library at a symbol server's path is stdlib`, () => {
    expect(
      nativeToolchainCategory(
        absoluteEntry(
          `core::iter::range::next`,
          `git:github.com/rust-lang/rust:library/core/src/iter/range.rs:${RUSTC_COMMIT}`,
        ),
      ),
    ).toBe(`stdlib`)
  })

  test(`leaves the program's own code to the origin`, () => {
    expect(
      nativeToolchainCategory(relativeEntry(`main`, `/app/src/main.rs`)),
    ).toBeUndefined()
  })
})

describe(`nativeMatchEntry`, () => {
  test.each([
    [
      `a Rust registry crate`,
      `file:///home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json-1.0.140/src/de.rs`,
      `file:///home/alice/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json/src/de.rs`,
    ],
    [
      `a Go module`,
      `file:///home/alice/go/pkg/mod/github.com/spf13/cobra@v1.9.1/command.go`,
      `file:///home/alice/go/pkg/mod/github.com/spf13/cobra/command.go`,
    ],
  ])(`strips the version of %s`, (_description, url, expected) => {
    expect(nativeMatchEntry(absoluteEntry(`f`, url))).toStrictEqual({
      location: expected,
    })
  })

  test.each([
    [`a program's own source`, `file:///home/alice/app/src/main.rs`],
    [`a C library's source`, `file:///usr/src/zstd-1.5.6/lib/zstd.c`],
  ])(`leaves %s unchanged`, (_description, url) => {
    expect(nativeMatchEntry(absoluteEntry(`f`, url))).toBeUndefined()
  })
})

describe(`nativeNormalizeStackFrame`, () => {
  test(`drops the Swift compiler's placeholder path`, () => {
    expect(
      nativeNormalizeStackFrame({
        name: `$s7profile4mainyyFTf4n_g`,
        definition: { type: `file`, urlOrPath: `/<compiler-generated>` },
      }),
    ).toStrictEqual({ name: `$s7profile4mainyyFTf4n_g` })
  })

  test(`leaves a located frame unchanged`, () => {
    const input: StackFrame = {
      name: `main`,
      definition: { type: `file`, urlOrPath: `/app/main.cc` },
    }

    expect(nativeNormalizeStackFrame(input)).toBe(input)
  })
})
