import { describe, expect, test } from 'vitest'
import { splitPhpQualifier } from './php.ts'

describe(`splitPhpQualifier`, () => {
  test.each([
    {
      scenario: `a method's declaring class`,
      name: String.raw`MediaWiki\Setup::run`,
      qualifier: String.raw`MediaWiki\Setup`,
      func: `run`,
    },
    {
      scenario: `a namespaced function's namespace`,
      name: String.raw`App\Report\pad_rows`,
      qualifier: String.raw`App\Report`,
      func: `pad_rows`,
    },
    {
      scenario: `the class of a closure PHP 8.4 names by the method defining it`,
      name: String.raw`App\Report::{closure:App\Report::render():12}`,
      qualifier: String.raw`App\Report`,
      func: String.raw`{closure:App\Report::render():12}`,
    },
  ])(`$scenario becomes the definition`, ({ name, qualifier, func }) => {
    expect(splitPhpQualifier({ name })).toStrictEqual({
      name: func,
      definition: { type: `logical`, name: qualifier },
    })
  })

  test.each([
    { scenario: `a global function`, name: `wfArrayToCgi` },
    {
      scenario: `a closure outside any class`,
      name: String.raw`{closure:App\Report::render():12}`,
    },
  ])(`$scenario stays the same`, ({ name }) => {
    expect(splitPhpQualifier({ name })).toStrictEqual({ name })
  })
})
