import { categorizeLinuxEntry } from '../linux.ts'
import { systemFrameworkCategory } from '../macos.ts'
import {
  nativeMatchEntry,
  nativeNormalizeStackFrame,
  nativeToolchainCategory,
} from '../native.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Samply, the sampling profiler for native programs on Linux, macOS, and
 * Windows.
 *
 * Samply saves addresses and the files they were mapped from, like `perf`, and
 * the Firefox Profiler resolves them to functions, source paths, and lines with
 * samply's symbol server when a profile is opened.
 *
 * Markerless: samply names itself nowhere in a profile, so the parser detects
 * it from the fields it writes.
 */
export const samplyOriginSpec = {
  id: `samply`,
  formats: [`firefox-processed-profile`],
  categorizeFunction: entry =>
    nativeToolchainCategory(entry) ??
    systemFrameworkCategory(entry) ??
    categorizeLinuxEntry(entry),
  matchEntry: nativeMatchEntry,
  normalizeStackFrame: nativeNormalizeStackFrame,
} as const satisfies OriginSpec
