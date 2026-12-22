import type { DeepReadonly } from '../helpers/types.ts'
import { logicalReferenceName } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { StackFrame } from '../modalities/stack-frame.ts'
import type { ProfileEntry } from '../options.ts'
import {
  locationlessCategory,
  oursIfLocatedCategory,
  pathCategory,
} from './categorize.ts'
import type { CategoryRule } from './categorize.ts'
import { PHP_CLASSES, PHP_FUNCTIONS } from './php-builtins.ts'
import { matchEntryFromRules } from './spec.ts'
import type { EntryMatchRule } from './spec.ts'

/**
 * Moves the declaring class of a method, or the namespace of a function outside
 * any class, out of a frame's name and into its definition.
 *
 * Use it only for a frame with no other source reference.
 */
export const splitPhpQualifier = (frame: StackFrame): StackFrame => {
  const groups = matchQualified(frame.name ?? ``)
  return groups
    ? {
        ...frame,
        name: groups.func!,
        definition: { type: `logical`, name: groups.qualifier! },
      }
    : frame
}

const matchQualified = (name: string) =>
  (METHOD.exec(name) ?? NAMESPACED_FUNCTION.exec(name))?.groups

/**
 * A class or namespace name contains none of the excluded characters, so the
 * qualifier ends before a closure's name, which can contain the method that
 * defines the closure, and before a `#`, after which XHProf appends what a call
 * was given (`curl_exec#https://example.com`).
 */
const METHOD = /^(?<qualifier>[^#:{]+)::(?<func>.+)$/su
const NAMESPACED_FUNCTION = /^(?<qualifier>[^#:{]+)\\(?<func>[^\\]+)$/u

/**
 * Normalizes a function that PHP or an extension implements, for a profiler that
 * records the file of every function and {@link PHP_INTERNAL_FILE} as theirs.
 * Any other frame stays the same.
 *
 * Such a method is named `PDO->query` where it was called on an object.
 */
export const normalizePhpInternalFrame = (frame: StackFrame): StackFrame => {
  if (!isPhpInternalFrame(frame)) {
    return frame
  }
  const { name, definition, ...rest } = frame
  return splitPhpQualifier({ ...rest, name: name?.replace(`->`, `::`) })
}

export const isPhpInternalFrame = ({ definition }: StackFrame): boolean =>
  definition?.type === `file` && definition.urlOrPath === PHP_INTERNAL_FILE

/** The file Xdebug and memprof record for a function with no PHP source. */
const PHP_INTERNAL_FILE = `php:internal`

/**
 * Shortens the name of a file's top-level code, which contains the statement
 * that ran the file and the file itself (`require_once::/srv/app/Report.php`),
 * to the statement. memprof separates the two with a space, and names the code
 * the program starts in `main`.
 */
export const dropIncludedFile = (frame: StackFrame): StackFrame => {
  const groups = INCLUDED_FILE.exec(frame.name ?? ``)?.groups
  return groups &&
    frame.definition?.type === `file` &&
    frame.definition.urlOrPath === groups.file
    ? { ...frame, name: groups.statement! }
    : frame
}

const INCLUDED_FILE =
  /^(?<statement>(?:include|require)(?:_once)?|main)(?:::| )(?<file>.+)$/su

/**
 * Like {@link splitPhpQualifier}, and moves the line that PHP packs into a
 * closure's name since 8.4 into its definition, with the file or the class it is
 * a line of.
 *
 * A closure bound to another class than the one whose method defines it keeps
 * the bound class in its name. The profiler records the closure apart for each
 * class it is bound to, and a call under one can be nested in a call under
 * another, so their totals would not add.
 *
 * A closure defined in a global function keeps its line in its name, because the
 * name then contains no source to find the line in.
 */
export const splitPhpFunctionName = (frame: StackFrame): StackFrame => {
  const split = splitPhpQualifier(frame)
  const closure = CLOSURE.exec(split.name ?? ``)
  if (!closure) {
    return split
  }
  const position = { line: Number(closure.groups!.line) }

  // A closure defined in other closures contains the name of each one.
  const scope = closure.groups!.scope!.replaceAll(CLOSURE_NESTING, ``)
  if (FILE_PATH.test(scope)) {
    return {
      ...frame,
      name: locationlessClosureName(frame.name!, scope),
      definition: { type: `file`, urlOrPath: scope, position },
    }
  }

  const definingClass = matchQualified(scope)?.qualifier
  if (definingClass === undefined) {
    return split
  }
  const boundClass = matchQualified(frame.name!)?.qualifier ?? definingClass
  const { name } = boundClass === definingClass ? split : frame
  return {
    ...split,
    name: name!.replaceAll(CLOSURE_LINE, `}`),
    definition: { type: `logical`, name: definingClass, position },
  }
}

/**
 * Moves the line that PHP packs into a closure's name since 8.4 into its
 * definition, for a profiler that records the file of every function.
 *
 * The line is in that file, because PHP compiles a closure with the function or
 * the file that defines it.
 */
export const movePhpClosureLine = (frame: StackFrame): StackFrame => {
  const { name, definition } = frame
  if (definition?.type !== `file` || !name?.includes(`{closure:`)) {
    return frame
  }
  const line = LAST_CLOSURE_LINE.exec(name)?.groups!.line
  return line === undefined
    ? frame
    : {
        ...frame,
        name: locationlessClosureName(name, definition.urlOrPath),
        definition: { ...definition, position: { line: Number(line) } },
      }
}

const LAST_CLOSURE_LINE = /:(?<line>\d+)\}$/u

/** The name of a closure without its lines or the {@link file} defining it. */
const locationlessClosureName = (
  name: string,
  file: string,
): string | undefined =>
  unlocatedClosureName(
    name.replace(`:${file}`, ``).replaceAll(CLOSURE_LINE, `}`),
  )

/**
 * Drops the name of a closure from a name already without the closure's file and
 * line, unless it also names the class the closure is bound to
 * (`App\Page::{closure}`) or the closures around it.
 */
export const unlocatedClosureName = (name: string): string | undefined =>
  ANONYMOUS_CLOSURE.test(name) ? undefined : name

const ANONYMOUS_CLOSURE = /^\{closure\}$/u

/**
 * A closure's name since PHP 8.4, which is the function or the file that defines
 * it and its line, see
 * https://github.com/php/php-src/blob/php-8.4.28/Zend/zend_compile.c#L8165-L8201.
 */
const CLOSURE = /^\{closure:(?<scope>.+):(?<line>\d+)\}$/su

/**
 * The closures around a closure's scope, on both of its sides. The lookbehind
 * skips the starts in the middle of a run of lines, each of which would scan the
 * rest of the run again.
 */
const CLOSURE_NESTING = /^(?:\{closure:)+|(?<!:\d+\})(?::\d+\})+$/gu
const CLOSURE_LINE = /:\d+\}/gu

/** A function's name contains no slash, and no colon before a backslash. */
const FILE_PATH = /\/|^[A-Za-z]:\\/u

/**
 * Categorizes a function a profiler records by its PHP name alone, which contains
 * a file only for a closure defined outside any function.
 *
 * Only PHP code can define a closure, a class other than the bundled ones, or a
 * namespaced function, except that an extension from PECL can define the last
 * two. Nothing in the profile separates an extension's global function from the
 * program's own, so a global function that PHP does not bundle is `unknown`.
 */
export const phpFunctionCategory = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory =>
  builtinCategory(entry) ??
  vendorCategory(entry) ??
  (entry.name !== undefined && CLOSURE_NAME.test(entry.name)
    ? `ours`
    : oursIfLocatedCategory(entry))

/**
 * Categorizes a function of a profiler that records the file of every function
 * written in PHP, after {@link normalizePhpInternalFrame}.
 *
 * A function left without a file is compiled code, which belongs to an extension
 * from PECL where PHP does not bundle the function.
 */
export const phpFileFunctionCategory = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory =>
  builtinCategory(entry) ??
  vendorCategory(entry) ??
  locationlessCategory(entry) ??
  (logicalReferenceName(entry.location!) === undefined ? `ours` : `native`)

/**
 * Categorizes the code the profiler was started in (`main()`), which it names
 * without a function, and the extension's own functions that end a profile.
 *
 * Neither has a location, unlike a method of the program with the same name.
 */
export const phpProfilerCategory = (
  { name, location }: DeepReadonly<ProfileEntry>,
  disableFunctions: ReadonlySet<string>,
): FunctionCategory | undefined => {
  if (location || name === undefined) {
    return undefined
  }
  if (disableFunctions.has(name)) {
    return `native`
  }
  return name === `main()` ? `ours` : undefined
}

/**
 * Categorizes a function or a method that PHP or an extension it bundles
 * implements.
 *
 * PHP forbids a program from declaring a function or a class that exists, so a
 * program's own takes one of these names only where the PHP running it lacks the
 * extension or predates the function (a polyfill of `array_find`).
 */
const builtinCategory: CategoryRule = ({ name, location }) => {
  if (name === undefined) {
    return undefined
  }
  const source = location && logicalReferenceName(location)
  const isBuiltin = location
    ? source !== undefined &&
      (PHP_CLASSES.has(source) || PHP_FUNCTIONS.has(`${source}\\${name}`))
    : PHP_FUNCTIONS.has(name)
  return isBuiltin ? `stdlib` : undefined
}

/** Every closure's name, such as `{closure}` before PHP 8.4. */
const CLOSURE_NAME = /^\{closure\b/u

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
