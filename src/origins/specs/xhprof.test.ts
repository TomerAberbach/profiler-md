import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { xhprofOriginSpec } from './xhprof.ts'

describe(`detection`, () => {
  test.each([
    { scenario: `the call that ends the profile`, name: `xhprof_disable` },
    {
      scenario: `the call that ends a sampled profile`,
      name: `xhprof_sample_disable`,
    },
    { scenario: `the compilation of a file`, name: `load::src/Report.php` },
    {
      scenario: `the compilation of a string`,
      name: `eval::/srv/app/Report.php(12) : eval()'d code`,
    },
    {
      scenario: `the compilation of a string outside any file`,
      name: `eval::Command line code(1) : eval()'d code`,
    },
    {
      scenario: `a file's top-level code`,
      name: `run_init::src/Report.php`,
    },
  ])(`marks $scenario`, ({ name }) => {
    expect(xhprofOriginSpec.isMarkerEntry(relativeEntry(name))).toBe(true)
  })

  test.each([
    { scenario: `a method of a class named load`, name: `load::run` },
    { scenario: `a built-in function`, name: `strlen` },
  ])(`$scenario marks nothing`, ({ name }) => {
    expect(xhprofOriginSpec.isMarkerEntry(relativeEntry(name))).toBe(false)
  })

  test(`is the fallback for a profile with no marker`, () => {
    expect(
      determineOrigin({
        format: `xhprof`,
        entries: [relativeEntry(`main()`)],
      }),
    ).toBe(`xhprof`)
  })
})

describe(`normalizeStackFrame`, () => {
  test(`splits a method's class into its definition`, () => {
    expect(
      xhprofOriginSpec.normalizeStackFrame({
        name: String.raw`App\Report::render`,
      }),
    ).toStrictEqual({
      name: `render`,
      definition: { type: `logical`, name: String.raw`App\Report` },
    })
  })

  test.each([
    { scenario: `file`, name: `load::src/Report.php` },
    {
      scenario: `string outside any file`,
      name: `eval::Command line code(1) : eval()'d code`,
    },
  ])(`keeps where a compiled $scenario is from in its name`, ({ name }) => {
    expect(xhprofOriginSpec.normalizeStackFrame({ name })).toStrictEqual({
      name,
    })
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = xhprofOriginSpec

  test.each([
    { name: `load::src/Report.php`, category: `compiler` },
    {
      name: `eval::/srv/app/Report.php(12) : eval()'d code`,
      category: `compiler`,
    },
    {
      name: `eval::Command line code(1) : eval()'d code`,
      category: `compiler`,
    },
    { name: `run_init::src/Report.php`, category: `ours` },
    { name: `xhprof_disable`, category: `native` },
    { name: `xhprof_sample_disable`, category: `native` },
    { name: `curl_exec`, category: `stdlib` },
    { name: `curl_exec#https://example.com`, category: `stdlib` },
    { name: `main()`, category: `ours` },
    { name: `{closure:pad_rows():5}`, category: `ours` },
    { name: `render_report`, category: `unknown` },
  ])(`$name is $category`, ({ name, category }) => {
    expect(categorizeFunction(relativeEntry(name))).toBe(category)
  })

  test.each([
    { className: `PDO`, name: `query#SELECT 1`, category: `stdlib` },
    { className: `ArrayIterator`, name: `next`, category: `stdlib` },
    {
      className: String.raw`App\ArrayIterator`,
      name: `next`,
      category: `ours`,
    },
    { className: String.raw`App\Text`, name: `strlen`, category: `ours` },
  ])(`$name of $className is $category`, ({ className, name, category }) => {
    expect(categorizeFunction(logicalEntry(name, className))).toBe(category)
  })
})
