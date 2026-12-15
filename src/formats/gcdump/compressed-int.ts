/**
 * Reads the integers of a graph's node records: big-endian groups of seven bits
 * whose high bit is set on all but the last, with the sign in the first group.
 *
 * Reading past the end of the records returns 0 and sets
 * {@link CompressedIntReader.hasOverrun} instead of throwing, because an input
 * cut short can have a node past the end for each of its remaining nodes.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/MemoryGraph/graph.cs
 */
export class CompressedIntReader {
  readonly #bytes: Uint8Array
  readonly #start: number
  readonly #end: number
  #offset: number
  #hasOverrun = false

  public constructor(bytes: Uint8Array, start: number, end: number) {
    this.#bytes = bytes
    this.#start = start
    this.#end = end
    this.#offset = start
  }

  public get hasOverrun(): boolean {
    return this.#hasOverrun
  }

  /** Moves to {@link recordOffset}, an offset from the start of the records. */
  public seek(recordOffset: number): void {
    this.#offset = this.#start + recordOffset
    this.#hasOverrun = false
  }

  public read(): number {
    let byte = this.#byte()
    let value = (byte << 25) >> 25
    for (let group = 1; group < 5 && byte >= 0x80; group++) {
      byte = this.#byte()
      value = (value << 7) | (byte & 0x7f)
    }
    return value
  }

  #byte(): number {
    if (this.#offset >= this.#end) {
      this.#hasOverrun = true
      return 0
    }
    return this.#bytes[this.#offset++]!
  }
}
