import { DynamicTypedArray } from '../../helpers/array.ts'

/**
 * The edges of a snapshot, in the order it contains them, which is by the node
 * each is from.
 */
export class EdgeList {
  readonly #referents = new DynamicTypedArray(new Float64Array(1024))
  readonly #nameIndexes = new DynamicTypedArray(new Int32Array(1024))
  #length = 0

  public get length(): number {
    return this.#length
  }

  /** The ID of the node each edge is to, `NaN` where the edge has none. */
  public get referents(): Float64Array {
    return this.#referents.array
  }

  /** The index of each edge's name in the snapshot's strings, or -1 for none. */
  public get nameIndexes(): Int32Array {
    return this.#nameIndexes.array
  }

  public push(referent: number, nameIndex: number): void {
    const index = this.#length++
    this.#referents.ensureCapacity(this.#length)[index] = referent
    this.#nameIndexes.ensureCapacity(this.#length)[index] = nameIndex
  }
}
