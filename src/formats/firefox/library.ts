import { isString, isUnknown, object } from '../../helpers/decode.ts'

/**
 * Returns a library's path, or its name where it has no path.
 *
 * Returns `undefined` for a value that is not a library, or that has neither.
 */
export const libraryPath = (library: unknown): string | undefined => {
  if (!isLibrary(library)) {
    return undefined
  }
  const { path, name } = library
  if (isString(path) && path) {
    return path
  }
  return isString(name) && name ? name : undefined
}

const isLibrary = object({ name: isUnknown, path: isUnknown })
