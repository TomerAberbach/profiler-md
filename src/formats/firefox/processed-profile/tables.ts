import {
  isArray,
  isNumber,
  isRecord,
  isUnknown,
  object,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import type { RecordTally } from '../../spec.ts'
import {
  internFrames,
  prefixReader,
  ROOT_PARENT,
  ThreadTables,
  UNREADABLE,
} from '../thread-tables.ts'
import { FrameReader } from './frame-reader.ts'

/** Each stack is a frame under another stack of the same table. */
const isStackTable = object({
  frame: isArray,

  /** Each stack's parent, or `null` for a root. */
  prefix: isUnknown,

  /**
   * Replaces {@link prefix} since version 66: how many rows before each stack
   * its parent is, or 0 for a root.
   */
  prefixOffset: isUnknown,
})

type StackTable = Decoded<typeof isStackTable>

/** Reads the tables of each thread, which threads can share. */
export class ThreadTablesReader {
  /** The frames the stacks of every thread read reference. */
  public readonly frames: StackFrame[] = []

  readonly #profile: Readonly<Record<string, unknown>>
  readonly #recordTally: RecordTally
  readonly #stackTableToTables = new Map<StackTable, ThreadTables | undefined>()

  public constructor(
    profile: Readonly<Record<string, unknown>>,
    recordTally: RecordTally,
  ) {
    this.#profile = profile
    this.#recordTally = recordTally
  }

  /**
   * Returns `undefined` where the thread's tables lack a required column.
   *
   * The specification moved one table at a time from the thread to the profile,
   * so each is read from the thread where it has one.
   */
  public read(
    thread: Readonly<Record<string, unknown>>,
  ): ThreadTables | undefined {
    const shared = isRecord(this.#profile.shared) ? this.#profile.shared : {}
    const table = (key: string) => thread[key] ?? shared[key]

    const stackTable = table(`stackTable`)
    if (!isStackTable(stackTable)) {
      return undefined
    }
    if (this.#stackTableToTables.has(stackTable)) {
      return this.#stackTableToTables.get(stackTable)
    }

    const parentOf = parentReader(stackTable)
    const frameReader = FrameReader.create(
      {
        frameTable: table(`frameTable`),
        funcTable: table(`funcTable`),
        resourceTable: table(`resourceTable`),
        strings: table(`stringArray`),
        sources: table(`sources`),
        sourceLocations: table(`sourceLocationTable`),
        libs: thread.libs ?? this.#profile.libs,
      },
      this.#recordTally,
    )
    const tables =
      parentOf && frameReader
        ? new ThreadTables(
            parentOf,
            // Threads can share a frame table while each has its own stack
            // table, so this reads only the frames the stacks reference.
            internFrames(
              stackTable.frame,
              frame => frameReader.read(frame),
              this.frames,
            ),
          )
        : undefined
    this.#stackTableToTables.set(stackTable, tables)
    return tables
  }
}

/** Returns `undefined` for a table with neither column. */
const parentReader = ({
  prefix,
  prefixOffset,
}: StackTable): ((stack: number) => number) | undefined => {
  if (isArray(prefixOffset)) {
    return stack => {
      const offset = prefixOffset[stack]
      return offset === 0
        ? ROOT_PARENT
        : isNumber(offset)
          ? stack - offset
          : UNREADABLE
    }
  }
  return isArray(prefix) ? prefixReader(prefix) : undefined
}
