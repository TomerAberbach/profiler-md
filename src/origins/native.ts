import type { StackFrame } from '../modalities/stack-frame.ts'
import type { CategoryRule } from './categorize.ts'
import { GO_LOCATION_MATCH_RULES, goModuleCategory } from './go.ts'
import {
  cargoRegistryCategory,
  RUST_LOCATION_MATCH_RULES,
  rustStdlibCategory,
} from './rust.ts'
import { matchEntryFromRules } from './spec.ts'
import type { EntryMatchRule } from './spec.ts'
import { swiftPlaceholderPathNormalizer, swiftStdlibCategory } from './swift.ts'
import {
  rustRepositoryCategory,
  SYMBOL_SERVER_LOCATION_MATCH_RULES,
} from './symbol-servers.ts'
import { ZIG_NAME_MATCH_RULES, zigStdlibCategory } from './zig.ts'

/**
 * Categorizes the code each compiled language's toolchain links into a native
 * program: its standard library, and the dependencies its package manager
 * downloads. Each rule matches only a name or path that its toolchain or a symbol
 * server writes.
 *
 * Apply this before `systemDirectoryCategory`, because a toolchain or a package
 * cache can be in a system directory.
 */
export const nativeToolchainCategory: CategoryRule = entry =>
  rustRepositoryCategory(entry) ??
  rustStdlibCategory(entry) ??
  cargoRegistryCategory(entry) ??
  goModuleCategory(entry) ??
  zigStdlibCategory(entry) ??
  swiftStdlibCategory(entry)

export const NATIVE_NAME_MATCH_RULES: readonly EntryMatchRule[] =
  ZIG_NAME_MATCH_RULES

export const NATIVE_LOCATION_MATCH_RULES: readonly EntryMatchRule[] = [
  ...RUST_LOCATION_MATCH_RULES,
  ...GO_LOCATION_MATCH_RULES,
  ...SYMBOL_SERVER_LOCATION_MATCH_RULES,
]

/**
 * Matches a native profiler's entry across profiles by the match rules of each
 * compiled language and of symbol servers. Each rule matches only a name or path
 * that its toolchain or symbol server writes, so it leaves other entries
 * unchanged.
 */
export const nativeMatchEntry = matchEntryFromRules({
  name: NATIVE_NAME_MATCH_RULES,
  location: NATIVE_LOCATION_MATCH_RULES,
})

/**
 * Normalizes a native profiler's frame by each compiled language's conventions.
 * Each rule matches only a path that language's toolchain writes, so it leaves
 * other languages' frames unchanged.
 */
export const nativeNormalizeStackFrame = (input: StackFrame): StackFrame =>
  swiftPlaceholderPathNormalizer(input)
