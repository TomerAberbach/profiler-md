import { describe, expect, test } from 'vitest'
import { BYTES_METRIC } from '../../modalities/metrics.ts'
import type { TraceEvent, TraceSpan } from '../../modalities/trace/type.ts'
import { dartOriginSpec } from './dart.ts'

describe(`isMarkerTraceEvent`, () => {
  const { isMarkerTraceEvent } = dartOriginSpec

  test.each([
    [{ isolateId: `isolates/1` }, true],
    [{ isolateGroupId: `isolateGroups/1` }, true],
    [{ isolateId: `1` }, false],
    [{ isolateGroupId: 1 }, false],
    [undefined, false],
  ])(`an event with the arguments %j is a marker: %s`, (args, expected) => {
    expect(
      isMarkerTraceEvent({
        type: `instant`,
        name: `Runnable`,
        arguments: args,
      }),
    ).toBe(expected)
  })
})

describe(`categorizeTraceEvent`, () => {
  const { categorizeTraceEvent } = dartOriginSpec

  test.each([
    [`Isolate`, `HandleMessage`, `script`],
    [`Isolate`, `HandleOOBMessage`, undefined],
    [`Isolate`, `LoadKernel`, undefined],
    [`Compiler`, `CompileFunction`, `compilation`],
    [`CompilerVerbose`, `Inlining`, `compilation`],
    // Each thread that helps to collect records the phases of one pause.
    [`GC`, `Scavenge`, `garbage-collection`],
    [`GC`, `ParallelMark`, `garbage-collection`],
    [`GC`, `ConcurrentMark`, `garbage-collection`],
    [`GC`, `IncrementalMarkWithSizeBudget`, `garbage-collection-pause`],
    [`GC`, `NotifyIdle`, `garbage-collection-pause`],
    [`Dart`, `HandleMessage`, undefined],
    [`v8`, `HandleMessage`, undefined],
  ])(`in the %s stream, %s is %s`, (stream, name, expected) => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name,
        declaredCategories: [stream],
      }),
    ).toBe(expected)
  })

  test(`an event with no declared category has no category`, () => {
    expect(
      categorizeTraceEvent({ type: `span`, name: `HandleMessage` }),
    ).toBeUndefined()
  })
})

describe(`normalizeTraceEvent`, () => {
  const { normalizeTraceEvent } = dartOriginSpec

  const span = (
    stream: string,
    name: string,
    args?: Record<string, unknown>,
  ): TraceSpan => ({
    type: `span`,
    name,
    start: 1000,
    duration: 500,
    thread: 0,
    declaredCategories: [stream],
    arguments: args,
  })

  test.each([
    `CollectNewGeneration`,
    `CollectOldGeneration`,
    `StartConcurrentMarking`,
  ])(
    `%s becomes a collection pause with its cause, reclaimed bytes, and heap readings`,
    name => {
      const event = span(`GC`, name, {
        Reason: `new space`,
        'Before.New.Used (kB)': `6`,
        'After.New.Used (kB)': `1`,
        'Before.Old.Used (kB)': `10`,
        'After.Old.Used (kB)': `12`,
        'Before.New.Capacity (kB)': `8`,
        'After.New.Capacity (kB)': `4`,
        'Before.Old.Capacity (kB)': `16`,
        'After.Old.Capacity (kB)': `20`,
        'Before.New.External (kB)': `100`,
        'After.New.External (kB)': `100`,
        isolateGroupId: `isolateGroups/1`,
      })

      expect(normalizeTraceEvent(event)).toStrictEqual({
        event: {
          ...event,
          arguments: {},
          category: `garbage-collection-pause`,
          attributes: [
            { key: `cause`, value: `new space` },
            {
              key: `reclaimed`,
              value: { amount: 3 * 1024, metric: BYTES_METRIC },
            },
          ],
        },
        readings: [
          {
            type: `reading`,
            gauge: `Heap used before collection`,
            metric: BYTES_METRIC,
            time: 1000,
            value: 16 * 1024,
          },
          {
            type: `reading`,
            gauge: `Heap used after collection`,
            metric: BYTES_METRIC,
            time: 1500,
            value: 13 * 1024,
          },
          {
            type: `reading`,
            gauge: `Heap capacity after collection`,
            metric: BYTES_METRIC,
            time: 1500,
            value: 24 * 1024,
          },
        ],
      })
    },
  )

  test.each([
    [`function`, `_Visitor@331225102._visit@331225102`, `_Visitor._visit`],
    [`class`, `Class: _Set@3099033`, `Class: _Set`],
    [`function`, `f@123456`, `f@123456`],
    [`function`, `f@${`1`.repeat(26)}`, `f@${`1`.repeat(26)}`],
    [`isolateName`, `worker@1234567`, `worker@1234567`],
    [`isolateName`, `1`, `1`],
  ])(`reads the argument %s %j as %j`, (key, value, expected) => {
    const event = span(`Compiler`, `CompileFunction`, { [key]: value })

    expect(normalizeTraceEvent(event)).toStrictEqual({
      ...event,
      arguments: { [key]: expected },
      attributes: [],
    })
  })

  test(`keeps a run of digits too long for a regex to repeat over`, () => {
    const event = span(`Compiler`, `CompileFunction`, {
      function: `f@${`1`.repeat(10_000_000)}`,
    })

    expect(normalizeTraceEvent(event)).toStrictEqual({
      ...event,
      attributes: [],
    })
  })

  test(`keeps an argument named __proto__`, () => {
    const args = Object.fromEntries([
      [`__proto__`, `x`],
      [`reason`, `y`],
    ])
    const event = span(`Compiler`, `Deoptimize`, args)

    expect(normalizeTraceEvent(event)).toStrictEqual({
      ...event,
      attributes: [],
    })
  })

  test(`keeps the bytes an event allocates and drops its other numbers`, () => {
    const event = span(`Isolate`, `CopyMutableObjectGraph`, {
      CopiedObjects: `3`,
      AllocatedBytes: `96`,
    })

    expect(normalizeTraceEvent(event)).toStrictEqual({
      ...event,
      arguments: {},
      attributes: [
        { key: `allocated`, value: { amount: 96, metric: BYTES_METRIC } },
      ],
    })
  })

  test(`keeps the program's own arguments and drops the isolate's IDs`, () => {
    const event = span(`Dart`, `load config`, {
      user: `a@1234567`,
      size: `12345`,
      isolateId: `isolates/1`,
      isolateGroupId: `isolateGroups/2`,
    })

    expect(normalizeTraceEvent(event)).toStrictEqual({
      ...event,
      arguments: { user: `a@1234567`, size: `12345` },
    })
  })

  test(`keeps an event the Dart VM did not write`, () => {
    const event = span(`blink`, `CollectNewGeneration`, { isolateId: `1` })

    expect(normalizeTraceEvent(event)).toBe(event)
  })
})

test(`the resident set size is in bytes`, () => {
  const { gaugeMetric } = dartOriginSpec

  expect(gaugeMetric(`RSS`)).toBe(BYTES_METRIC)
  expect(gaugeMetric(`requests`)).toBeUndefined()
})

describe(`gaugeOwnerOf`, () => {
  const { gaugeOwnerOf } = dartOriginSpec

  const groupSpan = (
    name: string,
    isolateGroupId: string,
    { start = 0, isolateName }: { start?: number; isolateName?: string } = {},
  ): TraceEvent => ({
    type: `span`,
    name,
    start,
    arguments: { isolateGroupId, ...(isolateName && { isolateName }) },
  })

  test(`names each heap by its group's first isolate, numbering a repeated name by start`, () => {
    const spawned = groupSpan(`CollectNewGeneration`, `isolateGroups/3`)
    const main = groupSpan(`CollectNewGeneration`, `isolateGroups/2`)
    const compiler = groupSpan(`CollectOldGeneration`, `isolateGroups/1`)

    const ownerOf = gaugeOwnerOf([
      groupSpan(`InitializeIsolate`, `isolateGroups/3`, {
        start: 9,
        isolateName: `main`,
      }),
      spawned,
      groupSpan(`InitializeIsolate`, `isolateGroups/1`, {
        start: 1,
        isolateName: `kernel-service`,
      }),
      compiler,
      groupSpan(`InitializeIsolate`, `isolateGroups/2`, {
        start: 5,
        isolateName: `main`,
      }),
      groupSpan(`InitializeIsolate`, `isolateGroups/2`, {
        start: 6,
        isolateName: `worker`,
      }),
      main,
    ])

    expect([compiler, main, spawned].map(ownerOf)).toStrictEqual([
      `kernel-service`,
      `main`,
      `main (2)`,
    ])
  })

  test(`names a heap alike whether or not the trace collects another`, () => {
    const start = groupSpan(`InitializeIsolate`, `isolateGroups/1`, {
      isolateName: `main`,
    })
    const main = groupSpan(`CollectNewGeneration`, `isolateGroups/1`)
    const other = groupSpan(`CollectNewGeneration`, `isolateGroups/2`)

    const ownerAlone = gaugeOwnerOf([start, main])(main)
    const ownerBesideAnother = gaugeOwnerOf([start, main, other])(main)

    expect(ownerAlone).toBe(`main`)
    expect(ownerBesideAnother).toBe(`main`)
  })

  test(`numbers the groups the trace names no isolate of`, () => {
    const first = groupSpan(`CollectNewGeneration`, `isolateGroups/1`)
    const second = groupSpan(`CollectNewGeneration`, `isolateGroups/2`)

    const ownerOf = gaugeOwnerOf([first, second])

    expect([first, second].map(ownerOf)).toStrictEqual([
      `(unnamed)`,
      `(unnamed) (2)`,
    ])
  })
})
