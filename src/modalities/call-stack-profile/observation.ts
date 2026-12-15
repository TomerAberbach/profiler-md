import type { Observation } from './type.ts'

/**
 * The observations of a call stack whose totals the profiler recorded: its
 * values summed over every occurrence, and how many occurrences there were.
 *
 * The aggregator multiplies an observation's values by its count, so the values
 * go on an observation of one and the remaining occurrences follow as an
 * observation of zeros. Dividing the values by the count instead would multiply
 * back to a total off by an ulp, which a diff reports as a change.
 */
export function* totalObservations({
  id,
  values,
  frameIndices,
  count,
}: Pick<Observation, `id` | `values` | `frameIndices`> & {
  count: number
}): Iterable<Observation> {
  yield { id, values, frameIndices, count: 1 }

  if (count > 1) {
    yield {
      id,
      values: new Array<number>(values.length).fill(0),
      frameIndices,
      count: count - 1,
    }
  }
}
