import { categorizeGenericEntry } from '../categorize.ts'
import { linuxMappingCategory } from '../linux.ts'
import {
  nativeMatchEntry,
  nativeNormalizeStackFrame,
  nativeToolchainCategory,
} from '../native.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The gperftools CPU profiler for native programs.
 *
 * Markerless: its stacks are native symbols with system source paths that any
 * native profiler could emit. It writes a legacy profile that `pprof` converts
 * to the proto format. Detection relies on the pprof parser's origin hint from
 * the `drop_frames`/`keep_frames` regexes that the conversion fills with
 * gperftools' internal function names.
 *
 * Categorization is generic apart from the toolchains' own conventions, because
 * gperftools observes native binaries of any language.
 */
export const gperftoolsOriginSpec = {
  id: `gperftools`,
  formats: [`pprof`],
  categorizeFunction: entry =>
    nativeToolchainCategory(entry) ??
    linuxMappingCategory(entry) ??
    categorizeGenericEntry(entry),
  matchEntry: nativeMatchEntry,
  normalizeStackFrame: nativeNormalizeStackFrame,
} as const satisfies OriginSpec
