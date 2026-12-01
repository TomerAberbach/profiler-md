import { expect, test } from 'vitest'
import { mdastToMarkdown } from '../../helpers/markdown.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import { linesTables, summaryLines } from '../../testing.ts'
import { MILLISECONDS_METRIC, SAMPLES } from '../metrics.ts'
import { CallStackProfileAggregator } from './aggregate.ts'
import { formatCallStackProfile } from './format.ts'
import type { CallStackProfile } from './type.ts'

const aggregateMd = (
  profile: Pick<CallStackProfile, `observations` | `lineMetrics`>,
): string => {
  const options = resolveProfileToMdOptions()
  const aggregated = new CallStackProfileAggregator({
    type: `call-stack-profile`,
    frames: [{ name: `main` }],
    metrics: [MILLISECONDS_METRIC],
    countMetric: SAMPLES,
    ...profile,
  }).aggregate(options, { format: `v8-cpu-profile`, origin: `unknown` })
  return mdastToMarkdown(formatCallStackProfile(aggregated, options))
}

/** A line as a JSON profile can record it, which its type forbids. */
const textLine = `@user` as unknown as number

test.each<{
  source: string
  profile: Pick<CallStackProfile, `observations` | `lineMetrics`>
}>([
  {
    source: `an observation`,
    profile: {
      observations: [
        { values: [10], frameIndices: [0], executingLine: textLine },
        { values: [10], frameIndices: [0], executingLine: Infinity },
        { values: [10], frameIndices: [0], executingLine: 5 },
      ],
    },
  },
  {
    source: `line metrics`,
    profile: {
      observations: [{ values: [10], frameIndices: [0], count: 3 }],
      lineMetrics: [
        {
          frame: 0,
          lines: [
            { line: textLine, count: 1, values: [10] },
            { line: Infinity, count: 1, values: [10] },
            { line: 5, count: 1, values: [10] },
          ],
        },
      ],
    },
  },
])(
  `counts a line that is not a number from $source toward its function alone`,
  ({ profile }) => {
    const md = aggregateMd(profile)

    expect(summaryLines(md)).toStrictEqual([
      `Took 30.0ms over 3 samples (10.0ms per sample).`,
    ])
    expect(linesTables(md, `main`)).toStrictEqual([
      [{ '%': `33.3%`, Time: `10.0ms`, Samples: `1`, Location: `5` }],
    ])
  },
)
