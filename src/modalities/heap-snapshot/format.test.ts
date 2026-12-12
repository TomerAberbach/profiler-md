import { describe, expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  categoryRankingTables,
  categorySubsectionTables,
  categoryTables,
  expectLogs,
  paragraphsUnderTitle,
  profileTitles,
  rankingTables,
  summaryLines,
} from '../../testing.ts'
import type { RetainerPathEdge } from './aggregate.ts'
import { diffAggregatedHeapSnapshots } from './diff.ts'
import { formatHeapSnapshot, formatHeapSnapshotDiff } from './format.ts'
import {
  largestStringsTables,
  makeAggregatedHeapSnapshot,
  makeAggregatedHeapSnapshotConstructor,
  makeAggregatedHeapSnapshotFunction,
  makeAggregatedHeapSnapshotString,
  makeRetainerHops,
  makeSourceLocation,
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
  SEVERAL_PATHS_NOTE,
} from './testing.ts'

const defaultOptions = resolveProfileToMdOptions({ baseURL: `/project` })

describe(`formatHeapSnapshot`, () => {
  test(`labels an entity and a retainer with no name as unknown`, () => {
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        constructors: [
          makeAggregatedHeapSnapshotConstructor({
            name: ``,
            selfSize: 100,
            retainedSize: 100,
            instanceCount: 1,
          }),
        ],
      }),
      ...makeRetainerHops([
        [
          {
            edge: { type: `property`, name: `p` },
            retainer: { id: 1, name: `` },
          },
        ],
      ]),
    }

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

    expect(selfSizeRetainerPathTables(md, `(unknown)`)).toStrictEqual([
      [
        {
          '%': `0.0%`,
          Size: `0 B`,
          Nodes: `1`,
          Path: `(unknown) ←.p– (unknown)`,
        },
      ],
    ])
  })

  test(`shows all nodes when a custom showEntry would hide every one`, () => {
    const snapshot = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Widget`,
          selfSize: 100,
          retainedSize: 150,
          instanceCount: 1,
        }),
      ],
    })
    const options = resolveProfileToMdOptions({
      baseURL: `/project`,
      showEntry: () => false,
    })

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, options))

    expectLogs([
      `warn: entry filter ignored because it hides every node, so all nodes are shown`,
    ])
    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Instances: `1`,
          Constructor: `Widget`,
        },
      ],
    ])
    expect(retainedSizeTables(md)).toStrictEqual([
      [
        {
          '%': `150.0%`,
          Size: `150 B`,
          Instances: `1`,
          Constructor: `Widget`,
        },
      ],
    ])
  })

  test(`merges the strings that share a value`, () => {
    const edge: RetainerPathEdge = { type: `property`, name: `p` }
    const holder = [{ edge, retainer: { id: 0, name: `Holder` } }]
    const other = [{ edge, retainer: { id: 0, name: `Other` } }]
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        strings: [
          makeAggregatedHeapSnapshotString({ value: `a`, selfSize: 30 }),
          makeAggregatedHeapSnapshotString({ value: `a`, selfSize: 30 }),
          makeAggregatedHeapSnapshotString({ value: `b`, selfSize: 25 }),
          makeAggregatedHeapSnapshotString({ value: `a`, selfSize: 15 }),
        ].map((string, id) => ({ ...string, id })),
      }),
      ...makeRetainerHops([holder, holder, holder, other]),
    }

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `75.0%`,
          Size: `75 B`,
          Instances: `3`,
          Paths: `2`,
          Value: `a`,
          'Example path': `(unknown) ←.p– Holder`,
        },
        {
          '%': `25.0%`,
          Size: `25 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `b`,
          'Example path': `(unknown) ←.p– Holder`,
        },
      ],
    ])
  })

  test(`keeps strings apart that share only their truncated prefix`, () => {
    const string = makeAggregatedHeapSnapshotString({
      value: `a…`,
      selfSize: 10,
    })
    const snapshot = makeAggregatedHeapSnapshot({
      strings: [
        { ...string, fullValue: `ab` },
        { ...string, fullValue: `ac` },
      ],
    })

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

    const row = {
      '%': `50.0%`,
      Size: `10 B`,
      Instances: `1`,
      Paths: `1`,
      Value: `a…`,
      'Example path': `(unknown) ← (GC root)`,
    }
    expect(largestStringsTables(md)).toStrictEqual([[row, row]])
  })

  test(`merges strings whose values are unknown only when they share a size and a path`, () => {
    const edge: RetainerPathEdge = { type: `property`, name: `p` }
    const holder = [{ edge, retainer: { id: 0, name: `Holder` } }]
    const other = [{ edge, retainer: { id: 0, name: `Other` } }]
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        strings: [20, 20, 50, 20].map((selfSize, id) => ({
          ...makeAggregatedHeapSnapshotString({ selfSize }),
          id,
        })),
        heldSize: 200,
      }),
      ...makeRetainerHops([holder, holder, holder, other]),
    }

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `25.0%`,
          Size: `50 B`,
          Instances: `1`,
          Paths: `1`,
          'Example path': `(unknown) ←.p– Holder`,
        },
        {
          '%': `20.0%`,
          Size: `40 B`,
          Instances: `2`,
          Paths: `1`,
          'Example path': `(unknown) ←.p– Holder`,
        },
        {
          '%': `10.0%`,
          Size: `20 B`,
          Instances: `1`,
          Paths: `1`,
          'Example path': `(unknown) ←.p– Other`,
        },
      ],
    ])
  })

  test(`merges strings that share a placeholder only when they share a size and a path`, () => {
    const concatenated = {
      ...makeAggregatedHeapSnapshotString({
        value: `(concatenated string)`,
        selfSize: 20,
      }),
      valueType: `unknown` as const,
    }
    const snapshot = makeAggregatedHeapSnapshot({
      strings: [
        concatenated,
        concatenated,
        { ...concatenated, selfSize: 50 },
        { ...concatenated, name: `(sliced string)` },
      ],
      heldSize: 200,
    })

    const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

    expect(largestStringsTables(md)).toStrictEqual([
      [
        {
          '%': `25.0%`,
          Size: `50 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `(concatenated string)`,
          'Example path': `(unknown) ← (GC root)`,
        },
        {
          '%': `20.0%`,
          Size: `40 B`,
          Instances: `2`,
          Paths: `1`,
          Value: `(concatenated string)`,
          'Example path': `(unknown) ← (GC root)`,
        },
        {
          '%': `10.0%`,
          Size: `20 B`,
          Instances: `1`,
          Paths: `1`,
          Value: `(sliced string)`,
          'Example path': `(unknown) ← (GC root)`,
        },
      ],
    ])
  })

  test(`sums every shown instance into its retainer path's row`, () => {
    const holder = { id: 0, name: `Holder` }
    const other = { id: 0, name: `Other` }
    const edge: RetainerPathEdge = { type: `property`, name: `p` }
    const selfSizes = [50, 10, 10, 30]
    const constructor = makeAggregatedHeapSnapshotConstructor({
      name: `Widget`,
      selfSize: 100,
      retainedSize: 100,
      instanceCount: selfSizes.length,
    })
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        constructors: [constructor],
        instanceSizes: selfSizes,
      }),
      ...makeRetainerHops([
        [{ edge, retainer: holder }],
        [{ edge, retainer: holder }],
        [{ edge, retainer: holder }],
        [{ edge, retainer: other }],
      ]),
    }

    const md = mdastToMarkdown(
      formatHeapSnapshot(
        snapshot,
        resolveProfileToMdOptions({ baseURL: `/project`, topN: 4 }),
      ),
    )

    expect(selfSizeRetainerPathTables(md, `Widget`)).toStrictEqual([
      [
        {
          '%': `70.0%`,
          Size: `70 B`,
          Nodes: `3`,
          Path: `Widget ←.p– Holder`,
        },
      ],
    ])
  })

  test(`lists retainer paths of 0 bytes in the order recorded`, () => {
    const edge: RetainerPathEdge = { type: `property`, name: `p` }
    const first = { id: 0, name: `First` }
    const second = { id: 0, name: `Second` }
    const selfSizes = [0, 0, 0]
    const constructor = makeAggregatedHeapSnapshotConstructor({
      name: `Widget`,
      selfSize: 0,
      retainedSize: 0,
      instanceCount: selfSizes.length,
    })
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        constructors: [constructor],
        instanceSizes: selfSizes,
      }),
      ...makeRetainerHops([
        [{ edge, retainer: first }],
        [{ edge, retainer: second }],
        [{ edge, retainer: second }],
      ]),
    }

    const md = mdastToMarkdown(
      formatHeapSnapshot(
        snapshot,
        resolveProfileToMdOptions({ baseURL: `/project`, topN: 8 }),
      ),
    )

    expect(selfSizeRetainerPathTables(md, `Widget`)).toStrictEqual([
      [
        {
          '%': `0.0%`,
          Size: `0 B`,
          Nodes: `1`,
          Path: `Widget ←.p– First`,
        },
        {
          '%': `0.0%`,
          Size: `0 B`,
          Nodes: `2`,
          Path: `Widget ←.p– Second`,
        },
      ],
    ])
  })

  describe(`retainer path notes`, () => {
    /** A snapshot of {@link entities}, whose node 0 is retained by {@link edge}. */
    const snapshotOf = (
      entities: Parameters<typeof makeAggregatedHeapSnapshot>[0],
      edge: RetainerPathEdge,
    ) => ({
      ...makeAggregatedHeapSnapshot(entities),
      ...makeRetainerHops([[{ edge, retainer: { id: 0, name: `Holder` } }]]),
    })

    test.each([
      {
        section: `Largest constructors`,
        entities: {
          constructors: [
            makeAggregatedHeapSnapshotConstructor({
              name: `Widget`,
              selfSize: 100,
              retainedSize: 150,
              instanceCount: 1,
            }),
          ],
        },
      },
      {
        section: `Largest functions`,
        entities: {
          functions: [
            makeAggregatedHeapSnapshotFunction({
              name: `render`,
              selfSize: 100,
              retainedSize: 150,
            }),
          ],
        },
      },
      {
        section: `Largest strings`,
        entities: {
          strings: [
            makeAggregatedHeapSnapshotString({ value: `a`, selfSize: 100 }),
          ],
        },
      },
    ])(
      `explains a step through several retainers under the title when $section shows one`,
      ({ entities }) => {
        const snapshot = snapshotOf(entities, { type: `several-retainers` })

        const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

        expect(paragraphsUnderTitle(md)).toContain(SEVERAL_PATHS_NOTE)
      },
    )

    test(`omits the note when no shown path has a step through several retainers`, () => {
      const snapshot = snapshotOf(
        {
          constructors: [
            makeAggregatedHeapSnapshotConstructor({
              name: `Widget`,
              selfSize: 100,
              retainedSize: 150,
              instanceCount: 1,
            }),
          ],
        },
        { type: `property`, name: `p` },
      )

      const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

      expect(paragraphsUnderTitle(md)).not.toContain(SEVERAL_PATHS_NOTE)
    })
  })

  describe(`category subsections`, () => {
    const snapshot = makeAggregatedHeapSnapshot({
      heldSize: 1000,
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Widget`,
          selfSize: 600,
          retainedSize: 600,
          instanceCount: 3,
          category: `object`,
        }),
        makeAggregatedHeapSnapshotConstructor({
          name: `Uint8Array`,
          selfSize: 390,
          retainedSize: 390,
          instanceCount: 2,
          category: `array`,
        }),
        makeAggregatedHeapSnapshotConstructor({
          name: `Structure`,
          selfSize: 10,
          retainedSize: 10,
          instanceCount: 1,
          category: `internal`,
        }),
      ],
    })

    test(`splits a ranking into a subsection per covered category`, () => {
      const md = mdastToMarkdown(formatHeapSnapshot(snapshot, defaultOptions))

      expect(categorySubsectionTables(md, `Self size`)).toStrictEqual({
        Object: [
          {
            '%': `60.0%`,
            Size: `600 B`,
            Instances: `3`,
            Constructor: `Widget`,
          },
        ],
        Array: [
          {
            '%': `39.0%`,
            Size: `390 B`,
            Instances: `2`,
            Constructor: `Uint8Array`,
          },
        ],
        Internal: [
          {
            '%': `1.0%`,
            Size: `10 B`,
            Instances: `1`,
            Constructor: `Structure`,
          },
        ],
      })
    })

    test(`drops a category covering less than minCategoryShare`, () => {
      const md = mdastToMarkdown(
        formatHeapSnapshot(
          snapshot,
          resolveProfileToMdOptions({
            baseURL: `/project`,
            minCategoryShare: 0.05,
          }),
        ),
      )

      expect(
        Object.keys(categorySubsectionTables(md, `Self size`)),
      ).toStrictEqual([`Object`, `Array`])
    })

    test(`splits a ranking whose constructors all fall in one category`, () => {
      const singleCategory = makeAggregatedHeapSnapshot({
        heldSize: 1000,
        constructors: [
          makeAggregatedHeapSnapshotConstructor({
            name: `Widget`,
            selfSize: 1000,
            retainedSize: 1000,
            instanceCount: 3,
            category: `object`,
          }),
        ],
      })

      const md = mdastToMarkdown(
        formatHeapSnapshot(singleCategory, defaultOptions),
      )

      expect(categorySubsectionTables(md, `Self size`)).toStrictEqual({
        Object: [
          {
            '%': `100.0%`,
            Size: `1,000 B`,
            Instances: `3`,
            Constructor: `Widget`,
          },
        ],
      })
    })

    test(`splits the strings ranking by the representation of each string`, () => {
      const strings = makeAggregatedHeapSnapshot({
        strings: [
          makeAggregatedHeapSnapshotString({ value: `flat`, selfSize: 600 }),
          makeAggregatedHeapSnapshotString({
            value: `joined`,
            selfSize: 400,
            category: `concatenated-string`,
          }),
        ],
      })

      const md = mdastToMarkdown(formatHeapSnapshot(strings, defaultOptions))

      expect(categorySubsectionTables(md, `Largest strings`)).toStrictEqual({
        String: [
          {
            '%': `60.0%`,
            Size: `600 B`,
            Instances: `1`,
            Paths: `1`,
            Value: `flat`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
        'Concatenated string': [
          {
            '%': `40.0%`,
            Size: `400 B`,
            Instances: `1`,
            Paths: `1`,
            Value: `joined`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      })
    })
  })
})

describe(`formatHeapSnapshotDiff`, () => {
  test(`produces expected title and summary line`, () => {
    const base = makeAggregatedHeapSnapshot({
      heldSize: 1024,
      nodeCategoryToStats: new Map([[`object`, { size: 1024, nodeCount: 10 }]]),
      edgeCount: 20,
    })
    const current = makeAggregatedHeapSnapshot({
      heldSize: 1536,
      nodeCategoryToStats: new Map([[`object`, { size: 1536, nodeCount: 12 }]]),
      edgeCount: 25,
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(profileTitles(md)).toStrictEqual([`Heap snapshot diff`])
    expect(summaryLines(md)).toStrictEqual([
      `Held 1\u{A0}KiB → 1.5\u{A0}KiB (+512\u{A0}B, +50.0%) over 10 → 12 nodes and 20 → 25 edges.`,
    ])
  })

  test(`omits the change suffix when the held size is unchanged`, () => {
    const snapshot = makeAggregatedHeapSnapshot({
      heldSize: 1024,
      nodeCategoryToStats: new Map([[`object`, { size: 1024, nodeCount: 10 }]]),
      edgeCount: 20,
    })

    const diff = diffAggregatedHeapSnapshots(snapshot, snapshot, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(summaryLines(md)).toStrictEqual([
      `Held 1\u{A0}KiB over 10 nodes and 20 edges.`,
    ])
  })

  test(`includes a category table with change, delta, and node counts`, () => {
    const base = makeAggregatedHeapSnapshot({
      heldSize: 1024,
      nodeCategoryToStats: new Map([
        [`object`, { size: 1024, nodeCount: 10 }],
        [`string`, { size: 100, nodeCount: 2 }],
      ]),
    })
    const current = makeAggregatedHeapSnapshot({
      heldSize: 1536,
      nodeCategoryToStats: new Map([[`object`, { size: 1536, nodeCount: 12 }]]),
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Object`,
          Change: `+50.0%`,
          Delta: `+512 B`,
          '%': `100.0%`,
          Size: `1 KiB → 1.5 KiB`,
          Nodes: `10 → 12`,
        },
        {
          Category: `String`,
          Change: `removed`,
          Delta: `-100 B`,
          '%': `9.8% → 0.0%`,
          Size: `100 B → 0 B`,
          Nodes: `2 → 0`,
        },
      ],
    ])
  })

  test(`lists constructor regressions and improvements for self and retained size`, () => {
    const base = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Grew`,
          selfSize: 100,
          retainedSize: 100,
          instanceCount: 1,
        }),
        makeAggregatedHeapSnapshotConstructor({
          name: `Removed`,
          selfSize: 50,
          retainedSize: 50,
          instanceCount: 1,
        }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Grew`,
          selfSize: 200,
          retainedSize: 200,
          instanceCount: 2,
        }),
        makeAggregatedHeapSnapshotConstructor({
          name: `Added`,
          selfSize: 30,
          retainedSize: 30,
          instanceCount: 1,
        }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    const expectedRegressions = [
      {
        Change: `+100.0%`,
        Delta: `+100 B`,
        '%': `66.7% → 87.0%`,
        Size: `100 B → 200 B`,
        Instances: `1 → 2`,
        Constructor: `Grew`,
      },
      {
        Change: `new`,
        Delta: `+30 B`,
        '%': `0.0% → 13.0%`,
        Size: `0 B → 30 B`,
        Instances: `0 → 1`,
        Constructor: `Added`,
      },
    ]
    const expectedImprovements = [
      {
        Change: `removed`,
        Delta: `-50 B`,
        '%': `33.3% → 0.0%`,
        Size: `50 B → 0 B`,
        Instances: `1 → 0`,
        Constructor: `Removed`,
      },
    ]
    expect(rankingTables(md, `Self size`, `Regressions`)).toStrictEqual([
      expectedRegressions,
    ])
    expect(rankingTables(md, `Self size`, `Improvements`)).toStrictEqual([
      expectedImprovements,
    ])
    expect(rankingTables(md, `Retained size`, `Regressions`)).toStrictEqual([
      expectedRegressions,
    ])
    expect(rankingTables(md, `Retained size`, `Improvements`)).toStrictEqual([
      expectedImprovements,
    ])
  })

  test(`lists function regressions and improvements by retained size`, () => {
    const base = makeAggregatedHeapSnapshot({
      functions: [
        makeAggregatedHeapSnapshotFunction({
          name: `grewFn`,
          location: makeSourceLocation(`file:///project/src/a.ts`, 5, 10),
          selfSize: 64,
          retainedSize: 100,
        }),
        makeAggregatedHeapSnapshotFunction({
          name: `shrankFn`,
          location: makeSourceLocation(`file:///project/src/b.ts`, 1, 1),
          selfSize: 64,
          retainedSize: 200,
        }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      functions: [
        makeAggregatedHeapSnapshotFunction({
          name: `grewFn`,
          location: makeSourceLocation(`file:///project/src/a.ts`, 7, 10),
          selfSize: 64,
          retainedSize: 300,
          instanceCount: 2,
        }),
        makeAggregatedHeapSnapshotFunction({
          name: `shrankFn`,
          location: makeSourceLocation(`file:///project/src/b.ts`, 1, 1),
          selfSize: 64,
          retainedSize: 50,
        }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(rankingTables(md, `Largest functions`, `Regressions`)).toStrictEqual(
      [
        [
          {
            Change: `+200.0%`,
            Delta: `+200 B`,
            '%': `78.1% → 234.4%`,
            Retained: `100 B → 300 B`,
            Self: `64 B`,
            Instances: `1 → 2`,
            Paths: `1`,
            Name: `grewFn`,
            Location: `./src/a.ts:5:10 → 7:10`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      ],
    )
    expect(
      rankingTables(md, `Largest functions`, `Improvements`),
    ).toStrictEqual([
      [
        {
          Change: `-75.0%`,
          Delta: `-150 B`,
          '%': `156.3% → 39.1%`,
          Retained: `200 B → 50 B`,
          Self: `64 B`,
          Instances: `1`,
          Paths: `1`,
          Name: `shrankFn`,
          Location: `./src/b.ts:1:1`,
          'Example path': `(unknown) ← (GC root)`,
        },
      ],
    ])
  })

  test(`lists string regressions and improvements by size`, () => {
    const base = makeAggregatedHeapSnapshot({
      strings: [
        makeAggregatedHeapSnapshotString({ value: `hello`, selfSize: 50 }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      strings: [
        makeAggregatedHeapSnapshotString({ value: `hello`, selfSize: 80 }),
        makeAggregatedHeapSnapshotString({ value: `hello`, selfSize: 80 }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(rankingTables(md, `Largest strings`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+220.0%`,
          Delta: `+110 B`,
          '%': `100.0%`,
          Size: `50 B → 160 B`,
          Instances: `1 → 2`,
          Paths: `1`,
          Value: `hello`,
          'Example path': `(unknown) ← (GC root)`,
        },
      ],
    ])
    expect(rankingTables(md, `Largest strings`, `Improvements`)).toStrictEqual(
      [],
    )
  })

  test(`omits the location column when nothing has a location`, () => {
    const base = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Grew`,
          selfSize: 100,
          retainedSize: 100,
          instanceCount: 1,
        }),
      ],
      functions: [
        makeAggregatedHeapSnapshotFunction({
          name: `myFn`,
          selfSize: 64,
          retainedSize: 100,
        }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Grew`,
          selfSize: 200,
          retainedSize: 200,
          instanceCount: 1,
        }),
      ],
      functions: [
        makeAggregatedHeapSnapshotFunction({
          name: `myFn`,
          selfSize: 64,
          retainedSize: 200,
        }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(rankingTables(md, `Self size`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+100 B`,
          '%': `61.0% → 75.8%`,
          Size: `100 B → 200 B`,
          Instances: `1`,
          Constructor: `Grew`,
        },
      ],
    ])
    expect(rankingTables(md, `Largest functions`, `Regressions`)).toStrictEqual(
      [
        [
          {
            Change: `+100.0%`,
            Delta: `+100 B`,
            '%': `61.0% → 75.8%`,
            Retained: `100 B → 200 B`,
            Self: `64 B`,
            Instances: `1`,
            Paths: `1`,
            Name: `myFn`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      ],
    )
  })

  test(`omits entities hidden by showEntry without hiding entities from the other snapshot`, () => {
    const base = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Hidden`,
          selfSize: 100,
          retainedSize: 100,
          instanceCount: 1,
        }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Hidden`,
          selfSize: 200,
          retainedSize: 200,
          instanceCount: 1,
        }),
        makeAggregatedHeapSnapshotConstructor({
          name: `Shown`,
          selfSize: 50,
          retainedSize: 50,
          instanceCount: 1,
        }),
      ],
    })
    const options = resolveProfileToMdOptions({
      baseURL: `/project`,
      showEntry: entry => entry.name !== `Hidden`,
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, options))

    expect(md).not.toContain(`Hidden`)
    expect(rankingTables(md, `Self size`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+50 B`,
          '%': `0.0% → 20.0%`,
          Size: `0 B → 50 B`,
          Instances: `0 → 1`,
          Constructor: `Shown`,
        },
      ],
    ])
  })

  test(`shows all nodes when a custom showEntry would hide every one`, () => {
    const base = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Widget`,
          selfSize: 100,
          retainedSize: 100,
          instanceCount: 1,
        }),
      ],
    })
    const current = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `Widget`,
          selfSize: 200,
          retainedSize: 200,
          instanceCount: 1,
        }),
      ],
    })
    const options = resolveProfileToMdOptions({
      baseURL: `/project`,
      showEntry: () => false,
    })

    const diff = diffAggregatedHeapSnapshots(base, current, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, options))

    expectLogs([
      `warn: entry filter ignored because it hides every node, so all nodes are shown`,
    ])
    expect(rankingTables(md, `Self size`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+100 B`,
          '%': `100.0%`,
          Size: `100 B → 200 B`,
          Instances: `1`,
          Constructor: `Widget`,
        },
      ],
    ])
  })

  test(`notes that each entity section is unchanged when nothing changed`, () => {
    const snapshot = makeAggregatedHeapSnapshot({
      heldSize: 300,
      nodeCount: 3,
      edgeCount: 2,
      nodeCategoryToStats: new Map([[`object`, { size: 200, nodeCount: 2 }]]),
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `MyClass`,
          selfSize: 200,
          retainedSize: 250,
          instanceCount: 2,
        }),
      ],
      functions: [
        makeAggregatedHeapSnapshotFunction({
          name: `myFn`,
          selfSize: 64,
          retainedSize: 100,
        }),
      ],
      strings: [
        makeAggregatedHeapSnapshotString({ value: `hello`, selfSize: 50 }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(snapshot, snapshot, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    // The sections are still formatted, with a note in place of empty tables so
    // the output doesn't look broken.
    expect(md).not.toMatch(/Regressions|Improvements/u)
    expect(md).toMatch(/^## Largest constructors$/mu)

    expect(md).not.toMatch(/with the most/u)
    expect(md).toContain(
      `No constructor differed in instance bytes, excluding referenced nodes.`,
    )
    expect(md).toContain(
      `No constructor differed in instance bytes, including nodes only the instances keep alive.`,
    )
    expect(md).toContain(
      `No function differed in instance bytes, including nodes only the instances keep alive.`,
    )
    expect(md).toContain(`No string differed in bytes.`)

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Object`,
          Change: `0.0%`,
          Delta: `0 B`,
          '%': `66.7%`,
          Size: `200 B`,
          Nodes: `2`,
        },
      ],
    ])
  })

  test(`omits each entity section a non-diff snapshot would omit instead of noting it`, () => {
    // Only constructors are present, so a non-diff snapshot would omit the
    // functions and strings sections entirely.
    const snapshot = makeAggregatedHeapSnapshot({
      heldSize: 300,
      nodeCount: 3,
      edgeCount: 2,
      nodeCategoryToStats: new Map([[`object`, { size: 200, nodeCount: 2 }]]),
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name: `MyClass`,
          selfSize: 200,
          retainedSize: 250,
          instanceCount: 2,
        }),
      ],
    })

    const diff = diffAggregatedHeapSnapshots(snapshot, snapshot, defaultOptions)
    const md = mdastToMarkdown(formatHeapSnapshotDiff(diff, defaultOptions))

    expect(md).not.toMatch(/^## Largest functions$/mu)
    expect(md).not.toMatch(/^## Largest strings$/mu)
    expect(md).not.toContain(`No function differed`)
    expect(md).not.toContain(`No string differed`)
    expect(md).toContain(
      `No constructor differed in instance bytes, excluding referenced nodes.`,
    )
  })

  describe(`category subsections`, () => {
    /**
     * A snapshot whose size splits between plain objects and a typed array,
     * with a VM bookkeeping constructor too small to cover a hundredth of it.
     */
    const makeMixedSnapshot = (
      widgetSize: number,
      bufferSize: number,
      structureSize: number,
    ) =>
      makeAggregatedHeapSnapshot({
        heldSize: widgetSize + bufferSize + structureSize,
        constructors: [
          makeAggregatedHeapSnapshotConstructor({
            name: `Widget`,
            selfSize: widgetSize,
            retainedSize: widgetSize,
            instanceCount: 3,
            category: `object`,
          }),
          makeAggregatedHeapSnapshotConstructor({
            name: `Uint8Array`,
            selfSize: bufferSize,
            retainedSize: bufferSize,
            instanceCount: 2,
            category: `array`,
          }),
          makeAggregatedHeapSnapshotConstructor({
            name: `Structure`,
            selfSize: structureSize,
            retainedSize: structureSize,
            instanceCount: 1,
            category: `internal`,
          }),
        ],
      })

    const diffMixedSnapshots = (
      base: [number, number, number],
      current: [number, number, number],
    ) =>
      mdastToMarkdown(
        formatHeapSnapshotDiff(
          diffAggregatedHeapSnapshots(
            makeMixedSnapshot(...base),
            makeMixedSnapshot(...current),
            defaultOptions,
          ),
          defaultOptions,
        ),
      )

    test(`splits each ranking into a subsection per covered category`, () => {
      const md = diffMixedSnapshots([600, 390, 10], [300, 700, 10])

      expect(
        categoryRankingTables(md, `Self size`, `Regressions`),
      ).toStrictEqual({
        Array: [
          {
            Change: `+79.5%`,
            Delta: `+310 B`,
            '%': `39.0% → 69.3%`,
            Size: `390 B → 700 B`,
            Instances: `2`,
            Constructor: `Uint8Array`,
          },
        ],
      })
      expect(
        categoryRankingTables(md, `Self size`, `Improvements`),
      ).toStrictEqual({
        Object: [
          {
            Change: `-50.0%`,
            Delta: `-300 B`,
            '%': `60.0% → 29.7%`,
            Size: `600 B → 300 B`,
            Instances: `3`,
            Constructor: `Widget`,
          },
        ],
      })
    })

    test(`covers a category by the side it weighs more on`, () => {
      // The typed array's share falls from 39.0% to under 1%, so only its base
      // side clears the threshold.
      const md = diffMixedSnapshots([600, 390, 10], [1000, 1, 10])

      expect(
        Object.keys(categoryRankingTables(md, `Self size`, `Improvements`)),
      ).toStrictEqual([`Array`])
    })

    test(`splits a ranking whose constructors all fall in one category`, () => {
      const md = diffMixedSnapshots([1000, 0, 0], [500, 0, 0])

      expect(
        categoryRankingTables(md, `Self size`, `Improvements`),
      ).toStrictEqual({
        Object: [
          {
            Change: `-50.0%`,
            Delta: `-500 B`,
            '%': `100.0%`,
            Size: `1,000 B → 500 B`,
            Instances: `3`,
            Constructor: `Widget`,
          },
        ],
      })
    })

    test(`splits the strings ranking by the representation of each string`, () => {
      const base = makeAggregatedHeapSnapshot({
        strings: [
          makeAggregatedHeapSnapshotString({ value: `flat`, selfSize: 100 }),
          makeAggregatedHeapSnapshotString({
            value: `joined`,
            selfSize: 100,
            category: `concatenated-string`,
          }),
        ],
      })
      const current = makeAggregatedHeapSnapshot({
        strings: [
          makeAggregatedHeapSnapshotString({ value: `flat`, selfSize: 300 }),
          makeAggregatedHeapSnapshotString({
            value: `joined`,
            selfSize: 200,
            category: `concatenated-string`,
          }),
        ],
      })

      const md = mdastToMarkdown(
        formatHeapSnapshotDiff(
          diffAggregatedHeapSnapshots(base, current, defaultOptions),
          defaultOptions,
        ),
      )

      expect(
        categoryRankingTables(md, `Largest strings`, `Regressions`),
      ).toStrictEqual({
        String: [
          {
            Change: `+200.0%`,
            Delta: `+200 B`,
            '%': `50.0% → 60.0%`,
            Size: `100 B → 300 B`,
            Instances: `1`,
            Paths: `1`,
            Value: `flat`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
        'Concatenated string': [
          {
            Change: `+100.0%`,
            Delta: `+100 B`,
            '%': `50.0% → 40.0%`,
            Size: `100 B → 200 B`,
            Instances: `1`,
            Paths: `1`,
            Value: `joined`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      })
    })
  })
})
