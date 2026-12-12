import type { Nodes } from 'mdast'
import { expect } from 'vitest'
import { mdastToMarkdown, nodeText } from './helpers/markdown.ts'
import {
  allTablesAfterHeadingContaining,
  nextTable,
  nodesUnderHeading,
  nodesUnderHeadingIn,
  parseMd,
  rowsFromTable,
} from './helpers/testing.ts'
import type { Table } from './helpers/testing.ts'

const emittedLogs: { level: string; line: string }[] = []

/** Records a line the library logged, for {@link expectLogs} to assert. */
export const recordLog = (level: string, message: string): void => {
  emittedLogs.push({ level, line: `${level}: ${message}` })
}

/** Asserts the lines logged since the previous call, and consumes them. */
export const expectLogs = (expected: unknown[]): void => {
  expect(emittedLogs.splice(0).map(({ line }) => line)).toStrictEqual(expected)
}

/**
 * Asserts the warn and error lines logged since the previous call, and consumes
 * every line. Use {@link expectLogs} in a test of what the pipeline decided.
 */
export const expectWarnings = (expected: unknown[]): void => {
  expect(takeUnassertedLogs()).toStrictEqual(expected)
}

/**
 * Matches the line listing a format's candidate origins. It leaves the list out
 * because registering an origin for the format extends it.
 */
export const ORIGIN_CANDIDATES_LOG: unknown = expect.stringMatching(
  /^debug: origin candidates, in priority order: /u,
)

/**
 * Consumes the logged lines a test left unasserted and returns the warn and
 * error lines among them. An info or debug line states a decision the pipeline
 * made, which a test asserts only when that decision is its subject, but a warn
 * or error line reports a condition the test either expects or did not intend.
 */
export const takeUnassertedLogs = (): string[] =>
  emittedLogs
    .splice(0)
    .filter(({ level }) => level === `warn` || level === `error`)
    .map(({ line }) => line)

export const profileTitles = (md: string): string[] =>
  parseMd(md)
    .children.filter(node => node.type === `heading` && node.depth === 1)
    .map(node => nodeText(node))

export const summaryLines = (md: string): string[] => {
  const { children } = parseMd(md)
  const lines: string[] = []
  for (let i = 0; i < children.length; i++) {
    const node = children[i]!
    if (node.type !== `heading` || node.depth !== 1) {
      continue
    }

    for (let j = i + 1; j < children.length; j++) {
      const next = children[j]!
      if (next.type === `paragraph`) {
        lines.push(nodeText(next))
        break
      }
      if (next.type === `heading`) {
        break
      }
    }
  }
  return lines
}

/** The Markdown of the paragraphs above the first section below the title. */
export const paragraphsUnderTitle = (md: string): string[] => {
  const { children } = parseMd(md)
  const end = children.findIndex(
    node => node.type === `heading` && node.depth > 1,
  )
  return children
    .slice(0, end === -1 ? children.length : end)
    .filter(node => node.type === `paragraph`)
    .map(paragraph => mdastToMarkdown([paragraph]).trimEnd())
}

/** The Markdown of the paragraph opening each section titled {@link heading}. */
export const openingParagraphs = (md: string, heading: string): string[] => {
  const { children } = parseMd(md)
  return children.flatMap((node, index) => {
    const next = children[index + 1]
    return node.type === `heading` &&
      nodeText(node) === heading &&
      next?.type === `paragraph`
      ? mdastToMarkdown([next]).trimEnd()
      : []
  })
}

export const categoryTables = (md: string): Table[] => {
  const nodes = parseMd(md).children
  const results: Table[] = []
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!
    if (node.type === `heading` && node.depth === 1) {
      const table = nextTable(nodes, i + 1)
      if (table) {
        results.push(rowsFromTable(table))
      }
    }
  }
  return results
}

/**
 * The tables under {@link ranking} (a diff's `Regressions`, `Improvements`,
 * `Increases`, or `Decreases` heading) in {@link section}.
 */
export const rankingTables = (
  md: string,
  section: string,
  ranking: string,
): Table[] =>
  allTablesAfterHeadingContaining(
    nodesUnderHeading(parseMd(md), section),
    ranking,
  )

/**
 * The table ranking {@link section}'s own entries, above its category
 * subsections, or `undefined` when a category subsection repeats it.
 */
export const rankingTable = (md: string, section: string): Table | undefined =>
  tableBeforeSubsections(nodesUnderHeading(parseMd(md), section))

/**
 * The table ranking the entries of {@link ranking} (a diff's `Regressions` or
 * `Improvements`) in {@link section}, as in {@link rankingTable}.
 */
export const diffRankingTable = (
  md: string,
  section: string,
  ranking: string,
): Table | undefined =>
  tableBeforeSubsections(
    nodesUnderHeadingIn(nodesUnderHeading(parseMd(md), section), ranking),
  )

const tableBeforeSubsections = (nodes: readonly Nodes[]): Table | undefined => {
  const table = nextTable(nodes, 0)
  return table && rowsFromTable(table)
}

/**
 * Each category subsection's table under {@link section}, keyed by category, so
 * an assertion checks which categories the section broke down as well as their
 * rows.
 */
export const categorySubsectionTables = (
  md: string,
  section: string,
): Record<string, Table> =>
  categoryTablesIn(
    nodesUnderHeadingIn(nodesUnderHeading(parseMd(md), section), `Categories`),
  )

/**
 * Each category subsection's table under {@link ranking} (a diff's
 * `Regressions` or `Improvements`) in {@link section}, keyed by category.
 */
export const categoryRankingTables = (
  md: string,
  section: string,
  ranking: string,
): Record<string, Table> =>
  categoryTablesIn(
    nodesUnderHeadingIn(nodesUnderHeading(parseMd(md), section), ranking),
  )

const categoryTablesIn = (nodes: readonly Nodes[]): Record<string, Table> => {
  const tables: Record<string, Table> = {}
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!
    if (node.type !== `heading`) {
      continue
    }
    const table = nextTable(nodes, i + 1)
    if (table) {
      tables[nodeText(node)] = rowsFromTable(table)
    }
  }
  return tables
}

/**
 * The tables of a function's callers under the first self ranking, which is
 * every `Callers` section before the first total ranking.
 */
export const callersTables = (md: string, fn: string): Table[] =>
  allTablesAfterHeadingContaining(
    nodesUnderHeadingIn(rankingNodes(md, `self`), `Callers`),
    fn,
  )

/** The tables of a function's callers under the first total ranking. */
export const totalCallersTables = (md: string, fn: string): Table[] =>
  allTablesAfterHeadingContaining(
    nodesUnderHeadingIn(rankingNodes(md, `total`), `Callers`),
    fn,
  )

/**
 * The nodes before the first total ranking heading, or the nodes from it on.
 */
const rankingNodes = (md: string, ranking: `self` | `total`): Nodes[] => {
  const nodes = parseMd(md).children
  const total = nodes.findIndex(isTotalRankingHeading)
  if (total === -1) {
    return ranking === `self` ? nodes : []
  }
  return ranking === `self` ? nodes.slice(0, total) : nodes.slice(total)
}

const isTotalRankingHeading = (node: Nodes): boolean =>
  node.type === `heading` && nodeText(node).startsWith(`Total `)

export const calleesTables = (md: string, fn: string): Table[] => {
  const under = nodesUnderHeading(parseMd(md), `Callees`)
  return allTablesAfterHeadingContaining(under, fn)
}

export const linesTables = (md: string, fn: string): Table[] => {
  const under = nodesUnderHeading(parseMd(md), `Lines`)
  return allTablesAfterHeadingContaining(under, fn)
}
