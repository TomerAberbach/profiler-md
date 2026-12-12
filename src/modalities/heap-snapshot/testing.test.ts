import dedent from 'dedent'
import { describe, expect, test } from 'vitest'
import { selfSizeRetainerPathTables } from './testing.ts'

describe(`selfSizeRetainerPathTables`, () => {
  test(`returns [] when no match at any level`, () => {
    const tables = selfSizeRetainerPathTables(`# Snapshot\n`, `MyClass`)

    expect(tables).toStrictEqual([])
  })

  test(`returns [] when Self size exists but Retainer paths is absent`, () => {
    const tables = selfSizeRetainerPathTables(
      dedent`
        ## Self size

        ### MyClass

        | Prop | Size |
        | --- | --- |
        | x | 8 |
      `,
      `MyClass`,
    )

    expect(tables).toStrictEqual([])
  })

  test(`returns [] when Retainer paths exists but name sub-heading is absent`, () => {
    const tables = selfSizeRetainerPathTables(
      dedent`
        ## Self size

        ### Retainer paths

        #### OtherClass

        | Prop | Size |
        | --- | --- |
        | x | 8 |
      `,
      `MyClass`,
    )

    expect(tables).toStrictEqual([])
  })

  test(`returns parsed rows when all levels match`, () => {
    const tables = selfSizeRetainerPathTables(
      dedent`
        ## Self size

        ### Retainer paths

        #### MyClass

        | Property | Value |
        | --- | --- |
        | count | 42 |
      `,
      `MyClass`,
    )

    expect(tables).toStrictEqual([[{ Property: `count`, Value: `42` }]])
  })
})
