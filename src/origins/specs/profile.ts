import { categorizeCPythonEntry } from '../cpython.ts'
import { placeholderPathNormalizer } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Python's `profile`, the pure-Python tracing profiler that CPython ships beside
 * cProfile and removes in Python 3.17.
 *
 * Markerless: a traced function's name and location are the program's own. The
 * pstats parser identifies it by an origin hint, because its callers have call
 * counts alone.
 */
export const profileOriginSpec = {
  id: `profile`,
  formats: [`pstats`],
  isMarkerEntry: () => false,
  categorizeEntry: categorizeCPythonEntry,
  normalizeStackFrame: placeholderPathNormalizer(
    // The file of the two calls it simulates around the program: `profiler`,
    // and the statement that runs the program.
    new Set([`profile`]),
  ),
} as const satisfies OriginSpec
