import type { DeepReadonly } from '../helpers/types.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { ProfileEntry } from '../options.ts'
import type { CategoryRule } from './categorize.ts'
import {
  locationlessCategory,
  nativeLibraryCategory,
  pathCategory,
} from './categorize.ts'

/**
 * A compiled extension module keeps its package's category, so the
 * shared-library rule applies after the third-party and standard-library
 * rules. It categorizes a library outside both, such as `libc.so.6` or the
 * interpreter's own `libpython3.12.so.1.0`, as `native`.
 */
export const categorizeCPythonEntry = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory =>
  pythonThirdPartyCategory(entry) ??
  pythonStdlibCategory(entry) ??
  nativeLibraryCategory(entry) ??
  locationlessCategory(entry) ??
  `ours`

export const pythonThirdPartyCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, /\/(?:site|dist)-packages\//u)

/**
 * Categorizes CPython standard-library frames, frozen bootstrap modules
 * (`<frozen ...>`) and the interpreter's `lib/pythonX.Y/` sources, as `stdlib`.
 */
export const pythonStdlibCategory: CategoryRule = entry =>
  pathCategory(entry, `stdlib`, /^<frozen |\/lib\/python\d/u)
