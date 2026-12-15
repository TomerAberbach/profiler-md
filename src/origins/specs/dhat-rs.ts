import type { CategoryRule } from '../categorize.ts'
import { locationlessCategory, pathCategory } from '../categorize.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * A crate Cargo unpacked from a registry to a directory named with its version,
 * e.g. the `serde_json-1.0.140` of `serde_json-1.0.140/src/de.rs`.
 *
 * Misses a file more than one directory below its crate's `src/`, whose path
 * loses that directory.
 */
const REGISTRY_CRATE_PATH =
  /^(?<crate>[A-Za-z][\w-]*?)-\d+\.\d+\.\d[^/]*(?=\/)/u

/**
 * The Rust crate that profiles the heap, or events the program records, and
 * writes the file DHAT's viewer opens.
 *
 * Markerless: the mode in the file's header identifies it.
 *
 * It keeps only the last three components of a source path, so the directory
 * of a registry crate or of the standard library is in the path of only the
 * files near its root.
 *
 * @see https://github.com/nnethercote/dhat-rs
 */
export const dhatRsOriginSpec = {
  id: `dhat-rs`,
  title: `dhat-rs`,
  formats: [`dhat`],
  isMarkerEntry: () => false,
  isOriginHint: hint => hint === `dhat-rs`,
  categorizeEntry: entry =>
    stdlibCategory(entry) ??
    pathCategory(entry, `third-party`, REGISTRY_CRATE_PATH) ??
    locationlessCategory(entry) ??
    `ours`,
  matchEntry: matchEntryFromRules({
    // A build can link two semver-incompatible versions of one crate, whose
    // functions then share a match key.
    location: [[REGISTRY_CRATE_PATH, `$<crate>`]],
  }),
  // Every call stack begins in the crate's allocator or its event function, so
  // keeping them would attribute every block or event to them instead of to the
  // function that allocated or recorded it.
  normalizeStackFrame: frame =>
    frame.name !== undefined && DHAT_RS_FUNCTION.test(frame.name)
      ? null
      : frame,
} as const satisfies OriginSpec

const DHAT_RS_FUNCTION = /^<?dhat::/u

/**
 * Categorizes a function by the crate its demangled name begins with, because
 * a trimmed path (`src/vec/mod.rs`) identifies no crate. No program can define
 * a function in the standard library's crates.
 *
 * A method of a type can have the type in angle brackets
 * (`<alloc::vec::Vec<u8>>::push`).
 *
 * A trait implementation is in the crate of the type or of the trait, so it is
 * the standard library's own only where both are. Misses an implementation for
 * a type without a path (`<T as core::convert::Into<U>>::into`).
 */
const stdlibCategory: CategoryRule = ({ name }) =>
  name !== undefined && STDLIB_NAME.test(name) ? `stdlib` : undefined

const STDLIB_NAME =
  /^(?:(?:alloc|core|std)::|<(?:&|mut )*(?:alloc|core|std)::(?:.* as (?:alloc|core|std)::|(?!.* as )))/u
