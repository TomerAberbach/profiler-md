/** A value that applied to an address range of one process at some time. */
type AddressRange<Value> = {
  start: number

  /** Exclusive. */
  end: number

  time: number
  value: Value
}

/**
 * Values by the address ranges they apply to. Ranges can overlap, because a
 * process reuses the addresses of code it unloaded.
 */
export class AddressRanges<Value> {
  readonly #ranges: AddressRange<Value>[] = []

  /** The greatest end among each range and the ranges before it. */
  #greatestEnds: Float64Array | undefined

  /**
   * The only range that contains each address looked up, or `undefined` for
   * none. An address in several ranges is absent, because its value depends on
   * the time.
   */
  readonly #onlyRanges = new Map<number, AddressRange<Value> | undefined>()

  /** Call before the first {@link find}. */
  public add(start: number, end: number, time: number, value: Value): void {
    this.#ranges.push({ start, end, time, value })
  }

  /**
   * Returns the value recorded last for {@link address} by {@link time}, or
   * else the one recorded soonest after, because a trace can record what was at
   * an address only once it ends.
   */
  public find(address: number, time: number): Value | undefined {
    if (this.#onlyRanges.has(address)) {
      return this.#onlyRanges.get(address)?.value
    }

    const ranges = this.#ranges
    this.#greatestEnds ??= sortRanges(ranges)
    const greatestEnds = this.#greatestEnds
    let closest: AddressRange<Value> | undefined
    let count = 0
    for (
      let index = this.#lastStartingBy(address);
      index >= 0 && greatestEnds[index]! > address;
      index--
    ) {
      const range = ranges[index]!
      if (range.end <= address) {
        continue
      }
      count++
      if (!closest || isCloser(range.time, closest.time, time)) {
        closest = range
      }
    }
    if (count <= 1) {
      this.#onlyRanges.set(address, closest)
    }
    return closest?.value
  }

  /** Returns the index of the last range that starts at or before an address. */
  #lastStartingBy(address: number): number {
    let low = 0
    let high = this.#ranges.length
    while (low < high) {
      const middle = (low + high) >>> 1
      if (this.#ranges[middle]!.start <= address) {
        low = middle + 1
      } else {
        high = middle
      }
    }
    return low - 1
  }
}

/** Sorts ranges by start and returns each one's greatest end so far. */
const sortRanges = (ranges: AddressRange<unknown>[]): Float64Array => {
  ranges.sort((left, right) => left.start - right.start)
  const greatestEnds = new Float64Array(ranges.length)
  let greatestEnd = -Infinity
  for (let index = 0; index < ranges.length; index++) {
    greatestEnd = Math.max(greatestEnd, ranges[index]!.end)
    greatestEnds[index] = greatestEnd
  }
  return greatestEnds
}

const isCloser = (candidate: number, closest: number, time: number): boolean =>
  candidate <= time
    ? closest > time || candidate > closest
    : closest > time && candidate < closest
