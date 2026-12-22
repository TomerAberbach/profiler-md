import { lastIndexWhere } from '../../../helpers/array.ts'
import type { SourcePosition } from '../../../location.ts'

/** A script of a log, with what its records state about its text. */
export class Script {
  public name = ``
  public readonly functions = new FunctionSources()
  public lineOffset = 0
  public columnOffset = 0

  /** Absent where the log leaves out the source. */
  #lineStarts: readonly number[] | undefined

  /** Expects {@link source} still escaped. */
  public readSource(source: string): void {
    this.#lineStarts = escapedLineStarts(source)
  }

  public positionAt(offset: number): SourcePosition | undefined {
    if (!this.#lineStarts || offset < 0) {
      return undefined
    }
    const line = lastIndexWhere(this.#lineStarts, start => start <= offset)
    return {
      line: line + this.lineOffset + 1,
      column:
        offset -
        this.#lineStarts[line]! +
        (line === 0 ? this.columnOffset : 0) +
        1,
    }
  }
}

/** A function as V8's parser refers to it: a range of a script. */
export type FunctionSource = {
  scriptId: string
  start: number
  end: number
  name: string
}

/**
 * The functions of a script whose sources a log states, each of which is nested
 * in another or apart from it.
 */
class FunctionSources {
  readonly #startToSource = new Map<number, FunctionSource>()

  /** In order of their starts, built when {@link enclosing} first reads it. */
  #sorted: { source: FunctionSource; parent: number }[] | undefined

  public add(source: FunctionSource): void {
    this.#startToSource.set(source.start, source)
  }

  public enclosing(offset: number): FunctionSource | undefined {
    this.#sorted ??= this.#sort()
    const sorted = this.#sorted
    let index = lastIndexWhere(sorted, ({ source }) => source.start <= offset)
    while (index !== -1 && sorted[index]!.source.end <= offset) {
      index = sorted[index]!.parent
    }
    return sorted[index]?.source
  }

  #sort(): { source: FunctionSource; parent: number }[] {
    const sources = [...this.#startToSource.values()].sort(
      (first, second) => first.start - second.start,
    )
    const open: number[] = []
    return sources.map((source, index) => {
      while (open.length > 0 && sources[open.at(-1)!]!.end <= source.start) {
        open.pop()
      }
      const parent = open.at(-1) ?? -1
      open.push(index)
      return { source, parent }
    })
  }
}

/** The names of a log's scripts, by which a function's name ends. */
export class ScriptNames {
  readonly #lastWordToNames = new Map<string, string[]>()

  public constructor(names: Iterable<string>) {
    for (const name of new Set(names)) {
      const lastWord = lastWordOf(name)
      const sharing = this.#lastWordToNames.get(lastWord)
      if (sharing) {
        sharing.push(name)
      } else {
        this.#lastWordToNames.set(lastWord, [name])
      }
    }
  }

  /**
   * Returns the script at the end of a function's name and its script's, which
   * a space separates and each of which can contain spaces.
   */
  public endOf(nameAndScript: string): string {
    const lastWord = lastWordOf(nameAndScript)
    const stated = (this.#lastWordToNames.get(lastWord) ?? []).filter(script =>
      nameAndScript.endsWith(` ${script}`),
    )
    return stated.length > 0
      ? stated.reduce((longest, script) =>
          script.length > longest.length ? script : longest,
        )
      : unstatedScript(nameAndScript)
  }
}

/**
 * Returns the script at the end of a function's name and its script's, where
 * the log states no such script. A URL or an absolute path starts at the last
 * space before one, and any other name at the last space.
 */
const unstatedScript = (nameAndScript: string): string => {
  const lastWord = lastWordOf(nameAndScript)
  let end = lastWord === `` ? 0 : nameAndScript.length
  while (end > 0) {
    const space = nameAndScript.lastIndexOf(` `, end - 1)
    if (space === -1) {
      break
    }
    URL_OR_PATH_START.lastIndex = space + 1
    if (URL_OR_PATH_START.test(nameAndScript)) {
      return nameAndScript.slice(space + 1)
    }
    end = space
  }
  return lastWord
}

const lastWordOf = (text: string): string =>
  text.slice(text.lastIndexOf(` `) + 1)

const URL_OR_PATH_START = /[A-Za-z][\w+.-]*:|[/\\]/uy

/**
 * The offset each line of an escaped source starts at, counted in the source's
 * own characters.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/log-file.cc
 */
const escapedLineStarts = (source: string): number[] => {
  const starts = [0]
  let offset = 0
  let wasCarriageReturn = false
  for (let index = 0; index < source.length; offset++) {
    let code = source.codePointAt(index++)!
    if (code === BACKSLASH) {
      const escape = source.codePointAt(index++)!
      const digitCount = escape === LOWER_X ? 2 : escape === LOWER_U ? 4 : 0
      if (digitCount > 0) {
        code = Number.parseInt(source.slice(index, index + digitCount), 16)
        index += digitCount
      } else {
        code = escape === LOWER_N ? LINE_FEED : escape
      }
    }

    if (code === LINE_FEED && wasCarriageReturn) {
      starts[starts.length - 1] = offset + 1
    } else if (
      code === LINE_FEED ||
      code === CARRIAGE_RETURN ||
      code === LINE_SEPARATOR ||
      code === PARAGRAPH_SEPARATOR
    ) {
      starts.push(offset + 1)
    }
    wasCarriageReturn = code === CARRIAGE_RETURN
  }
  return starts
}

const LINE_FEED = 0x0a
const CARRIAGE_RETURN = 0x0d
const BACKSLASH = 0x5c
const LOWER_N = 0x6e
const LOWER_U = 0x75
const LOWER_X = 0x78
const LINE_SEPARATOR = 0x20_28
const PARAGRAPH_SEPARATOR = 0x20_29
