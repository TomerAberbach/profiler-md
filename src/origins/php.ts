import type { StackFrame } from '../modalities/stack-frame.ts'
import { pathCategory } from './categorize.ts'
import type { CategoryRule } from './categorize.ts'
import { matchEntryFromRules } from './spec.ts'
import type { EntryMatchRule } from './spec.ts'

/**
 * Moves the declaring class of a method, or the namespace of a function outside
 * any class, out of a frame's name and into its definition.
 *
 * Use it only for a frame with no other source reference.
 */
export const splitPhpQualifier = (frame: StackFrame): StackFrame => {
  const name = frame.name ?? ``
  const match = METHOD.exec(name) ?? NAMESPACED_FUNCTION.exec(name)
  if (!match) {
    return frame
  }
  const { qualifier, func } = match.groups!
  return {
    ...frame,
    name: func!,
    definition: { type: `logical`, name: qualifier! },
  }
}

/**
 * A class or namespace name contains neither a colon nor a brace, so the
 * qualifier ends before a closure's name, which can contain the method that
 * defines the closure.
 */
const METHOD = /^(?<qualifier>[^:{]+)::(?<func>.+)$/su
const NAMESPACED_FUNCTION = /^(?<qualifier>[^:{]+)\\(?<func>[^\\]+)$/u

/**
 * A frame located by its declaring class or namespace instead of a file never
 * matches, because neither contains an install directory.
 */
export const vendorCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, VENDOR_DIRECTORY)

/** Composer's install directory, at the root of a project or of a package. */
const VENDOR_DIRECTORY = /(?:^|\/)vendor\//u

/**
 * The suffix of the classes Composer generates in `vendor/composer/`, which is
 * the lock file's hash, random bytes, or a build's own suffix, see
 * https://github.com/composer/composer/blob/2.7.8/src/Composer/Autoload/AutoloadGenerator.php#L405-L420.
 *
 * The classes of two autoloaders loaded in one process (a project's and a
 * phar's) then share a match key.
 */
const COMPOSER_CLASS_SUFFIX: EntryMatchRule = [
  /\b(?<prefix>Composer(?:Autoloader|Static)Init)\w+/gu,
  `$<prefix>`,
]

export const matchPhpEntry = matchEntryFromRules({
  name: [COMPOSER_CLASS_SUFFIX],
  location: [COMPOSER_CLASS_SUFFIX],
})
