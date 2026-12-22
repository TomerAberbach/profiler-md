import {
  isNumber,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type {
  TraceAttribute,
  TraceInstant,
} from '../../modalities/trace/type.ts'

/**
 * V8's trace events omit the URL and position of a frame without a source, and
 * so does a profile built from them.
 *
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/profile-generator.cc#695
 * @see https://chromium.googlesource.com/v8/v8/+/refs/heads/main/src/profiler/profile-generator.cc#937
 */
export const isV8CallFrame = object({
  /** The name of the function, or an empty string for anonymous functions. */
  functionName: isString,

  scriptId: isUnknown,

  url: optional(isString),

  /**
   * The 0-based line number of the code corresponding to this frame, or `-1`
   * if unknown.
   */
  lineNumber: optional(isNumber),

  /**
   * The 0-based column number of the code corresponding to this frame, or `-1`
   * if unknown.
   */
  columnNumber: optional(isNumber),
})

export type V8CallFrame = Decoded<typeof isV8CallFrame>

/**
 * The callFrame's position is the definition position, because V8 documents
 * `lineNumber` as the line the function originates at. A position without a
 * URL is dropped along with the missing source.
 */
export const callFrameToStackFrame = (callFrame: V8CallFrame): StackFrame => {
  const { functionName, url, lineNumber, columnNumber } = callFrame
  if (!url) {
    return { name: functionName }
  }
  const line = toOneBased(lineNumber)
  const position =
    line === undefined ? undefined : { line, column: toOneBased(columnNumber) }
  return {
    name: functionName,
    definition: { type: `file`, urlOrPath: url, ...(position && { position }) },
  }
}

const toOneBased = (position: number | null | undefined): number | undefined =>
  isNumber(position) && position >= 0 ? position + 1 : undefined

/**
 * The label of each of V8's states that states an activity of the engine, keyed
 * by the state's tag as V8 writes it. They are the labels V8's CPU profiler
 * uses, so every V8 format names and categorizes an activity alike.
 *
 * The stages of V8's compilation pipeline share a label, the granularity every
 * other runtime reports compilation at. A thread blocked in `Atomics.wait` is
 * running nothing.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/include/v8-unwinder.h#L40-L52
 */
export const V8_ACTIVITY_LABELS: ReadonlyMap<string, string> = new Map([
  [`(GC)`, `(garbage collector)`],
  [`(PARSER)`, `(compiler)`],
  [`(BYTECODE_COMPILER)`, `(compiler)`],
  [`(COMPILER)`, `(compiler)`],
  [`(ATOMICS_WAIT)`, `(idle)`],
  [`(IDLE)`, `(idle)`],
])

/**
 * A change that made optimized code unusable, named by its kind, such as
 * `deopt-eager`.
 */
export const v8Deoptimization = ({
  kind,
  reason,
  tier,
  time,
}: {
  kind: string
  reason: string

  /** The compiler whose code was deoptimized, where the input states it. */
  tier?: string
  time?: number
}): TraceInstant => ({
  type: `instant`,
  name: kind,
  category: `compilation`,
  time,
  attributes: attributesOf({
    reason: reason === UNKNOWN_DEOPTIMIZATION_REASON ? `` : reason,
    tier,
  }),
})

/** @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/deoptimizer/deoptimize-reason.h */
const UNKNOWN_DEOPTIMIZATION_REASON = `(unknown)`

/** Leaves out a key whose value is empty. */
export const attributesOf = (
  values: Readonly<Record<string, string | undefined>>,
): TraceAttribute[] =>
  Object.entries(values)
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([key, value]) => ({ key, value }))

/**
 * Whether sums of amounts as large as {@link amount} stay finite. An infinite
 * amount has no format.
 */
export const isSummable = (amount: number): boolean =>
  Math.abs(amount) <= Number.MAX_SAFE_INTEGER
