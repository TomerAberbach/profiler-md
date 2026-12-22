import type { SourcePosition } from '../../../location.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import { Script, ScriptNames } from './scripts.ts'
import type { FunctionSource } from './scripts.ts'

/** The frame records of a log, one per function its records refer to. */
export class LogFunctions {
  public readonly frames: StackFrame[] = []

  /** Keyed by the name a code record gives the function. */
  readonly #codeNameToFrame = new Map<string, number>()
  readonly #nameToFrame = new Map<string, number>()

  /** By the function's script and position, as a code record formats them. */
  readonly #locationToFrame = new Map<string, number>()

  readonly #idToScript = new Map<string, Script>()

  /** Built when {@link enclosing} first reads it. */
  #nameToScripts: Map<string, Script[]> | undefined

  /** Returns the frame of the function {@link name} names alone. */
  public named(name: string): number {
    let index = this.#nameToFrame.get(name)
    if (index === undefined) {
      index = this.frames.push({ name }) - 1
      this.#nameToFrame.set(name, index)
    }
    return index
  }

  /**
   * Returns the frame of the function a code record names as
   * `<name> <script>:<line>:<column>`, where the position defines it.
   *
   * {@link locateCode} fills the frame in, because V8 can log a script after
   * the code of its functions.
   */
  public ofCode(codeName: string): number {
    let frame = this.#codeNameToFrame.get(codeName)
    if (frame === undefined) {
      frame = this.frames.push({ name: codeName }) - 1
      this.#codeNameToFrame.set(codeName, frame)
    }
    return frame
  }

  /**
   * Names and locates the functions code records name. Call it once every code
   * and script record is added, and before {@link at}.
   */
  public locateCode(): void {
    const scripts = new ScriptNames(
      Iterator.from(this.#idToScript.values()).map(({ name }) => name),
    )
    for (const [codeName, index] of this.#codeNameToFrame) {
      const match = CODE_POSITION.exec(codeName)
      const nameAndScript = codeName.slice(0, match?.index)
      if (!match || !nameAndScript.includes(` `)) {
        continue
      }
      const { line, column } = match.groups!
      const script = scripts.endOf(nameAndScript)
      this.#locate(index, {
        name: decodeDebugName(nameAndScript.slice(0, -1 - script.length)),
        script,
        position: { line: Number(line), column: Number(column) },
      })
    }
  }

  /**
   * Returns the frame of the function that starts at an offset into a script.
   *
   * The parser logs a function before V8 infers its name, so an arrow function
   * or an accessor takes the name a code record gives the function at its
   * position.
   */
  public at(scriptId: string, start: number, parsedName: string): number {
    const script = this.#idToScript.get(scriptId)
    const name = parsedName === ARROW_FUNCTION ? `` : parsedName
    if (!script?.name) {
      return this.named(name)
    }
    const position = script.positionAt(start)
    const location = locationKey(script.name, position)
    const frame =
      this.#nameToFrame.get(`${name} ${location}`) ??
      this.#locationToFrame.get(location)
    if (frame !== undefined) {
      return frame
    }
    const index = this.frames.length
    this.#locate(index, { name, script: script.name, position })
    return index
  }

  /** Adds a function a record states the extent of. */
  public addSource(source: FunctionSource): void {
    this.#scriptOf(source.scriptId).functions.add(source)
  }

  /**
   * Returns the innermost function whose source contains an offset into the
   * script named {@link scriptName}, or `undefined` where no record states one
   * or several scripts share the name.
   */
  public enclosing(
    scriptName: string,
    offset: number,
  ): FunctionSource | undefined {
    if (!this.#nameToScripts) {
      this.#nameToScripts = Map.groupBy(
        this.#idToScript.values(),
        ({ name }) => name,
      )
    }
    const scripts = this.#nameToScripts.get(scriptName)
    return scripts?.length === 1
      ? scripts[0]!.functions.enclosing(offset)
      : undefined
  }

  public addScriptDetails(
    id: string,
    name: string,
    lineOffset: number,
    columnOffset: number,
  ): void {
    const script = this.#scriptOf(id)
    script.name = name
    script.lineOffset = lineOffset
    script.columnOffset = columnOffset
  }

  /** Expects {@link source} still escaped. */
  public addScriptSource(id: string, name: string, source: string): void {
    const script = this.#scriptOf(id)
    script.name = name
    script.readSource(source)
  }

  #scriptOf(id: string): Script {
    let script = this.#idToScript.get(id)
    if (!script) {
      script = new Script()
      this.#idToScript.set(id, script)
    }
    return script
  }

  #locate(index: number, { name, script, position }: LocatedFunction): void {
    if (script === ``) {
      this.frames[index] = { name }
      return
    }
    this.frames[index] = {
      name,
      definition: {
        type: `file`,
        urlOrPath: script,
        ...(position && { position }),
      },
    }
    const location = locationKey(script, position)
    this.#nameToFrame.set(`${name} ${location}`, index)
    if (position && !this.#locationToFrame.has(location)) {
      this.#locationToFrame.set(location, index)
    }
  }
}

type LocatedFunction = {
  name: string
  script: string
  position: SourcePosition | undefined
}

const locationKey = (
  script: string,
  position: SourcePosition | undefined,
): string =>
  position ? `${script}:${position.line}:${position.column}` : script

const CODE_POSITION = /:(?<line>\d+):(?<column>\d+)$/u

/**
 * V8 converts a debug name to UTF-8 and escapes each byte, unlike a script's
 * name, whose characters it escapes.
 *
 * A C library can call a byte outside ASCII printable, as macOS's does. V8 then
 * writes the byte as it is, and decoding the log has already decoded the name.
 */
export const decodeDebugName = (name: string): string => {
  if (!UTF_8_BYTES.test(name)) {
    return name
  }
  try {
    return UTF_8.decode(Uint8Array.from(name, char => char.codePointAt(0)!))
  } catch {
    return name
  }
}

const UTF_8 = new TextDecoder(`utf-8`, { fatal: true })

/** Matches a string of bytes that includes one outside ASCII. */
const UTF_8_BYTES = /^(?=.*[\u{80}-\u{FF}])[\0-\u{FF}]*$/su

/** The name V8's parser logs for every arrow function. */
const ARROW_FUNCTION = `arrow function`
