import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../modalities/stack-frame.ts'
import {
  matchEntryFromRules,
  normalizeSpeedscopeExecutingLine,
  packedLocationNormalizer,
  placeholderPathNormalizer,
} from './spec.ts'
import { relativeEntry } from './testing.ts'

describe(`packedLocationNormalizer`, () => {
  const normalize = packedLocationNormalizer(
    /^(?<func>\w+) \((?<file>[^:]+):(?<line>\d+)\)$/u,
    /^(?<func>\w+) \((?<file>[^:]+)\)$/u,
  )

  test(`splits a packed name into a name, a file, and an executing line`, () => {
    expect(normalize({ name: `parse (app.py:42)` })).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `app.py` },
      executing: { line: 42 },
    })
  })

  test(`splits a name that packs no line by a later regex`, () => {
    expect(normalize({ name: `parse (app.py)` })).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `app.py` },
    })
  })

  test(`leaves a name no regex matches unchanged`, () => {
    const input: StackFrame = { name: `parse` }

    expect(normalize(input)).toBe(input)
  })

  test(`leaves a located frame whose name looks packed unchanged`, () => {
    const input: StackFrame = {
      name: `parse (app.py:42)`,
      definition: { type: `file`, urlOrPath: `lib.py` },
    }

    expect(normalize(input)).toBe(input)
  })
})

describe(`placeholderPathNormalizer`, () => {
  const normalize = placeholderPathNormalizer(new Set([`Unknown`]))

  test(`drops a placeholder path, keeping the executing position`, () => {
    expect(
      normalize({
        name: `main`,
        definition: { type: `file`, urlOrPath: `Unknown` },
        executing: { line: 16 },
      }),
    ).toStrictEqual({ name: `main`, executing: { line: 16 } })
  })

  test.each<StackFrame>([
    { name: `main`, definition: { type: `file`, urlOrPath: `src/main.rs` } },
    { name: `main`, definition: { type: `logical`, name: `Unknown` } },
  ])(`leaves a frame located at $definition unchanged`, input => {
    expect(normalize(input)).toBe(input)
  })
})

describe(`matchEntryFromRules`, () => {
  const matchEntry = matchEntryFromRules({
    name: [
      [/#\d+$/u, ``],
      [/^_+/u, ``],
    ],
    location: [[/-[0-9a-f]{8}(?=\/)/u, ``]],
  })

  test(`applies every name rule in turn`, () => {
    expect(matchEntry(relativeEntry(`__run#12`, `src/a.ts`))).toStrictEqual({
      name: `run`,
    })
  })

  test(`returns the location alone when only a location rule matches`, () => {
    expect(
      matchEntry(relativeEntry(`run`, `build-0123abcd/a.ts`)),
    ).toStrictEqual({ location: `build/a.ts` })
  })

  test(`returns no entry match when no rule matches`, () => {
    expect(matchEntry(relativeEntry(`run`, `src/a.ts`))).toBeUndefined()
  })
})

describe(`normalizeSpeedscopeExecutingLine`, () => {
  const located: StackFrame = {
    name: `parse`,
    definition: { type: `file`, urlOrPath: `app.py`, position: { line: 42 } },
  }

  test(`moves a speedscope frame's line to its executing position`, () => {
    expect(
      normalizeSpeedscopeExecutingLine(located, `speedscope`),
    ).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `app.py` },
      executing: { line: 42 },
    })
  })

  test(`leaves another format's definition line in place`, () => {
    expect(normalizeSpeedscopeExecutingLine(located, `pprof`)).toBe(located)
  })

  test(`leaves a speedscope frame without a line unchanged`, () => {
    const input: StackFrame = {
      name: `parse`,
      definition: { type: `file`, urlOrPath: `app.py` },
    }

    expect(normalizeSpeedscopeExecutingLine(input, `speedscope`)).toBe(input)
  })
})
