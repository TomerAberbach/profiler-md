import { formatProfileName } from '../format.ts'
import { diffFunctionInputs, functionEntities } from '../function/index.ts'
import type { ModalitySpec } from '../spec.ts'
import { CallGraphAggregator, callGraphMeasuresOf } from './aggregate.ts'
import type {
  AggregatedCallGraph,
  AggregatedCallGraphFunction,
} from './aggregate.ts'
import { currentCallGraph, matchCallGraphs } from './diff.ts'
import type { AggregatedCallGraphDiff, CallGraphMatch } from './diff.ts'
import { formatCallGraph } from './format.ts'
import type { CallGraph } from './type.ts'

export const callGraphModalitySpec = {
  id: `call-graph`,
  aggregator: (graph, reader) => {
    reader.parsed(graph.functions.length)
    return new CallGraphAggregator(graph)
  },
  name: ({ input, context }) =>
    formatProfileName(callGraphMeasuresOf(input, context).metrics),
  matchDiffed: (base, current) =>
    matchCallGraphs(
      callGraphMeasuresOf(base.input, base.context),
      callGraphMeasuresOf(current.input, current.context),
    ),
  current: currentCallGraph,
  diff: diffFunctionInputs<AggregatedCallGraph, CallGraphMatch>,
  format: formatCallGraph,
  ...functionEntities<AggregatedCallGraphFunction>(),
} as const satisfies ModalitySpec<
  CallGraph,
  AggregatedCallGraph,
  AggregatedCallGraphFunction,
  AggregatedCallGraphDiff,
  CallGraphMatch
>
