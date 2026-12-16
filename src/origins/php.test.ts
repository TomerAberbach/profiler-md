import { describe, expect, test } from 'vitest'
import {
  matchPhpEntry,
  phpFunctionCategory,
  splitPhpFunctionName,
  splitPhpQualifier,
} from './php.ts'
import { absoluteEntry } from './testing.ts'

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
