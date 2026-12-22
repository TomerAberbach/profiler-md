import { describe, expect, test } from 'vitest'
import { categoryRankingTables, linesTables } from '../testing.ts'
import {
  callStackProfileDiffToMd,
  makeAggregatedCallStackProfile,
} from './call-stack-profile/testing.ts'
import { MICROSECONDS_METRIC } from './metrics.ts'

/** A function sampled `count` times at a microsecond each. */
const sampledFunc = (
  name: string,
  url: string,
  { line, column, count }: { line?: number; column?: number; count: number },
) => ({ name, url, line, column, selfValues: [count], selfCount: count })

const ZIG_ALLOCATOR = `file:///opt/zig/lib/std/mem/Allocator.zig`
const ZIG_CONTEXT = { format: `pprof`, origin: `gperftools` } as const

/**
 * The self time rankings of the two profiles' diff, whose rows show which base
 * function each current function paired with.
 */
const pairingTables = (
  base: ReturnType<typeof sampledFunc>[],
  current: ReturnType<typeof sampledFunc>[],
  context?: typeof ZIG_CONTEXT,
) => {
  const md = callStackProfileDiffToMd(
    makeAggregatedCallStackProfile([MICROSECONDS_METRIC], base, context),
    makeAggregatedCallStackProfile([MICROSECONDS_METRIC], current, context),
  )
  return {
    regressions: categoryRankingTables(md, `Self time`, `Regressions`),
    improvements: categoryRankingTables(md, `Self time`, `Improvements`),
  }
}

describe(`entries`, () => {
  test(`pairs functions with no location by name`, () => {
    const collector = (count: number) =>
      sampledFunc(`(garbage collector)`, ``, { count })

    expect(pairingTables([collector(50)], [collector(100)])).toStrictEqual({
      regressions: {
        'Garbage collector': [
          {
            Change: `+100.0%`,
            Delta: `+0.05ms`,
            '%': `100.0%`,
            Time: `0.1ms`,
            Samples: `50 → 100`,
            Function: `(garbage collector)`,
            Location: `<unknown>`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`leaves a function in a file and one in a module of the same name unpaired`, () => {
    const inFile = sampledFunc(`sort`, `lists`, { count: 100 })
    const inModule = {
      ...sampledFunc(`sort`, ``, { count: 100 }),
      logicalName: `lists`,
    }

    expect(pairingTables([inFile], [inModule])).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `new`,
            Delta: `+0.10ms`,
            '%': `0.0% → 100.0%`,
            Time: `0ms → 0.1ms`,
            Samples: `0 → 100`,
            Function: `sort`,
            Location: `lists`,
          },
        ],
      },
      improvements: {
        Ours: [
          {
            Change: `removed`,
            Delta: `-0.10ms`,
            '%': `100.0% → 0.0%`,
            Time: `0.1ms → 0ms`,
            Samples: `100 → 0`,
            Function: `sort`,
            Location: `lists`,
          },
        ],
      },
    })
  })

  test(`pairs same-key functions across sides instead of dropping them`, () => {
    const method = (line: number, count: number) =>
      sampledFunc(`+`, `file:///julia/base/int.jl`, { line, count })

    expect(
      pairingTables(
        [method(87, 322), method(1013, 50)],
        [method(87, 333), method(1013, 60)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `+3.4%`,
            Delta: `+11.00µs`,
            '%': `86.6% → 84.7%`,
            Time: `0.3ms`,
            Samples: `322 → 333`,
            Function: `+`,
            Location: `/julia/base/int.jl:87`,
          },
          {
            Change: `+20.0%`,
            Delta: `+10.00µs`,
            '%': `13.4% → 15.3%`,
            Time: `0.1ms`,
            Samples: `50 → 60`,
            Function: `+`,
            Location: `/julia/base/int.jl:1013`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`pairs a function with the one of its own module when another module's is at the same line`, () => {
    const strcmp = (module: string, count: number) => ({
      ...sampledFunc(`strcmp`, `file:///glibc/strcmp.c`, { line: 10, count }),
      module,
    })
    const base = [strcmp(`/nix/store/aaa-glibc/lib/ld.so`, 1)]
    const current = [
      strcmp(`/nix/store/bbb-glibc/lib/libc.so.6`, 100),
      strcmp(`/nix/store/bbb-glibc/lib/ld.so`, 1),
    ]

    expect(pairingTables(base, current)).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `new`,
            Delta: `+0.10ms`,
            '%': `0.0% → 99.0%`,
            Time: `0ms → 0.1ms`,
            Samples: `0 → 100`,
            Function: `strcmp (libc.so.6)`,
            Location: `/glibc/strcmp.c:10`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`pairs the same-key function at an unchanged line when the other side has one more`, () => {
    const method = (line: number, count: number) =>
      sampledFunc(`mapfoldl_impl`, `file:///julia/base/reduce.jl`, {
        line,
        count,
      })

    expect(
      pairingTables([method(36, 5514)], [method(36, 5680), method(35, 12)]),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `+3.0%`,
            Delta: `+0.17ms`,
            '%': `100.0% → 99.8%`,
            Time: `5.5ms → 5.7ms`,
            Samples: `5,514 → 5,680`,
            Function: `mapfoldl_impl`,
            Location: `/julia/base/reduce.jl:36`,
          },
          {
            Change: `new`,
            Delta: `+12.00µs`,
            '%': `0.0% → 0.2%`,
            Time: `0ms → 12.0µs`,
            Samples: `0 → 12`,
            Function: `mapfoldl_impl`,
            Location: `/julia/base/reduce.jl:35`,
          },
        ],
      },
      improvements: {},
    })
  })

  test.each([
    {
      name: `moved down below one added above them`,
      currentLines: [5, 14, 24, 34],
      expected: {
        regressions: {
          Ours: [
            {
              Change: `+10.0%`,
              Delta: `+10.00µs`,
              '%': `94.3% → 90.2%`,
              Time: `0.1ms`,
              Samples: `100 → 110`,
              Function: `(anonymous)`,
              Location: `./src/a.js:10 → 14`,
            },
            {
              Change: `new`,
              Delta: `+2.00µs`,
              '%': `0.0% → 1.6%`,
              Time: `0ms → 2.0µs`,
              Samples: `0 → 2`,
              Function: `(anonymous)`,
              Location: `./src/a.js:5`,
            },
            {
              Change: `+40.0%`,
              Delta: `+2.00µs`,
              '%': `4.7% → 5.7%`,
              Time: `5.0µs → 7.0µs`,
              Samples: `5 → 7`,
              Function: `(anonymous)`,
              Location: `./src/a.js:20 → 24`,
            },
            {
              Change: `+200.0%`,
              Delta: `+2.00µs`,
              '%': `0.9% → 2.5%`,
              Time: `1.0µs → 3.0µs`,
              Samples: `1 → 3`,
              Function: `(anonymous)`,
              Location: `./src/a.js:30 → 34`,
            },
          ],
        },
        improvements: {},
      },
    },
    {
      // Moving by exactly their spacing puts all but one function on another's
      // old line. Pairing those equal lines costs less than the change of
      // offset pairing every function would take, so each pairs with the
      // function it moved onto.
      name: `moved by their spacing onto each other's old lines by those lines`,
      currentLines: [5, 20, 30, 40],
      expected: {
        regressions: {
          Ours: [
            {
              Change: `+2100.0%`,
              Delta: `+0.11ms`,
              '%': `4.7% → 90.2%`,
              Time: `5.0µs → 0.1ms`,
              Samples: `5 → 110`,
              Function: `(anonymous)`,
              Location: `./src/a.js:20`,
            },
            {
              Change: `+600.0%`,
              Delta: `+6.00µs`,
              '%': `0.9% → 5.7%`,
              Time: `1.0µs → 7.0µs`,
              Samples: `1 → 7`,
              Function: `(anonymous)`,
              Location: `./src/a.js:30`,
            },
            {
              Change: `new`,
              Delta: `+3.00µs`,
              '%': `0.0% → 2.5%`,
              Time: `0ms → 3.0µs`,
              Samples: `0 → 3`,
              Function: `(anonymous)`,
              Location: `./src/a.js:40`,
            },
            {
              Change: `new`,
              Delta: `+2.00µs`,
              '%': `0.0% → 1.6%`,
              Time: `0ms → 2.0µs`,
              Samples: `0 → 2`,
              Function: `(anonymous)`,
              Location: `./src/a.js:5`,
            },
          ],
        },
        improvements: {
          Ours: [
            {
              Change: `removed`,
              Delta: `-0.10ms`,
              '%': `94.3% → 0.0%`,
              Time: `0.1ms → 0ms`,
              Samples: `100 → 0`,
              Function: `(anonymous)`,
              Location: `./src/a.js:10`,
            },
          ],
        },
      },
    },
  ])(`pairs same-key functions that $name`, ({ currentLines, expected }) => {
    const closure = (line: number, count: number) =>
      sampledFunc(`(anonymous)`, `file:///project/src/a.js`, { line, count })
    const [added, ...moved] = currentLines

    expect(
      pairingTables(
        [closure(10, 100), closure(20, 5), closure(30, 1)],
        [
          closure(added!, 2),
          closure(moved[0]!, 110),
          closure(moved[1]!, 7),
          closure(moved[2]!, 3),
        ],
      ),
    ).toStrictEqual(expected)
  })

  const A_JS = `file:///project/src/a.js`
  const inA = (name: string, line: number, count: number) =>
    sampledFunc(name, A_JS, { line, count })

  test.each([
    {
      name: `pairs a lone same-key function at the offset its file's uniquely named functions moved by`,
      currentLine: 25,
      expected: {
        regressions: {
          Ours: [
            {
              Change: `+66.7%`,
              Delta: `+2.00µs`,
              '%': `37.5% → 55.6%`,
              Time: `3.0µs → 5.0µs`,
              Samples: `3 → 5`,
              Function: `(anonymous)`,
              Location: `./src/a.js:20 → 25`,
            },
          ],
        },
        improvements: {
          Ours: [
            {
              Change: `removed`,
              Delta: `-1.00µs`,
              '%': `12.5% → 0.0%`,
              Time: `1.0µs → 0ms`,
              Samples: `1 → 0`,
              Function: `(anonymous)`,
              Location: `./src/a.js:40`,
            },
          ],
        },
      },
    },
    {
      name: `leaves unpaired a lone same-key function at an offset its file's uniquely named functions did not move by`,
      currentLine: 21,
      expected: {
        regressions: {
          Ours: [
            {
              Change: `new`,
              Delta: `+5.00µs`,
              '%': `0.0% → 55.6%`,
              Time: `0ms → 5.0µs`,
              Samples: `0 → 5`,
              Function: `(anonymous)`,
              Location: `./src/a.js:21`,
            },
          ],
        },
        improvements: {
          Ours: [
            {
              Change: `removed`,
              Delta: `-3.00µs`,
              '%': `37.5% → 0.0%`,
              Time: `3.0µs → 0ms`,
              Samples: `3 → 0`,
              Function: `(anonymous)`,
              Location: `./src/a.js:20`,
            },
            {
              Change: `removed`,
              Delta: `-1.00µs`,
              '%': `12.5% → 0.0%`,
              Time: `1.0µs → 0ms`,
              Samples: `1 → 0`,
              Function: `(anonymous)`,
              Location: `./src/a.js:40`,
            },
          ],
        },
      },
    },
  ])(`$name`, ({ currentLine, expected }) => {
    expect(
      pairingTables(
        [
          inA(`a`, 10, 2),
          inA(`(anonymous)`, 20, 3),
          inA(`b`, 30, 2),
          inA(`(anonymous)`, 40, 1),
        ],
        [inA(`a`, 15, 2), inA(`(anonymous)`, currentLine, 5), inA(`b`, 35, 2)],
      ),
    ).toStrictEqual(expected)
  })

  test(`does not pair a same-key function by the offset of a logical source that shares its file's ID`, () => {
    // A file reference resolves to `A_JS`, the ID the logical source has.
    const inLogical = (name: string, line: number) => ({
      ...sampledFunc(name, ``, { line, count: 2 }),
      logicalName: A_JS,
    })

    expect(
      pairingTables(
        [
          inLogical(`a`, 10),
          inA(`(anonymous)`, 20, 3),
          inLogical(`b`, 30),
          inA(`(anonymous)`, 40, 1),
        ],
        [inLogical(`a`, 15), inA(`(anonymous)`, 25, 5), inLogical(`b`, 35)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `new`,
            Delta: `+5.00µs`,
            '%': `0.0% → 55.6%`,
            Time: `0ms → 5.0µs`,
            Samples: `0 → 5`,
            Function: `(anonymous)`,
            Location: `./src/a.js:25`,
          },
        ],
      },
      improvements: {
        Ours: [
          {
            Change: `removed`,
            Delta: `-3.00µs`,
            '%': `37.5% → 0.0%`,
            Time: `3.0µs → 0ms`,
            Samples: `3 → 0`,
            Function: `(anonymous)`,
            Location: `./src/a.js:20`,
          },
          {
            Change: `removed`,
            Delta: `-1.00µs`,
            '%': `12.5% → 0.0%`,
            Time: `1.0µs → 0ms`,
            Samples: `1 → 0`,
            Function: `(anonymous)`,
            Location: `./src/a.js:40`,
          },
        ],
      },
    })
  })

  test(`pairs same-key functions on one line that moved along it`, () => {
    // A minified bundle defines every function on line 1, so code inserted
    // before them moves their columns alone.
    const closure = (column: number, count: number) =>
      sampledFunc(`(anonymous)`, `file:///project/dist/bundle.min.js`, {
        line: 1,
        column,
        count,
      })

    expect(
      pairingTables(
        [closure(100, 7), closure(200, 3)],
        [closure(50, 2), closure(140, 9), closure(240, 4)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `new`,
            Delta: `+2.00µs`,
            '%': `0.0% → 13.3%`,
            Time: `0ms → 2.0µs`,
            Samples: `0 → 2`,
            Function: `(anonymous)`,
            Location: `./dist/bundle.min.js:1:50`,
          },
          {
            Change: `+28.6%`,
            Delta: `+2.00µs`,
            '%': `70.0% → 60.0%`,
            Time: `7.0µs → 9.0µs`,
            Samples: `7 → 9`,
            Function: `(anonymous)`,
            Location: `./dist/bundle.min.js:1:100 → 1:140`,
          },
          {
            Change: `+33.3%`,
            Delta: `+1.00µs`,
            '%': `30.0% → 26.7%`,
            Time: `3.0µs → 4.0µs`,
            Samples: `3 → 4`,
            Function: `(anonymous)`,
            Location: `./dist/bundle.min.js:1:200 → 1:240`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`leaves unpaired a same-key function that moved while the functions beside it did not`, () => {
    const closure = (line: number, column: number, count: number) =>
      sampledFunc(`(anonymous)`, `file:///project/src/a.js`, {
        line,
        column,
        count,
      })

    expect(
      pairingTables(
        [closure(10, 5, 7), closure(20, 5, 3), closure(30, 5, 1)],
        [closure(10, 5, 8), closure(20, 9, 4), closure(30, 5, 2)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `new`,
            Delta: `+4.00µs`,
            '%': `0.0% → 28.6%`,
            Time: `0ms → 4.0µs`,
            Samples: `0 → 4`,
            Function: `(anonymous)`,
            Location: `./src/a.js:20:9`,
          },
          {
            Change: `+14.3%`,
            Delta: `+1.00µs`,
            '%': `63.6% → 57.1%`,
            Time: `7.0µs → 8.0µs`,
            Samples: `7 → 8`,
            Function: `(anonymous)`,
            Location: `./src/a.js:10:5`,
          },
          {
            Change: `+100.0%`,
            Delta: `+1.00µs`,
            '%': `9.1% → 14.3%`,
            Time: `1.0µs → 2.0µs`,
            Samples: `1 → 2`,
            Function: `(anonymous)`,
            Location: `./src/a.js:30:5`,
          },
        ],
      },
      improvements: {
        Ours: [
          {
            Change: `removed`,
            Delta: `-3.00µs`,
            '%': `27.3% → 0.0%`,
            Time: `3.0µs → 0ms`,
            Samples: `3 → 0`,
            Function: `(anonymous)`,
            Location: `./src/a.js:20:5`,
          },
        ],
      },
    })
  })

  test(`pairs functions by their own keys before their colliding entry match keys`, () => {
    const free = (id: number, count: number) =>
      sampledFunc(`mem.Allocator.free__anon_${id}`, ZIG_ALLOCATOR, { count })

    expect(
      pairingTables(
        [free(1, 5), free(2, 7), free(3, 9)],
        [free(4, 18), free(2, 14), free(1, 10)],
        ZIG_CONTEXT,
      ),
    ).toStrictEqual({
      regressions: {
        'Standard library': [
          {
            Change: `+100.0%`,
            Delta: `+9.00µs`,
            '%': `42.9%`,
            Time: `9.0µs → 18.0µs`,
            Samples: `9 → 18`,
            Function: `mem.Allocator.free__anon_4`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig`,
          },
          {
            Change: `+100.0%`,
            Delta: `+7.00µs`,
            '%': `33.3%`,
            Time: `7.0µs → 14.0µs`,
            Samples: `7 → 14`,
            Function: `mem.Allocator.free__anon_2`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig`,
          },
          {
            Change: `+100.0%`,
            Delta: `+5.00µs`,
            '%': `23.8%`,
            Time: `5.0µs → 10.0µs`,
            Samples: `5 → 10`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig`,
          },
        ],
      },
      improvements: {},
    })
  })

  test.each([
    { order: `the base's`, currentIds: [20, 100] },
    { order: `another`, currentIds: [100, 20] },
  ])(
    `pairs functions at one position by the numbers in their names when recorded in $order order`,
    ({ currentIds }) => {
      const idToCount = new Map([
        [20, 5],
        [100, 14],
      ])
      const free = (id: number, count: number) =>
        sampledFunc(`mem.Allocator.free__anon_${id}`, ZIG_ALLOCATOR, {
          line: 10,
          count,
        })

      expect(
        pairingTables(
          [free(9, 5), free(10, 7)],
          currentIds.map(id => free(id, idToCount.get(id)!)),
          ZIG_CONTEXT,
        ),
      ).toStrictEqual({
        regressions: {
          'Standard library': [
            {
              Change: `+100.0%`,
              Delta: `+7.00µs`,
              '%': `58.3% → 73.7%`,
              Time: `7.0µs → 14.0µs`,
              Samples: `7 → 14`,
              Function: `mem.Allocator.free__anon_100`,
              Location: `/opt/zig/lib/std/mem/Allocator.zig:10`,
            },
          ],
        },
        improvements: {},
      })
    },
  )

  test(`leaves unpaired a function its own key's pass left unpaired, whatever else shares its entry match key`, () => {
    // The first pass aligns the `free__anon_1` functions and leaves the one at
    // line 20, which moved alone, unpaired. `free__anon_2` shares the
    // entry match key, and must not undo that decision.
    const free = (id: number, line: number, count: number) =>
      sampledFunc(`mem.Allocator.free__anon_${id}`, ZIG_ALLOCATOR, {
        line,
        count,
      })

    expect(
      pairingTables(
        [free(1, 10, 100), free(1, 20, 5), free(1, 30, 1), free(2, 40, 9)],
        [free(1, 10, 110), free(1, 25, 7), free(1, 30, 3)],
        ZIG_CONTEXT,
      ),
    ).toStrictEqual({
      regressions: {
        'Standard library': [
          {
            Change: `+10.0%`,
            Delta: `+10.00µs`,
            '%': `87.0% → 91.7%`,
            Time: `0.1ms`,
            Samples: `100 → 110`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:10`,
          },
          {
            Change: `new`,
            Delta: `+7.00µs`,
            '%': `0.0% → 5.8%`,
            Time: `0ms → 7.0µs`,
            Samples: `0 → 7`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:25`,
          },
          {
            Change: `+200.0%`,
            Delta: `+2.00µs`,
            '%': `0.9% → 2.5%`,
            Time: `1.0µs → 3.0µs`,
            Samples: `1 → 3`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:30`,
          },
        ],
      },
      improvements: {
        'Standard library': [
          {
            Change: `removed`,
            Delta: `-9.00µs`,
            '%': `7.8% → 0.0%`,
            Time: `9.0µs → 0ms`,
            Samples: `9 → 0`,
            Function: `mem.Allocator.free__anon_2`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:40`,
          },
          {
            Change: `removed`,
            Delta: `-5.00µs`,
            '%': `4.3% → 0.0%`,
            Time: `5.0µs → 0ms`,
            Samples: `5 → 0`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:20`,
          },
        ],
      },
    })
  })

  test(`pairs a leftover by its entry match key beside one its own key's pass left unpaired`, () => {
    // The `free__anon_1` functions at lines 20 and 25 stay unpaired, while
    // `free__anon_2` and `free__anon_3` pair by their entry match key.
    const free = (id: number, line: number) =>
      sampledFunc(`mem.Allocator.free__anon_${id}`, ZIG_ALLOCATOR, {
        line,
        count: 10,
      })

    const tables = pairingTables(
      [free(1, 10), free(1, 20), free(1, 30), free(2, 40)],
      [free(1, 10), free(1, 25), free(1, 30), free(3, 40)],
      ZIG_CONTEXT,
    )

    expect(tables).toStrictEqual({
      regressions: {
        'Standard library': [
          {
            Change: `new`,
            Delta: `+10.00µs`,
            '%': `0.0% → 25.0%`,
            Time: `0ms → 10.0µs`,
            Samples: `0 → 10`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:25`,
          },
        ],
      },
      improvements: {
        'Standard library': [
          {
            Change: `removed`,
            Delta: `-10.00µs`,
            '%': `25.0% → 0.0%`,
            Time: `10.0µs → 0ms`,
            Samples: `10 → 0`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:20`,
          },
        ],
      },
    })
  })

  test(`pairs by its entry match key a function its own key's pass left over because the other side had fewer`, () => {
    const free = (id: number, line: number, count: number) =>
      sampledFunc(`mem.Allocator.free__anon_${id}`, ZIG_ALLOCATOR, {
        line,
        count,
      })

    expect(
      pairingTables(
        [free(1, 10, 100), free(1, 20, 5)],
        [free(1, 10, 110), free(3, 20, 7)],
        ZIG_CONTEXT,
      ),
    ).toStrictEqual({
      regressions: {
        'Standard library': [
          {
            Change: `+10.0%`,
            Delta: `+10.00µs`,
            '%': `95.2% → 94.0%`,
            Time: `0.1ms`,
            Samples: `100 → 110`,
            Function: `mem.Allocator.free__anon_1`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:10`,
          },
          {
            Change: `+40.0%`,
            Delta: `+2.00µs`,
            '%': `4.8% → 6.0%`,
            Time: `5.0µs → 7.0µs`,
            Samples: `5 → 7`,
            Function: `mem.Allocator.free__anon_3`,
            Location: `/opt/zig/lib/std/mem/Allocator.zig:20`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`pairs the leftover same-key functions when each side has one and one has no line`, () => {
    const method = (line: number | undefined, count: number) =>
      sampledFunc(`#write#80`, `file:///julia/JSON3/src/write.jl`, {
        line,
        count,
      })

    expect(
      pairingTables(
        [method(187, 3052), method(200, 37)],
        [method(187, 3048), method(undefined, 40)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `+8.1%`,
            Delta: `+3.00µs`,
            '%': `1.2% → 1.3%`,
            Time: `37.0µs → 40.0µs`,
            Samples: `37 → 40`,
            Function: `#write#80`,
            Location: `/julia/JSON3/src/write.jl:200 → ?`,
          },
        ],
      },
      improvements: {
        Ours: [
          {
            Change: `-0.1%`,
            Delta: `-4.00µs`,
            '%': `98.8% → 98.7%`,
            Time: `3.1ms → 3.0ms`,
            Samples: `3,052 → 3,048`,
            Function: `#write#80`,
            Location: `/julia/JSON3/src/write.jl:187`,
          },
        ],
      },
    })
  })

  test(`pairs a same-key function whose line is not a number like one without a line`, () => {
    const method = (line: number, count: number) =>
      sampledFunc(`typeparser`, `file:///julia/Parsers/src/floats.jl`, {
        line,
        count,
      })

    expect(
      pairingTables(
        [method(10, 100), method(Number.NaN, 5)],
        [method(10, 110), method(20, 7)],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `+10.0%`,
            Delta: `+10.00µs`,
            '%': `95.2% → 94.0%`,
            Time: `0.1ms`,
            Samples: `100 → 110`,
            Function: `typeparser`,
            Location: `/julia/Parsers/src/floats.jl:10`,
          },
          {
            Change: `+40.0%`,
            Delta: `+2.00µs`,
            '%': `4.8% → 6.0%`,
            Time: `5.0µs → 7.0µs`,
            Samples: `5 → 7`,
            Function: `typeparser`,
            Location: `/julia/Parsers/src/floats.jl:? → 20`,
          },
        ],
      },
      improvements: {},
    })
  })

  test(`pairs by an anchor's offset a same-key function that moved below one that did not`, () => {
    const method = (line: number, count: number) =>
      sampledFunc(`work`, `file:///project/src/a.ts`, { line, count })
    const anchor = (name: string, line: number) =>
      sampledFunc(name, `file:///project/src/a.ts`, { line, count: 10 })

    expect(
      pairingTables(
        [
          anchor(`first`, 5),
          method(10, 10),
          anchor(`last`, 90),
          method(100, 10),
        ],
        [
          anchor(`first`, 5),
          method(10, 20),
          anchor(`last`, 100),
          method(110, 30),
        ],
      ),
    ).toStrictEqual({
      regressions: {
        Ours: [
          {
            Change: `+200.0%`,
            Delta: `+20.00µs`,
            '%': `25.0% → 42.9%`,
            Time: `10.0µs → 30.0µs`,
            Samples: `10 → 30`,
            Function: `work`,
            Location: `./src/a.ts:100 → 110`,
          },
          {
            Change: `+100.0%`,
            Delta: `+10.00µs`,
            '%': `25.0% → 28.6%`,
            Time: `10.0µs → 20.0µs`,
            Samples: `10 → 20`,
            Function: `work`,
            Location: `./src/a.ts:10`,
          },
        ],
      },
      improvements: {},
    })
  })
})

describe(`lines`, () => {
  /**
   * A function at `a.ts`, defined at {@link line} when it is given, sampled a
   * microsecond per observation at each line.
   */
  const funcWithLines = (
    line: number | undefined,
    executingLines: { line: number; count: number }[],
    name = `funcA`,
  ) => {
    const count = executingLines.reduce((sum, { count }) => sum + count, 0)
    return {
      name,
      url: `file:///project/src/a.ts`,
      line,
      selfValues: [count],
      executingLines,
    }
  }

  /** The Lines tables of the diff's function named {@link name}. */
  const linesOf = (
    base: ReturnType<typeof funcWithLines> | ReturnType<typeof funcWithLines>[],
    current:
      ReturnType<typeof funcWithLines> | ReturnType<typeof funcWithLines>[],
    name = `funcA`,
  ) =>
    linesTables(
      callStackProfileDiffToMd(
        makeAggregatedCallStackProfile([MICROSECONDS_METRIC], [base].flat()),
        makeAggregatedCallStackProfile([MICROSECONDS_METRIC], [current].flat()),
      ),
      name,
    )

  test(`pairs the lines of a function an edit above it moved`, () => {
    expect(
      linesOf(
        funcWithLines(10, [
          { line: 12, count: 5 },
          { line: 15, count: 3 },
        ]),
        funcWithLines(20, [
          { line: 22, count: 8 },
          { line: 25, count: 3 },
        ]),
      ),
    ).toStrictEqual([
      [
        {
          Change: `+60.0%`,
          Delta: `+3.00µs`,
          '%': `62.5% → 72.7%`,
          Time: `5.0µs → 8.0µs`,
          Samples: `5 → 8`,
          Location: `./src/a.ts:12 → 22`,
        },
      ],
    ])
  })

  test(`pairs a run of lines an edit inside the function moved`, () => {
    expect(
      linesOf(
        funcWithLines(10, [
          { line: 11, count: 1 },
          { line: 13, count: 2 },
          { line: 15, count: 3 },
          { line: 17, count: 4 },
        ]),
        funcWithLines(10, [
          { line: 11, count: 2 },
          { line: 16, count: 2 },
          { line: 18, count: 3 },
          { line: 20, count: 4 },
        ]),
      ),
    ).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+1.00µs`,
          '%': `10.0% → 18.2%`,
          Time: `1.0µs → 2.0µs`,
          Samples: `1 → 2`,
          Location: `./src/a.ts:11`,
        },
      ],
    ])
  })

  test(`pairs a function's lone line by the offset of its file's lines when it has no definition line`, () => {
    const at = (name: string, lines: number[], count: number) =>
      funcWithLines(
        undefined,
        lines.map(line => ({ line, count })),
        name,
      )

    expect(
      linesOf(
        [at(`funcA`, [101, 102, 103], 2), at(`funcB`, [200], 4)],
        [at(`funcA`, [111, 112, 113], 2), at(`funcB`, [210], 6)],
        `funcB`,
      ),
    ).toStrictEqual([
      [
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `100.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Location: `./src/a.ts:200 → 210`,
        },
      ],
    ])
  })

  test(`leaves unpaired a line of a function with no definition line that its file's lines leave unpaired`, () => {
    const at = (name: string, lines: number[], count: number) =>
      funcWithLines(
        undefined,
        lines.map(line => ({ line, count })),
        name,
      )
    const unlocated = { ...at(`unlocated`, [1], 1), url: `` }
    const base = [
      at(`funcA`, [101, 102, 103], 2),
      at(`funcB`, [200], 4),
      at(`funcC`, [300, 350], 4),
      unlocated,
    ]
    const current = [
      at(`funcA`, [111, 112, 113], 2),
      at(`funcB`, [210], 6),
      at(`funcC`, [310, 400], 6),
      unlocated,
    ]

    expect(linesOf(base, current, `funcC`)).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+6.00µs`,
          '%': `0.0% → 50.0%`,
          Time: `0ms → 6.0µs`,
          Samples: `0 → 6`,
          Location: `./src/a.ts:400`,
        },
        {
          Change: `removed`,
          Delta: `-4.00µs`,
          '%': `50.0% → 0.0%`,
          Time: `4.0µs → 0ms`,
          Samples: `4 → 0`,
          Location: `./src/a.ts:350`,
        },
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `50.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Location: `./src/a.ts:300 → 310`,
        },
      ],
    ])
  })

  test(`pairs a line before the definition line where its file's lines pair, not with the function`, () => {
    // Line 20 is an inlined callee's, which stayed put while the function
    // moved down by 10.
    expect(
      linesOf(
        funcWithLines(100, [
          { line: 20, count: 2 },
          { line: 101, count: 3 },
          { line: 102, count: 4 },
        ]),
        funcWithLines(110, [
          { line: 20, count: 4 },
          { line: 111, count: 3 },
          { line: 112, count: 4 },
        ]),
      ),
    ).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+2.00µs`,
          '%': `22.2% → 36.4%`,
          Time: `2.0µs → 4.0µs`,
          Samples: `2 → 4`,
          Location: `./src/a.ts:20`,
        },
      ],
    ])
  })

  test(`pairs a line at an equal position over a short run at a new offset that would cross it`, () => {
    // Pairing 11-13 with 21-23 would cross line 20's pair, and three lines at
    // a new offset are too few to outweigh it.
    expect(
      linesOf(
        funcWithLines(10, [
          { line: 11, count: 1 },
          { line: 12, count: 2 },
          { line: 13, count: 3 },
          { line: 20, count: 4 },
        ]),
        funcWithLines(10, [
          { line: 20, count: 9 },
          { line: 21, count: 2 },
          { line: 22, count: 3 },
          { line: 23, count: 6 },
        ]),
      ),
    ).toStrictEqual([
      [
        {
          Change: `new`,
          Delta: `+6.00µs`,
          '%': `0.0% → 30.0%`,
          Time: `0ms → 6.0µs`,
          Samples: `0 → 6`,
          Location: `./src/a.ts:23`,
        },
        {
          Change: `+125.0%`,
          Delta: `+5.00µs`,
          '%': `40.0% → 45.0%`,
          Time: `4.0µs → 9.0µs`,
          Samples: `4 → 9`,
          Location: `./src/a.ts:20`,
        },
        {
          Change: `removed`,
          Delta: `-3.00µs`,
          '%': `30.0% → 0.0%`,
          Time: `3.0µs → 0ms`,
          Samples: `3 → 0`,
          Location: `./src/a.ts:13`,
        },
        {
          Change: `new`,
          Delta: `+3.00µs`,
          '%': `0.0% → 15.0%`,
          Time: `0ms → 3.0µs`,
          Samples: `0 → 3`,
          Location: `./src/a.ts:22`,
        },
        {
          Change: `removed`,
          Delta: `-2.00µs`,
          '%': `20.0% → 0.0%`,
          Time: `2.0µs → 0ms`,
          Samples: `2 → 0`,
          Location: `./src/a.ts:12`,
        },
      ],
    ])
  })

  test(`leaves a line unpaired that moved apart from the others`, () => {
    expect(
      linesOf(
        funcWithLines(10, [
          { line: 11, count: 4 },
          { line: 14, count: 2 },
        ]),
        funcWithLines(10, [
          { line: 11, count: 6 },
          { line: 19, count: 2 },
        ]),
      ),
    ).toStrictEqual([
      [
        {
          Change: `+50.0%`,
          Delta: `+2.00µs`,
          '%': `66.7% → 75.0%`,
          Time: `4.0µs → 6.0µs`,
          Samples: `4 → 6`,
          Location: `./src/a.ts:11`,
        },
        {
          Change: `removed`,
          Delta: `-2.00µs`,
          '%': `33.3% → 0.0%`,
          Time: `2.0µs → 0ms`,
          Samples: `2 → 0`,
          Location: `./src/a.ts:14`,
        },
        {
          Change: `new`,
          Delta: `+2.00µs`,
          '%': `0.0% → 25.0%`,
          Time: `0ms → 2.0µs`,
          Samples: `0 → 2`,
          Location: `./src/a.ts:19`,
        },
      ],
    ])
  })
})
