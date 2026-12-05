import { fc, test } from '@fast-check/vitest'
import { expect } from 'vitest'
import { selectShard } from './shard.ts'

test.prop([fc.uniqueArray(fc.string()), fc.integer({ min: 1, max: 10 })])(
  `the shards contain every item exactly once`,
  (items, count) => {
    const shards = Array.from({ length: count }, (_, index) =>
      selectShard(items, `${index + 1}/${count}`),
    )

    expect(shards.flat().sort()).toStrictEqual(items.toSorted())
  },
)

test.each([`0/2`, `3/2`, `1`, `1/x`, `1.5/2`, `1/2/4`, ``])(
  `rejects the shard "%s"`,
  shard => {
    expect(() => selectShard([1, 2], shard)).toThrow(
      `invalid --shard, expected <index>/<count>, got: ${shard}`,
    )
  },
)
