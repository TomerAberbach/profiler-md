import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { excimerOriginSpec } from './excimer.ts'

describe(`detection`, () => {
  test.each([`collapsed`, `speedscope`] as const)(
    `detects excimer by its closure frame in %s`,
    format => {
      expect(
        determineOrigin({
          format,
          entries: [relativeEntry(`{closure:/var/www/includes/Hooks.php(42)}`)],
        }),
      ).toBe(`excimer`)
    },
  )

  test.each([`collapsed`, `speedscope`] as const)(
    `detects excimer by its file-scope frame in %s`,
    format => {
      expect(
        determineOrigin({
          format,
          entries: [relativeEntry(`/var/www/index.php`)],
        }),
      ).toBe(`excimer`)
    },
  )

  test(`detects excimer by its truncation frame`, () => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [relativeEntry(`excimer_truncated`)],
      }),
    ).toBe(`excimer`)
  })

  test(`a file-scope path without the .php extension is not an excimer marker`, () => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [relativeEntry(`/var/www/artisan`)],
      }),
    ).toBe(`unknown`)
  })

  test(`detects excimer by the exporter origin hint`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        hint: `Excimer`,
        entries: [relativeEntry(`run`, `/var/www/index.php`)],
      }),
    ).toBe(`excimer`)
  })

  test(`an unmarked speedscope input falls back past excimer`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(`run`, `/var/www/index.php`)],
      }),
    ).toBe(`unknown`)
  })

  // PHP 8.4 names a closure `{closure:/var/www/includes/Hooks.php:42}`, a name
  // another PHP profiler can report without Excimer writing it.
  test(`PHP's own closure name is not an excimer marker`, () => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [relativeEntry(`{closure:/var/www/includes/Hooks.php:42}`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = excimerOriginSpec

  test(`a closure becomes its file and definition line`, () => {
    expect(
      normalizeStackFrame({
        name: `{closure:/var/www/includes/Hooks.php(42)}`,
      }),
    ).toStrictEqual({
      definition: {
        type: `file`,
        urlOrPath: `/var/www/includes/Hooks.php`,
        position: { line: 42 },
      },
    })
  })

  // Speedscope contains the closure's file but no line, and the packed name
  // repeats the file, so the packed form is read there too.
  test(`a located closure becomes its file and definition line`, () => {
    expect(
      normalizeStackFrame({
        name: `{closure:/var/www/includes/Hooks.php(42)}`,
        definition: { type: `file`, urlOrPath: `/var/www/includes/Hooks.php` },
      }),
    ).toStrictEqual({
      definition: {
        type: `file`,
        urlOrPath: `/var/www/includes/Hooks.php`,
        position: { line: 42 },
      },
    })
  })

  test(`a file-scope frame becomes its file`, () => {
    expect(normalizeStackFrame({ name: `/var/www/index.php` })).toStrictEqual({
      name: `(file scope)`,
      definition: { type: `file`, urlOrPath: `/var/www/index.php` },
    })
  })

  test(`a located file-scope frame is named for its scope`, () => {
    const definition = {
      type: `file`,
      urlOrPath: `/var/www/index.php`,
    } as const
    expect(
      normalizeStackFrame({ name: `/var/www/index.php`, definition }),
    ).toStrictEqual({ name: `(file scope)`, definition })
  })

  test(`a method's declaring class becomes its location`, () => {
    expect(
      normalizeStackFrame({ name: String.raw`MediaWiki\Setup::run` }),
    ).toStrictEqual({
      name: `run`,
      definition: { type: `logical`, name: String.raw`MediaWiki\Setup` },
    })
  })

  test(`a namespaced function's namespace becomes its location`, () => {
    expect(
      normalizeStackFrame({ name: String.raw`App\Report\pad_rows` }),
    ).toStrictEqual({
      name: `pad_rows`,
      definition: { type: `logical`, name: String.raw`App\Report` },
    })
  })

  test(`a global function keeps its name and stays location-less`, () => {
    expect(normalizeStackFrame({ name: `wfArrayToCgi` })).toStrictEqual({
      name: `wfArrayToCgi`,
    })
  })

  // A speedscope frame reports the file separately, so the class stays in the
  // name.
  test(`a located method keeps its declaring class in its name`, () => {
    const frame = {
      name: String.raw`MediaWiki\Setup::run`,
      definition: { type: `file`, urlOrPath: `/var/www/includes/Setup.php` },
    } as const
    expect(normalizeStackFrame(frame)).toStrictEqual(frame)
  })
})

describe(`countMetric`, () => {
  test.each([
    {
      format: `speedscope`,
      scenario: `measures nothing`,
      expected: null,
    },
    {
      format: `collapsed`,
      scenario: `is left to the format`,
      expected: undefined,
    },
  ] as const)(`a $format count $scenario`, ({ format, expected }) => {
    expect(excimerOriginSpec.countMetric(format)).toBe(expected)
  })
})

describe(`isTruncationFrame`, () => {
  test.each([
    { name: `excimer_truncated`, expected: true },
    { name: `run`, expected: false },
  ])(`$name marks a truncated call stack: $expected`, ({ name, expected }) => {
    expect(excimerOriginSpec.isTruncationFrame({ name })).toBe(expected)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = excimerOriginSpec

  test(`a Composer dependency is third-party`, () => {
    expect(
      categorizeFunction(
        relativeEntry(
          `request`,
          `/var/www/vendor/guzzlehttp/guzzle/src/Client.php`,
        ),
      ),
    ).toBe(`third-party`)
  })

  // Excimer records user PHP code alone, so a collapsed frame located by its
  // declaring class or namespace rather than a file is still the program's own
  // code.
  test(`a class-located frame is ours`, () => {
    expect(
      categorizeFunction(logicalEntry(`run`, String.raw`MediaWiki\Setup`)),
    ).toBe(`ours`)
  })

  // Excimer records no compiled code, so a global function whose file the
  // collapsed format left out is unknown rather than native.
  test(`a location-less frame is unknown`, () => {
    expect(categorizeFunction(relativeEntry(`wfArrayToCgi`))).toBe(`unknown`)
  })
})
