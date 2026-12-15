import { sourceReferencePathOrName } from '../location.ts'
import type { CategoryRule } from './categorize.ts'
import { hasProtocol } from './categorize.ts'
import type { EntryMatchRule } from './spec.ts'

/**
 * The revision of a source path in a repository, e.g. the
 * `1159e78c4747b02ef996e55082b704c09b970588` of
 * `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`.
 */
const REPOSITORY_REVISION_REGEX = /^(?<kept>(?:git|hg):[^:]+:[^:]+):[0-9a-f]+$/u

/**
 * The digest of a generated source's content, e.g. the part before `/toolkit/`
 * of `s3:gecko-generated-sources:5aa303c5…/toolkit/components/glean/api/src/metrics.rs:`.
 */
const GENERATED_SOURCE_DIGEST_REGEX =
  /^(?<kept>s3:[^:]+:)[0-9a-f]+\/(?<path>[^:]+):$/u

/**
 * Strips the part of a symbol server's source path that differs per build. A
 * symbol server writes these paths for a program whose build recorded where its
 * sources are published.
 *
 * @see https://github.com/firefox-devtools/profiler/blob/main/src/utils/special-paths.ts
 */
export const SYMBOL_SERVER_LOCATION_MATCH_RULES: readonly EntryMatchRule[] = [
  [REPOSITORY_REVISION_REGEX, `$<kept>`],
  [GENERATED_SOURCE_DIGEST_REGEX, `$<kept>$<path>`],
]

/** Categorizes the Rust standard library's sources in its repository. */
export const rustRepositoryCategory: CategoryRule = ({ location }) =>
  hasProtocol(location, [`git:`]) &&
  sourceReferencePathOrName(location!).startsWith(`github.com/rust-lang/rust:`)
    ? `stdlib`
    : undefined
