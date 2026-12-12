import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../modalities/stack-frame.ts'
import { nativeMatchEntry, nativeNormalizeStackFrame } from './native.ts'
import { absoluteEntry } from './testing.ts'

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
