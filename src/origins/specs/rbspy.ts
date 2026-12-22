import type { CategoryRule } from '../categorize.ts'
import { oursIfLocatedCategory } from '../categorize.ts'
import { matchRubyEntry, rubyLibraryCategory } from '../ruby.ts'
import {
  normalizeSpeedscopeExecutingLine,
  placeholderPathNormalizer,
} from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * `rbspy`, the sampling profiler for Ruby.
 *
 * Its collapsed frames are `method - file:line` (e.g.
 * `parse - /app/lib/foo.rb:12`), with a `[c function]` marker for native
 * methods. Its `normalizeStackFrame` splits the name at the last ` - ` and reads
 * the `file:line` from the text after it, so a colon in the method name (e.g.
 * `<module:Foo>`) stays in the name.
 *
 * On Ruby 2.6 and later, rbspy records the last entry of a method's line table
 * for each of the method's frames, whichever line the frame was executing.
 * https://github.com/rbspy/rbspy/issues/409
 */
export const rbspyOriginSpec = {
  id: `rbspy`,
  formats: [`callgrind`, `collapsed`, `pprof`, `speedscope`],
  isMarkerEntry: entry => isRbspyStackFrame(entry.name),
  // Its callgrind export counts an arc's calls as the runs of consecutive samples
  // whose stacks contain the arc, so calls shorter than the sampling interval
  // merge or go uncounted.
  countMetric: format => (format === `callgrind` ? null : undefined),
  // A pure-Ruby capture has no `[c function]` marker frame. Rbspy states its
  // ID in a callgrind `creator:` header and its versioned name in a speedscope
  // `exporter` field.
  isOriginHint: (hint, format) =>
    format === `speedscope` && hint.startsWith(`rbspy@`),
  matchEntry: matchRubyEntry,
  categorizeFunction: entry =>
    cFunctionCategory(entry) ??
    rubyLibraryCategory(entry) ??
    // Rbspy records a file for every Ruby method, and normalization strips the
    // `unknown` it writes for one it could not attribute (a `class_eval`
    // method). After cFunctionCategory has categorized the C functions, a frame
    // left without a file is Ruby source rbspy could not locate.
    oursIfLocatedCategory(entry),
  normalizeStackFrame: (input, format) => {
    if (input.definition) {
      // Rbspy's speedscope export also emits one frame per executing line, with
      // the line stored beside the source rather than packed into the name.
      return dropPlaceholderPath(
        normalizeSpeedscopeExecutingLine(input, format),
      )
    }

    const name = input.name ?? ``
    const separator = name.lastIndexOf(SEPARATOR)
    if (separator === -1) {
      return input
    }

    const method = name.slice(0, separator)
    const fileLine = FILE_LINE.exec(name.slice(separator + SEPARATOR.length))
    if (!fileLine) {
      // A frame whose path lacks a line, e.g. `(unknown) [c function] - (unknown)`.
      return { name: method }
    }

    return dropPlaceholderPath({
      name: method,
      definition: { type: `file`, urlOrPath: fileLine.groups!.file! },
      executing: { line: Number(fileLine.groups!.line) },
    })
  },
} as const satisfies OriginSpec

/**
 * Whether a raw frame name is rbspy-shaped. Collapsed frames pack the location
 * into the name (` - file:line`); pprof and speedscope exports of the same
 * profiles carry the location separately, leaving rbspy's `[c function]`
 * marker and the Ruby VM's `<main>`/`<top (required)>` toplevel frames bare.
 */
const isRbspyStackFrame = (name: string | undefined): boolean =>
  name !== undefined &&
  (METHOD_FILE_LINE.test(name) ||
    name.includes(C_FUNCTION) ||
    name === `<main>` ||
    name === `<top (required)>`)

const METHOD_FILE_LINE = / - .+:\d+$/u

const SEPARATOR = ` - `

const FILE_LINE = /^(?<file>.+):(?<line>\d+)$/u

/**
 * Rbspy's marker means the method's body is compiled C with no Ruby source.
 * That is all rbspy records, so the method may belong to core Ruby or to a
 * gem's extension.
 */
const cFunctionCategory: CategoryRule = ({ name }) =>
  name?.includes(C_FUNCTION) ? `native` : undefined

const C_FUNCTION = `[c function]`

/**
 * The paths rbspy writes for a frame without a source file.
 *
 * `(unknown)` is the path every export writes for a C function it cannot
 * resolve, named `(unknown) [c function]`. `unknown` substitutes for an
 * absolute path Ruby omits, for a method the interpreter compiled from its own
 * prelude or for an `eval`. The collapsed and callgrind exports write the
 * absolute path, so they write `unknown` where the pprof and speedscope
 * exports write the relative path (`<internal:gem_prelude> - unknown:16`
 * against `<internal:gem_prelude>`). The line beside it is still the executing
 * line.
 */
const UNKNOWN_PATHS: ReadonlySet<string> = new Set([`(unknown)`, `unknown`])

const dropPlaceholderPath = placeholderPathNormalizer(UNKNOWN_PATHS)
