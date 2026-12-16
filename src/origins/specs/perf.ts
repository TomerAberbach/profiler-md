import { categorizeLinuxEntry } from '../linux.ts'
import { nativeMatchEntry, nativeNormalizeStackFrame } from '../native.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Linux's `perf`, the sampling profiler built on the kernel's `perf_event`
 * counters, which writes the `perf.data` file the format is named for.
 *
 * Its `gecko.py` script converts that file to a Gecko profile, in which the
 * functions have names.
 *
 * Markerless: a `perf.data` file holds addresses and the files they were mapped
 * from, which any profiler of the same machine would record the same way. It is
 * the format's fallback origin, so its files resolve to it regardless. The
 * parser of a Gecko profile detects `perf` from the profile's metadata.
 *
 * Categorization is by the mapped file, because `perf` profiles native binaries
 * of any language.
 */
export const perfOriginSpec = {
  id: `perf`,
  formats: [`perf`, `gecko-profile`],
  isMarkerEntry: () => false,
  categorizeEntry: categorizeLinuxEntry,
  matchEntry: nativeMatchEntry,
  normalizeStackFrame: nativeNormalizeStackFrame,
} as const satisfies OriginSpec
