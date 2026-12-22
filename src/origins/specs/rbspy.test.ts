import { describe, expect, test } from 'vitest'
import type { Format } from '../../formats/registry.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { rbspyOriginSpec } from './rbspy.ts'

describe(`detection`, () => {
  test.each([
    `parse - /app/lib/foo.rb:12`,
    `(unknown) [c function] - (unknown)`,
  ])(`detects rbspy by its %s collapsed frame`, name => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [relativeEntry(name)],
      }),
    ).toBe(`rbspy`)
  })

  test.each<[Format, string]>([
    [`pprof`, `(unknown) [c function]`],
    [`speedscope`, `<top (required)>`],
    [`pprof`, `<main>`],
    [`callgrind`, `(unknown) [c function]`],
  ])(`detects rbspy in %s by its bare %s marker frame`, (format, name) => {
    expect(determineOrigin({ format, entries: [relativeEntry(name)] })).toBe(
      `rbspy`,
    )
  })

  test(`detected in a markerless callgrind export via the creator hint`, () => {
    // A pure-Ruby capture has no `[c function]` frame, so the callgrind
    // parser's `creator: rbspy` origin hint is the evidence.
    expect(
      determineOrigin({
        format: `callgrind`,
        entries: [relativeEntry(`realtime`)],
        hint: `rbspy`,
      }),
    ).toBe(`rbspy`)
  })

  test(`detects rbspy by its versioned exporter origin hint in speedscope`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(`realtime`)],
        hint: `rbspy@0.51.0`,
      }),
    ).toBe(`rbspy`)
  })

  test(`a callgrind creator spelled like a speedscope exporter names no origin`, () => {
    expect(
      determineOrigin({
        format: `callgrind`,
        entries: [relativeEntry(`realtime`)],
        hint: `rbspy@0.51.0`,
      }),
    ).toBe(`valgrind`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = rbspyOriginSpec

  test(`splits a method's trailing file:line off the name`, () => {
    expect(
      normalizeStackFrame({ name: `parse - /app/lib/foo.rb:12` }, `collapsed`),
    ).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `/app/lib/foo.rb` },
      executing: { line: 12 },
    })
  })

  test(`keeps the colon of a <module:Name> method in its name`, () => {
    expect(
      normalizeStackFrame(
        {
          name: `<module:AST> - /var/lib/gems/3.1.0/gems/parser-3.3.11.1/lib/parser.rb:28`,
        },
        `collapsed`,
      ),
    ).toStrictEqual({
      name: `<module:AST>`,
      definition: {
        type: `file`,
        urlOrPath: `/var/lib/gems/3.1.0/gems/parser-3.3.11.1/lib/parser.rb`,
      },
      executing: { line: 28 },
    })
  })

  test(`drops the placeholder path of an unresolved C function`, () => {
    expect(
      normalizeStackFrame(
        { name: `(unknown) [c function] - (unknown)` },
        `collapsed`,
      ),
    ).toStrictEqual({ name: `(unknown) [c function]` })
  })

  test(`drops the placeholder absolute path but keeps the executing line`, () => {
    expect(
      normalizeStackFrame(
        { name: `<internal:gem_prelude> - unknown:16` },
        `collapsed`,
      ),
    ).toStrictEqual({ name: `<internal:gem_prelude>`, executing: { line: 16 } })
  })

  test(`drops a placeholder path a located format reports separately`, () => {
    expect(
      normalizeStackFrame(
        {
          name: `(unknown) [c function]`,
          definition: { type: `file`, urlOrPath: `(unknown)` },
        },
        `pprof`,
      ),
    ).toStrictEqual({ name: `(unknown) [c function]` })
  })

  test(`keeps an internal Ruby source path`, () => {
    const input: StackFrame = {
      name: `<internal:gem_prelude>`,
      definition: { type: `file`, urlOrPath: `<internal:gem_prelude>` },
    }

    expect(normalizeStackFrame(input, `pprof`)).toBe(input)
  })

  test(`leaves a frame without a separator unchanged`, () => {
    expect(normalizeStackFrame({ name: `<main>` }, `collapsed`)).toStrictEqual({
      name: `<main>`,
    })
  })

  test(`reinterprets a located speedscope frame's line as the executing line`, () => {
    // Rbspy's speedscope export emits one frame per executing line; the line
    // must feed the line breakdown rather than the function's identity.
    expect(
      normalizeStackFrame(
        {
          name: `parse`,
          definition: {
            type: `file`,
            urlOrPath: `/app/lib/foo.rb`,
            position: { line: 12 },
          },
        },
        `speedscope`,
      ),
    ).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `/app/lib/foo.rb` },
      executing: { line: 12 },
    })
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = rbspyOriginSpec

  test(`native [c function] frames are native`, () => {
    expect(categorizeFunction(relativeEntry(`(unknown) [c function]`))).toBe(
      `native`,
    )
  })

  test(`application code is ours`, () => {
    expect(
      categorizeFunction(relativeEntry(`<main>`, `/usr/local/bin/rubocop`)),
    ).toBe(`ours`)
  })
})
