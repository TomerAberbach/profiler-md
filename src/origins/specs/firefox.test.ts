import { describe, expect, test } from 'vitest'
import type { Format } from '../../formats/registry.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { firefoxOriginSpec } from './firefox.ts'

const FIREFOX_REPOSITORY = `git:github.com/mozilla-firefox/firefox`

describe(`detection`, () => {
  test(`markerless: detects Firefox by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `firefox-processed-profile`,
        entries: [absoluteEntry(`render`, `https://example.com/app.js`)],
        hint: `firefox`,
      }),
    ).toBe(`firefox`)
  })

  test.each<Format>([`gecko-profile`, `spidermonkey-heap-snapshot`])(
    `resolves %s to firefox when no entries match any origin`,
    format => {
      expect(determineOrigin({ format, entries: [] })).toBe(`firefox`)
    },
  )
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = firefoxOriginSpec

  test(`drops the pseudo-frame every call stack is rooted at`, () => {
    expect(normalizeStackFrame({ name: `(root)` })).toBeNull()
  })

  test(`drops the profiler's own allocator hook`, () => {
    expect(
      normalizeStackFrame({
        name: `replace_malloc(unsigned long)`,
        definition: {
          type: `file`,
          urlOrPath: `${FIREFOX_REPOSITORY}:tools/profiler/core/memory_hooks.cpp:6fef626d`,
        },
      }),
    ).toBeNull()
  })

  test(`keeps a page's function named like the pseudo-frame`, () => {
    const frame = {
      name: `(root)`,
      definition: { type: `file`, urlOrPath: `https://example.com/app.js` },
    } as const

    expect(normalizeStackFrame(frame)).toBe(frame)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = firefoxOriginSpec

  test.each([
    {
      scenario: `an address outside every library is JIT code`,
      entry: relativeEntry(`0x59cac84b394`),
      expected: `jit`,
    },
    {
      scenario: `the label of a nursery collection is the garbage collector`,
      entry: relativeEntry(`Minor GC`),
      expected: `garbage-collector`,
    },
    {
      scenario: `the label of a cycle collection is the garbage collector`,
      entry: relativeEntry(`CC (Build Graph)`),
      expected: `garbage-collector`,
    },
    {
      scenario: `the label of a message that requests a collection is native`,
      entry: relativeEntry(`PIdleScheduler::Msg_RequestGC`),
      expected: `native`,
    },
    {
      scenario: `the label of a compilation is the compiler`,
      entry: relativeEntry(`Ion script compilation`),
      expected: `compiler`,
    },
    {
      scenario: `a DOM method without a source is native`,
      entry: relativeEntry(`Element.setAttribute`),
      expected: `native`,
    },
    {
      scenario: `a built-in written in JavaScript is stdlib`,
      entry: relativeEntry(`forEach`, `self-hosted`),
      expected: `stdlib`,
    },
    {
      scenario: `the browser's own script is stdlib`,
      entry: absoluteEntry(`init`, `resource://gre/modules/Timer.sys.mjs`),
      expected: `stdlib`,
    },
    {
      scenario: `an extension is third-party`,
      entry: absoluteEntry(`run`, `moz-extension://af35c5a7/content.js`),
      expected: `third-party`,
    },
    {
      scenario: `the garbage collector's source is the garbage collector`,
      entry: absoluteEntry(
        `init`,
        `${FIREFOX_REPOSITORY}:js/src/gc/Heap.cpp:6fef626d`,
      ),
      expected: `garbage-collector`,
    },
    {
      scenario: `the rest of the browser's source is native`,
      entry: absoluteEntry(
        `main`,
        `${FIREFOX_REPOSITORY}:browser/app/nsBrowserApp.cpp:6fef626d`,
      ),
      expected: `native`,
    },
    {
      scenario: `the Rust standard library of the browser's build is stdlib`,
      entry: absoluteEntry(
        `core::ptr::write`,
        `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`,
      ),
      expected: `stdlib`,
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
      scenario: `a page's script is ours`,
      entry: absoluteEntry(`render`, `https://example.com/app.js`),
      expected: `ours`,
    },
  ])(`$scenario`, ({ entry, expected }) => {
    expect(categorizeFunction(entry)).toBe(expected)
  })
})

describe(`matchEntry`, () => {
  test(`matches JIT code by what it is, because its address differs per run`, () => {
    expect(
      firefoxOriginSpec.matchEntry(relativeEntry(`0x59cac84b394`)),
    ).toStrictEqual({ name: `(generated code)` })
  })
})
