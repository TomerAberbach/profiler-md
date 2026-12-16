import type { CategoryRule } from './categorize.ts'
import { pathCategory } from './categorize.ts'
import type { EntryMatchRule } from './spec.ts'

/**
 * The `rustc/<40-hex commit hash>` path segment that Rust embeds in stdlib
 * source locations, e.g.
 * `/rustc/59807616e1fa2540724bfbac14d7976d7e4a3860/library/std/src/rt.rs`.
 */
const RUSTC_COMMIT_HASH_PATH = `rustc/[0-9a-f]{40}`

// The rustc commit hash varies per toolchain build.
const RUSTC_HASH_REGEX = new RegExp(
  `(?<prefix>^|/)${RUSTC_COMMIT_HASH_PATH}(?=/)`,
  `u`,
)

// Cargo names a build script's output directory with a per-build hash and
// writes the output to its `out/` subdirectory, e.g.
// `build/web-compiler-274140d43750284c/out/parser.rs`.
// The `out/` lookahead keeps the rule from stripping unrelated
// `build/<name>-<16 hex>/` directories, such as some JS bundler outputs.
const CARGO_BUILD_HASH_REGEX =
  /(?<prefix>^|\/)(?<dir>build\/[^/]+)-[0-9a-f]{16}(?=\/out\/)/u

/**
 * The version of a registry crate's directory, e.g. the `-1.0.140` of
 * `<CARGO_HOME>/registry/src/index.crates.io-1949cf8c6b5b557f/serde_json-1.0.140/src/de.rs`,
 * with any pre-release or build suffix after it. The path without the version
 * identifies the file across versions, because Cargo extracts each version of
 * a crate to its own `<name>-<version>` directory.
 *
 * A build can link two semver-incompatible versions of one crate. Once the rule
 * strips the versions, their functions share a match key.
 */
const CARGO_REGISTRY_VERSION_REGEX =
  /(?<prefix>\/registry\/src\/[^/]+\/[A-Za-z][\w-]*?)-\d+\.\d+\.\d[^/]*(?=\/)/u

export const RUST_LOCATION_MATCH_RULES: readonly EntryMatchRule[] = [
  [RUSTC_HASH_REGEX, `$<prefix>rustc`],
  [CARGO_BUILD_HASH_REGEX, `$<prefix>$<dir>`],
  [CARGO_REGISTRY_VERSION_REGEX, `$<prefix>`],
]

export const rustStdlibCategory: CategoryRule = entry =>
  pathCategory(entry, `stdlib`, RUST_STDLIB_PATH)

/**
 * Rust stdlib sources come from the rustc build, under a `/rustc/` path bearing
 * the commit hash, or from a local rustup toolchain, under a
 * `/lib/rustlib/src/rust/` path.
 */
const RUST_STDLIB_PATH = new RegExp(
  `/${RUSTC_COMMIT_HASH_PATH}/|/lib/rustlib/src/rust/`,
  `u`,
)

export const cargoRegistryCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, CARGO_REGISTRY_SOURCE)

/** A crate Cargo unpacked from a registry, e.g. `…/registry/src/index…/serde-1.0.0/`. */
const CARGO_REGISTRY_SOURCE = /\/registry\/src\//u

/**
 * Categorizes a function of the standard library by its crate, where its name
 * ends in the hash only a Rust compiler writes, so another language's `std`
 * namespace does not match.
 */
export const rustStdlibNameCategory: CategoryRule = ({ name }) =>
  name !== undefined && RUST_STDLIB_NAME.test(name) ? `stdlib` : undefined

const RUST_STDLIB_NAME = /^<?(?:alloc|core|std)::.*::h[0-9a-f]{16}$/u

/**
 * The hash of a symbol and of a crate, which a change to the compiler, the
 * crate's version, or its dependencies changes: the `h91e9fba482bc056e` of
 * `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`, and the
 * `de2ca18b4c54d5b8` of `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`.
 *
 * The instances of one generic function share a match key once the rules strip
 * the hash.
 */
export const RUST_NAME_MATCH_RULES: readonly EntryMatchRule[] = [
  [/::h[0-9a-f]{16}$/u, ``],
  [/(?<kept>\b__rustc)\[[0-9a-f]+\]/u, `$<kept>`],
]
