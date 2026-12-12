import { describe, expect, test } from 'vitest'
import { selfSizeTables } from '../../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import { callersTables, expectLogs, summaryLines } from '../../../testing.ts'
import { convertJsonToMd } from '../../testing.ts'
import { v8HeapProfileFormatSpec } from './index.ts'
import type { V8HeapProfileNode } from './parse.ts'
import { makeV8HeapProfileRoot } from './testing.ts'

const makeNode = (
  id: number,
  functionName: string,
  {
    url = ``,
    children = [],
  }: { url?: string; children?: V8HeapProfileNode[] } = {},
): V8HeapProfileNode => ({
  callFrame: {
    functionName,
    scriptId: `1`,
    url,
    lineNumber: url ? 0 : -1,
    columnNumber: url ? 0 : -1,
  },
  selfSize: 0,
  id,
  children,
})

describe(`matches`, () => {
  test(`accepts valid profile`, () => {
    expect(
      v8HeapProfileFormatSpec.matches({
        head: { callFrame: {}, selfSize: 0, id: 1, children: [] },
        samples: [],
      }),
    ).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `a non-object`, json: 42 },
    { scenario: `a missing head`, json: { samples: [] } },
    { scenario: `a null head`, json: { head: null, samples: [] } },
    {
      scenario: `missing samples`,
      json: { head: { callFrame: {}, selfSize: 0, id: 1, children: [] } },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(v8HeapProfileFormatSpec.matches(json)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`sums each node's samples and reads its callers from the nodes containing it`, () => {
    const profile = {
      head: makeV8HeapProfileRoot([
        makeNode(2, `foo`, {
          url: `file:///project/a.js`,
          children: [makeNode(3, `bar`, { url: `file:///project/b.js` })],
        }),
      ]),
      samples: [
        { size: 100, nodeId: 2, ordinal: 1 },
        { size: 200, nodeId: 3, ordinal: 2 },
        { size: 200, nodeId: 3, ordinal: 3 },
      ],
    }

    const md = convertJsonToMd(
      v8HeapProfileFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `80.0%`,
          Size: `400 B`,
          Samples: `2`,
          Function: `bar`,
          Location: `./b.js:1:1`,
        },
        {
          '%': `20.0%`,
          Size: `100 B`,
          Samples: `1`,
          Function: `foo`,
          Location: `./a.js:1:1`,
        },
      ],
    ])
    expect(callersTables(md, `bar`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `400 B`,
          Samples: `2`,
          Caller: `foo`,
          Location: `./a.js:1:1`,
        },
      ],
    ])
  })

  test.each([
    [`(GC)`, `(garbage collector)`],
    [`(PARSER)`, `(compiler)`],
    [`(COMPILER)`, `(compiler)`],
    [`(BYTECODE_COMPILER)`, `(compiler)`],
    [`(ATOMICS_WAIT)`, `(idle)`],
    [`(IDLE)`, `(idle)`],
    [`(V8 API)`, `(v8 api)`],
  ])(
    `names the VM state %s by the CPU profiler's label %s`,
    (functionName, label) => {
      const profile = {
        head: makeV8HeapProfileRoot([makeNode(2, functionName)]),
        samples: [{ size: 100, nodeId: 2, ordinal: 1 }],
      }

      const md = convertJsonToMd(
        v8HeapProfileFormatSpec,
        profile,
        normalizeProfileToMdOptions({ showEntry: () => true }),
      )

      expect(selfSizeTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Size: `100 B`,
            Samples: `1`,
            Function: label,
            Location: `<unknown>`,
          },
        ],
      ])
    },
  )
})

describe(`malformed profiles`, () => {
  const originLogs = [
    `debug: origin candidates, in priority order: node, chrome`,
    `info: fallback origin: chrome`,
    `debug: no entry marked another origin`,
  ]

  const foo = makeNode(2, `foo`, { url: `file:///project/a.js` })
  const sample = { size: 100, nodeId: 2, ordinal: 1 }

  test(`rejects samples that aren't an array`, () => {
    expect(() =>
      convertJsonToMd(
        v8HeapProfileFormatSpec,
        { head: makeV8HeapProfileRoot([]), samples: `abc` },
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(`samples must be an array`)
  })

  test.each([
    {
      scenario: `a sample without a size`,
      skippedSample: { nodeId: 2, ordinal: 2 },
      warning: `skipped 1 sample without a size`,
    },
    {
      scenario: `a sample of another shape`,
      skippedSample: null,
      warning: `skipped 1 sample of another shape`,
    },
    ...[99, `length`, `toString`].map(nodeId => ({
      scenario: `a sample referencing the missing node ${nodeId}`,
      skippedSample: { size: 100, nodeId, ordinal: 2 },
      warning: `skipped 1 sample referencing a missing node, whose 100\u{A0}B stay out of the totals`,
    })),
  ])(`skips $scenario, with a warning`, ({ skippedSample, warning }) => {
    const md = convertJsonToMd(
      v8HeapProfileFormatSpec,
      {
        head: makeV8HeapProfileRoot([foo]),
        samples: [sample, skippedSample],
      },
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Recorded 100\u{A0}B over 1 sample (100\u{A0}B per sample).`,
    ])
    expectLogs([...originLogs, `warn: ${warning}`])
  })

  test(`skips nodes of another shape, with a warning`, () => {
    const root = makeV8HeapProfileRoot([foo])

    const md = convertJsonToMd(
      v8HeapProfileFormatSpec,
      {
        head: {
          ...root,
          children: [...root.children, null, { id: 99, children: [] }],
        },
        samples: [sample],
      },
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Recorded 100\u{A0}B over 1 sample (100\u{A0}B per sample).`,
    ])
    expectLogs([...originLogs, `warn: skipped 2 nodes of another shape`])
  })
})
