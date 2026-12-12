import { describe, expect, test } from 'vitest'
import { GO_LOCATION_MATCH_RULES } from './go.ts'
import { matchEntryFromRules } from './spec.ts'
import { relativeEntry } from './testing.ts'

describe(`GO_LOCATION_MATCH_RULES`, () => {
  const matchEntry = matchEntryFromRules({ location: GO_LOCATION_MATCH_RULES })

  test.each([
    {
      scenario: `a module in the module cache`,
      path: `/home/alice/go/pkg/mod/github.com/spf13/cobra@v1.9.1/command.go`,
      expected: `/home/alice/go/pkg/mod/github.com/spf13/cobra/command.go`,
    },
    {
      scenario: `a module a -trimpath build left at its import path`,
      path: `github.com/spf13/cobra@v1.9.1/command.go`,
      expected: `github.com/spf13/cobra/command.go`,
    },
    {
      scenario: `a module at a pseudo-version`,
      path: `/home/alice/go/pkg/mod/golang.org/x/sys@v0.0.0-20240110193028-0dcbfd608b1e/unix/syscall.go`,
      expected: `/home/alice/go/pkg/mod/golang.org/x/sys/unix/syscall.go`,
    },
  ])(`strip the version of $scenario`, ({ path, expected }) => {
    expect(matchEntry(relativeEntry(`f`, path))).toStrictEqual({
      location: expected,
    })
  })

  test(`leave a standard library source unchanged`, () => {
    expect(
      matchEntry(
        relativeEntry(
          `encoding/json.Unmarshal`,
          `/usr/local/go/src/encoding/json/decode.go`,
        ),
      ),
    ).toBeUndefined()
  })
})
