import { expect, test, vi } from 'vitest'
import type * as logger from './logger.ts'
import type { LogLevel } from './logger.ts'

// The test setup mocks `normalizeLogger` to record every line, so these tests
// import the real one.
const { normalizeLogger } = await vi.importActual<typeof logger>(`./logger.ts`)

test.each<{ logLevel: LogLevel; methods: string[] }>([
  { logLevel: `none`, methods: [] },
  { logLevel: `error`, methods: [`error`] },
  { logLevel: `warn`, methods: [`error`, `warn`] },
  { logLevel: `info`, methods: [`error`, `warn`, `info`] },
  { logLevel: `debug`, methods: [`error`, `warn`, `info`, `debug`] },
])(
  `normalizeLogger keeps the methods at or before $logLevel`,
  ({ logLevel, methods }) => {
    const logger = {
      error: () => {},
      warn: () => {},
      info: () => {},
      debug: () => {},
    }

    const normalized = normalizeLogger(logger, logLevel)

    expect(Object.keys(normalized)).toStrictEqual(methods)
  },
)

test(`normalizeLogger omits the methods the logger lacks`, () => {
  const normalized = normalizeLogger({ warn: () => {} }, `debug`)

  expect(Object.keys(normalized)).toStrictEqual([`warn`])
})

test(`normalizeLogger returns no methods without a logger`, () => {
  expect(normalizeLogger(undefined, `debug`)).toStrictEqual({})
})

test(`normalizeLogger calls the logger's methods on the logger`, () => {
  const logger = {
    messages: [] as string[],
    info(message: string) {
      this.messages.push(`info: ${message}`)
    },
  }

  normalizeLogger(logger, `info`).info!(`hello`)

  expect(logger.messages).toStrictEqual([`info: hello`])
})
