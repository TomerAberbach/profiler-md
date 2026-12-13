import { describe, expect, test } from 'vitest'
import type { ProfileToMdOptions } from '../options.ts'
import { expectLogs, rankingTables } from '../testing.ts'
import {
  callStackProfileDiffToMd,
  callStackProfileToMd,
  callStackTables,
  makeAggregatedCallStackProfile,
} from './call-stack-profile/testing.ts'
import { MICROSECONDS_METRIC } from './metrics.ts'

describe(`entry filter`, () => {
  test(`shows all functions with a warning when showEntry would hide every one`, () => {
    // A filter matching no sampled function would empty the body, so it is
    // ignored with a warning instead.
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        { name: `funcA`, selfCount: 5, selfValues: [300], callStack: [0, 1] },
        { name: `funcB`, selfCount: 0, selfValues: [0] },
      ],
    )
    const options: ProfileToMdOptions = { showEntry: () => false }

    const md = callStackProfileToMd(profile, options)

    expectLogs([
      `warn: entry filter ignored because it hides every function, so all functions are shown`,
    ])
    expect(callStackTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `0.3ms`,
          Samples: `5`,
          'Call stack': `funcA ← funcB`,
        },
      ],
    ])
  })

  test(`logs info when the default filter would hide every synthetic function`, () => {
    const profile = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [{ name: `(root)`, selfCount: 5, selfValues: [300] }],
    )

    callStackProfileToMd(profile)

    expectLogs([
      `info: default entry filter ignored because it hides every function, so all functions are shown`,
    ])
  })

  test(`omits functions hidden by showEntry without hiding functions from the other profile`, () => {
    // FuncB exists only in the base profile and funcC only in the current
    // profile, so they have the same profile-local function ID; hiding funcB
    // must not hide funcC.
    const base = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 5,
          selfValues: [100],
        },
        {
          name: `funcB`,
          url: `file:///project/src/b.ts`,
          line: 20,
          selfCount: 3,
          selfValues: [60],
        },
      ],
    )
    const current = makeAggregatedCallStackProfile(
      [MICROSECONDS_METRIC],
      [
        {
          name: `funcA`,
          url: `file:///project/src/a.ts`,
          line: 10,
          selfCount: 10,
          selfValues: [200],
        },
        {
          name: `funcC`,
          url: `file:///project/src/c.ts`,
          line: 30,
          selfCount: 2,
          selfValues: [40],
        },
      ],
    )
    const options: ProfileToMdOptions = {
      showEntry: entry => entry.name !== `funcB`,
    }

    const md = callStackProfileDiffToMd(base, current, options)

    expect(md).not.toContain(`funcB`)
    expect(rankingTables(md, `Self time`, `Regressions`)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+0.10ms`,
          '%': `62.5% → 83.3%`,
          Time: `0.1ms → 0.2ms`,
          Samples: `5 → 10`,
          Function: `funcA`,
          Location: `./src/a.ts:10`,
        },
        {
          Change: `new`,
          Delta: `+40.00µs`,
          '%': `0.0% → 16.7%`,
          Time: `0ms → 40.0µs`,
          Samples: `0 → 2`,
          Function: `funcC`,
          Location: `./src/c.ts:30`,
        },
      ],
    ])
    expect(rankingTables(md, `Self time`, `Improvements`)).toStrictEqual([])
  })
})
