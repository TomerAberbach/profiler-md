import type { DeepReadonly } from '../helpers/types.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { CategoryRule, EntryIdentity } from './categorize.ts'
import {
  locationlessCategory,
  nativeLibraryCategory,
  pathCategory,
} from './categorize.ts'
import { matchEntryFromRules } from './spec.ts'

/**
 * A compiled extension module keeps its package's category, so the
 * shared-library rule applies after the third-party and standard-library
 * rules. It categorizes a library outside both, such as `libc.so.6` or the
 * interpreter's own `libpython3.12.so.1.0`, as `native`.
 */
export const categorizeCPythonEntry = (
  entry: DeepReadonly<EntryIdentity>,
): FunctionCategory =>
  pythonThirdPartyCategory(entry) ??
  pythonStdlibCategory(entry) ??
  nativeLibraryCategory(entry) ??
  locationlessCategory(entry) ??
  `ours`

/**
 * Categorizes a C function where the profiler locates one by its module or
 * type, and a Python function by its file.
 */
export const cFunctionCategory: CategoryRule = ({ location }) =>
  location?.type === `logical` ? `native` : undefined

export const pythonThirdPartyCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, /\/(?:site|dist)-packages\//u)

export const pythonStdlibCategory: CategoryRule = entry =>
  pathCategory(entry, `stdlib`, /^<frozen |\/lib\/python\d/u)

/**
 * Strips the memory address from the `repr` a tracing profiler names a C
 * function with, e.g. `<built-in method __new__ of type object at 0x942fc8>`.
 * CPython's own address differs per build, and a heap object's per run.
 *
 * Every function whose `repr` differs only in its address shares a match key,
 * such as the `__new__` of several classes.
 */
export const cpythonMatchEntry = matchEntryFromRules({
  name: [[/ at 0x[0-9a-fA-F]+>$/u, `>`]],
})
