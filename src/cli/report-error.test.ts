import { afterEach, expect, test, vi } from 'vitest'
import packageJson from '../../package.json' with { type: 'json' }
import { ProfilerMdError } from '../error.ts'
import {
  FormatDetectError,
  FormatParseError,
  FormatRejectionError,
} from '../formats/error.ts'
import { expectLogs } from '../testing.ts'
import { CliError } from './error.ts'
import { getUsageHint } from './help.ts'
import { makeCliLogger } from './log.ts'
import { reportError } from './report-error.ts'

const EXIT = `process.exit`

const exit = vi.spyOn(process, `exit`).mockImplementation(() => {
  throw new Error(EXIT)
})
const stderr: string[] = []
vi.spyOn(process.stderr, `write`).mockImplementation(chunk => {
  stderr.push(String(chunk))
  return true
})

afterEach(() => {
  exit.mockClear()
  stderr.length = 0
})

const report = (error: unknown) =>
  reportError(error, { logger: makeCliLogger(), logLevel: `error` })

test(`reports a plain error as a bug, with its trace`, () => {
  const error = new Error(`the invariant broke`)

  expect(() => report(error)).toThrow(EXIT)

  const [errorLine, ...caveatLines] = stderr.join(``).split(`\n`)
  expect(errorLine).toBe(`error: the invariant broke`)
  const traceLines = caveatLines.splice(3)
  expect(caveatLines).toStrictEqual([
    `This is a bug in ${packageJson.name}. Report it:`,
    `${packageJson.bugs.url}/new`,
    `Include the command you ran, the input if you can share it without sensitive data, and this trace:`,
  ])
  expect(traceLines[0]).toBe(`Error: the invariant broke`)
  expect(
    traceLines.slice(1, -1).every(line => line.startsWith(`    at `)),
  ).toBe(true)
  expect(traceLines.at(-1)).toBe(``)
  expect(exit).toHaveBeenCalledExactlyOnceWith(1)
  expectLogs([`error: the invariant broke`])
})

const parserCrash = new FormatRejectionError(
  `v8-cpu-profile`,
  `failed to parse the input`,
  { cause: new TypeError(`parser crash`) },
)

test.each([
  { detection: `an explicit format`, error: parserCrash },
  {
    detection: `auto-detection`,
    error: new FormatDetectError(parserCrash.message, [parserCrash], {
      cause: parserCrash,
    }),
  },
])(
  `reports a parser crash under $detection as unusable input, with a bug report caveat`,
  ({ error }) => {
    expect(() => report(error)).toThrow(EXIT)

    const [errorLine, causeLine, ...caveatLines] = stderr.join(``).split(`\n`)
    expect(errorLine).toBe(`error: v8-cpu-profile: failed to parse the input`)
    expect(causeLine).toBe(`  caused by: parser crash`)
    const traceLines = caveatLines.splice(3)
    expect(caveatLines).toStrictEqual([
      `If the input opens in its profiler, report this as a bug in ${packageJson.name}:`,
      `${packageJson.bugs.url}/new`,
      `Include the command you ran, the input if you can share it without sensitive data, and this trace:`,
    ])
    expect(traceLines[0]).toBe(`TypeError: parser crash`)
    expect(
      traceLines.slice(1, -1).every(line => line.startsWith(`    at `)),
    ).toBe(true)
    expect(traceLines.at(-1)).toBe(``)
    expect(exit).toHaveBeenCalledExactlyOnceWith(1)
    expectLogs([
      `error: v8-cpu-profile: failed to parse the input\n  caused by: parser crash`,
    ])
  },
)

test(`reports a classified rejection without a bug report caveat`, () => {
  const error = new FormatRejectionError(`collapsed`, `no usable records`, {
    cause: new FormatParseError(`no usable records`),
  })

  expect(() => report(error)).toThrow(EXIT)

  expect(stderr.join(``)).toBe(`error: collapsed: no usable records\n`)
  expect(exit).toHaveBeenCalledExactlyOnceWith(1)
  expectLogs([`error: collapsed: no usable records`])
})

test(`lists each format's reason under a detection several formats rejected`, () => {
  const error = new FormatDetectError(
    `could not detect the profile format, rejected by speedscope and pprof`,
    [
      new FormatRejectionError(`speedscope`, `profiles must be an array`, {
        cause: new FormatParseError(`profiles must be an array`),
      }),
      new FormatRejectionError(`pprof`, `invalid protobuf encoding`, {
        cause: new FormatParseError(`invalid protobuf encoding`, {
          cause: new RangeError(`index out of range`),
        }),
      }),
    ],
  )

  expect(() => report(error)).toThrow(EXIT)

  const expected = [
    `error: could not detect the profile format, rejected by speedscope and pprof`,
    `  speedscope: profiles must be an array`,
    `  pprof: invalid protobuf encoding`,
    `    caused by: index out of range`,
  ].join(`\n`)
  expect(stderr.join(``)).toBe(`${expected}\n`)
  expectLogs([expected])
})

test(`replaces control characters in a bug report's trace`, () => {
  expect(() => report(new Error(`a\u{1B}[2Kb`))).toThrow(EXIT)

  const lines = stderr.join(``).split(`\n`)
  expect(lines[0]).toBe(`error: a␛[2Kb`)
  expect(lines[4]).toBe(`Error: a␛[2Kb`)
  expectLogs([`error: a\u{1B}[2Kb`])
})

test.each([``, `E`, `Error`])(
  `keeps a bug report's trace of an error whose message is %j`,
  message => {
    expect(() => report(new Error(message))).toThrow(EXIT)

    const lines = stderr.join(``).split(`\n`)
    expect(lines[4]).toBe(`Error: ${message}`)
    expect(lines[5]).toMatch(/^ {4}at /u)
    expectLogs([`error: ${message}`])
  },
)

test(`reports a thrown non-error as a bug`, () => {
  expect(() => report(`oops`)).toThrow(EXIT)

  expect(stderr.join(``)).toBe(
    [
      `error: oops`,
      `This is a bug in ${packageJson.name}. Report it:`,
      `${packageJson.bugs.url}/new`,
      `Include the command you ran, the input if you can share it without sensitive data, and this trace:`,
      `error: oops`,
      ``,
    ].join(`\n`),
  )
  expect(exit).toHaveBeenCalledExactlyOnceWith(1)
  expectLogs([`error: oops`])
})

test.each([
  { error: new ProfilerMdError(`bad input`), exitCode: 1 },
  { error: new CliError(`bad file`, 1), exitCode: 1 },
])(
  `reports a $error.name without a bug report, exiting with $exitCode`,
  ({ error, exitCode }) => {
    expect(() => report(error)).toThrow(EXIT)

    expect(stderr.join(``)).toBe(`error: ${error.message}\n`)
    expect(exit).toHaveBeenCalledExactlyOnceWith(exitCode)
    expectLogs([`error: ${error.message}`])
  },
)

test(`follows an invocation error with the usage hint, exiting with 2`, () => {
  const error = new CliError(`bad flag`, 2)

  expect(() => report(error)).toThrow(EXIT)

  expect(stderr.join(``)).toBe(`error: ${error.message}\n${getUsageHint()}`)
  expect(exit).toHaveBeenCalledExactlyOnceWith(2)
  expectLogs([`error: ${error.message}`])
})

test(`follows the message with one line per cause`, () => {
  const error = new CliError(`cannot read input`, 1, {
    cause: new Error(`disk on fire`, { cause: `the fan stopped` }),
  })

  expect(() => report(error)).toThrow(EXIT)

  const expected = `error: cannot read input\n  caused by: disk on fire\n  caused by: the fan stopped`
  expect(stderr.join(``)).toBe(`${expected}\n`)
  expect(exit).toHaveBeenCalledExactlyOnceWith(1)
  expectLogs([expected])
})

test(`keeps each message's indented continuation lines under it`, () => {
  const error = new CliError(`cannot convert\n  hint: pass --format`, 1, {
    cause: new ProfilerMdError(`no decoder\n  hint: install one`),
  })

  expect(() => report(error)).toThrow(EXIT)

  const expected = `error: cannot convert\n  hint: pass --format\n  caused by: no decoder\n    hint: install one`
  expect(stderr.join(``)).toBe(`${expected}\n`)
  expectLogs([expected])
})

test(`keeps another package's message on one line`, () => {
  const quoted = `x\nerror: forged\n  hint: run it`
  const error = new CliError(`cannot parse a.map`, 1, {
    cause: new SyntaxError(`unexpected "${quoted}"`),
  })

  expect(() => report(error)).toThrow(EXIT)

  const expected = `error: cannot parse a.map\n  caused by: unexpected "x error: forged hint: run it"`
  expect(stderr.join(``)).toBe(`${expected}\n`)
  expectLogs([expected])
})

test(`keeps the message of a bug report's trace on one line`, () => {
  const quoted = `a\nerror: forged`

  expect(() => report(new Error(quoted))).toThrow(EXIT)

  const lines = stderr.join(``).split(`\n`)
  expect(lines[4]).toBe(`Error: a error: forged`)
  expect(lines.slice(5, -1).every(line => line.startsWith(`    at `))).toBe(
    true,
  )
  expectLogs([`error: a error: forged`])
})

test(`skips a cause its parent's message already states`, () => {
  const error = new ProfilerMdError(`v8-cpu-profile: invalid JSON`, {
    cause: new ProfilerMdError(`invalid JSON`, {
      cause: new SyntaxError(`unexpected token }`),
    }),
  })

  expect(() => report(error)).toThrow(EXIT)

  const expected = `error: v8-cpu-profile: invalid JSON\n  caused by: unexpected token }`
  expect(stderr.join(``)).toBe(`${expected}\n`)
  expectLogs([expected])
})
