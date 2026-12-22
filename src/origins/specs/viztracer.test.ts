import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { viztracerOriginSpec } from './viztracer.ts'

describe(`detection`, () => {
  test(`detects VizTracer by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `trace-event`,
        entries: [],
        hint: `viztracer`,
      }),
    ).toBe(`viztracer`)
  })

  test(`markerless: an unhinted trace falls back past VizTracer`, () => {
    expect(
      determineOrigin({
        format: `trace-event`,
        entries: [relativeEntry(`main`, `/app/main.py`)],
      }),
    ).toBe(`chrome`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = viztracerOriginSpec

  test(`a C function located in a module is native`, () => {
    expect(categorizeFunction(logicalEntry(`len`, `builtins`))).toBe(`native`)
  })

  test(`a function of the program is ours`, () => {
    expect(categorizeFunction(relativeEntry(`main`, `/app/main.py`))).toBe(
      `ours`,
    )
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = viztracerOriginSpec

  test.each([
    {
      name: `Node.leaves (/app/tree.py:221)`,
      functionName: `Node.leaves`,
      file: `/app/tree.py`,
      line: 221,
    },
    {
      name: `main.<locals>.<lambda> (/app/a (1)/tree.py:3)`,
      functionName: `main.<locals>.<lambda>`,
      file: `/app/a (1)/tree.py`,
      line: 3,
    },
    {
      name: `exit (<frozen os>:10)`,
      functionName: `exit`,
      file: `<frozen os>`,
      line: 10,
    },
  ])(
    `splits the definition out of $name`,
    ({ name, functionName, file, line }) => {
      expect(normalizeStackFrame({ name })).toStrictEqual({
        name: functionName,
        definition: { type: `file`, urlOrPath: file, position: { line } },
      })
    },
  )

  test.each([
    { name: `builtins.len`, functionName: `len`, owner: `builtins` },
    { name: `re.Pattern.match`, functionName: `match`, owner: `re.Pattern` },
  ])(
    `moves the module or type of the C function $name into a logical reference`,
    ({ name, functionName, owner }) => {
      expect(normalizeStackFrame({ name })).toStrictEqual({
        name: functionName,
        definition: { type: `logical`, name: owner },
      })
    },
  )

  test.each([`len`, `a..b`, `.len`, `len.`, `<lambda>.x`])(
    `keeps the name %s, which states no location`,
    name => {
      expect(normalizeStackFrame({ name })).toStrictEqual({ name })
    },
  )
})
