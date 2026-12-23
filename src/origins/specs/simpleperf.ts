import { categorizeLinuxEntry } from '../linux.ts'
import {
  nativeMatchEntry,
  nativeNormalizeStackFrame,
  nativeToolchainCategory,
} from '../native.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Android's simpleperf, which records the same `perf.data` layout the Linux
 * kernel's `perf_event` counters produce, for native and managed Android code.
 *
 * Markerless in its frame data like the `perf` origin, since both record
 * addresses and the files they were mapped from. The parser detects it from the
 * feature sections simpleperf adds to the format, which it numbers from a range
 * Linux's `perf` leaves free. Its `gecko_profile_generator.py` script converts a
 * recording to a Gecko profile, which the parser detects from the profile's
 * metadata.
 */
export const simpleperfOriginSpec = {
  id: `simpleperf`,
  formats: [`perf`, `gecko-profile`],
  categorizeFunction: entry =>
    nativeToolchainCategory(entry) ?? categorizeLinuxEntry(entry),
  matchEntry: nativeMatchEntry,
  normalizeStackFrame: nativeNormalizeStackFrame,
} as const satisfies OriginSpec
