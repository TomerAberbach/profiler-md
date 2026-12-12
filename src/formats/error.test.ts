import { describe, expect, test } from 'vitest'
import { ProfilerMdError } from '../error.ts'
import {
  FormatDetectError,
  FormatParseError,
  FormatRejectionError,
  unclassifiedParseFailures,
} from './error.ts'

describe(`unclassifiedParseFailures`, () => {
  const rejectionOf = (cause: Error) =>
    new FormatRejectionError(`pprof`, `reason`, { cause })
  const crash = new TypeError(`parser crash`)
  const violation = new FormatParseError(`bad record`)

  test.each([
    { scenario: `a rejection`, error: rejectionOf(crash) },
    {
      scenario: `a detection error, omitting the violations its parsers classified`,
      error: new FormatDetectError(`undetected`, [
        rejectionOf(violation),
        rejectionOf(crash),
      ]),
    },
    {
      scenario: `an error wrapping a rejection`,
      error: new ProfilerMdError(`a.pprof: reason`, {
        cause: rejectionOf(crash),
      }),
    },
  ])(
    `returns the error a parser did not classify in $scenario`,
    ({ error }) => {
      expect(unclassifiedParseFailures(error)).toStrictEqual([crash])
    },
  )

  test.each([
    {
      scenario: `a violation its parser classified`,
      error: rejectionOf(violation),
    },
    {
      scenario: `an input no format recognized`,
      error: new FormatDetectError(`undetected`, []),
    },
    { scenario: `an error no conversion threw`, error: crash },
  ])(`returns nothing for $scenario`, ({ error }) => {
    expect(unclassifiedParseFailures(error)).toStrictEqual([])
  })
})
