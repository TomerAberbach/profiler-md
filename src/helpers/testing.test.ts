import dedent from 'dedent'
import { describe, expect, test } from 'vitest'
import { allTablesAfterHeading, parseMd } from './testing.ts'

describe(`allTablesAfterHeading`, () => {
  test(`returns [] when the heading is absent`, () => {
    const root = parseMd(`# Profile\n\nNo table.\n`)

    const tables = allTablesAfterHeading(root, `Self time`)

    expect(tables).toStrictEqual([])
  })

  test(`returns the first table under each matching heading`, () => {
    const root = parseMd(dedent`
      # Profile 1

      ## Self time

      | Function | Value |
      | --- | --- |
      | foo | 100ms |

      | Function | Value |
      | --- | --- |
      | second | 50ms |

      # Profile 2

      ## Self time

      ### Ours

      | Function | Value |
      | --- | --- |
      | bar | 200ms |
    `)

    const tables = allTablesAfterHeading(root, `Self time`)

    expect(tables).toStrictEqual([
      [{ Function: `foo`, Value: `100ms` }],
      [{ Function: `bar`, Value: `200ms` }],
    ])
  })

  test(`replaces non-breaking spaces in a cell with spaces`, () => {
    const root = parseMd(dedent`
      ## Self time

      | Function | Value |
      | --- | --- |
      | foo | 1\u{A0}KiB |
    `)

    const tables = allTablesAfterHeading(root, `Self time`)

    expect(tables).toStrictEqual([[{ Function: `foo`, Value: `1 KiB` }]])
  })
})
