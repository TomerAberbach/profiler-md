import type { EntityLocation, ModalitySpec } from '../spec.ts'
import { entityLocation, HeapSnapshotAggregator } from './aggregate.ts'
import type {
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotEntity,
} from './aggregate.ts'
import { currentHeapSnapshot, diffAggregatedHeapSnapshots } from './diff.ts'
import type { AggregatedHeapSnapshotDiff } from './diff.ts'
import { formatHeapSnapshot } from './format.ts'
import { HEAP_SNAPSHOT_NODE_CATEGORY_SET } from './type.ts'
import type { HeapSnapshot } from './type.ts'

export const heapSnapshotModalitySpec = {
  id: `heap-snapshot`,
  categorySet: HEAP_SNAPSHOT_NODE_CATEGORY_SET,
  aggregator: (snapshot, reader) =>
    new HeapSnapshotAggregator({
      ...snapshot,
      nodes: reader.records(snapshot.nodes),
    }),
  name: () => `heap snapshot`,
  matchDiffed: () => ({ type: `matched`, match: undefined }),
  current: currentHeapSnapshot,
  diff: (base, current, _match, options) =>
    diffAggregatedHeapSnapshots(base, current, options),
  format: formatHeapSnapshot,
  locations: entityLocations,
  entries: entities,
} as const satisfies ModalitySpec<
  HeapSnapshot,
  AggregatedHeapSnapshot,
  AggregatedHeapSnapshotEntity,
  AggregatedHeapSnapshotDiff
>

function* entityLocations(
  snapshot: AggregatedHeapSnapshot,
): Iterable<EntityLocation> {
  for (const entity of entities(snapshot)) {
    const location = entityLocation(entity)
    if (location) {
      yield { location, inferable: true }
    }
  }
}

function* entities({
  constructors,
  functions,
}: AggregatedHeapSnapshot): Iterable<AggregatedHeapSnapshotEntity> {
  yield* constructors
  yield* functions
}
