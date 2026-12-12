import type { RootContent } from 'mdast'
import { heading } from './markdown.ts'
import type { Phrase } from './markdown.ts'

/**
 * Markdown before its headings have levels. A function is called after every
 * section is built, for text that depends on what the sections show.
 */
export type Block = RootContent | Section | readonly Block[] | (() => Block)

/**
 * A heading over {@link children}, one level below the section it is in. It
 * formats as nothing when {@link children} do.
 */
type Section = {
  type: `section`
  title: Phrase

  intro?: Block
  children: Block
}

export const section = (contents: Omit<Section, `type`>): Section => ({
  type: `section`,
  ...contents,
})

/** Formats {@link block} with its outermost sections at {@link headingLevel}. */
export const formatBlock = (
  block: Block,
  headingLevel: number,
): RootContent[] => {
  if (typeof block === `function`) {
    return formatBlock(block(), headingLevel)
  }
  if (isBlocks(block)) {
    return block.flatMap(child => formatBlock(child, headingLevel))
  }
  if (block.type !== `section`) {
    return [block]
  }

  const { title, intro = [], children } = block
  const contents = formatBlock(children, headingLevel + 1)
  return contents.length === 0
    ? []
    : [
        heading(headingLevel, title),
        ...formatBlock(intro, headingLevel + 1),
        ...contents,
      ]
}

const isBlocks = (block: Block): block is readonly Block[] =>
  Array.isArray(block)
