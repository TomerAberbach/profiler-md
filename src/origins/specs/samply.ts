import { categorizeLinuxEntry } from '../linux.ts'
import { systemFrameworkCategory } from '../macos.ts'
import {
  NATIVE_LOCATION_MATCH_RULES,
  nativeNormalizeStackFrame,
} from '../native.ts'
import { cargoRegistryCategory, rustStdlibCategory } from '../rust.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'
import {
  rustRepositoryCategory,
  SYMBOL_SERVER_LOCATION_MATCH_RULES,
} from '../symbol-servers.ts'
import { ZIG_NAME_MATCH_RULES } from '../zig.ts'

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
  isMarkerEntry: () => false,
  categorizeEntry: entry =>
    rustRepositoryCategory(entry) ??
    rustStdlibCategory(entry) ??
    cargoRegistryCategory(entry) ??
    systemFrameworkCategory(entry) ??
    categorizeLinuxEntry(entry),
  matchEntry: matchEntryFromRules({
    name: ZIG_NAME_MATCH_RULES,
    location: [
      ...NATIVE_LOCATION_MATCH_RULES,
      ...SYMBOL_SERVER_LOCATION_MATCH_RULES,
    ],
  }),
  normalizeStackFrame: nativeNormalizeStackFrame,
} as const satisfies OriginSpec
