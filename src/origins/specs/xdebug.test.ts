import { describe, expect, test } from 'vitest'
import { callgrindFormatSpec } from '../../formats/callgrind/index.ts'
import { convertBytesToMd, encodeLines } from '../../formats/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { profileTitles, summaryLines } from '../../testing.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { xdebugOriginSpec } from './xdebug.ts'

describe(`detection`, () => {
  test(`detects xdebug by the parser's origin hint`, () => {
    expect(
      determineOrigin({
        format: `callgrind`,
        hint: `xdebug 3.5.3 (PHP 8.4.28)`,
        entries: [relativeEntry(`render_report`, `report.php`)],
      }),
    ).toBe(`xdebug`)
  })

  test(`detects xdebug by a built-in function`, () => {
    expect(
      determineOrigin({
        format: `callgrind`,
        entries: [absoluteEntry(`php::strlen`, `php:internal`)],
      }),
    ).toBe(`xdebug`)
  })

  test(`a native function in a namespace named php marks nothing`, () => {
    expect(
      xdebugOriginSpec.isMarkerEntry(relativeEntry(`php::run`, `src/run.cpp`)),
    ).toBe(false)
  })
})

describe(`metric`, () => {
  test.each([
    {
      scenario: `Xdebug 3 records`,
      header: [`creator: xdebug 3.5.3`, `events: Time_(10ns) Memory_(bytes)`],
      summary: `Spent 1.5ms and recorded memory growth of 2\u{A0}KiB.`,
    },
    {
      scenario: `Xdebug 2 records`,
      header: [`creator: xdebug 2.9.8`, `events: Time Memory`],
      summary: `Spent 150.0ms and recorded memory growth of 2\u{A0}KiB.`,
    },
    {
      scenario: `an input without a creator records`,
      header: [`events: Time_(10ns) Memory_(bytes)`],
      summary: `Spent 1.5ms and recorded memory growth of 2\u{A0}KiB.`,
    },
  ])(
    `reads the wall time and memory growth that $scenario`,
    ({ header, summary }) => {
      const md = convertBytesToMd(
        callgrindFormatSpec,
        encodeLines([
          ...header,
          `fl=php:internal`,
          `fn=php::strlen`,
          `1 150000 2048`,
        ]),
        normalizeProfileToMdOptions({ showEntry: () => true }),
      )

      expect(profileTitles(md)).toStrictEqual([
        `Wall time and memory growth profile`,
      ])
      expect(summaryLines(md)).toStrictEqual([summary])
    },
  )
})

describe(`normalizeStackFrame`, () => {
  test.each([
    { scenario: `function`, name: `php::strlen`, expected: { name: `strlen` } },
    {
      scenario: `method`,
      name: `php::PDO->query`,
      expected: {
        name: `query`,
        definition: { type: `logical`, name: `PDO` },
      },
    },
  ])(
    `drops the prefix, file, and call line of a built-in $scenario`,
    ({ name, expected }) => {
      const frame = xdebugOriginSpec.normalizeStackFrame({
        name,
        definition: {
          type: `file`,
          urlOrPath: `php:internal`,
          position: { line: 40 },
        },
      })

      expect(frame).toStrictEqual(expected)
    },
  )

  const definition = {
    type: `file`,
    urlOrPath: `/srv/app/Report.php`,
    position: { line: 12 },
  } as const

  test.each([
    {
      scenario: `a method's closure`,
      name: String.raw`App\Report->{closure:/srv/app/Report.php:12-15}`,
      expectedName: String.raw`App\Report->{closure}`,
      distinguisher: ` (/srv/app/Report.php:12-15)`,
    },
    {
      scenario: `a closure outside any class`,
      name: `{closure:/srv/app/Report.php:12-15}`,
      expectedName: undefined,
      distinguisher: ` (/srv/app/Report.php:12-15)`,
    },
    {
      scenario: `an anonymous class's method`,
      name: `{anonymous-class:/srv/app/Report.php:10-20}->render`,
      expectedName: `{anonymous-class}->render`,
      distinguisher: ` (/srv/app/Report.php:10-20)`,
    },
    {
      scenario: `an anonymous class's closure`,
      name: `{anonymous-class:/srv/app/Report.php:10-20}->{closure:/srv/app/Report.php:12-15}`,
      // eslint-disable-next-line unicorn/no-incorrect-template-string-interpolation -- A name Xdebug writes
      expectedName: `{anonymous-class}->{closure}`,
      distinguisher: ` (/srv/app/Report.php:10-20, /srv/app/Report.php:12-15)`,
    },
  ])(
    `moves the locations in the name of $scenario into its distinguisher`,
    ({ name, expectedName, distinguisher }) => {
      const frame = xdebugOriginSpec.normalizeStackFrame({ name, definition })

      expect(frame).toStrictEqual({
        name: expectedName,
        definition,
        distinguisher,
      })
    },
  )

  test(`names an included file's top-level code by the statement`, () => {
    const frame = xdebugOriginSpec.normalizeStackFrame({
      name: `require_once::/srv/app/Report.php`,
      definition,
    })

    expect(frame).toStrictEqual({ name: `require_once`, definition })
  })

  test(`keeps a method's name`, () => {
    const name = String.raw`App\Report->render`

    const frame = xdebugOriginSpec.normalizeStackFrame({ name, definition })

    expect(frame).toStrictEqual({ name, definition })
  })
})
