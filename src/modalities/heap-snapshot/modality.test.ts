import { expect, test } from 'vitest'
import { makeFileReference } from '../../location.ts'
import { heapSnapshotModalitySpec } from './modality.ts'
import {
  makeAggregatedHeapSnapshot,
  makeAggregatedHeapSnapshotConstructor,
  makeAggregatedHeapSnapshotFunction,
  makeSourceLocation,
} from './testing.ts'

test(`locates an entity by its location, or else by its URL-shaped name`, () => {
  const nameLocation = makeFileReference(`file:///project/src/mod.js`)!
  const location = makeSourceLocation(`file:///project/lib/a.ts`, 6, 11)
  const sizes = { selfSize: 8, retainedSize: 8, instanceCount: 1 }
  const snapshot = makeAggregatedHeapSnapshot({
    constructors: [
      makeAggregatedHeapSnapshotConstructor({
        name: `file:///project/src/mod.js`,
        nameLocation,
        ...sizes,
      }),
      makeAggregatedHeapSnapshotConstructor({ name: `MyClass`, ...sizes }),
    ],
    functions: [
      makeAggregatedHeapSnapshotFunction({ name: `fn`, location, ...sizes }),
    ],
  })

  const locations = [...heapSnapshotModalitySpec.locations(snapshot)]

  expect(locations).toStrictEqual([
    { location: nameLocation, inferable: true },
    { location, inferable: true },
  ])
})
