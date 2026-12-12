import dedent from 'dedent'
import { describe, expect, test } from 'vitest'
import { callTreeViolations } from './testing.ts'

/** A profile section whose call tree has {@link lines}. */
const callTreeMd = (lines: string) =>
  [`# Profile`, `## Call tree`, `\`\`\``, lines, `\`\`\``].join(`\n`)

describe(`callTreeViolations`, () => {
  test(`returns [] for a well-formed tree`, () => {
    const md = callTreeMd(dedent`
      ├── 9.0ms (90.0%) main at ./src/main.ts:1
      │   ├── 6.0ms (60.0%) leaf at 5
      │   └── 3.0ms (30.0%) 2 more callees, led by (20.0%) other at 9
      └── 1.0ms (10.0%) truncated
    `)

    const violations = callTreeViolations(md)

    expect(violations).toStrictEqual([])
  })

  test.each([
    {
      property: `a line that states no share`,
      lines: `└── main`,
      violation: `line 1 is no tree line: └── main`,
    },
    {
      property: `a line deeper than its caller's callees`,
      lines: dedent`
        └── 1.0ms (100.0%) main
                └── 1.0ms (100.0%) leaf
      `,
      violation: `line 2 skips a level`,
    },
    {
      property: `a last line with a sibling glyph`,
      lines: `├── 1.0ms (100.0%) main`,
      violation: `line 1 has a sibling glyph but is last`,
    },
    {
      property: `a line after its last sibling`,
      lines: dedent`
        └── 2.0ms (50.0%) a
        └── 2.0ms (50.0%) b
      `,
      violation: `line 2 follows line 1, its last sibling`,
    },
    {
      property: `a frame larger than the sibling above it`,
      lines: dedent`
        ├── 1.0ms (20.0%) a
        └── 4.0ms (80.0%) b
      `,
      violation: `line 2 states more than its sibling above it on line 1`,
    },
    {
      property: `callees that add up to more than their caller`,
      lines: dedent`
        └── 5.0ms (50.0%) main
            ├── 4.0ms (40.0%) a
            └── 4.0ms (40.0%) b
      `,
      violation: `the callees of line 1 state more than it`,
    },
    {
      property: `a summary line that totals a negligible share`,
      lines: dedent`
        └── 1.0ms (100.0%) main
            └── 0ms (<0.1%) 2 more callees, led by (<0.1%) a
      `,
      violation: `line 2 totals less than 0.5%`,
    },
  ])(`reports $property`, ({ lines, violation }) => {
    const md = callTreeMd(lines)

    const violations = callTreeViolations(md)

    expect(violations).toStrictEqual([`tree 1: ${violation}`])
  })
})
