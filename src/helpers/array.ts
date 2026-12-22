import type { TypedArray } from './types.ts'

type TypedArrayConstructor<T extends TypedArray> = new (length: number) => T

/**
 * A growable {@link TypedArray}, for when the maximum length is unknown,
 * whether because the indices are sequential IDs that arrive out of order, or
 * because the elements are appended one batch at a time.
 */
export class DynamicTypedArray<T extends TypedArray> {
  #array: T
  readonly #arrayConstructor: TypedArrayConstructor<T>

  public constructor(initialArray: T) {
    this.#array = initialArray
    this.#arrayConstructor =
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      initialArray.constructor as TypedArrayConstructor<T>
  }

  /** The array as it is currently sized. */
  public get array(): T {
    return this.#array
  }

  public ensureCapacity(minLength: number): T {
    if (minLength > this.#array.length) {
      const grown = new this.#arrayConstructor(
        Math.max(minLength, this.#array.length * 2),
      )
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      grown.set(this.#array as never)
      this.#array = grown
    }

    return this.#array
  }
}

/**
 * The last index {@link holds} accepts, or `-1` for none, where it accepts no
 * item after one it rejects.
 */
export const lastIndexWhere = <Item>(
  items: ArrayLike<Item>,
  holds: (item: Item) => boolean,
): number => {
  let low = 0
  let high = items.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (holds(items[middle]!)) {
      low = middle + 1
    } else {
      high = middle
    }
  }
  return low - 1
}
