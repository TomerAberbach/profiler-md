import { locationlessCategory } from '../categorize.ts'
import { RUST_NAME_MATCH_RULES, rustStdlibNameCategory } from '../rust.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Wasmtime's guest profiler, which samples the WebAssembly functions a program
 * runs and leaves out the host's.
 *
 * Markerless: the names in a WebAssembly module follow the language it was
 * compiled from, so the parser detects Wasmtime from the profile's metadata.
 *
 * @see https://github.com/bytecodealliance/wasmtime/blob/v48.0.11/crates/wasmtime/src/runtime/profiling.rs
 */
export const wasmtimeOriginSpec = {
  id: `wasmtime`,
  formats: [`firefox-processed-profile`],
  isMarkerEntry: () => false,
  // Wasmtime records the module a function is in and no source file, and its
  // command line leaves the module unnamed.
  categorizeEntry: entry =>
    rustStdlibNameCategory(entry) ?? locationlessCategory(entry) ?? `ours`,
  matchEntry: matchEntryFromRules({ name: RUST_NAME_MATCH_RULES }),
} as const satisfies OriginSpec
