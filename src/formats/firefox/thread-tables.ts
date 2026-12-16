import { isNumber } from '../../helpers/decode.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'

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

/**
 * Adds each distinct frame of a stack table's `frame` column to {@link frames}.
 *
 * Returns the index in {@link frames} of each stack's frame, or
 * {@link UNREADABLE} where {@link read} returns `undefined`.
 */
export const internFrames = (
  frameColumn: readonly unknown[],
  read: (frame: unknown) => StackFrame | undefined,
  frames: StackFrame[],
): Int32Array => {
  const stackFrames = new Int32Array(frameColumn.length)
  const frameToIndex = new Map<unknown, number>()
  for (let stack = 0; stack < frameColumn.length; stack++) {
    const frame = frameColumn[stack]
    let index = frameToIndex.get(frame)
    if (index === undefined) {
      const stackFrame = read(frame)
      index = stackFrame ? frames.push(stackFrame) - 1 : UNREADABLE
      frameToIndex.set(frame, index)
    }
    stackFrames[stack] = index
  }
  return stackFrames
}

/** Reads each stack's parent from a `prefix` column, `null` or -1 for a root. */
export const prefixReader =
  (prefixes: readonly unknown[]): ((stack: number) => number) =>
  stack => {
    const prefix = prefixes[stack]
    return prefix === null || prefix === -1
      ? ROOT_PARENT
      : isNumber(prefix)
        ? prefix
        : UNREADABLE
  }

/** The parent of a stack whose frame is a root frame. */
export const ROOT_PARENT = -1

/** Marks a frame or a parent that the table references but lacks. */
export const UNREADABLE = -2

/** Whether a value is the index of a row of a table of {@link length} rows. */
export const isIndex = (value: unknown, length: number): value is number =>
  isNumber(value) && Number.isSafeInteger(value) && value >= 0 && value < length
