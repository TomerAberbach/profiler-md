import type { DeepReadonly } from '../../helpers/types.ts'
import type { EntryIdentity } from '../categorize.ts'
import { locationlessCategory } from '../categorize.ts'
import {
  cargoRegistryCategory,
  RUST_LOCATION_MATCH_RULES,
  rustStdlibCategory,
} from '../rust.ts'
import { matchEntryFromRules, placeholderPathNormalizer } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The path pprof-rs writes for a symbol without debug info: its
 * `Symbol::filename` substitutes `Unknown` for a missing file name, e.g. for
 * `_main` or a stdlib entry point in a release build. Its `Symbol::raw_name`
 * substitutes the same string for a missing name, so a nameless symbol reaches
 * the pipeline as a function named `Unknown`.
 */
const UNKNOWN_PATHS: ReadonlySet<string> = new Set([`Unknown`])

export const pprofRsOriginSpec = {
  id: `pprof-rs`,
  formats: [`pprof`],
  isMarkerEntry: entry =>
    rustStdlibCategory(entry) !== undefined || isRustName(entry),
  categorizeFunction: entry =>
    rustStdlibCategory(entry) ??
    cargoRegistryCategory(entry) ??
    locationlessCategory(entry) ??
    `ours`,
  matchEntry: matchEntryFromRules({
    location: RUST_LOCATION_MATCH_RULES,
  }),
  normalizeStackFrame: placeholderPathNormalizer(UNKNOWN_PATHS),
} as const satisfies OriginSpec

/** Whether the entry's name contains Rust's demangled closure syntax. */
const isRustName = ({ name }: DeepReadonly<EntryIdentity>): boolean =>
  name !== undefined &&
  (name.includes(`{{closure}}`) || /::\{closure#\d/u.test(name))
