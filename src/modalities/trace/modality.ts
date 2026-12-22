import { functionLocations } from '../function/index.ts'
import type { ModalitySpec } from '../spec.ts'
import { TraceAggregator } from './aggregate.ts'
import type {
  AggregatedTrace,
  AggregatedTraceEntity,
  AggregatedTraceFunction,
} from './aggregate.ts'
import { currentTrace, diffAggregatedTraces } from './diff.ts'
import type { AggregatedTraceDiff } from './diff.ts'
import { formatTrace } from './format.ts'
import { TRACE_EVENT_CATEGORY_SET } from './type.ts'
import type { Trace } from './type.ts'

export const traceModalitySpec = {
  id: `trace`,
  categorySet: TRACE_EVENT_CATEGORY_SET,
  aggregator: (trace, reader) =>
    new TraceAggregator({ ...trace, events: reader.records(trace.events) }),
  name: () => `trace`,
  matchDiffed: () => ({ type: `matched`, match: undefined }),
  current: currentTrace,
  diff: (base, current, _match, options) =>
    diffAggregatedTraces(base, current, options),
  format: formatTrace,
  // An event has no location of its own.
  locations: ({ functions }) => functionLocations(functions),
  entries,
} as const satisfies ModalitySpec<
  Trace,
  AggregatedTrace,
  AggregatedTraceEntity | AggregatedTraceFunction,
  AggregatedTraceDiff
>

function* entries({
  spans,
  instants,
  functions,
}: AggregatedTrace): Iterable<AggregatedTraceEntity | AggregatedTraceFunction> {
  yield* spans
  yield* instants
  yield* functions
}
