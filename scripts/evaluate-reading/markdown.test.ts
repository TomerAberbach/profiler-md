import { expect, test } from 'vitest'
import { damageMarkdown } from './markdown.ts'

test(`damageMarkdown removes caller and callee sections with their subsections`, () => {
  const markdown = [
    `# Profile`,
    `## Call tree`,
    `tree`,
    `## Hottest functions`,
    `#### Callers`,
    `##### \`small\``,
    `caller`,
    `#### Callees`,
    `callee`,
    `### Total time`,
    `total`,
  ].join(`\n`)

  const damaged = damageMarkdown(markdown)

  expect(damaged).toBe(
    [`# Profile`, `## Hottest functions`, `### Total time`, `total`].join(`\n`),
  )
})
