import { describe, expect, test } from 'vitest'
import { selfTimeTables } from '../../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../../options.ts'
import {
  callersTables,
  expectLogs,
  linesTables,
  summaryLines,
} from '../../../testing.ts'
import { convertJsonToMd } from '../../testing.ts'
import { v8CpuProfileFormatSpec } from './index.ts'
import type { V8CpuProfile } from './parse.ts'
import { makeV8CallFrame, makeV8CpuProfileRoot } from './testing.ts'

describe(`matches`, () => {
  test.each([
    { scenario: `a start time`, times: { startTime: 0 } },
    { scenario: `time deltas`, times: { timeDeltas: [] } },
  ])(`accepts nodes with $scenario`, ({ times }) => {
    expect(v8CpuProfileFormatSpec.matches({ nodes: [], ...times })).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `a non-object`, json: `string` },
    { scenario: `an object without nodes`, json: { timeDeltas: [] } },
    {
      scenario: `nodes with neither a start time nor time deltas`,
      json: { nodes: [] },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(v8CpuProfileFormatSpec.matches(json)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`reads a node's callers from the nodes that list it as a child`, () => {
    const profile = {
      nodes: [
        makeV8CpuProfileRoot([2]),
        {
          id: 2,
          hitCount: 0,
          callFrame: makeV8CallFrame(`foo`, `file:///project/a.js`),
          children: [3],
        },
        {
          id: 3,
          hitCount: 2,
          callFrame: makeV8CallFrame(`bar`, `file:///project/b.js`),
        },
      ],
      startTime: 0,
      endTime: 2000,
    }

    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(callersTables(md, `bar`)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `2.0ms`,
          Samples: `2`,
          Caller: `foo`,
          Location: `./a.js:1:1`,
        },
      ],
    ])
  })

  test(`unknown (-1) line and column are dropped from a located frame`, () => {
    const profile = {
      nodes: [
        makeV8CpuProfileRoot([2]),
        {
          id: 2,
          hitCount: 1,
          callFrame: {
            functionName: `evaluate`,
            scriptId: 1,
            url: `file:///project/src/a.ts`,
            lineNumber: -1,
            columnNumber: -1,
          },
        },
      ],
      startTime: 0,
      endTime: 100,
      samples: [2],
      timeDeltas: [100],
    }

    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      profile,
      normalizeProfileToMdOptions({
        baseURL: `/project`,
      }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.1ms`,
          Samples: `1`,
          Function: `evaluate`,
          Location: `./src/a.ts`,
        },
      ],
    ])
  })

  // V8 records a sample at each deoptimization too, which is no tick. `foo`
  // has three such samples here, and one tick.
  test(`times a node by its hits, whatever its samples' time deltas sum to`, () => {
    const profile = {
      nodes: [
        makeV8CpuProfileRoot([2, 3]),
        {
          id: 2,
          hitCount: 1,
          callFrame: makeV8CallFrame(`foo`, `file:///project/a.js`),
        },
        {
          id: 3,
          hitCount: 3,
          callFrame: makeV8CallFrame(`bar`, `file:///project/b.js`),
        },
      ],
      startTime: 0,
      endTime: 4000,
      samples: [2, 2, 3, 2, 3, 2, 3],
      timeDeltas: [1000, 600, 400, 600, 400, 600, 400],
    }

    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 4.0ms over 4 samples (1.0ms per sample).`,
    ])
    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Function: `bar`,
          Location: `./b.js:1:1`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `foo`,
          Location: `./a.js:1:1`,
        },
      ],
    ])
  })

  test(`times a line by its ticks, so a node's lines sum to its self time`, () => {
    const profile = {
      nodes: [
        makeV8CpuProfileRoot([2]),
        {
          id: 2,
          hitCount: 4,
          callFrame: makeV8CallFrame(`foo`, `file:///project/a.js`),
          positionTicks: [
            { line: 3, ticks: 3 },
            { line: 5, ticks: 1 },
          ],
        },
      ],
      startTime: 0,
      endTime: 4000,
      samples: [2, 2, 2, 2, 2, 2],
      timeDeltas: [1000, 1000, 500, 500, 500, 500],
    }

    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      profile,
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(linesTables(md, `foo`)).toStrictEqual([
      [
        { '%': `75.0%`, Time: `3.0ms`, Samples: `3`, Location: `./a.js:3` },
        { '%': `25.0%`, Time: `1.0ms`, Samples: `1`, Location: `./a.js:5` },
      ],
    ])
  })
})

describe(`malformed profiles`, () => {
  const node = {
    id: 1,
    hitCount: 1,
    callFrame: makeV8CallFrame(`foo`, `file:///project/a.js`),
  }

  test(`rejects a profile that states no start and end time`, () => {
    expect(() =>
      convertJsonToMd(
        v8CpuProfileFormatSpec,
        { nodes: [node], samples: [1], timeDeltas: [5] },
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(
      `nodes must be an array and startTime and endTime must be numbers`,
    )
  })

  test(`rejects a profile with neither hit counts nor samples`, () => {
    expect(() =>
      convertJsonToMd(
        v8CpuProfileFormatSpec,
        {
          nodes: [{ id: 1, callFrame: node.callFrame }],
          startTime: 0,
          endTime: 5,
        },
        normalizeProfileToMdOptions(),
      ),
    ).toThrow(`samples must be an array because the nodes have no hitCount`)
  })

  test(`reads a call frame with no URL or position`, () => {
    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      {
        nodes: [
          makeV8CpuProfileRoot([2]),
          {
            id: 2,
            hitCount: 5,
            callFrame: { functionName: `(idle)`, scriptId: 0 },
          },
        ],
        startTime: 0,
        endTime: 5,
      },
      normalizeProfileToMdOptions(),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `5.0µs`,
          Samples: `5`,
          Function: `(idle)`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`skips a node of another shape, with a warning`, () => {
    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      {
        nodes: [
          { ...makeV8CpuProfileRoot([2]), id: 1 },
          { id: 2, hitCount: 4, callFrame: null, children: [3] },
          { ...node, id: 3 },
          null,
        ],
        startTime: 0,
        endTime: 5,
      },
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 5.0µs over 1 sample (5.0µs per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: deno, bun, node, chrome`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 nodes of another shape`,
      `warn: skipped 1 child reference to a missing node`,
    ])
  })

  test(`skips a position tick of another shape, with a warning`, () => {
    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      {
        nodes: [
          {
            ...node,
            hitCount: 3,
            positionTicks: [
              { line: `@user`, ticks: 1 },
              { line: 3, ticks: 1 },
              null,
            ],
          },
        ],
        startTime: 0,
        endTime: 3,
      },
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(linesTables(md, `foo`)).toStrictEqual([
      [{ '%': `33.3%`, Time: `1.0µs`, Samples: `1`, Location: `./a.js:3` }],
    ])
    expectLogs([
      `debug: origin candidates, in priority order: deno, bun, node, chrome`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 position ticks of another shape`,
    ])
  })

  test.each([
    { scenario: `a hit count of 0`, hits: { hitCount: 0 } },
    { scenario: `no hit count`, hits: {} },
  ])(
    `skips the position ticks of a node with $scenario, with a warning`,
    ({ hits }) => {
      const md = convertJsonToMd(
        v8CpuProfileFormatSpec,
        {
          nodes: [
            makeV8CpuProfileRoot([2, 3]),
            {
              id: 2,
              callFrame: node.callFrame,
              ...hits,
              positionTicks: [{ line: 3, ticks: 1 }],
            },
            {
              id: 3,
              hitCount: 1,
              callFrame: makeV8CallFrame(`bar`, `file:///project/b.js`),
            },
          ],
          startTime: 0,
          endTime: 5,
        },
        normalizeProfileToMdOptions({ baseURL: `/project` }),
      )

      expect(selfTimeTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Time: `5.0µs`,
            Samples: `1`,
            Function: `bar`,
            Location: `./b.js:1:1`,
          },
        ],
      ])
      expectLogs([
        `debug: origin candidates, in priority order: deno, bun, node, chrome`,
        `info: fallback origin: chrome`,
        `debug: no entry marked another origin`,
        `warn: skipped 1 position tick on a node with no hits`,
      ])
    },
  )

  test.each([
    {
      scenario: `its own child`,
      children: [[2], [2]],
      summary: `Took 5.0µs over 2 samples (2.5µs per sample).`,
    },
    {
      scenario: `the parent of its parent`,
      children: [[2], [3], [2]],
      summary: `Took 5.0µs over 3 samples (1.7µs per sample).`,
    },
  ])(
    `skips a child reference to a node that is $scenario, with a warning`,
    ({ children, summary }) => {
      const profile: V8CpuProfile = {
        nodes: children.map((childIds, index) => ({
          ...makeV8CpuProfileRoot(childIds),
          id: index + 1,
          hitCount: 1,
        })),
        startTime: 0,
        endTime: 5,
      }

      const md = convertJsonToMd(
        v8CpuProfileFormatSpec,
        profile,
        normalizeProfileToMdOptions(),
      )

      expect(summaryLines(md)).toStrictEqual([summary])
      expectLogs([
        `debug: origin candidates, in priority order: deno, bun, node, chrome`,
        `info: fallback origin: chrome`,
        `debug: no entry marked another origin`,
        `warn: skipped 1 child reference making a node its own ancestor`,
        `info: default entry filter ignored because it hides every function, so all functions are shown`,
      ])
    },
  )

  test(`skips a child reference to a missing node, with a warning`, () => {
    const makeProfile = (rootChildren: number[]): V8CpuProfile => ({
      nodes: [makeV8CpuProfileRoot(rootChildren), { ...node, id: 2 }],
      startTime: 0,
      endTime: 5,
      samples: [2],
      timeDeltas: [5],
    })

    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      makeProfile([2, 9]),
      normalizeProfileToMdOptions(),
    )

    expect(md).toBe(
      convertJsonToMd(
        v8CpuProfileFormatSpec,
        makeProfile([2]),
        normalizeProfileToMdOptions(),
      ),
    )
    const originLogs = [
      `debug: origin candidates, in priority order: deno, bun, node, chrome`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
    ]
    expectLogs([
      ...originLogs,
      `warn: skipped 1 child reference to a missing node`,
      ...originLogs,
    ])
  })
})

describe(`a profile whose nodes state no hit count`, () => {
  const makeProfile = (samples: number[]): V8CpuProfile => ({
    nodes: [
      { id: 1, callFrame: makeV8CallFrame(`(root)`, ``), children: [2, 3] },
      { id: 2, callFrame: makeV8CallFrame(`foo`, `file:///project/a.js`) },
      { id: 3, callFrame: makeV8CallFrame(`bar`, `file:///project/b.js`) },
    ],
    startTime: 0,
    endTime: 4000,
    samples,
    timeDeltas: samples.map(() => 5),
  })

  test(`counts each node's samples as its hits`, () => {
    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      makeProfile([2, 3, 2, 2]),
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Time: `3.0ms`,
          Samples: `3`,
          Function: `foo`,
          Location: `./a.js:1:1`,
        },
        {
          '%': `25.0%`,
          Time: `1.0ms`,
          Samples: `1`,
          Function: `bar`,
          Location: `./b.js:1:1`,
        },
      ],
    ])
  })

  test(`skips samples referencing a missing node, with a warning`, () => {
    const md = convertJsonToMd(
      v8CpuProfileFormatSpec,
      makeProfile([2, 9, 9]),
      normalizeProfileToMdOptions({ baseURL: `/project` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Took 4.0ms over 1 sample (4.0ms per sample).`,
    ])
    expectLogs([
      `debug: origin candidates, in priority order: deno, bun, node, chrome`,
      `info: fallback origin: chrome`,
      `debug: no entry marked another origin`,
      `warn: skipped 2 samples referencing a missing node`,
    ])
  })
})
