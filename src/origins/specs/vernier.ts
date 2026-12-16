import {
  locationlessCategory,
  pathCategory,
  protocolCategory,
} from '../categorize.ts'
import { RUBY_NAME_MATCH_RULES } from '../ruby.ts'
import { matchEntryFromRules, placeholderPathNormalizer } from '../spec.ts'
import type { EntryMatchRule, OriginSpec } from '../spec.ts'

const GEM_PROTOCOL = `gem:`

const STDLIB_PROTOCOL = `rubylib:`

/**
 * A source compiled into the interpreter, e.g. `<internal:kernel>` for methods
 * written in Ruby inside it.
 */
const INTERPRETER_SOURCE = /^<internal:/u

/**
 * The version of an installed gem, and a platform gem's platform after it, e.g.
 * the `-1.19.7-aarch64-linux-gnu` of
 * `gem:nokogiri-1.19.7-aarch64-linux-gnu:lib/nokogiri/xml/node.rb`. A process
 * activates one version of a gem, so no two entries of one profile share a
 * match key once the rule strips it.
 */
const GEM_VERSION_REGEX = /^(?<prefix>gem:[A-Za-z][\w.-]*?)-\d[^:]*(?=:)/u

/** The Ruby version, e.g. the `3.4.11` of `rubylib:3.4.11:json/common.rb`. */
const RUBY_VERSION_REGEX = /^(?<prefix>rubylib):[^:]*(?=:)/u

const VERNIER_LOCATION_MATCH_RULES: readonly EntryMatchRule[] = [
  [GEM_VERSION_REGEX, `$<prefix>`],
  [RUBY_VERSION_REGEX, `$<prefix>`],
]

/**
 * Vernier, the sampling profiler for Ruby that also records the interpreter
 * lock, garbage collection, and allocations.
 *
 * It rewrites an installed gem's path as `gem:<name>-<version>:<path>`, and the
 * standard library's as `rubylib:<version>:<path>`.
 *
 * @see https://github.com/jhawthorn/vernier/blob/v1.12.0/lib/vernier/output/filename_filter.rb
 */
export const vernierOriginSpec = {
  id: `vernier`,
  formats: [`firefox-processed-profile`],
  isMarkerEntry: () => false,
  isOriginHint: hint => hint === `Ruby/Vernier`,
  categorizeEntry: entry =>
    protocolCategory(entry, `third-party`, [GEM_PROTOCOL]) ??
    protocolCategory(entry, `stdlib`, [STDLIB_PROTOCOL]) ??
    pathCategory(entry, `stdlib`, INTERPRETER_SOURCE) ??
    // Normalization strips the placeholder path of a C function, and Vernier
    // records the path of every other function.
    locationlessCategory(entry) ??
    `ours`,
  matchEntry: matchEntryFromRules({
    name: RUBY_NAME_MATCH_RULES,
    location: VERNIER_LOCATION_MATCH_RULES,
  }),
  normalizeStackFrame: placeholderPathNormalizer(new Set([`<cfunc>`])),
} as const satisfies OriginSpec
