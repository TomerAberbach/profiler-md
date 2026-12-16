import { lastIndexWhere } from '../../../helpers/array.ts'

/**
 * Maps addresses to the values of the ranges that contain them.
 *
 * Adding a range removes the ranges it overlaps, because V8 reuses the memory
 * of collected code without logging the collection.
 */
export class AddressMap<Value> {
  /**
   * Disjoint ranges in order, in chunks. Only the first chunk can be empty. V8
   * compiles functions at addresses in no order, so inserting into one sorted
   * array would take time quadratic in the number of functions.
   */
  readonly #chunks: AddressRange<Value>[][] = [[]]

  public get(address: number): Value | undefined {
    const { chunk, index } = this.#lastStartingBy(address)
    const range = chunk[index]
    return range && address < range.end ? range.value : undefined
  }

  public set(start: number, size: number, value: Value): void {
    if (size <= 0) {
      return
    }
    const end = start + size
    while (this.#deleteLastOverlap(start, end)) {
      // Each call deletes one range.
    }

    const { chunk, chunkIndex, index } = this.#lastStartingBy(start)
    chunk.splice(index + 1, 0, { start, end, value })
    if (chunk.length > MAX_CHUNK_LENGTH) {
      this.#chunks.splice(
        chunkIndex + 1,
        0,
        chunk.splice(MAX_CHUNK_LENGTH >> 1),
      )
    }
  }

  /** Moves the range starting at {@link from}, if there is one. */
  public move(from: number, to: number): void {
    const { chunk, chunkIndex, index } = this.#lastStartingBy(from)
    const range = chunk[index]
    if (range?.start === from) {
      this.#delete(chunkIndex, index)
      this.set(to, range.end - range.start, range.value)
    }
  }

  #deleteLastOverlap(start: number, end: number): boolean {
    const { chunk, chunkIndex, index } = this.#lastStartingBy(end - 1)
    const range = chunk[index]
    if (!range || range.end <= start) {
      return false
    }
    this.#delete(chunkIndex, index)
    return true
  }

  #delete(chunkIndex: number, index: number): void {
    const chunk = this.#chunks[chunkIndex]!
    chunk.splice(index, 1)
    if (chunk.length === 0 && this.#chunks.length > 1) {
      this.#chunks.splice(chunkIndex, 1)
    }
  }

  /** The index is `-1` when every range starts after {@link address}. */
  #lastStartingBy(address: number): {
    chunk: AddressRange<Value>[]
    chunkIndex: number
    index: number
  } {
    const chunkIndex = Math.max(
      0,
      lastIndexWhere(
        this.#chunks,
        ([first]) => first !== undefined && first.start <= address,
      ),
    )
    const chunk = this.#chunks[chunkIndex]!
    return {
      chunk,
      chunkIndex,
      index: lastIndexWhere(chunk, ({ start }) => start <= address),
    }
  }
}

type AddressRange<Value> = { start: number; end: number; value: Value }

const MAX_CHUNK_LENGTH = 512
