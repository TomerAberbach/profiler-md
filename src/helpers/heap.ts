import { compareLargestFirst, roundSum } from './compare.ts'

/**
 * Returns the {@link topN} values for which {@link select} returns the largest
 * numbers, largest first.
 *
 * {@link compareTied} orders the values whose numbers tie once rounded by
 * {@link roundSum}. Compare what identifies a value, never its place in the
 * input, so inputs that record the same data in different orders select the same
 * values. The values it calls equal keep their order in {@link values}.
 */
export const selectTopN = <Value>(
  values: readonly Value[],
  topN: number,
  select: (value: Value) => number,
  compareTied: (left: Value, right: Value) => number,
): Value[] => {
  if (topN === 0) {
    return []
  }
  if (values.length <= topN) {
    return values.toSorted(
      (left, right) =>
        compareLargestFirst(select(left), select(right)) ||
        compareTied(left, right),
    )
  }

  const heap = new MaxHeap(values, select, compareTied)
  const top = new Array<Value>(topN)
  for (let i = 0; i < topN; i++) {
    top[i] = heap.pop()
  }
  return top
}

class MaxHeap<Value> {
  readonly #keys: Float64Array
  readonly #values: readonly Value[]
  readonly #compareTied: (left: Value, right: Value) => number

  /** Indices into {@link MaxHeap#keys} and {@link MaxHeap#values}. */
  readonly #heap: Int32Array

  #size: number

  public constructor(
    values: readonly Value[],
    select: (value: Value) => number,
    compareTied: (left: Value, right: Value) => number,
  ) {
    const count = values.length
    const heap = new Int32Array(count)
    const keys = new Float64Array(count)
    for (let i = 0; i < count; i++) {
      heap[i] = i
      keys[i] = roundSum(select(values[i]!))
    }

    this.#keys = keys
    this.#values = values
    this.#compareTied = compareTied
    this.#heap = heap
    this.#size = count
    for (let i = Math.floor(count / 2) - 1; i >= 0; i--) {
      this.#siftDown(i)
    }
  }

  /** Removes and returns the largest value of a heap that is not empty. */
  public pop(): Value {
    const maxIndex = this.#heap[0]!
    this.#heap[0] = this.#heap[--this.#size]!
    this.#siftDown(0)
    return this.#values[maxIndex]!
  }

  #siftDown(index: number): void {
    while (true) {
      let largest = 2 * index + 1
      if (largest >= this.#size) {
        break
      }
      const right = largest + 1
      if (right < this.#size && this.#isBefore(right, largest)) {
        largest = right
      }
      if (this.#isBefore(index, largest)) {
        break
      }
      const tmp = this.#heap[index]!
      this.#heap[index] = this.#heap[largest]!
      this.#heap[largest] = tmp
      index = largest
    }
  }

  /** Whether the value at one index of the heap pops before another's. */
  #isBefore(left: number, right: number): boolean {
    const leftIndex = this.#heap[left]!
    const rightIndex = this.#heap[right]!
    const leftKey = this.#keys[leftIndex]!
    const rightKey = this.#keys[rightIndex]!
    if (leftKey !== rightKey) {
      return leftKey > rightKey
    }
    const order = this.#compareTied(
      this.#values[leftIndex]!,
      this.#values[rightIndex]!,
    )
    return order === 0 ? leftIndex < rightIndex : order < 0
  }
}
