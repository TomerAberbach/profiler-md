import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { cprofileOriginSpec } from './cprofile.ts'

test(`a file with no evidence of its writer resolves to cProfile`, () => {
  expect(
    determineOrigin({
      format: `pstats`,
      entries: [relativeEntry(`main`, `/src/app.py`)],
    }),
  ).toBe(`cprofile`)
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = cprofileOriginSpec

  test.each([
    {
      scenario: `a C function`,
      entry: relativeEntry(`<built-in method builtins.len>`),
      category: `native`,
    },
    {
      scenario: `a standard library function`,
      entry: relativeEntry(`parse`, `/usr/lib/python3.11/ast.py`),
      category: `stdlib`,
    },
    {
      scenario: `an installed package's function`,
      entry: relativeEntry(
        `invoke`,
        `/venv/lib/python3.11/site-packages/click/core.py`,
      ),
      category: `third-party`,
    },
    {
      scenario: `the program's function`,
      entry: relativeEntry(`main`, `/src/app.py`),
      category: `ours`,
    },
  ])(`categorizes $scenario as $category`, ({ entry, category }) => {
    expect(categorizeFunction(entry)).toBe(category)
  })
})
