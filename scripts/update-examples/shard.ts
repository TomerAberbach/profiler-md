/**
 * Returns the part of the items a 1-based `<index>/<count>` shard selects.
 *
 * Takes every `count`th item, which balances the shards of items sorted by cost.
 */
export const selectShard = <Item>(items: Item[], shard: string): Item[] => {
  const groups = /^(?<index>\d+)\/(?<count>\d+)$/u.exec(shard)?.groups
  const index = Number(groups?.index)
  const count = Number(groups?.count)
  if (!(index >= 1 && index <= count)) {
    throw new Error(`invalid --shard, expected <index>/<count>, got: ${shard}`)
  }
  return items.filter((_, position) => position % count === index - 1)
}
