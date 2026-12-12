import { allTablesAfterHeading, parseMd } from '../../helpers/testing.ts'
import type { Table } from '../../helpers/testing.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import { diffFunctionInputs } from '../function/index.ts'
import { countMetricOf } from '../metric.ts'
import type { Metric } from '../metric.ts'
import { CallGraphAggregator } from './aggregate.ts'
import type { AggregatedCallGraph } from './aggregate.ts'
import { matchCallGraphs } from './diff.ts'
import type { AggregatedCallGraphDiff } from './diff.ts'
import type { CallGraphFunction } from './type.ts'

export const INSTRUCTIONS = countMetricOf(`instruction`, {
  improvement: `decrease`,
})

/**
 * A call graph of {@link functions}, each in `./src/a.c` by default, whose arcs
 * reference their callees by index.
 */
export const makeAggregatedCallGraph = (
  functions: (Pick<CallGraphFunction, `selfValues` | `inlinedLines`> &
    Partial<Pick<CallGraphFunction, `lineToValues` | `arcs`>> & {
      name: string
      url?: string
    })[],
  {
    metrics = [INSTRUCTIONS],
    origin = `unknown`,
  }: { metrics?: Metric[]; origin?: ProfileToMdContext[`origin`] } = {},
): AggregatedCallGraph =>
  new CallGraphAggregator({
    type: `call-graph`,
    metrics,
    callCountMetric: countMetricOf(`call`, { improvement: `decrease` }),
    frames: functions.map(({ name, url = `file:///project/src/a.c` }) => ({
      name,
      definition: { type: `file`, urlOrPath: url },
    })),
    functions: functions.map(
      ({ selfValues, lineToValues = new Map(), inlinedLines, arcs = [] }) => ({
        selfValues,
        lineToValues,
        inlinedLines,
        arcs,
      }),
    ),
  }).aggregate(resolveProfileToMdOptions({ baseURL: `/project` }), {
    format: `callgrind`,
    origin,
  })

/** Diffs two call graphs by the match a diff pairing them would find. */
export const diffCallGraphs = (
  base: AggregatedCallGraph,
  current: AggregatedCallGraph,
  options: FormattingProfileToMdOptions,
): AggregatedCallGraphDiff => {
  const match = matchCallGraphs(base, current)
  if (match.type === `unmatched`) {
    throw new Error(`diffed unmatched call graphs: ${match.reason}`)
  }
  return diffFunctionInputs(base, current, match.match, options)
}

export const selfValuesTables = (md: string, columnNoun: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Self ${columnNoun}`)

export const totalValuesTables = (md: string, columnNoun: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Total ${columnNoun}`)
