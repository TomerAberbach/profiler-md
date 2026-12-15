import { categorizeCPythonEntry, cpythonMatchEntry } from '../cpython.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * CProfile, the tracing profiler CPython ships, named `profiling.tracing` since
 * Python 3.15.
 *
 * A C function it traced has no location, and its name is its `repr` (e.g.
 * `<built-in method builtins.len>`).
 *
 * Markerless: the pstats parser identifies it by an origin hint, because it
 * writes `~` as the file of a C function.
 */
export const cprofileOriginSpec = {
  id: `cprofile`,
  title: `cProfile`,
  formats: [`pstats`],
  isMarkerEntry: () => false,
  matchEntry: cpythonMatchEntry,
  categorizeEntry: categorizeCPythonEntry,
} as const satisfies OriginSpec
