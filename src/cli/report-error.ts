import packageJson from '../../package.json' with { type: 'json' }
import { causeChainOf, messageOf, ProfilerMdError } from '../error.ts'
import {
  FormatDetectError,
  unclassifiedParseFailures,
} from '../formats/error.ts'
import { toOneLine } from '../helpers/format.ts'
import { toVisible } from '../helpers/visible.ts'
import { normalizeLogger } from '../logger.ts'
import type { Logger, LogLevel } from '../logger.ts'
import { stderrSupportsColor } from './ansis.ts'
import { CliError } from './error.ts'
import { getUsageHint } from './help.ts'

type ReportErrorOptions = {
  logger: Logger
  logLevel: LogLevel
}

/**
 * Reports the failure at `error` through the logger and exits. The message's
 * continuation lines state each cause, and each format that rejected the input
 * under auto-detection. A level below `error` silences the report, including
 * the bug report and usage hint that follow it.
 */
export const reportError = (
  error: unknown,
  { logger, logLevel }: ReportErrorOptions,
): never => {
  const log = normalizeLogger(logger, logLevel)

  if (error instanceof ProfilerMdError) {
    log.error?.(describeError(error))
    const exitCode = error instanceof CliError ? error.exitCode : 1
    if (log.error) {
      const parseFailures = unclassifiedParseFailures(error)
      if (parseFailures.length > 0) {
        // eslint-disable-next-line local/no-standard-stream-write -- the bug report follows the logged error
        process.stderr.write(
          bugReport(
            `If the input opens in its profiler, report this as a bug in ${packageJson.name}:`,
            parseFailures,
          ),
        )
      }
      // Exit code 2 is an invocation error, which the synopsis helps correct
      if (exitCode === 2) {
        // eslint-disable-next-line local/no-standard-stream-write -- the usage hint follows the logged error
        process.stderr.write(getUsageHint({ colors: stderrSupportsColor() }))
      }
    }
    process.exit(exitCode)
  }

  log.error?.(describeError(error))
  if (log.error) {
    // eslint-disable-next-line local/no-standard-stream-write -- the bug report follows the logged error
    process.stderr.write(
      bugReport(`This is a bug in ${packageJson.name}. Report it:`, [error]),
    )
  }
  process.exit(1)
}

const describeError = (error: unknown): string =>
  describeErrorLines(error).join(`\n`)

const describeErrorLines = (error: unknown): string[] => {
  const lines: string[] = []
  let parent: string | undefined
  for (const link of causeChainOf(error)) {
    const message = messageOf(link)
    const [head, ...continuations] = messageLinesOf(link)
    // A parent that prefixes its cause's message already states it
    if (parent === undefined) {
      lines.push(head, ...continuations.map(indent))
    } else if (!parent.endsWith(message)) {
      lines.push(
        indent(`caused by: ${head}`),
        ...continuations.map(line => indent(indent(line))),
      )
    }
    if (link instanceof FormatDetectError) {
      for (const rejection of link.rejections) {
        if (!message.endsWith(rejection.message)) {
          lines.push(...describeErrorLines(rejection).map(indent))
        }
      }
    }
    parent = message
  }
  return lines
}

/**
 * An error's message as its first line and its hint. An error this package does
 * not throw can quote the input, so its message is one line.
 */
const messageLinesOf = (error: unknown): [string, ...string[]] =>
  error instanceof ProfilerMdError
    ? // The split returns at least one line.
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      (error.message.split(/\n(?= {2}hint: )/u).map(toOneLine) as [
        string,
        ...string[],
      ])
    : [messageOf(error)]

const indent = (line: string): string => `  ${line}`

const bugReport = (request: string, errors: readonly unknown[]): string =>
  toVisible(
    [
      request,
      `${packageJson.bugs.url}/new`,
      `Include the command you ran, the input if you can share it without sensitive data, and this trace:`,
      ...errors.map(stackOf),
      ``,
    ].join(`\n`),
  )

const stackOf = (error: unknown): string =>
  error instanceof Error
    ? `${error.name}: ${messageOf(error)}${stackFramesOf(error)}`
    : `error: ${messageOf(error)}`

const indexAfter = (string: string, search: string): number => {
  const index = string.indexOf(search)
  return index === -1 ? -1 : index + search.length
}

/** A stack's lines after the message, which can quote the input. */
const stackFramesOf = ({ stack = ``, message }: Error): string => {
  const messageEnd =
    message === ``
      ? stack.indexOf(`\n`)
      : indexAfter(stack, `: ${message}\n`) - 1
  return messageEnd < 0 ? `` : stack.slice(messageEnd)
}
