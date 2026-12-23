import { describe, expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { makeFileReference } from '../../location.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import {
  categoryRankingTables,
  categorySubsectionTables,
  categoryTables,
  expectLogs,
  openingParagraphs,
  paragraphsUnderTitle,
  profileTitles,
  rankingTables,
  summaryLines,
} from '../../testing.ts'
import type { RetainerPathEdge } from './aggregate.ts'
import { diffAggregatedHeapSnapshots } from './diff.ts'
import { formatHeapSnapshot } from './format.ts'
import {
  aggregateHeapSnapshot,
  functionTables,
  heapSnapshotToMd,
  largestStringsTables,
  makeAggregatedHeapSnapshot,
  makeAggregatedHeapSnapshotConstructor,
  makeAggregatedHeapSnapshotFunction,
  makeAggregatedHeapSnapshotString,
  makeHeapSnapshot,
  makeJointlyRetainedHeapSnapshot,
  makeRetainer,
  makeRetainerHops,
  makeSourceLocation,
  retainedNodeTables,
  retainedSizeRetainerPathTables,
  retainedSizeTables,
  selfSizeRetainerPathTables,
  selfSizeTables,
  SEVERAL_PATHS_NOTE,
} from './testing.ts'
import type { HeapSnapshotGraphEdge, HeapSnapshotGraphNode } from './testing.ts'
import type { HeapSnapshot, HeapSnapshotNodeCategory } from './type.ts'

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
            retainer: { type: `node` as const, id: 1, name: `` },
          },
        ],
      ]),
    }

    const md = heapSnapshotToMd(snapshot, defaultOptions)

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

    const md = heapSnapshotToMd(snapshot, options)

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

  test.each([
    { order: `in order`, names: [`Apple`, `Banana`] },
    { order: `in reverse order`, names: [`Banana`, `Apple`] },
  ])(
    `ranks constructors, functions, and strings of one size by name when recorded $order`,
    ({ names }) => {
      const entity = (name: string) => ({
        name,
        selfSize: 10,
        retainedSize: 10,
        instanceCount: 1,
      })
      const snapshot = makeAggregatedHeapSnapshot({
        constructors: names.map(name =>
          makeAggregatedHeapSnapshotConstructor(entity(name)),
        ),
        functions: names.map(name =>
          makeAggregatedHeapSnapshotFunction(entity(name)),
        ),
        strings: names.map(value =>
          makeAggregatedHeapSnapshotString({ value, selfSize: 10 }),
        ),
      })

      const md = heapSnapshotToMd(
        snapshot,
        resolveProfileToMdOptions({ topN: 1 }),
      )

      expect(selfSizeTables(md)).toStrictEqual([
        [
          {
            '%': `16.7%`,
            Size: `10 B`,
            Instances: `1`,
            Constructor: `Apple`,
          },
        ],
      ])
      expect(functionTables(md)).toStrictEqual([
        [
          {
            '%': `16.7%`,
            Retained: `10 B`,
            Self: `10 B`,
            Instances: `1`,
            Paths: `1`,
            Name: `Apple`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      ])
      expect(largestStringsTables(md)).toStrictEqual([
        [
          {
            '%': `16.7%`,
            Size: `10 B`,
            Instances: `1`,
            Paths: `1`,
            Value: `Apple`,
            'Example path': `(unknown) ← (GC root)`,
          },
        ],
      ])
    },
  )

  test(`ranks a constructor's retainer paths of one size by length, then by edge, with elements in index order`, () => {
    const pathBy = (...edges: RetainerPathEdge[]) =>
      edges.map(edge => ({
        edge,
        retainer: makeRetainer(`Holder`),
      }))
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        constructors: [
          makeAggregatedHeapSnapshotConstructor({
            name: `Item`,
            selfSize: 50,
            retainedSize: 50,
            instanceCount: 5,
          }),
        ],
        instanceSizes: [10, 10, 10, 10, 10],
      }),
      ...makeRetainerHops([
        pathBy(
          { type: `element`, index: 0 },
          { type: `property`, name: `first` },
        ),
        pathBy({ type: `property`, name: `last` }),
        pathBy({ type: `element`, index: 10 }),
        pathBy({ type: `property`, name: `first` }),
        pathBy({ type: `element`, index: 9 }),
      ]),
    }

    const md = heapSnapshotToMd(snapshot, defaultOptions)

    const row = (path: string) => ({
      '%': `20.0%`,
      Size: `10 B`,
      Nodes: `1`,
      Path: path,
    })
    expect(selfSizeRetainerPathTables(md, `Item`)).toStrictEqual([
      [
        row(`Item ←[9]– Holder`),
        row(`Item ←[10]– Holder`),
        row(`Item ←.first– Holder`),
        row(`Item ←.last– Holder`),
        row(`Item ←[0]– Holder ←.first– Holder`),
      ],
    ])
  })

  test(`ranks a constructor's retainer paths of one size and length by the outermost edge that differs`, () => {
    const pathBy = (...names: string[]) =>
      names.map(name => ({
        edge: { type: `property`, name } as const,
        retainer: makeRetainer(`Node`),
      }))
    const snapshot = {
      ...makeAggregatedHeapSnapshot({
        constructors: [
          makeAggregatedHeapSnapshotConstructor({
            name: `Item`,
            selfSize: 30,
            retainedSize: 30,
            instanceCount: 3,
          }),
        ],
        instanceSizes: [10, 10, 10],
      }),
      ...makeRetainerHops([
        pathBy(`a`, `next`, `next`, `next`, `next`, `third`),
        pathBy(`b`, `next`, `next`, `next`, `next`, `first`),
        pathBy(`a`, `next`, `next`, `next`, `next`, `second`),
      ]),
    }

    const md = heapSnapshotToMd(snapshot, defaultOptions)

    const row = (path: string) => ({
      '%': `33.3%`,
      Size: `10 B`,
      Nodes: `1`,
      Path: path,
    })
    const middle = `←.next– Node ←.next– Node ←.next– Node ←.next– Node`
    expect(selfSizeRetainerPathTables(md, `Item`)).toStrictEqual([
      [
        row(`Item ←.b– Node ${middle} ←.first– Node`),
        row(`Item ←.a– Node ${middle} ←.second– Node`),
        row(`Item ←.a– Node ${middle} ←.third– Node`),
      ],
    ])
  })

  test(`merges the strings that share a value`, () => {
    const edge: RetainerPathEdge = { type: `property`, name: `p` }
    const holder = [{ edge, retainer: makeRetainer(`Holder`) }]
    const other = [{ edge, retainer: makeRetainer(`Other`) }]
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

    const md = heapSnapshotToMd(snapshot, defaultOptions)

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

  test.each([
    { retainers: [`B`, `A`, `C`, `C`], expected: `text ←.p– C` },
    { retainers: [`B`, `A`, `A`, `B`], expected: `text ←.p– A` },
  ])(
    `shows the retainer path that the most of a string's instances share, or the first by name: $retainers`,
    ({ retainers, expected }) => {
      const snapshot = makeHeapSnapshot({
        nodes: retainers.flatMap(name => [
          { name },
          { name: `text`, type: `string`, selfSize: 10 },
        ]),
        edges: retainers.flatMap((_, index): HeapSnapshotGraphEdge[] => [
          [0, index * 2 + 1],
          [index * 2 + 1, index * 2 + 2, `p`],
        ]),
      })

      const md = heapSnapshotToMd(
        aggregateHeapSnapshot(snapshot, defaultOptions),
        defaultOptions,
      )

      expect(largestStringsTables(md)).toStrictEqual([
        [expect.objectContaining({ Value: `text`, 'Example path': expected })],
      ])
    },
  )

  test(`shows the retainer path of a function's instance that retains the most, or the first by name of several`, () => {
    const snapshot = makeHeapSnapshot({
      nodes: [
        { name: `Small` },
        { name: `B` },
        { name: `A` },
        { name: `Small` },
        { name: `render`, type: `function`, selfSize: 10 },
        { name: `render`, type: `function`, selfSize: 20 },
        { name: `render`, type: `function`, selfSize: 20 },
        { name: `render`, type: `function`, selfSize: 10 },
      ],
      edges: [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
        [1, 5, `p`],
        [2, 6, `p`],
        [3, 7, `p`],
        [4, 8, `p`],
      ],
    })

    const md = heapSnapshotToMd(
      aggregateHeapSnapshot(snapshot, defaultOptions),
      defaultOptions,
    )

    expect(functionTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Retained: `60 B`,
          Self: `60 B`,
          Instances: `4`,
          Paths: `3`,
          Name: `render`,
          'Example path': `render ←.p– A`,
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

    const md = heapSnapshotToMd(snapshot, defaultOptions)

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
    const holder = [{ edge, retainer: makeRetainer(`Holder`) }]
    const other = [{ edge, retainer: makeRetainer(`Other`) }]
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

    const md = heapSnapshotToMd(snapshot, defaultOptions)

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

    const md = heapSnapshotToMd(snapshot, defaultOptions)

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
    const holder = makeRetainer(`Holder`)
    const other = makeRetainer(`Other`)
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

    const md = heapSnapshotToMd(
      snapshot,
      resolveProfileToMdOptions({ baseURL: `/project`, topN: 4 }),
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
    const first = makeRetainer(`First`)
    const second = makeRetainer(`Second`)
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

    const md = heapSnapshotToMd(
      snapshot,
      resolveProfileToMdOptions({ baseURL: `/project`, topN: 8 }),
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

  test(`states no size for unreachable nodes that have none`, () => {
    const snapshot = makeHeapSnapshot({
      nodes: [{ name: `Kept`, selfSize: 100 }, { name: `Orphan` }],
      edges: [[0, 1]],
    })

    const md = heapSnapshotToMd(
      aggregateHeapSnapshot(snapshot, defaultOptions),
      defaultOptions,
    )

    expect(summaryLines(md)).toStrictEqual([
      `Held 100\u{A0}B over 3 nodes and 1 edge, including 1 unreachable node.`,
    ])
  })

  test(`shows a URL-shaped constructor name relative to the base URL`, () => {
    const name = `file:///project/src/mod.js`
    const snapshot = makeAggregatedHeapSnapshot({
      constructors: [
        makeAggregatedHeapSnapshotConstructor({
          name,
          nameLocation: makeFileReference(name),
          selfSize: 100,
          retainedSize: 100,
          instanceCount: 1,
        }),
      ],
    })

    const md = heapSnapshotToMd(snapshot, defaultOptions)

    expect(selfSizeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Size: `100 B`,
          Instances: `1`,
          Constructor: `./src/mod.js`,
        },
      ],
    ])
  })

  describe(`entry filter`, () => {
    const snapshotToMd = (
      snapshot: HeapSnapshot,
      hiddenCategory: HeapSnapshotNodeCategory,
    ) => {
      const options = resolveProfileToMdOptions({
        baseURL: `/project`,
        showEntry: entry => entry.category !== hiddenCategory,
      })
      return heapSnapshotToMd(aggregateHeapSnapshot(snapshot, options), options)
    }

    test.each([
      { category: `function`, shownStrings: 1, shownFunctions: 0 },
      { category: `string`, shownStrings: 0, shownFunctions: 1 },
    ] as const)(
      `omits the section of the $category entities it hides`,
      ({ category, shownStrings, shownFunctions }) => {
        const snapshot = makeAggregatedHeapSnapshot({
          functions: [
            makeAggregatedHeapSnapshotFunction({
              name: `render`,
              selfSize: 100,
              retainedSize: 100,
            }),
          ],
          strings: [
            makeAggregatedHeapSnapshotString({ value: `a`, selfSize: 100 }),
          ],
        })
        const options = resolveProfileToMdOptions({
          showEntry: entry => entry.category !== category,
        })

        const md = heapSnapshotToMd(snapshot, options)

        expect(functionTables(md)).toHaveLength(shownFunctions)
        expect(largestStringsTables(md)).toHaveLength(shownStrings)
      },
    )

    test(`receives a retained node's name as the input records it`, () => {
      const name = `file:///project/src/mod.js`
      const names = new Set<string | undefined>()
      const options = resolveProfileToMdOptions({
        baseURL: `/project`,
        showEntry: entry => {
          names.add(entry.name)
          return true
        },
      })
      const snapshot = makeHeapSnapshot({
        nodes: [
          { name: `render`, type: `function`, selfSize: 64 },
          { name, nameLocation: makeFileReference(name), selfSize: 128 },
        ],
        edges: [
          [0, 1],
          [1, 2, `module`],
        ],
      })

      heapSnapshotToMd(aggregateHeapSnapshot(snapshot, options), options)

      expect(names).toStrictEqual(new Set([`render`, name]))
    })

    test(`hides a function's retained nodes without changing its retained size`, () => {
      const snapshot = makeHeapSnapshot({
        nodes: [
          { name: `render`, type: `function`, selfSize: 64 },
          { name: `Uint8Array`, category: `array`, selfSize: 128 },
        ],
        edges: [
          [0, 1],
          [1, 2, `data`],
        ],
      })

      const md = snapshotToMd(snapshot, `array`)

      expect(functionTables(md)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Retained: `192 B`,
            Self: `64 B`,
            Instances: `1`,
            Paths: `1`,
            Name: `render`,
            'Example path': `render ← (GC root)`,
          },
        ],
      ])
      expect(retainedNodeTables(md, `render`)).toStrictEqual([])
    })

    test(`hides a constructor's instances by their own categories`, () => {
      const snapshot = makeHeapSnapshot({
        nodes: [
          { name: `Widget`, category: `native`, selfSize: 50 },
          { name: `Widget`, category: `object`, selfSize: 200 },
        ],
        edges: [
          [0, 1],
          [0, 2],
        ],
      })

      const md = snapshotToMd(snapshot, `native`)

      expect(selfSizeRetainerPathTables(md, `Widget`)).toStrictEqual([
        [
          {
            '%': `80.0%`,
            Size: `200 B`,
            Nodes: `1`,
            Path: `Widget ← (GC root)`,
          },
        ],
      ])
    })
  })

  describe(`nodes an entity's instances retain only together`, () => {
    const jointlyRetainedToMd = (
      ownerType?: HeapSnapshotGraphNode[`type`],
    ): string =>
      heapSnapshotToMd(
        aggregateHeapSnapshot(
          makeJointlyRetainedHeapSnapshot(800, ownerType),
          defaultOptions,
        ),
        defaultOptions,
      )

    test(`are in the retainer paths of a constructor's retained size`, () => {
      const md = jointlyRetainedToMd()

      expect(retainedSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
        [
          {
            '%': `94.4%`,
            Size: `816 B`,
            Nodes: `1`,
            Path: `Joint ←(several Owner paths)– (GC root)`,
          },
          {
            '%': `5.6%`,
            Size: `48 B`,
            Nodes: `2`,
            Path: `Owner ← (GC root)`,
          },
        ],
      ])
      expect(paragraphsUnderTitle(md)).toContain(SEVERAL_PATHS_NOTE)
    })

    test(`are left out of the retainer paths of a constructor's self size`, () => {
      const md = jointlyRetainedToMd()

      expect(selfSizeRetainerPathTables(md, `Owner`)).toStrictEqual([
        [
          {
            '%': `100.0%`,
            Size: `48 B`,
            Nodes: `2`,
            Path: `Owner ← (GC root)`,
          },
        ],
      ])
    })

    test(`are in a function's retained nodes, with the nodes they retain`, () => {
      const md = jointlyRetainedToMd(`function`)

      expect(retainedNodeTables(md, `Owner`)).toStrictEqual([
        [
          {
            '%': `92.6%`,
            Self: `800 B`,
            Retained: `800 B`,
            Nodes: `1`,
            Name: `Array`,
            Path: `Array ←.data– Joint ←(several Owner paths)– (GC root)`,
          },
          {
            '%': `1.9%`,
            Self: `16 B`,
            Retained: `816 B`,
            Nodes: `1`,
            Name: `Joint`,
            Path: `Joint ←(several Owner paths)– (GC root)`,
          },
        ],
      ])
    })
  })

  test(`shows the internal node through which functions jointly retain a node`, () => {
    const snapshot = makeHeapSnapshot({
      nodes: [
        { name: `render`, type: `function`, selfSize: 64 },
        { name: `render`, type: `function`, selfSize: 64 },
        { name: `(internal)`, isInternal: true },
        { name: `Uint8Array`, selfSize: 128 },
      ],
      edges: [
        [0, 1],
        [0, 2],
        [1, 3, `store`],
        [2, 3, `store`],
        [3, 4, `data`],
      ],
    })

    const md = heapSnapshotToMd(
      aggregateHeapSnapshot(snapshot, defaultOptions),
      defaultOptions,
    )

    expect(retainedNodeTables(md, `render`)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Self: `128 B`,
          Retained: `128 B`,
          Nodes: `1`,
          Name: `Uint8Array`,
          Path: `Uint8Array ←.data– (internal) ←(several render paths)– (GC root)`,
        },
      ],
    ])
  })

  describe(`a function's retained nodes`, () => {
    test(`merge into one row when they share a name and a path`, () => {
      const snapshot = makeHeapSnapshot({
        nodes: [
          { name: `render`, type: `function`, selfSize: 64 },
          { name: `render`, type: `function`, selfSize: 64 },
          { name: `Uint8Array`, selfSize: 128 },
          { name: `Uint8Array`, selfSize: 32 },
        ],
        edges: [
          [0, 1],
          [0, 2],
          [1, 3, `data`],
          [2, 4, `data`],
        ],
      })

      const md = heapSnapshotToMd(
        aggregateHeapSnapshot(snapshot, defaultOptions),
        defaultOptions,
      )

      expect(retainedNodeTables(md, `render`)).toStrictEqual([
        [
          {
            '%': `55.6%`,
            Self: `160 B`,
            Retained: `160 B`,
            Nodes: `2`,
            Name: `Uint8Array`,
            Path: `Uint8Array ←.data– render`,
          },
        ],
      ])
    })

    test(`keep a row per path`, () => {
      const snapshot = makeHeapSnapshot({
        nodes: [
          { name: `render`, type: `function`, selfSize: 64 },
          { name: `Uint8Array`, selfSize: 128 },
          { name: `Uint8Array`, selfSize: 64 },
        ],
        edges: [
          [0, 1],
          [1, 2, `data`],
          [1, 3, `cache`],
        ],
      })

      const md = heapSnapshotToMd(
        aggregateHeapSnapshot(snapshot, defaultOptions),
        defaultOptions,
      )

      expect(retainedNodeTables(md, `render`)).toStrictEqual([
        [
          {
            '%': `50.0%`,
            Self: `128 B`,
            Retained: `128 B`,
            Nodes: `1`,
            Name: `Uint8Array`,
            Path: `Uint8Array ←.data– render`,
          },
          {
            '%': `25.0%`,
            Self: `64 B`,
            Retained: `64 B`,
            Nodes: `1`,
            Name: `Uint8Array`,
            Path: `Uint8Array ←.cache– render`,
          },
        ],
      ])
    })
  })

  describe(`retainer path notes`, () => {
    /** A snapshot of {@link entities}, whose node 0 is retained by {@link edge}. */
    const snapshotOf = (
      entities: Parameters<typeof makeAggregatedHeapSnapshot>[0],
      edge: RetainerPathEdge,
    ) => ({
      ...makeAggregatedHeapSnapshot(entities),
      ...makeRetainerHops([[{ edge, retainer: makeRetainer(`Holder`) }]]),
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

        const md = heapSnapshotToMd(snapshot, defaultOptions)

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

      const md = heapSnapshotToMd(snapshot, defaultOptions)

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
      const md = heapSnapshotToMd(snapshot, defaultOptions)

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
      const md = heapSnapshotToMd(
        snapshot,
        resolveProfileToMdOptions({
          baseURL: `/project`,
          minCategoryShare: 0.05,
        }),
      )

      expect(
        Object.keys(categorySubsectionTables(md, `Self size`)),
      ).toStrictEqual([`Object`, `Array`])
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

      const md = heapSnapshotToMd(strings, defaultOptions)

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

describe(`formatHeapSnapshot of a diff`, () => {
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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

    expect(summaryLines(md)).toStrictEqual([
      `Held 1\u{A0}KiB over 10 nodes and 20 edges.`,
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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, options))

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
    const md = mdastToMarkdown(formatHeapSnapshot(diff, defaultOptions))

    expect(
      [
        `Self size`,
        `Retained size`,
        `Largest functions`,
        `Largest strings`,
      ].map(heading => openingParagraphs(md, heading)),
    ).toStrictEqual([
      [
        `No constructor differed in instance bytes, excluding referenced nodes.`,
      ],
      [
        `No constructor differed in instance bytes, including nodes only the instances keep alive.`,
      ],
      [
        `No function differed in instance bytes, including nodes only the instances keep alive.`,
      ],
      [`No string differed in bytes.`],
    ])
    expect(md).not.toMatch(/Regressions|Improvements/u)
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
        formatHeapSnapshot(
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
        formatHeapSnapshot(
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
