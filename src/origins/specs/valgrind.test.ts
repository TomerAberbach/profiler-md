import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { valgrindOriginSpec } from './valgrind.ts'

describe(`detection`, () => {
  test(`markerless: callgrind frames resolve to the format's fallback origin`, () => {
    // Native frames any profiler could emit are not valgrind markers, but
    // valgrind defines the callgrind format, so it is the format's fallback.
    expect(
      determineOrigin({
        format: `callgrind`,
        entries: [
          relativeEntry(`main`, `/src/main.c`),
          absoluteEntry(`memcpy`, `file:///usr/lib/libc.so.6`),
          relativeEntry(`(below main)`),
        ],
      }),
    ).toBe(`valgrind`)
  })

  test.each([`callgrind-3.22.0`, `xtree-1`])(
    `the callgrind parser's creator origin hint %s resolves to valgrind`,
    hint => {
      expect(
        determineOrigin({
          format: `callgrind`,
          entries: [relativeEntry(`main`, `/src/main.c`)],
          hint,
        }),
      ).toBe(`valgrind`)
    },
  )

  test(`the dhat parser's mode origin hint resolves to valgrind`, () => {
    expect(
      determineOrigin({
        format: `dhat`,
        entries: [relativeEntry(`main`, `/src/main.c`)],
        hint: `valgrind`,
      }),
    ).toBe(`valgrind`)
  })

  test(`the creator origin hint outranks an rbspy-shaped frame`, () => {
    // `<main>` is one of rbspy's markers, and a native symbol could be named
    // anything, so Valgrind's self-identification decides.
    expect(
      determineOrigin({
        format: `callgrind`,
        entries: [
          relativeEntry(`main`, `/src/main.c`),
          relativeEntry(`<main>`),
        ],
        hint: `callgrind-3.22.0`,
      }),
    ).toBe(`valgrind`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = valgrindOriginSpec

  test.each([
    {
      scenario: `a function in a tool's preloaded object`,
      frame: {
        name: `malloc`,
        definition: {
          type: `file`,
          urlOrPath: `/usr/libexec/valgrind/vgpreload_dhat-amd64-linux.so`,
        },
        module: `/usr/libexec/valgrind/vgpreload_dhat-amd64-linux.so`,
      },
    },
    {
      scenario: `an allocation function with Valgrind's debug information`,
      frame: {
        name: `malloc`,
        definition: {
          type: `file`,
          urlOrPath: `coregrind/m_replacemalloc/vg_replace_malloc.c`,
        },
      },
    },
  ] as const)(`drops $scenario from a DHAT call stack`, ({ frame }) => {
    expect(normalizeStackFrame(frame, `dhat`)).toBeNull()
  })

  test(`keeps the program's own malloc`, () => {
    const frame = {
      name: `malloc`,
      definition: { type: `file`, urlOrPath: `/src/malloc.c` },
    } as const

    expect(normalizeStackFrame(frame, `dhat`)).toStrictEqual(frame)
  })

  test(`keeps a preloaded object's function in a callgrind call graph`, () => {
    const frame = {
      name: `malloc`,
      module: `/usr/libexec/valgrind/vgpreload_core-amd64-linux.so`,
    }

    expect(normalizeStackFrame(frame, `callgrind`)).toStrictEqual(frame)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = valgrindOriginSpec

  test.each([
    `elf/dl-map-segments.h`,
    `elf/elf/rtld.c`,
    `include/rtld-malloc.h`,
    `malloc/malloc/malloc.c`,
    `sysdeps/aarch64/dl-start.S`,
    `sysdeps/unix/sysv/linux/mmap64.c`,
  ])(`glibc's own %s is native`, path => {
    expect(categorizeFunction(relativeEntry(`f`, path))).toBe(`native`)
  })

  test.each([
    `elf/reader.c`,
    `malloc/pool.c`,
    `malloc.c`,
    `sysdeps/clock.c`,
    `/src/elf/reader.c`,
  ])(`the program's own %s is ours`, path => {
    expect(categorizeFunction(relativeEntry(`f`, path))).toBe(`ours`)
  })

  test(`a toolchain's standard library in a system directory is stdlib`, () => {
    expect(
      categorizeFunction(
        relativeEntry(`mem.eql`, `/usr/lib/zig/lib/std/mem.zig`),
      ),
    ).toBe(`stdlib`)
  })

  // `below main` names where the frame is on the stack rather than what the
  // code is, so it categorizes by location like any other frame.
  test(`the below main pseudo-frame is not a category of its own`, () => {
    expect(categorizeFunction(relativeEntry(`(below main)`))).toBe(`native`)
    expect(
      categorizeFunction(
        relativeEntry(`(below main)`, `/src/csu/libc-start.c`),
      ),
    ).toBe(`ours`)
  })
})

describe(`hasRuntimeInsertedArcs`, () => {
  const { hasRuntimeInsertedArcs } = valgrindOriginSpec

  test(`marks the dynamic linker's lazy-binding trampoline's arcs`, () => {
    expect(
      hasRuntimeInsertedArcs(
        absoluteEntry(
          `_dl_runtime_resolve_xsavec`,
          `file:///usr/lib/ld-linux-x86-64.so.2`,
        ),
      ),
    ).toBe(true)
  })

  test(`keeps an ordinary function's arcs`, () => {
    expect(hasRuntimeInsertedArcs(relativeEntry(`main`, `/src/main.c`))).toBe(
      false,
    )
  })
})
