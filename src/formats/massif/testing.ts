type SnapshotFields = {
  time?: number
  heap?: number
  extraHeap?: number
  stacks?: number

  /** `empty` unless {@link tree} is stated. */
  treeType?: string

  /** The lines of the heap tree, from the root. */
  tree?: readonly string[]
}

/** A file as Valgrind writes it, with {@link snapshots} in order. */
export const makeMassif = (
  snapshots: readonly SnapshotFields[],
  {
    desc = `(none)`,
    cmd = `./app`,
    timeUnit = `i`,
  }: { desc?: string; cmd?: string; timeUnit?: string } = {},
): Uint8Array =>
  new TextEncoder().encode(
    [
      `desc: ${desc}`,
      `cmd: ${cmd}`,
      `time_unit: ${timeUnit}`,
      ...snapshots.flatMap(
        (
          {
            time = 0,
            heap = 0,
            extraHeap = 0,
            stacks = 0,
            tree = [],
            treeType = tree.length > 0 ? `detailed` : `empty`,
          },
          index,
        ) => [
          `#-----------`,
          `snapshot=${index}`,
          `#-----------`,
          `time=${time}`,
          `mem_heap_B=${heap}`,
          `mem_heap_extra_B=${extraHeap}`,
          `mem_stacks_B=${stacks}`,
          `heap_tree=${treeType}`,
          ...tree,
        ],
      ),
      ``,
    ].join(`\n`),
  )
