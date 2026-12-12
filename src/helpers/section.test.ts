import { expect, test } from 'vitest'
import { mdastToMarkdown, paragraph } from './markdown.ts'
import { formatBlock, section } from './section.ts'

test(`formatBlock sets each heading's level by its section's nesting`, () => {
  const block = section({
    title: `Outer`,
    children: section({ title: `Inner`, children: paragraph(`text`) }),
  })

  const markdown = mdastToMarkdown(formatBlock(block, 2))

  expect(markdown).toBe(`## Outer\n\n### Inner\n\ntext\n`)
})

test(`formatBlock omits a section whose children are empty sections`, () => {
  const block = section({
    title: `Outer`,
    intro: paragraph(`intro`),
    children: [section({ title: `Inner`, children: [] }), () => []],
  })

  const contents = formatBlock(block, 1)

  expect(contents).toStrictEqual([])
})

test(`formatBlock calls a function after a later sibling is built`, () => {
  const shown: string[] = []
  const buildSibling = () => {
    shown.push(`sibling`)
    return paragraph(`sibling`)
  }
  const block = [() => paragraph(`shown: ${shown.join(``)}`), buildSibling()]

  const markdown = mdastToMarkdown(formatBlock(block, 1))

  expect(markdown).toBe(`shown: sibling\n\nsibling\n`)
})
