import { describe, expect, test } from 'vitest'
import { mdastToMarkdown } from '../helpers/markdown.ts'
import { parseMd } from '../helpers/testing.ts'
import { resolveProfileToMdOptions } from '../options.ts'
import { categoryTables } from '../testing.ts'
import {
  formatCallStackProfile,
  formatCallStackProfileDiff,
} from './call-stack-profile/format.ts'
import {
  diffCallStackProfiles,
  makeAggregatedCallStackProfile,
} from './call-stack-profile/testing.ts'
import { metricColumnNouns } from './measure.ts'
import { countMetricOf, metricWithPhrases } from './metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  parseMetric,
  RETAINED_HEAP_METRIC,
  WALL_TIME_METRIC,
} from './metrics.ts'

describe(`metricColumnNouns`, () => {
  test(`heads metrics sharing a noun by their verbs`, () => {
    expect(
      metricColumnNouns([ALLOCATED_HEAP_METRIC, RETAINED_HEAP_METRIC]),
    ).toStrictEqual([`Allocated`, `Retained`])
  })

  test(`heads metrics sharing a noun and a verb by their titles`, () => {
    const cpuTime = parseMetric({ name: `cpu`, unit: `nanoseconds` })

    expect(metricColumnNouns([cpuTime, WALL_TIME_METRIC])).toStrictEqual([
      `CPU`,
      `Wall time`,
    ])
  })

  test(`heads a metric by its verb when only a metric headed by its noun shares the verb`, () => {
    const objects = metricWithPhrases(
      countMetricOf(`object`, { improvement: `decrease` }),
      { pastTenseVerb: `allocated` },
    )

    expect(
      metricColumnNouns([ALLOCATED_HEAP_METRIC, RETAINED_HEAP_METRIC, objects]),
    ).toStrictEqual([`Allocated`, `Retained`, `Objects`])
  })
})

const makeUnitProfile = (unit: string, value = 10) =>
  makeAggregatedCallStackProfile(
    [parseMetric({ name: unit, unit })],
    [{ name: `main`, selfValues: [value], selfCount: 1 }],
  )

const formatUnitProfile = (unit: string): string =>
  mdastToMarkdown(
    formatCallStackProfile(makeUnitProfile(unit), resolveProfileToMdOptions()),
  )

describe(`a metric named by the profiler`, () => {
  test.each([
    `@user`,
    `www.example.com`,
    `GH-1`,
    `deadbeef12`,
    `*emphasis*`,
    `_emphasis_`,
    `cpu/cycles/u`,
  ])(`shows in a code span where Markdown could format it: %s`, unit => {
    const md = formatUnitProfile(unit)

    expect(md).toContain(`# \`${unit}\` profile\n`)
    expect(md).toContain(
      `Recorded 10 \`${unit}\` over 1 sample (10 \`${unit}\` per sample).`,
    )
    expect(md).toContain(`### Self \`${unit}\`\n`)
    expect(md).toContain(
      `Functions with the most \`${unit}\` recorded within the function body, excluding callees.`,
    )
    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Native`, '%': `100.0%`, [unit]: `10`, Samples: `1` }],
    ])
  })

  test.each([`L1-dcache-misses`, `alloc_space2`, `größe`])(
    `shows as text where it is plain words: %s`,
    unit => {
      const md = formatUnitProfile(unit)

      expect(md).toContain(`per sample).`)
      expect(md).not.toContain(`\`${unit}\``)
    },
  )

  test.each([`x\n+\n+ a`, `x\n-\n- a`, `x\n1.\n1. a`])(
    `does not start a list where it contains line endings: %j`,
    unit => {
      const md = formatUnitProfile(unit)

      expect(parseMd(md).children.map(({ type }) => type)).not.toContain(`list`)
    },
  )

  test(`shows in a code span in a diff`, () => {
    const options = resolveProfileToMdOptions()
    const diff = diffCallStackProfiles(
      makeUnitProfile(`@user`),
      makeUnitProfile(`@user`, 20),
      options,
    )

    const md = mdastToMarkdown(formatCallStackProfileDiff(diff, options))

    expect(md).toContain(
      `Recorded 10 → 20 \`@user\` (+10 \`@user\`, +100.0%) over 1 sample (10 \`@user\` → 20 \`@user\` per sample).`,
    )
  })
})
