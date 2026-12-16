import { pathCategory } from './categorize.ts'
import type { CategoryRule } from './categorize.ts'
import { matchEntryFromRules } from './spec.ts'
import type { EntryMatchRule } from './spec.ts'

/** Categorizes a frame whose source is an installed gem's or Ruby's own. */
export const rubyLibraryCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, GEM_SOURCE) ??
  pathCategory(entry, `stdlib`, RUBY_STDLIB_SOURCE)

/** An installed gem's source, e.g. `…/gems/rake-13.0.6/lib/rake.rb`. */
const GEM_SOURCE = /\/gems\//u

/**
 * A source in a Ruby library directory, e.g. `/ruby/3.1.0/psych.rb`, or one
 * compiled into the interpreter, e.g. `<internal:kernel>` for a method written
 * in Ruby inside it, or
 * `<internal:/usr/local/lib/ruby/3.4.0/rubygems/core_ext/kernel_require.rb>`
 * for one of its prelude files.
 *
 * `gem update --system` installs RubyGems and Bundler to the `site_ruby`
 * directory, e.g. `/usr/local/lib/ruby/site_ruby/3.4.0/rubygems/version.rb`,
 * which other code can also be installed to. See
 * https://github.com/ruby/rubygems/blob/v3.6.9/lib/rubygems/commands/setup_command.rb.
 */
const RUBY_STDLIB_SOURCE =
  /^<internal:|\/usr\/lib\/ruby\/|vendor_ruby|\/ruby\/\d|\/site_ruby\/(?:\d[^/]*\/)?(?:rubygems|bundler)(?:\/|\.rb$)/u

/**
 * The `inspect` string of an anonymous method owner, whose heap address differs
 * per run.
 *
 * Ruby 3.4 and later qualify a frame's label with the class, module, or object
 * that owns the method (`Gem::Specification.each_spec`). Ruby labels an owner
 * with no constant name by its `inspect` string instead:
 * `#<Class:0xffff758f5f00>#call`, `#<Module:0xffff758f67c0>#call`, or
 * `#<Object:0xffff777ffd38>.call` for a singleton method. The kept owner kind
 * and method name identify the method across runs. Two anonymous owners defined
 * in one file with the same method name then share a match key, and the diff
 * pairs them in definition-line order.
 */
const ANONYMOUS_OWNER_ADDRESS_REGEX = /(?<kept>#<[\w:]+):0x[0-9a-f]+>/gu

/**
 * The per-process suffix of a compiled Action View template's method name.
 *
 * `ActionView::Template#method_name` is the template's path with every
 * character outside `[a-z_]` replaced by `_`, then `__`, the path string's
 * hash, `_`, and the template object's id, with a negative hash's sign
 * replaced by a third `_`:
 * `_app_views_statuses_index_html_erb__1413656015224407105_3112`. The hash is
 * seeded per process and the object id differs per run, while the kept path
 * identifies the template.
 */
const ACTION_VIEW_TEMPLATE_ID_REGEX = /(?<kept>\b_[a-z_]*[a-z])___?\d+_\d+$/u

export const RUBY_NAME_MATCH_RULES: readonly EntryMatchRule[] = [
  [ANONYMOUS_OWNER_ADDRESS_REGEX, `$<kept>>`],
  [ACTION_VIEW_TEMPLATE_ID_REGEX, `$<kept>`],
]

/**
 * The version of an installed gem's directory, e.g. the `-8.1.3.1` of
 * `/usr/local/bundle/gems/actionpack-8.1.3.1/lib/action_dispatch.rb`, and a
 * platform gem's platform after it (`nokogiri-1.16.0-arm64-darwin`). The path
 * without the version,
 * `/usr/local/bundle/gems/actionpack/lib/action_dispatch.rb`, identifies the
 * file across versions, because RubyGems installs each gem version to its own
 * `<name>-<version>` directory. Bundler activates one version of a gem per
 * process, so no two entries of one profile share a match key once the rule
 * strips the version. The rule requires the gem name to start with a letter, so
 * it skips the Ruby version directory in `gems/3.4.0/gems/`.
 */
const GEM_VERSION_REGEX = /(?<prefix>\/gems\/[A-Za-z][\w.-]*?)-\d[^/]*(?=\/)/u

/**
 * Strips what differs per run from a Ruby frame's label and what differs per
 * gem version from its path.
 */
export const matchRubyEntry = matchEntryFromRules({
  name: RUBY_NAME_MATCH_RULES,
  location: [[GEM_VERSION_REGEX, `$<prefix>`]],
})
