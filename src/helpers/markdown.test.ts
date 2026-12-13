import { fc, test } from '@fast-check/vitest'
import type { Heading, Table as MdastTable } from 'mdast'
import { expect } from 'vitest'
import {
  heading,
  inlineCode,
  mdastToMarkdown,
  nameLocationPhrasing,
  nodeText,
  paragraph,
  phrasing,
  table,
  text,
} from './markdown.ts'
import { parseMd, rowsFromTable } from './testing.ts'

test.each([
  [`plain pipe`, text(`a|b`)],
  [`plain backslash pipe`, text(String.raw`a\|b`)],
  [`code span pipe`, inlineCode(String.raw`RegExp: (?:\/\/)|(?:^|\/)`)],
  [`code span pipe with method name`, inlineCode(`<GetInstance>g__Get|58_0`)],
  [`code span backslash pipe`, inlineCode(String.raw`RegExp: a\|b`)],
])(`table escapes pipes so cells stay intact: %s`, (_, cell) => {
  const md = mdastToMarkdown([
    table([`Function`, `Samples`], [[[cell], [text(`3`)]]]),
  ])

  const parsedTable = parseMd(md).children[0]!
  expect(parsedTable.type).toBe(`table`)
  const rows = (parsedTable as { children: { children: unknown[] }[] }).children
  expect(rows.map(row => row.children.length)).toStrictEqual([2, 2])
})

test.each([
  [`emphasis`, `*emphasis*`],
  [`underscores`, `_under_score_`],
  [`heading marker`, `# heading`],
  [`link syntax`, `[link](x)`],
  [`html`, `<img src=x>`],
])(`paragraph text round-trips untrusted content: %s`, (_, value) => {
  const md = mdastToMarkdown([paragraph(value)])

  const [node] = parseMd(md).children
  expect(node!.type).toBe(`paragraph`)
  expect(nodeText(node!)).toBe(value)
})

test.each([
  [`backtick`, `a\`b`],
  [`double backtick`, `a\`\`b`],
  [`leading and trailing backticks`, `\`quoted\``],
])(`inline code round-trips backticks: %s`, (_, value) => {
  const md = mdastToMarkdown([paragraph([inlineCode(value)])])

  const [node] = parseMd(md).children
  expect(nodeText(node!)).toBe(value)
})

const codeSpanInTable = (value: string) =>
  rowsFromTable(
    parseMd(mdastToMarkdown([table([`Function`], [[[inlineCode(value)]]])]))
      .children[0] as MdastTable,
  )

// A code span strips the spaces around its value, and a table cell cannot
// represent a backslash before a pipe. See
// https://github.com/syntax-tree/mdast-util-gfm-table/issues/7.
const tableCellCode = fc
  .string({ minLength: 1, maxLength: 30 })
  .map(value => value.trim())
  .filter(value => value.length > 0 && !value.includes(String.raw`\|`))

test.prop([tableCellCode], { numRuns: 1000 })(
  `a code span in a table cell round-trips printable text`,
  value => {
    expect(codeSpanInTable(value)).toStrictEqual([{ Function: value }])
  },
)

test.each([
  [`a line ending`, `evil\nname`, `evil name`],
  [`a line ending before a list marker`, `x\n+\n+ a`, `x + + a`],
  [
    `a backslash before a pipe`,
    String.raw`RegExp: a\|b`,
    String.raw`RegExp: a\ |b`,
  ],
])(
  `a code span in a table cell separates %s with a space`,
  (_, value, expected) => {
    expect(codeSpanInTable(value)).toStrictEqual([{ Function: expected }])
  },
)

test.each([
  [`text in a paragraph`, (value: string) => paragraph([text(value)])],
  [
    `code span in a heading`,
    (value: string) => heading(5, [inlineCode(value)]),
  ],
  [
    `code span in a table cell`,
    (value: string) => table([`Function`], [[[inlineCode(value)]]]),
  ],
])(`control characters serialize as control pictures: %s`, (_, node) => {
  const md = mdastToMarkdown([node(`a\0b\u{1}c\u{1B}d\u{7F}e\tf`)])

  expect(md).toContain(`a\u{2400}b\u{2401}c\u{241B}d\u{2421}e\tf`)
  expect(md).not.toMatch(/[\u{0}-\u{8}\v\f\u{E}-\u{1F}\u{7F}]/u)
})

test.each([
  [`text`, text],
  [`a code span`, inlineCode],
])(`unsafe characters serialize as their code points: %s`, (_, node) => {
  const md = mdastToMarkdown([
    paragraph([
      node(
        `a\u{85}b\u{9B}c\u{2028}d\u{2029}e\u{202E}f\u{2066}g\u{E0041}h\u{E0100}i\u{61C}j\u{200E}k\u{2060}l\u{2064}m\u{FEFF}n`,
      ),
    ]),
  ])

  const [parsed] = parseMd(md).children
  expect(nodeText(parsed!)).toBe(
    `a<U+0085>b<U+009B>c<U+2028>d<U+2029>e<U+202E>f<U+2066>g<U+E0041>h<U+E0100>i<U+061C>j<U+200E>k<U+2060>l<U+2064>m<U+FEFF>n`,
  )
})

test(`an empty code span stays a code span and cannot open a later one`, () => {
  const location = `x\`\` @user <b>`

  const md = mdastToMarkdown([
    heading(5, nameLocationPhrasing(``, inlineCode(location))),
  ])

  const [node] = parseMd(md).children
  expect((node as Heading).children).toMatchObject([
    { type: `inlineCode`, value: ` ` },
    { type: `text`, value: ` (` },
    { type: `inlineCode`, value: location },
    { type: `text`, value: `)` },
  ])
})

test(`trusted formatter characters serialize unescaped`, () => {
  const line = `Spent 1.2ms → 3.4ms (Δ +2.2ms, <0.1%, 5\u{A0}µs per sample) ← done`

  const md = mdastToMarkdown([paragraph(line)])

  expect(md).toBe(`${line}\n`)
})

test(`phrasing splices strings, nodes, and node arrays into text`, () => {
  const children = phrasing`Common call stack: ${[
    inlineCode(`foo`),
    text(` ← `),
    inlineCode(`bar`),
  ]} (${`8 frames`})`

  const md = mdastToMarkdown([paragraph(children)])

  expect(md).toBe(`Common call stack: \`foo\` ← \`bar\` (8 frames)\n`)
})

test(`heading formats at the given depth`, () => {
  const md = mdastToMarkdown([heading(3, `Self time`)])

  expect(md).toBe(`### Self time\n`)
})

test(`heading deeper than H6 throws`, () => {
  expect(() => heading(7, `Title`)).toThrow(`heading is deeper than H6, got: 7`)
})
