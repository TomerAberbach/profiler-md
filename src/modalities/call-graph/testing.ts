import { mdastToMarkdown } from '../../helpers/markdown.ts'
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
import { CALLS } from '../metrics.ts'
import { CallGraphAggregator } from './aggregate.ts'
import type { AggregatedCallGraph } from './aggregate.ts'
import { currentCallGraph, matchCallGraphs } from './diff.ts'
import type { AggregatedCallGraphDiff } from './diff.ts'
import { formatCallGraph } from './format.ts'
import type { ArcCosts, CallGraphFunction } from './type.ts'

export const INSTRUCTIONS = countMetricOf(`instruction`, {
  improvement: `decrease`,
})

/**
 * A call graph of {@link functions}, each in `./src/a.c` by default, whose arcs
 * reference their callees by index.
 */
export const makeAggregatedCallGraph = (
  functions: (Pick<
    CallGraphFunction,
    `selfValues` | `totalValues` | `inlinedLines`
  > &
    Partial<Pick<CallGraphFunction, `lineToValues` | `arcs`>> & {
      name: string
      url?: string
    })[],
  {
    metrics = [INSTRUCTIONS],
    origin = `unknown`,
    arcCosts = `all-calls`,
  }: {
    metrics?: Metric[]
    origin?: ProfileToMdContext[`origin`]
    arcCosts?: ArcCosts
  } = {},
): AggregatedCallGraph =>
  new CallGraphAggregator({
    type: `call-graph`,
    metrics,
    callCountMetric: CALLS,
    arcCosts,
    frames: functions.map(({ name, url = `file:///project/src/a.c` }) => ({
      name,
      definition: { type: `file`, urlOrPath: url },
    })),
    functions: functions.map(
      ({
        selfValues,
        totalValues,
        lineToValues = new Map(),
        inlinedLines,
        arcs = [],
      }) => ({
        selfValues,
        totalValues,
        lineToValues,
        inlinedLines,
        arcs,
      }),
    ),
  }).aggregate(resolveProfileToMdOptions({ baseURL: `/project` }), {
    format: `callgrind`,
    origin,
  })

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

export const callGraphToMd = (
  graph: AggregatedCallGraph,
  options: FormattingProfileToMdOptions,
): string =>
  mdastToMarkdown(formatCallGraph(currentCallGraph(graph, options), options))

export const selfValuesTables = (md: string, columnNoun: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Self ${columnNoun}`)

export const totalValuesTables = (md: string, columnNoun: string): Table[] =>
  allTablesAfterHeading(parseMd(md), `Total ${columnNoun}`)
