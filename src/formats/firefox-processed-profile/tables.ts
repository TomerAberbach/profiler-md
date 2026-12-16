import {
  isArray,
  isNumber,
  isRecord,
  isUnknown,
  object,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { RecordTally } from '../spec.ts'
import { isIndex } from './columns.ts'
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
            this.#readStackFrames(stackTable, frameReader),
          )
        : undefined
    this.#stackTableToTables.set(stackTable, tables)
    return tables
  }

  /**
   * Returns the index in {@link frames} of each stack's frame, or
   * {@link UNREADABLE}.
   *
   * Threads can share a frame table while each has its own stack table, so
   * reading only the frames a stack references bounds the frames by the stacks.
   */
  #readStackFrames(
    { frame }: StackTable,
    frameReader: FrameReader,
  ): Int32Array {
    const stackFrames = new Int32Array(frame.length)
    const frameToIndex = new Map<unknown, number>()
    for (let stack = 0; stack < frame.length; stack++) {
      let index = frameToIndex.get(frame[stack])
      if (index === undefined) {
        const stackFrame = frameReader.read(frame[stack])
        index = stackFrame ? this.frames.push(stackFrame) - 1 : UNREADABLE
        frameToIndex.set(frame[stack], index)
      }
      stackFrames[stack] = index
    }
    return stackFrames
  }
}

/** The call stacks of a stack table. */
export class ThreadTables {
  /** Each stack's parent, {@link ROOT_PARENT}, or {@link UNREADABLE}. */
  readonly #parents: Int32Array

  /** The index of each stack's frame in the reader's frames. */
  readonly #stackFrames: Int32Array

  public constructor(
    parentOf: (stack: number) => number,
    stackFrames: Int32Array,
  ) {
    this.#stackFrames = stackFrames

    this.#parents = new Int32Array(stackFrames.length)
    for (let stack = 0; stack < stackFrames.length; stack++) {
      const parent = parentOf(stack)
      // The specification orders a parent before its children.
      const isReadable =
        stackFrames[stack] !== UNREADABLE &&
        (parent === ROOT_PARENT ||
          (isIndex(parent, stack) && this.#parents[parent] !== UNREADABLE))
      this.#parents[stack] = isReadable ? parent : UNREADABLE
    }
  }

  public get callStackCount(): number {
    return this.#parents.length
  }

  public hasCallStack(callStack: number): boolean {
    return (
      isIndex(callStack, this.#parents.length) &&
      this.#parents[callStack] !== UNREADABLE
    )
  }

  /** The call stack's frames in callee-to-caller order. */
  public frameIndices(callStack: number): number[] {
    const frameIndices: number[] = []
    for (
      let stack = callStack;
      stack !== ROOT_PARENT;
      stack = this.#parents[stack]!
    ) {
      frameIndices.push(this.#stackFrames[stack]!)
    }
    return frameIndices
  }
}

const ROOT_PARENT = -1

const UNREADABLE = -2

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
  if (isArray(prefix)) {
    return stack => {
      const parent = prefix[stack]
      return parent === null || parent === -1
        ? ROOT_PARENT
        : isNumber(parent)
          ? parent
          : UNREADABLE
    }
  }
  return undefined
}
