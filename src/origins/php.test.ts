import { describe, expect, test } from 'vitest'
import {
  dropIncludedFile,
  matchPhpEntry,
  movePhpClosureLine,
  normalizePhpInternalFrame,
  phpFileFunctionCategory,
  phpFunctionCategory,
  splitPhpFunctionName,
  splitPhpQualifier,
} from './php.ts'
import { absoluteEntry, logicalEntry, relativeEntry } from './testing.ts'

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
      scenario: `a function with the URL XHProf appends`,
      name: `curl_exec#https://example.com/?class=App::run`,
    },
    {
      scenario: `a closure outside any class`,
      name: String.raw`{closure:App\Report::render():12}`,
    },
  ])(`$scenario stays the same`, ({ name }) => {
    expect(splitPhpQualifier({ name })).toStrictEqual({ name })
  })
})

describe(`splitPhpFunctionName`, () => {
  test.each([
    {
      scenario: `a method`,
      name: String.raw`{closure:App\Report::render():12}`,
      func: String.raw`{closure:App\Report::render()}`,
      source: String.raw`App\Report`,
      line: 12,
    },
    {
      scenario: `a method, bound to another class`,
      name: String.raw`App\Page::{closure:App\Report::render():12}`,
      func: String.raw`App\Page::{closure:App\Report::render()}`,
      source: String.raw`App\Report`,
      line: 12,
    },
    {
      scenario: `a method, bound to its own class`,
      name: String.raw`App\Report::{closure:App\Report::render():12}`,
      func: String.raw`{closure:App\Report::render()}`,
      source: String.raw`App\Report`,
      line: 12,
    },
    {
      scenario: `a namespaced function`,
      name: String.raw`{closure:App\pad_rows():5}`,
      func: String.raw`{closure:App\pad_rows()}`,
      source: `App`,
      line: 5,
    },
    {
      scenario: `a method's closure`,
      name: String.raw`{closure:{closure:App\Report::render():12}:14}`,
      func: String.raw`{closure:{closure:App\Report::render()}}`,
      source: String.raw`App\Report`,
      line: 14,
    },
  ])(
    `locates a closure defined in $scenario by the line in its name`,
    ({ name, func, source, line }) => {
      expect(splitPhpFunctionName({ name })).toStrictEqual({
        name: func,
        definition: { type: `logical`, name: source, position: { line } },
      })
    },
  )

  test.each([
    {
      scenario: `a file`,
      name: `{closure:/srv/app/index.php:7}`,
      func: undefined,
      path: `/srv/app/index.php`,
      line: 7,
    },
    {
      scenario: `a file's closure`,
      name: `{closure:{closure:/srv/app/index.php:7}:9}`,
      func: `{closure:{closure}}`,
      path: `/srv/app/index.php`,
      line: 9,
    },
    {
      scenario: `a file, bound to a class`,
      name: String.raw`App\Page::{closure:/srv/app/index.php:7}`,
      func: String.raw`App\Page::{closure}`,
      path: `/srv/app/index.php`,
      line: 7,
    },
    {
      scenario: `a Windows file`,
      name: String.raw`{closure:C:\app\index.php:7}`,
      func: undefined,
      path: String.raw`C:\app\index.php`,
      line: 7,
    },
  ])(
    `locates a closure defined in $scenario by its path`,
    ({ name, func, path, line }) => {
      expect(splitPhpFunctionName({ name })).toStrictEqual({
        name: func,
        definition: { type: `file`, urlOrPath: path, position: { line } },
      })
    },
  )

  test(`splits a name with many closure lines in linear time`, () => {
    const lines = `:1}`.repeat(100_000)

    const frame = splitPhpFunctionName({ name: `{closure:a/${lines}x:1}` })

    expect(frame.definition).toStrictEqual({
      type: `file`,
      urlOrPath: `a/${lines}x`,
      position: { line: 1 },
    })
  })

  test(`keeps the name of a closure defined in a global function`, () => {
    const name = `{closure:pad_rows():5}`

    expect(splitPhpFunctionName({ name })).toStrictEqual({ name })
  })
})

describe(`phpFunctionCategory`, () => {
  test.each([
    {
      scenario: `a dependency's file`,
      url: `file:///srv/app/vendor/guzzlehttp/promises/src/functions.php`,
      category: `third-party`,
    },
    {
      scenario: `the program's file`,
      url: `file:///srv/app/src/functions.php`,
      category: `ours`,
    },
  ])(
    `a closure defined in a closure of $scenario is $category`,
    ({ url, category }) => {
      const entry = absoluteEntry(`{closure:{closure}}`, url)

      expect(phpFunctionCategory(entry)).toBe(category)
    },
  )
})

describe(`matchPhpEntry`, () => {
  test.each([
    {
      scenario: `a class located by its name`,
      entry: {
        name: `getLoader`,
        location: {
          type: `logical`,
          name: `ComposerAutoloaderInit5f2b1c0d9e8f7a6b`,
        },
      } as const,
      match: { location: `ComposerAutoloaderInit` },
    },
    {
      scenario: `a class that packs a build's own suffix`,
      entry: {
        name: `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}`,
        location: {
          type: `logical`,
          name: String.raw`Composer\Autoload\ComposerStaticInitComposerPhar1718050272`,
        },
      } as const,
      match: {
        name: `{closure:ComposerAutoloaderInit::getLoader()}`,
        location: String.raw`Composer\Autoload\ComposerStaticInit`,
      },
    },
  ])(`strips the generated suffix of $scenario`, ({ entry, match }) => {
    expect(matchPhpEntry(entry)).toStrictEqual(match)
  })

  test(`matches any other class by its own name`, () => {
    expect(
      matchPhpEntry({
        name: `loadClass`,
        location: {
          type: `logical`,
          name: String.raw`Composer\Autoload\ClassLoader`,
        },
      }),
    ).toBeUndefined()
  })
})

describe(`normalizePhpInternalFrame`, () => {
  const definition = { type: `file`, urlOrPath: `php:internal` } as const

  test(`drops the placeholder file of a built-in function`, () => {
    expect(
      normalizePhpInternalFrame({ name: `strlen`, definition }),
    ).toStrictEqual({ name: `strlen` })
  })

  test.each([`PDO->query`, `PDO::query`])(
    `locates the built-in method %s in its class`,
    name => {
      expect(normalizePhpInternalFrame({ name, definition })).toStrictEqual({
        name: `query`,
        definition: { type: `logical`, name: `PDO` },
      })
    },
  )

  test(`keeps the class of a method with a file in its name`, () => {
    const frame = {
      name: String.raw`App\Report->render`,
      definition: { type: `file`, urlOrPath: `/srv/app/Report.php` },
    } as const

    expect(normalizePhpInternalFrame(frame)).toStrictEqual(frame)
  })
})

describe(`dropIncludedFile`, () => {
  const definition = { type: `file`, urlOrPath: `/srv/app/Report.php` } as const

  test.each([`include`, `include_once`, `require`, `require_once`])(
    `names the top-level code of a file %s ran by the statement`,
    statement => {
      const frame = { name: `${statement}::/srv/app/Report.php`, definition }

      expect(dropIncludedFile(frame)).toStrictEqual({
        name: statement,
        definition,
      })
    },
  )

  test(`names the code a program starts in main`, () => {
    const frame = { name: `main /srv/app/Report.php`, definition }

    expect(dropIncludedFile(frame)).toStrictEqual({ name: `main`, definition })
  })

  test.each([
    { scenario: `another file`, name: `require::/srv/app/Page.php` },
    { scenario: `no file`, name: `includeIfExists` },
  ])(`keeps a name that contains $scenario`, ({ name }) => {
    const frame = { name, definition }

    expect(dropIncludedFile(frame)).toStrictEqual(frame)
  })
})

describe(`movePhpClosureLine`, () => {
  test.each([
    {
      scenario: `defined in a method`,
      name: String.raw`{closure:App\Report::rows():12}`,
      expected: String.raw`{closure:App\Report::rows()}`,
    },
    {
      scenario: `bound to another class`,
      name: String.raw`App\Page::{closure:App\Report::rows():12}`,
      expected: String.raw`App\Page::{closure:App\Report::rows()}`,
    },
    {
      scenario: `defined in another closure`,
      name: `{closure:{closure:/srv/app/Report.php:10}:12}`,
      expected: `{closure:{closure}}`,
    },
    {
      scenario: `defined outside any function and bound to a class`,
      name: String.raw`App\Page::{closure:/srv/app/Report.php:12}`,
      expected: String.raw`App\Page::{closure}`,
    },
    {
      scenario: `defined outside any function`,
      name: `{closure:/srv/app/Report.php:12}`,
      expected: undefined,
    },
  ])(`locates a closure $scenario at its line`, ({ name, expected }) => {
    const definition = {
      type: `file`,
      urlOrPath: `/srv/app/Report.php`,
    } as const

    const frame = movePhpClosureLine({ name, definition })

    expect(frame).toStrictEqual({
      name: expected,
      definition: { ...definition, position: { line: 12 } },
    })
  })

  test.each([
    { scenario: `a function`, name: `render_report` },
    {
      scenario: `a closure the profiler cut short`,
      name: String.raw`{closure:App\Report::ro`,
    },
  ])(`keeps the frame of $scenario`, ({ name }) => {
    const frame = {
      name,
      definition: { type: `file`, urlOrPath: `/srv/app/Report.php` },
    } as const

    expect(movePhpClosureLine(frame)).toStrictEqual(frame)
  })
})

describe(`phpFileFunctionCategory`, () => {
  test.each([
    {
      scenario: `a bundled function`,
      entry: relativeEntry(`strlen`),
      category: `stdlib`,
    },
    {
      scenario: `a bundled class's method`,
      entry: logicalEntry(`query`, `PDO`),
      category: `stdlib`,
    },
    {
      scenario: `a PECL extension's function`,
      entry: relativeEntry(`igbinary_serialize`),
      category: `native`,
    },
    {
      scenario: `a PECL extension's method`,
      entry: logicalEntry(`get`, `Redis`),
      category: `native`,
    },
    {
      scenario: `a dependency's polyfill of a bundled function`,
      entry: absoluteEntry(
        `array_find`,
        `file:///srv/vendor/symfony/polyfill/bootstrap.php`,
      ),
      category: `third-party`,
    },
    {
      scenario: `the program's function`,
      entry: absoluteEntry(`render_report`, `file:///srv/app/report.php`),
      category: `ours`,
    },
  ])(`$scenario is $category`, ({ entry, category }) => {
    expect(phpFileFunctionCategory(entry)).toBe(category)
  })
})
