import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { yappiOriginSpec } from './yappi.ts'

test(`detects yappi by the parser's origin hint`, () => {
  expect(
    determineOrigin({
      format: `pstats`,
      hint: `yappi`,
      entries: [relativeEntry(`Parser.parse`, `/src/app.py`)],
    }),
  ).toBe(`yappi`)
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = yappiOriginSpec

  test(`a C function located in a module is native`, () => {
    expect(categorizeFunction(logicalEntry(`exec`, `builtins`))).toBe(`native`)
  })

  test(`a function of the program is ours`, () => {
    expect(categorizeFunction(relativeEntry(`main`, `/src/app.py`))).toBe(
      `ours`,
    )
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = yappiOriginSpec

  test.each([`builtins`, `numpy.core._multiarray_umath`])(
    `moves the module %s of a C function into a logical reference`,
    module => {
      expect(
        normalizeStackFrame({
          name: `dot`,
          definition: { type: `file`, urlOrPath: module },
        }),
      ).toStrictEqual({
        name: `dot`,
        definition: { type: `logical`, name: module },
      })
    },
  )

  test.each([
    {
      scenario: `a function with a line`,
      definition: { type: `file`, urlOrPath: `app`, position: { line: 1 } },
    },
    {
      scenario: `a frozen module's function`,
      definition: { type: `file`, urlOrPath: `<frozen runpy>` },
    },
  ] as const)(`keeps the file of $scenario`, ({ definition }) => {
    const input = { name: `main`, definition }

    expect(normalizeStackFrame(input)).toStrictEqual(input)
  })
})
