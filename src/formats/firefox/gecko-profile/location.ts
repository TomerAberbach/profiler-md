import { isString } from '../../../helpers/decode.ts'
import type {
  SourcePosition,
  UnresolvedSourceReference,
} from '../../../location.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import { isAnonymousMapping } from '../../../origins/linux.ts'
import { isIndex } from '../thread-tables.ts'
import type { Libraries } from './libraries.ts'
import { isGeckoTable, readColumn } from './table.ts'

/**
 * Parses the text a frame of a process locates its function by, whose form
 * depends on what wrote it.
 *
 * @see https://github.com/firefox-devtools/profiler/blob/main/src/profile-logic/process-profile.ts
 */
export class LocationParser {
  readonly #libraries: Libraries

  /** The URL of each of the process's scripts. */
  readonly #scriptUrls: readonly unknown[]

  public constructor(libraries: Libraries, sources: unknown) {
    this.#libraries = libraries
    this.#scriptUrls =
      (isGeckoTable(sources) ? readColumn(sources, `filename`) : undefined) ??
      []
  }

  public parse(text: string): StackFrame {
    return ADDRESS.test(text)
      ? this.#parseAddress(text)
      : (parseLibraryFunction(text) ??
          this.#parseScriptCode(text) ?? { name: text })
  }

  #parseAddress(text: string): StackFrame {
    const location = this.#libraries.locate(Number(text))
    return location
      ? {
          name: `0x${location.relativeAddress.toString(16)}`,
          definition: { type: `file`, urlOrPath: location.path },
          module: location.path,
        }
      : { name: text }
  }

  /**
   * Parses `name (url:line:column)`, `url:line:column` for a function with no
   * name, or `url` for the top level of a script. Since version 32, the
   * script's index in the process's sources in brackets follows.
   *
   * Returns `undefined` for other text, which is a label.
   *
   * @see https://github.com/mozilla-firefox/firefox/blob/main/js/src/vm/GeckoProfiler.cpp
   */
  #parseScriptCode(text: string): StackFrame | undefined {
    const { code, scriptUrl } = this.#resolveScript(text)
    return (
      parseNamedFunction(code, scriptUrl) ??
      parseUnnamedFunction(code, scriptUrl) ??
      parseTopLevel(code, scriptUrl)
    )
  }

  /** Returns the text before a script's index, and the URL of that script. */
  #resolveScript(text: string): {
    code: string
    scriptUrl: string | undefined
  } {
    const match = SCRIPT_INDEX.exec(text)
    if (!match) {
      return { code: text, scriptUrl: undefined }
    }
    const scriptUrl = this.#scriptUrls[Number(match.groups!.index)]
    return {
      code: text.slice(0, match.index),
      scriptUrl: isString(scriptUrl) ? scriptUrl : undefined,
    }
  }
}

const ADDRESS = /^0x[0-9a-f]+$/u

/**
 * Parses `name (in library)`, which a profiler writes for a function it resolved
 * the name of.
 *
 * @see https://github.com/torvalds/linux/blob/v6.12/tools/perf/scripts/python/gecko.py
 */
const parseLibraryFunction = (text: string): StackFrame | undefined => {
  const nameEnd = text.lastIndexOf(LIBRARY_START)
  if (nameEnd === -1 || !text.endsWith(`)`)) {
    return undefined
  }
  const name = text.slice(0, nameEnd)
  const library = text.slice(nameEnd + LIBRARY_START.length, -1)
  return {
    ...(name !== UNKNOWN && { name }),
    ...(library !== UNKNOWN && {
      definition: libraryReference(library),
      module: library,
    }),
  }
}

const LIBRARY_START = ` (in `

/** What `perf` writes for a symbol or a library it did not resolve. */
const UNKNOWN = `[unknown]`

/** A name such as `[kernel.kallsyms]` is of a mapping no file backs. */
const libraryReference = (library: string): UnresolvedSourceReference =>
  /[/\\]/u.test(library) && !isAnonymousMapping(library)
    ? { type: `file`, urlOrPath: library }
    : { type: `logical`, name: library }

const SCRIPT_INDEX = /\[(?<index>\d+)\]$/u

const parseNamedFunction = (
  code: string,
  scriptUrl: string | undefined,
): StackFrame | undefined => {
  const located = code.endsWith(`)`) && splitPosition(code.slice(0, -1))
  if (!located) {
    return undefined
  }
  const { beforePosition, position } = located
  const nameEnd = nameEndOf(beforePosition, scriptUrl)
  return nameEnd === -1
    ? undefined
    : {
        name: beforePosition.slice(0, nameEnd),
        ...scriptFunction(
          scriptUrl ?? beforePosition.slice(nameEnd + NAME_END.length),
          position,
        ),
      }
}

const parseUnnamedFunction = (
  code: string,
  scriptUrl: string | undefined,
): StackFrame | undefined => {
  const located = splitPosition(code)
  if (!located) {
    return undefined
  }
  const { beforePosition, position, hasColumn } = located
  // A label can end in a URL with a port, which looks like a line without a
  // column.
  return hasColumn || isUrl(beforePosition)
    ? scriptFunction(scriptUrl ?? beforePosition, position)
    : undefined
}

const parseTopLevel = (
  code: string,
  scriptUrl: string | undefined,
): StackFrame | undefined => {
  if (scriptUrl === undefined) {
    return isUrl(code) ? scriptFunction(code) : undefined
  }
  // SpiderMonkey cuts a long URL short. Text that does not start the URL is a
  // label that ends in brackets, such as `click div[1]`.
  return code !== `` && scriptUrl.startsWith(code)
    ? scriptFunction(scriptUrl)
    : undefined
}

const splitPosition = (
  code: string,
):
  | {
      beforePosition: string
      position: SourcePosition | undefined
      hasColumn: boolean
    }
  | undefined => {
  const match = POSITION.exec(code)
  if (!match) {
    return undefined
  }
  const { line, column } = match.groups!
  return {
    beforePosition: code.slice(0, match.index),
    position: makePosition(Number(line), Number(column)),
    hasColumn: column !== undefined,
  }
}

const POSITION = /:(?<line>\d+)(?::(?<column>\d+))?$/u

/** What is between a function's name and its script's URL. */
const NAME_END = ` (`

/**
 * Returns the index of the {@link NAME_END} in `name (url`, or -1 for none.
 *
 * A name and a URL can each contain one, so this looks for the script's own URL,
 * then for the start of any URL.
 */
const nameEndOf = (
  nameAndUrl: string,
  scriptUrl: string | undefined,
): number => {
  if (scriptUrl !== undefined) {
    const urlEnding = [scriptUrl, scriptUrl.slice(0, MAX_URL_LENGTH)]
      .map(url => `${NAME_END}${url}`)
      .find(ending => nameAndUrl.endsWith(ending))
    if (urlEnding !== undefined) {
      return nameAndUrl.length - urlEnding.length
    }
  }
  const urlStart = nameAndUrl.search(URL_AFTER_NAME)
  return urlStart === -1 ? nameAndUrl.lastIndexOf(NAME_END) : urlStart
}

const URL_AFTER_NAME = / \([a-z][a-z\d+.-]*:/iu

/** SpiderMonkey cuts a script's URL to this length in a function's location. */
const MAX_URL_LENGTH = 200

/**
 * Whether text starts as a URL does, because what follows can contain spaces:
 * `https://example.com/a.js line 4 > eval`.
 */
const isUrl = (text: string): boolean => URL_START.test(text)

/** Requires the slashes, because a C++ function's name can start `js::`. */
const URL_START = /^(?:[a-z][a-z\d+.-]*:)+\/\//iu

const scriptFunction = (
  url: string,
  position?: SourcePosition,
): StackFrame => ({
  definition: {
    type: `file`,
    urlOrPath: loadedUrl(url),
    ...(position && { position }),
  },
})

/**
 * The URL a script was loaded from, which is after the URL of each script that
 * loaded it, e.g. `chrome://a.js -> chrome://b.js`.
 */
const loadedUrl = (url: string): string => url.split(LOADED_BY).at(-1)!

const LOADED_BY = ` -> `

export const makePosition = (
  line: unknown,
  column: unknown,
): SourcePosition | undefined =>
  isPosition(line) ? { line, ...(isPosition(column) && { column }) } : undefined

const isPosition = (value: unknown): value is number =>
  isIndex(value, Infinity) && value > 0
