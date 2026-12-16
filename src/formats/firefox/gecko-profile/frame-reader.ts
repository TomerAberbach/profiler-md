import { isString } from '../../../helpers/decode.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import type { RecordTally } from '../../spec.ts'
import { isIndex } from '../thread-tables.ts'
import { makePosition } from './location.ts'
import type { LocationParser } from './location.ts'
import { readColumn } from './table.ts'
import type { GeckoTable } from './table.ts'

export class FrameReader {
  readonly #locations: readonly unknown[]
  readonly #lines: readonly unknown[]
  readonly #columns: readonly unknown[]
  readonly #strings: readonly unknown[]
  readonly #locationParser: LocationParser
  readonly #recordTally: RecordTally

  /** What each string parsed so far locates. Many frames can share a string. */
  readonly #stringToFunction = new Map<number, StackFrame>()

  private constructor(
    locations: readonly unknown[],
    frameTable: GeckoTable,
    strings: readonly unknown[],
    locationParser: LocationParser,
    recordTally: RecordTally,
  ) {
    this.#locations = locations
    this.#lines = readColumn(frameTable, `line`) ?? []
    this.#columns = readColumn(frameTable, `column`) ?? []
    this.#strings = strings
    this.#locationParser = locationParser
    this.#recordTally = recordTally
  }

  /** Returns `undefined` where the frame table has no locations. */
  public static create(
    {
      frameTable,
      stringTable,
    }: { frameTable: GeckoTable; stringTable: readonly unknown[] },
    locationParser: LocationParser,
    recordTally: RecordTally,
  ): FrameReader | undefined {
    const locations = readColumn(frameTable, `location`)
    return (
      locations &&
      new FrameReader(
        locations,
        frameTable,
        stringTable,
        locationParser,
        recordTally,
      )
    )
  }

  /** Returns `undefined` where the frame table has no such frame. */
  public read(frame: unknown): StackFrame | undefined {
    if (!isIndex(frame, this.#locations.length)) {
      return undefined
    }
    const executing = makePosition(this.#lines[frame], this.#columns[frame])
    const stackFrame = this.#readFunction(this.#locations[frame])
    if (!stackFrame) {
      this.#recordTally.skipped(`frame`, `referencing a missing location`)
      return {}
    }
    return executing ? { ...stackFrame, executing } : stackFrame
  }

  #readFunction(location: unknown): StackFrame | undefined {
    if (!isIndex(location, this.#strings.length)) {
      return undefined
    }
    const text = this.#strings[location]
    if (!isString(text)) {
      return undefined
    }
    let stackFrame = this.#stringToFunction.get(location)
    if (!stackFrame) {
      stackFrame = this.#locationParser.parse(text)
      this.#stringToFunction.set(location, stackFrame)
    }
    return stackFrame
  }
}
