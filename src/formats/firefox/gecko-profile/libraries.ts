import {
  isArray,
  isNumber,
  isUnknown,
  object,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import { libraryPath } from '../library.ts'

const isLibrary = object({
  /** The first address the library is mapped at. */
  start: isNumber,

  /** Exclusive. */
  end: isNumber,

  /** How far {@link start} is from the library's base address. */
  offset: isUnknown,

  name: isUnknown,
  path: isUnknown,
})

/** The libraries mapped into a process's memory. */
export class Libraries {
  /** In descending order of start address. */
  readonly #libraries: Decoded<typeof isLibrary>[]

  public constructor(libraries: unknown) {
    this.#libraries = isArray(libraries)
      ? libraries
          .filter(library => isLibrary(library))
          .toSorted((left, right) => right.start - left.start)
      : []
  }

  /**
   * Returns the path of the library an address is in, and the address relative
   * to the library's base, which is the same in every run.
   *
   * Returns `undefined` for an address a number cannot represent exactly.
   */
  public locate(
    address: number,
  ): { path: string; relativeAddress: number } | undefined {
    if (!Number.isSafeInteger(address)) {
      return undefined
    }

    // Firefox ends the dynamic linker's range at its last mapping, which is
    // after the vDSO that Linux maps between the two. The library that starts
    // last is then the innermost.
    const library = this.#libraries.find(
      ({ start, end }) => start <= address && address < end,
    )
    if (!library) {
      return undefined
    }
    const { start, offset } = library
    const path = libraryPath(library)
    return path
      ? {
          path,
          relativeAddress: address - start + (isNumber(offset) ? offset : 0),
        }
      : undefined
  }
}
