import { ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { isNumber } from '../../helpers/decode.ts'
import type {
  CallGraph,
  CallGraphFunction,
} from '../../modalities/call-graph/index.ts'
import { metricWithPhrases } from '../../modalities/metric.ts'
import {
  CALLS,
  parseMetric,
  SAMPLES,
  SECONDS_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import {
  isMarshalArray,
  MarshalCode,
  MarshalDict,
  MarshalReader,
} from './marshal.ts'
import type { MarshalDictEntry, MarshalValue } from './marshal.ts'

/**
 * Parses the dictionary `pstats.Stats` loads, which maps each function to its
 * call counts, its self and total seconds, and its callers.
 *
 * The profilers that write it disagree on what its values measure, and it names
 * none of them, so {@link writerOf} recognizes each by what only it writes.
 *
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Lib/pstats.py
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Lib/profiling/tracing/__init__.py
 */
export const parsePstats = (
  input: Uint8Array,
  recordTally: RecordTally,
): CallGraph[] => {
  const stats = readStats(input, recordTally)
  const writer = writerOf(stats)
  const { callsOf, ...measures } = measuresOf(writer)
  const { frames, functions, indices } =
    writer === `tachyon`
      ? functionsOfLines(stats.functions)
      : functionsOf(stats.functions, measures.arcCosts)

  for (const [index, callee] of stats.functions.entries()) {
    for (const [callerKey, value] of callee.callers) {
      const caller = stats.indexOf(callerKey)
      if (caller === undefined) {
        recordTally.skipped(`caller`, `missing from the functions`)
        continue
      }
      const calls = callsOf(value, callee)
      if (!calls) {
        recordTally.skipped(`caller`, `with malformed stats`)
        continue
      }
      functions[indices[caller]!]!.arcs.push({
        callee: indices[index]!,
        ...calls,
      })
    }
  }

  return [
    {
      type: `call-graph`,
      ...(writer && { originHint: writer }),
      ...measures,
      frames,
      functions,
    },
  ]
}

type Stats = {
  functions: PstatsFunction[]

  /** Whether the dictionary contains {@link isSampledMarker}'s key. */
  isSampled: boolean

  /** Returns the index in {@link functions} of the function with a key. */
  indexOf: (key: MarshalValue) => number | undefined
}

type PstatsFunction = {
  key: FunctionKey

  /** The calls nested in no other call of the function. Yappi writes every call. */
  primitiveCallCount: number

  /** Every call. Yappi writes the calls nested in no other. */
  callCount: number
  selfSeconds: number
  totalSeconds: number
  callers: readonly MarshalDictEntry[]
}

const readStats = (input: Uint8Array, recordTally: RecordTally): Stats => {
  const keys = new FunctionKeys()
  const functions: PstatsFunction[] = []
  const readCallers = new Set<MarshalDict>()
  let isSampled = false
  for (const [key, value] of readEntries(input, recordTally)) {
    if (isSampledMarker(key)) {
      isSampled = true
      continue
    }
    if (!isFunctionKey(key)) {
      recordTally.skipped(`function`, `with a malformed key`)
      continue
    }
    if (!isFunctionStats(value)) {
      recordTally.skipped(`function`, `with malformed stats`)
      continue
    }
    const [primitiveCallCount, callCount, selfSeconds, totalSeconds, callers] =
      value
    // A few bytes can reference one dictionary from every function, so reading
    // it for each would take memory quadratic in the input's size.
    const isShared = readCallers.has(callers)
    if (isShared) {
      recordTally.skipped(
        `caller`,
        `in a dictionary another function references`,
        callers.entries.length,
      )
    }
    readCallers.add(callers)
    functions.push({
      key: keys.add(key, functions.length),
      primitiveCallCount,
      callCount,
      selfSeconds,
      totalSeconds,
      callers: isShared ? [] : callers.entries,
    })
  }
  return { functions, isSampled, indexOf: key => keys.indexOf(key) }
}

function* readEntries(
  input: Uint8Array,
  recordTally: RecordTally,
): Iterable<MarshalDictEntry> {
  const reader = new MarshalReader(input)
  try {
    if (!reader.openDict()) {
      throw new FormatParseError(`expected a marshaled dictionary`)
    }
    let entry
    while ((entry = reader.readDictEntry())) {
      yield entry
    }
  } catch (error: unknown) {
    if (!(error instanceof ByteCursorEndError)) {
      throw error
    }
    recordTally.endsBefore(`the end of its dictionary`)
  }
}

type FunctionKey = {
  /** Empty for a function with no file. */
  file: string

  /** 0 for a function with no line. */
  line: number
  name: string

  /** Equal only for functions that share a file and a name. */
  nameId: string
}

/** Looks up functions by their keys, which every caller's key repeats. */
class FunctionKeys {
  readonly #bytesToString = new Map<Uint8Array, string>()
  readonly #stringToId = new Map<string, number>()
  readonly #idToIndex = new Map<string, number>()

  /**
   * A file states a repeated key as a reference to its first occurrence, so most
   * lookups find the same value here.
   */
  readonly #valueToIndex = new Map<MarshalValue, number | undefined>()

  public add(value: FunctionKeyValue, index: number): FunctionKey {
    const key = this.#keyOf(value)
    this.#valueToIndex.set(value, index)
    this.#idToIndex.set(idOf(key), index)
    return key
  }

  public indexOf(value: MarshalValue): number | undefined {
    if (this.#valueToIndex.has(value)) {
      return this.#valueToIndex.get(value)
    }
    const index = isFunctionKey(value)
      ? this.#idToIndex.get(idOf(this.#keyOf(value)))
      : undefined
    this.#valueToIndex.set(value, index)
    return index
  }

  #keyOf([fileText, line, nameText]: FunctionKeyValue): FunctionKey {
    const file = this.#stringOf(fileText)
    const name =
      nameText instanceof MarshalCode
        ? `<code object ${this.#stringOf(nameText.name)}>`
        : this.#stringOf(nameText)
    return {
      file,
      line,
      name,
      nameId: `${this.#idOfString(file)}:${this.#idOfString(name)}`,
    }
  }

  #stringOf(value: MarshalValue): string {
    if (!(value instanceof Uint8Array)) {
      return typeof value === `string` ? value : ``
    }
    // A few bytes can reference one string from every key, so decoding it for
    // each would take memory quadratic in the input's size.
    let string = this.#bytesToString.get(value)
    if (string === undefined) {
      string = textDecoder.decode(value)
      this.#bytesToString.set(value, string)
    }
    return string
  }

  #idOfString(string: string): number {
    let id = this.#stringToId.get(string)
    if (id === undefined) {
      id = this.#stringToId.size
      this.#stringToId.set(string, id)
    }
    return id
  }
}

const idOf = ({ nameId, line }: FunctionKey): string => `${nameId}:${line}`

/** A string, which Python 2 writes as bytes. */
type Text = string | Uint8Array

const isText = (value: unknown): value is Text =>
  typeof value === `string` || value instanceof Uint8Array

const textDecoder = new TextDecoder()

type FunctionKeyValue = readonly [
  file: Text,
  line: number,
  name: Text | MarshalCode,
]

/**
 * The name is a code object in the key `profile` writes for the call that runs a
 * script, which it names with the code it passes to `exec`.
 */
export const isFunctionKey = (value: unknown): value is FunctionKeyValue =>
  isMarshalArray(value) &&
  value.length === 3 &&
  isText(value[0]) &&
  isNumber(value[1]) &&
  (isText(value[2]) || value[2] instanceof MarshalCode)

type FunctionStatsValue = readonly [
  primitiveCallCount: number,
  callCount: number,
  selfSeconds: number,
  totalSeconds: number,
  callers: MarshalDict,
]

export const isFunctionStats = (value: unknown): value is FunctionStatsValue =>
  isMarshalArray(value) &&
  value.length === 5 &&
  isNumber(value[0]) &&
  isNumber(value[1]) &&
  isNumber(value[2]) &&
  isNumber(value[3]) &&
  value[4] instanceof MarshalDict

/** Whether a key is the one tachyon adds to mark that samples set the values. */
export const isSampledMarker = (value: MarshalValue): boolean =>
  isMarshalArray(value) && value.length === 1 && value[0] === `__sampled__`

/** The ID of each origin whose files {@link writerOf} recognizes. */
type Writer = `cprofile` | `profile` | `pyinstrument` | `tachyon` | `yappi`

/** Returns `undefined` for a file with no evidence of its writer. */
const writerOf = ({ functions, isSampled }: Stats): Writer | undefined => {
  if (isSampled) {
    return `tachyon`
  }
  // Pyinstrument samples the program, so it has no calls to count.
  if (functions.some(({ callCount }) => callCount < 0)) {
    return `pyinstrument`
  }
  const firstCaller = functions.find(({ callers }) => callers.length > 0)
    ?.callers[0]
  if (firstCaller && isNumber(firstCaller[1])) {
    // Tachyon writes the marker of samples last, so a file cut short lacks it.
    // `profile` names a method without its class and writes no `~`.
    return functions.some(
      ({ key }) => key.file === NO_FILE || METHOD_NAME.test(key.name),
    )
      ? `tachyon`
      : `profile`
  }
  // Yappi locates a C function by its module.
  if (functions.some(({ key }) => key.file === NO_FILE)) {
    return `cprofile`
  }
  return functions.some(isYappiFunction) ? `yappi` : undefined
}

/**
 * Whether only yappi writes a function like this in a file with no `~`: a C
 * function located by its module, a method named with its class
 * (`Parser.parse`), or a function whose call counts are in the opposite order.
 *
 * @see https://github.com/sumerc/yappi/blob/v1.7.6/yappi/yappi.py
 */
const isYappiFunction = ({
  key: { file, line, name },
  primitiveCallCount,
  callCount,
}: PstatsFunction): boolean =>
  (line === 0 ? file !== `` : METHOD_NAME.test(name)) ||
  primitiveCallCount > callCount

const METHOD_NAME = /^\w+\.[\w<>]+$/u

type Measures = Pick<CallGraph, `metrics` | `callCountMetric` | `arcCosts`> & {
  /**
   * Reads the value a file has for one of a function's callers. Returns
   * `undefined` for a malformed one.
   */
  callsOf: (value: MarshalValue, callee: PstatsFunction) => Calls | undefined
}

type Calls = Pick<
  CallGraphFunction[`arcs`][number],
  `callCount` | `totalValues`
>

const measuresOf = (writer: Writer | undefined): Measures => {
  switch (writer) {
    case `pyinstrument`:
      return {
        metrics: SAMPLED_TIME,
        callCountMetric: null,
        // Pyinstrument adds the time of every recursive call to its function's
        // total and to its caller's.
        arcCosts: `all-calls`,
        callsOf: costedCallsOf,
      }
    case `tachyon`:
      return {
        metrics: SAMPLED_TIME,
        callCountMetric: SAMPLES,
        // Tachyon counts a sample once for each of the recursive calls on its
        // call stack.
        arcCosts: `all-calls`,
        callsOf: sampledCallsOf,
      }
    case `profile`:
      return {
        metrics: EXECUTION_TIME,
        callCountMetric: CALLS,
        arcCosts: `unrecorded`,
        callsOf: countedCallsOf,
      }
    case `cprofile`:
    case `yappi`:
    case undefined:
      return {
        metrics: EXECUTION_TIME,
        callCountMetric: CALLS,
        arcCosts: `outermost-calls`,
        callsOf: costedCallsOf,
      }
  }
}

/**
 * A file states no clock. The default is wall-clock time in cProfile and CPU
 * time in `profile` and yappi, and a program can select another in each.
 */
const EXECUTION_TIME = [
  metricWithPhrases(SECONDS_METRIC, { titleNoun: `execution time` }),
]

const SAMPLED_TIME = [parseMetric({ name: `seconds`, unit: `seconds` })]

/**
 * Reads a caller's call count, its count of calls nested in no other of its
 * calls, and the self and total seconds of its calls.
 */
const costedCallsOf = (value: MarshalValue): Calls | undefined => {
  if (!isMarshalArray(value) || value.length !== 4) {
    return undefined
  }
  const [callCount, _primitiveCallCount, _selfSeconds, totalSeconds] = value
  return isNumber(callCount) && isNumber(totalSeconds)
    ? { callCount, totalValues: [totalSeconds] }
    : undefined
}

const countedCallsOf = (value: MarshalValue): Calls | undefined =>
  isNumber(value) ? { callCount: value, totalValues: [] } : undefined

/**
 * Reads the number of samples in which a caller was calling the function. Each
 * sample stands for the sampling interval, which the function's own samples and
 * seconds state.
 */
const sampledCallsOf = (
  value: MarshalValue,
  { callCount: sampleCount, totalSeconds }: PstatsFunction,
): Calls | undefined =>
  isNumber(value)
    ? {
        callCount: value,
        totalValues: [
          sampleCount === 0 ? 0 : (value * totalSeconds) / sampleCount,
        ],
      }
    : undefined

type CallGraphFunctions = Pick<CallGraph, `frames` | `functions`> & {
  /** Per function of the file, its index in {@link functions}. */
  indices: number[]
}

const functionsOf = (
  functions: readonly PstatsFunction[],
  arcCosts: CallGraph[`arcCosts`],
): CallGraphFunctions => ({
  frames: functions.map(({ key }) => stackFrameOf(key)),
  functions: functions.map(
    ({ primitiveCallCount, callCount, selfSeconds, totalSeconds }) => ({
      selfValues: [selfSeconds],
      ...(arcCosts !== `all-calls` && { totalValues: [totalSeconds] }),
      // Yappi writes the two counts in the opposite order.
      callCount: Math.max(primitiveCallCount, callCount),
      lineToValues: new Map(),
      arcs: [],
    }),
  ),
  indices: functions.map((_, index) => index),
})

/**
 * Combines the lines of each function, for a file whose keys contain the line a
 * function was executing when sampled in place of the line that defines it.
 *
 * Tachyon counts a sample once for each line on its call stack, so a function's
 * total sums its lines' totals. The sum counts a sample again where the function
 * called itself from another of its lines. No function's total exceeds the
 * program's.
 *
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Lib/profiling/sampling/pstats_collector.py
 */
const functionsOfLines = (
  lines: readonly PstatsFunction[],
): CallGraphFunctions => {
  const frames: StackFrame[] = []
  const functions: (CallGraphFunction & { totalValues: number[] })[] = []
  const nameIdToIndex = new Map<string, number>()
  let programSeconds = 0
  const indices = lines.map(({ key, selfSeconds, totalSeconds }) => {
    let index = nameIdToIndex.get(key.nameId)
    if (index === undefined) {
      index = functions.length
      nameIdToIndex.set(key.nameId, index)
      frames.push(stackFrameOf({ ...key, line: 0 }))
      functions.push({
        selfValues: [0],
        totalValues: [0],
        lineToValues: new Map(),
        arcs: [],
      })
    }
    const { selfValues, totalValues, lineToValues } = functions[index]!
    selfValues[0]! += selfSeconds
    totalValues[0]! += totalSeconds
    programSeconds += selfSeconds
    // Tachyon writes a line of -1 where it could not resolve one, and 0 for a
    // frame that is not a function's.
    if (key.line > 0 && selfSeconds !== 0) {
      lineToValues.set(key.line, [selfSeconds])
    }
    return index
  })
  for (const { totalValues } of functions) {
    totalValues[0] = Math.min(totalValues[0]!, programSeconds)
  }
  return { frames, functions, indices }
}

const stackFrameOf = ({ file, line, name }: FunctionKey): StackFrame => ({
  name,
  ...(file !== `` &&
    file !== NO_FILE && {
      definition: {
        type: `file`,
        urlOrPath: file,
        ...(line > 0 && { position: { line } }),
      },
    }),
})

/** The file cProfile and tachyon write for a function with none. */
const NO_FILE = `~`
