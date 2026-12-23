import type { UnresolvedSourceReference } from '../../location.ts'
import type {
  CallGraph,
  CallGraphFunction,
} from '../../modalities/call-graph/index.ts'
import { countMetricOf, metricWithPhrases } from '../../modalities/metric.ts'
import type {
  Metric,
  MetricImprovement,
  MetricPhrases,
} from '../../modalities/metric.ts'
import {
  BYTES_METRIC,
  CALLS,
  MILLISECONDS_METRIC,
  NANOSECONDS_METRIC,
  parseMetric,
  SAMPLES,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * One function's summed costs. Value arrays are indexed by the builder's
 * global event indices.
 */
type CallgrindFunction = {
  index: number
  name: string
  file: string
  object: string
  selfValues: number[]

  /** Every call to the function, including those it makes itself. */
  callCount: number
  lineToValues: Map<number, number[]>

  /** Each other file code was inlined from, to its lines' self costs. */
  fileToInlinedLineToValues: Map<string, Map<number, number[]>>
  calleeToCalls: Map<CallgrindFunction, CallgrindCall>
}

/** One arc's summed call count and inclusive cost. */
type CallgrindCall = {
  callCount: number
  totalValues: number[]
}

/**
 * A `calls=` line pending the cost line that contains the call's inclusive
 * cost: the callee's name, resolved from the `cfn=` context the `calls=`
 * required, and the calls' count. A call the parser skips contains why
 * instead, so its cost line is dropped rather than read as a self cost.
 */
type PendingCall = ReadCall | { type: `skipped`; reason: string }

type ReadCall = {
  type: `read`
  calleeName: string
  callCount: number
}

/**
 * Holds at most one {@link PendingCall}. Only {@link take} and {@link skip}
 * remove a call, and {@link replace} skips the call it replaces, so every call
 * whose cost line never arrives is recorded on the {@link RecordTally}.
 */
class PendingCallSlot {
  readonly #recordTally: RecordTally
  #call: PendingCall | undefined

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public replace(call: PendingCall): void {
    this.skip()
    this.#call = call
  }

  public take(): PendingCall | undefined {
    const call = this.#call
    this.#call = undefined
    return call
  }

  /**
   * Skips a `calls=` whose cost line never arrived (a truncated file, a
   * part boundary written without a `part:` header, another `calls=`). The
   * stale `calls=` would otherwise consume the next cost line as an arc to the
   * stale callee. A call already skipped is counted by its own reason.
   */
  public skip(): void {
    if (this.#call) {
      this.#recordTally.skipped(
        `call`,
        this.#call.type === `skipped`
          ? this.#call.reason
          : `without a cost line`,
      )
      this.#call = undefined
    }
  }
}

/**
 * Begins the line Xdebug writes before each profile where
 * `xdebug.profiler_append` adds it to the end of an existing file. The
 * specification has no such line.
 *
 * @see https://github.com/xdebug/xdebug/blob/3.5.3/src/profiler/profiler.c#L174-L176
 */
const XDEBUG_APPENDED_FILE = `==== NEW PROFILING FILE`

export class CallgrindProfileBuilder {
  /** Global event names, in first-seen order across parts. */
  readonly #eventNames: string[] = []
  readonly #eventIndices = new Map<string, number>()

  /** Long event names from `event:` description lines, keyed by abbreviation. */
  readonly #eventLongNames = new Map<string, string>()

  #creator: string | undefined

  /**
   * Per part-local cost-line value position, the global event index it
   * adds to. `undefined` until the part's `events:` line.
   */
  #partEventIndices: number[] | undefined

  /** The subposition columns declared by `positions:`, defaulting to `line`. */
  #subpositionCount = 1
  #lineSubpositionIndex = 0

  /**
   * Per subposition column, the previous cost line's value, the base for the
   * `+n`/`-n`/`*` relative-subposition compression.
   */
  #lastSubpositions: number[] = []

  // The name-compression dictionaries.
  readonly #objectNames = new Map<number, string>()
  readonly #fileNames = new Map<number, string>()
  readonly #functionNames = new Map<number, string>()

  // The current cost position context.
  #object = ``
  #file = ``
  /** The current cost file: `#file`, or an inlining switch via `fi=`/`fe=`. */
  #costFile = ``
  #function: CallgrindFunction | undefined

  // The pending call context (`cob=`/`cfi=`/`cfn=`), consumed by the cost line
  // following a `calls=` line, which contains the call's inclusive cost. A
  // skipped call leaves the context, which a later `calls=` in another function
  // still resolves against: Valgrind writes those specs only when they differ
  // from the last ones written, including across function boundaries.
  #callObject: string | undefined
  #callFile: string | undefined
  #callName: string | undefined
  readonly #pendingCall: PendingCallSlot

  readonly #functions = new Map<string, CallgrindFunction>()

  readonly #recordTally: RecordTally

  public constructor(recordTally: RecordTally) {
    this.#pendingCall = new PendingCallSlot(recordTally)
    this.#recordTally = recordTally
  }

  public addLine(line: string): void {
    if (line.length === 0 || line.startsWith(`#`)) {
      return
    }

    const equals = specKeyEnd(line)
    if (equals !== -1) {
      this.#addSpec(line.slice(0, equals), line.slice(equals + 1))
      return
    }

    const colon = headerKeyEnd(line)
    if (colon !== -1) {
      this.#addHeader(line.slice(0, colon), line.slice(colon + 1).trim())
      return
    }

    if (startsCostLine(line)) {
      this.#addCostLine(line)
      return
    }

    if (line.startsWith(XDEBUG_APPENDED_FILE)) {
      this.#startPart()
      return
    }

    // The line may be a damaged position spec, such as an `fn=` or a `calls=`,
    // so skipping it would attribute the cost lines after it to the wrong
    // function or read a call's inclusive cost as a self cost.
    throw new FormatParseError(
      `unrecognized line, got: ${JSON.stringify(line)}`,
    )
  }

  #addSpec(key: string, rest: string): void {
    switch (key) {
      case `ob`:
        this.#object = resolveName(this.#objectNames, rest)
        break
      case `fl`:
        this.#file = resolveName(this.#fileNames, rest)
        this.#costFile = this.#file
        this.#pendingCall.skip()
        break
      case `fi`:
      case `fe`:
        this.#costFile = resolveName(this.#fileNames, rest)
        break
      case `fn`:
        this.#function = this.#getOrCreateFunction(
          this.#object,
          this.#file,
          resolveName(this.#functionNames, rest),
        )
        // A new function starts back in its own file, ending any `fi=` switch.
        this.#costFile = this.#file
        this.#pendingCall.skip()
        break
      case `cob`:
        this.#callObject = resolveName(this.#objectNames, rest)
        break
      case `cfi`:
      case `cfl`:
        this.#callFile = resolveName(this.#fileNames, rest)
        break
      case `cfn`:
        this.#callName = resolveName(this.#functionNames, rest)
        break
      case `calls`:
        // `calls=count target-subpositions`. The following cost line contains
        // the call's inclusive cost. Aggregation ignores the target position.
        this.#pendingCall.replace(this.#pendingCallOf(rest))
        break
    }
  }

  #pendingCallOf(rest: string): PendingCall {
    const callName = this.#callName
    if (callName === undefined) {
      return { type: `skipped`, reason: `without a preceding cfn= line` }
    }
    const callCount = parseCost(rest.trimStart().split(/\s+/u, 1)[0]!)
    return Number.isNaN(callCount)
      ? { type: `skipped`, reason: `with an invalid call count` }
      : { type: `read`, calleeName: callName, callCount }
  }

  #addHeader(key: string, rest: string): void {
    switch (key) {
      case `events`:
        this.#setPartEvents(rest)
        break

      case `event`:
        this.#addEventLongName(rest)
        break

      case `positions`:
        this.#setPositions(rest)
        break

      case `creator`:
        this.#creator = rest
        break

      case `part`:
        this.#startPart()
        break

      // The header allows arbitrary `key: value` lines, such as `version:`,
      // `cmd:`, `summary:`, and `totals:`.
      default:
        break
    }
  }

  #setPartEvents(rest: string): void {
    const names = rest.split(/\s+/u).filter(name => name.length > 0)
    this.#partEventIndices = names.map(name => this.#eventIndex(name))
  }

  #eventIndex(name: string): number {
    let index = this.#eventIndices.get(name)
    if (index === undefined) {
      index = this.#eventNames.length
      this.#eventIndices.set(name, index)
      this.#eventNames.push(name)
    }
    return index
  }

  /**
   * Records the long name from an `event: <abbrev> [= formula] [: long name]`
   * description line. Derived (formula) events never appear on cost lines, so
   * the parser keeps only the long name, a more readable metric name.
   */
  #addEventLongName(rest: string): void {
    const colon = rest.indexOf(`:`)
    if (colon === -1) {
      return
    }
    const abbreviation = /^\w+/u.exec(rest)?.[0]
    const longName = rest.slice(colon + 1).trim()
    if (abbreviation && longName.length > 0) {
      this.#eventLongNames.set(abbreviation, longName)
    }
  }

  #setPositions(rest: string): void {
    const columns = rest.split(/\s+/u).filter(name => name.length > 0)
    this.#subpositionCount = columns.length
    this.#lineSubpositionIndex = columns.indexOf(`line`)
    this.#lastSubpositions = []
  }

  /**
   * Restarts the position context for a new dump part. The name-compression
   * dictionaries persist across parts of one file.
   */
  #startPart(): void {
    this.#object = ``
    this.#file = ``
    this.#costFile = ``
    this.#function = undefined
    this.#pendingCall.skip()
    this.#clearCallObjectAndFile()
    // A part's specs are self-contained, so the callee name a `calls=` would
    // otherwise resolve against stops at the boundary.
    this.#callName = undefined
    this.#lastSubpositions = []
  }

  #addCostLine(line: string): void {
    const eventIndices = this.#partEventIndices
    if (!eventIndices) {
      throw new FormatParseError(`cost line before events header`)
    }
    const func = this.#function
    if (!func) {
      throw new FormatParseError(`cost line before fn=`)
    }

    // Each subposition and cost ends with a space, so a cost line's last value
    // may be followed by one, which would otherwise split into an empty token.
    const tokens = line.trimEnd().split(/\s+/u)
    const costLine = this.#parseSubpositions(tokens)
    const values = this.#parseValues(tokens, eventIndices)
    const pendingCall = this.#pendingCall.take()
    if (pendingCall?.type === `skipped`) {
      this.#skipCostLine(true, pendingCall.reason)
      return
    }
    const isCall = pendingCall !== undefined
    if (costLine === null) {
      this.#skipCostLine(isCall, `with a subposition before position 0`)
      return
    }
    if (typeof values === `string`) {
      this.#skipCostLine(isCall, values)
      return
    }

    if (pendingCall) {
      this.#addCallCost(func, pendingCall, values)
      return
    }
    this.#addSelfCost(func, costLine, values)
  }

  /** Skips a cost line, ending the call it completes. */
  #skipCostLine(isCall: boolean, reason: string): void {
    if (isCall) {
      this.#recordTally.skipped(`call`, reason)
      this.#clearCallObjectAndFile()
    } else {
      this.#recordTally.skipped(`cost line`, reason)
    }
  }

  /**
   * Resolves the line's leading subposition columns, returning the one the
   * `positions:` header declared as the source line, or `null` when a relative
   * subposition moves a column before position 0.
   */
  #parseSubpositions(tokens: string[]): number | undefined | null {
    if (tokens.length < this.#subpositionCount) {
      throw new FormatParseError(`cost line with missing subpositions`)
    }

    let costLine: number | undefined
    let beforePositionZero = false
    for (let column = 0; column < this.#subpositionCount; column++) {
      const subposition = this.#parseSubposition(tokens[column]!, column)
      if (subposition < 0) {
        beforePositionZero = true
      }
      if (column === this.#lineSubpositionIndex) {
        costLine = subposition
      }
    }
    return beforePositionZero ? null : costLine
  }

  #parseSubposition(token: string, column: number): number {
    let value: number
    if (token === `*`) {
      value = this.#lastSubpositions[column] ?? 0
    } else if (token.startsWith(`+`)) {
      value =
        (this.#lastSubpositions[column] ?? 0) + parseSubposition(token.slice(1))
    } else if (token.startsWith(`-`)) {
      value =
        (this.#lastSubpositions[column] ?? 0) - parseSubposition(token.slice(1))
    } else {
      value = parseSubposition(token)
    }
    this.#lastSubpositions[column] = value
    return value
  }

  /**
   * Reads the line's cost values into the global event indices, returning the
   * reason to skip the line when they don't parse.
   */
  #parseValues(tokens: string[], eventIndices: number[]): number[] | string {
    if (tokens.length > this.#subpositionCount + eventIndices.length) {
      return `with more values than events`
    }
    const values: number[] = []
    for (let i = this.#subpositionCount; i < tokens.length; i++) {
      const value = parseCost(tokens[i]!)
      if (Number.isNaN(value)) {
        return `with an invalid cost`
      }
      // A cost line may omit trailing values, which default to zero.
      values[eventIndices[i - this.#subpositionCount]!] = value
    }
    return values
  }

  #addCallCost(
    caller: CallgrindFunction,
    pendingCall: ReadCall,
    values: number[],
  ): void {
    // A call without `cob=`/`cfi=` targets the current object and the current
    // cost file rather than the function's own file: Valgrind omits `cfi=`
    // when the callee's file matches the last written file context, which an
    // `fi=` inlining switch is part of.
    const callee = this.#getOrCreateFunction(
      this.#callObject ?? this.#object,
      this.#callFile ?? this.#costFile,
      pendingCall.calleeName,
    )
    // Valgrind on ARM64 records a jump within a function as a call from the
    // function to itself, see https://bugs.kde.org/show_bug.cgi?id=529455.
    callee.callCount += pendingCall.callCount
    // Callgrind folds recursion into a function's own costs, so a direct
    // self-call arc's inclusive cost is already counted in them. Keeping it
    // would double count.
    if (callee !== caller) {
      let call = caller.calleeToCalls.get(callee)
      if (!call) {
        call = { callCount: 0, totalValues: [] }
        caller.calleeToCalls.set(callee, call)
      }
      call.callCount += pendingCall.callCount
      addValues(call.totalValues, values)
    }
    this.#clearCallObjectAndFile()
  }

  #getOrCreateFunction(
    object: string,
    file: string,
    name: string,
  ): CallgrindFunction {
    const key = `${object}\0${file}\0${name}`
    let func = this.#functions.get(key)
    if (!func) {
      func = {
        index: this.#functions.size,
        name,
        file,
        object,
        selfValues: [],
        callCount: 0,
        lineToValues: new Map(),
        fileToInlinedLineToValues: new Map(),
        calleeToCalls: new Map(),
      }
      this.#functions.set(key, func)
    }
    return func
  }

  /**
   * Resets the `cob=`/`cfi=` context after a call's cost line, matching what
   * Valgrind writes. Valgrind omits `cfi=` for a call whose callee is in the
   * caller's own file even after a `cfi=` naming another file, so carrying the
   * last one forward would file the callee under the wrong source.
   *
   * The `cfn=` callee name stays, because a position spec holds until it is
   * written again, and a `calls=` with no `cfn=` of its own calls the last
   * callee named.
   */
  #clearCallObjectAndFile(): void {
    this.#callObject = undefined
    this.#callFile = undefined
  }

  #addSelfCost(
    func: CallgrindFunction,
    costLine: number | undefined,
    values: number[],
  ): void {
    addValues(func.selfValues, values)
    // Line 0 means "no line information".
    if (costLine !== undefined && costLine > 0) {
      addValues(mapValues(this.#lineToValuesOf(func), costLine), values)
    }
  }

  /**
   * The lines of the current cost file, which an `fi=` or `fe=` switches to the
   * file of code inlined into {@link func}.
   */
  #lineToValuesOf(func: CallgrindFunction): Map<number, number[]> {
    if (this.#costFile === func.file) {
      return func.lineToValues
    }
    let lineToValues = func.fileToInlinedLineToValues.get(this.#costFile)
    if (!lineToValues) {
      lineToValues = new Map()
      func.fileToInlinedLineToValues.set(this.#costFile, lineToValues)
    }
    return lineToValues
  }

  public build(): CallGraph[] {
    if (this.#eventNames.length === 0) {
      throw new FormatParseError(`missing events header`)
    }
    this.#pendingCall.skip()

    const functions = [...this.#functions.values()]
    return [
      {
        type: `call-graph`,
        originHint:
          this.#creator ??
          (this.#eventIndices.has(MEMPROF_SIZE_EVENT) ? `memprof` : undefined),
        metrics: this.#eventNames.map(name =>
          callgrindEventMetric(
            name,
            this.#eventLongNames.get(name),
            this.#eventIndices.has(SYSTEM_CPU_TIME_EVENT),
          ),
        ),
        metricNames: this.#eventNames,
        // Valgrind's `--xtree-memory` and `--xtree-leak` reports write 0 as the
        // count of every call, see
        // https://sourceware.org/git/?p=valgrind.git;a=blob;f=coregrind/m_xtree.c
        callCountMetric: recordsCallCounts(functions) ? CALLS : null,
        // A `calls=` line's cost sums every call, including one nested in
        // another, see
        // https://valgrind.org/docs/manual/cl-manual.html#cl-manual.cycles
        arcCosts: `all-calls`,
        frames: functions.map(callgrindStackFrame),
        functions: functions.map(callGraphFunction),
      },
    ]
  }
}

/** The index of a spec line's `=`, or `-1` when the line is not a spec. */
const specKeyEnd = (line: string): number => {
  // A spec key is at most 5 characters (`calls`), so an `=` any further in
  // can't make the line a spec.
  const equals = line.indexOf(`=`)
  return equals > 0 &&
    equals <= MAX_SPEC_KEY_LENGTH &&
    SPEC_KEYS.has(line.slice(0, equals))
    ? equals
    : -1
}

const MAX_SPEC_KEY_LENGTH = 5

const SPEC_KEYS: ReadonlySet<string> = new Set([
  `ob`,
  `fl`,
  `fi`,
  `fe`,
  `fn`,
  `cob`,
  `cfi`,
  `cfl`,
  `cfn`,
  `calls`,
  // Jump specs contain control-flow counts, which the parser ignores.
  `jump`,
  `jcnd`,
])

/** The index of a header line's `:`, or `-1` when the line is not a header. */
const headerKeyEnd = (line: string): number => {
  const colon = line.indexOf(`:`)
  return colon > 0 && HEADER_KEY.test(line.slice(0, colon)) ? colon : -1
}

/** The key of a `key: value` header line, e.g. `events: Ir` or `creator: x`. */
const HEADER_KEY = /^[A-Za-z][\w-]*$/u

/**
 * Whether a non-empty line starts with a subposition: a number (decimal or
 * `0x` hex) or a relative `+n`/`-n`/`*`.
 */
const startsCostLine = (line: string): boolean => {
  const first = line.codePointAt(0)!
  return (
    (first >= CHAR_0 && first <= CHAR_9) ||
    first === CHAR_PLUS ||
    first === CHAR_MINUS ||
    first === CHAR_STAR
  )
}

const CHAR_0 = 48
const CHAR_9 = 57
const CHAR_PLUS = 43
const CHAR_MINUS = 45
const CHAR_STAR = 42

/**
 * Resolves a possibly-compressed name against its {@link dictionary}: `(N)`
 * defines (when a name follows) or references an ID. Anything else is a
 * literal name.
 */
const resolveName = (
  dictionary: Map<number, string>,
  value: string,
): string => {
  // A position spec's name may follow its `=` after any run of spaces.
  const rest = value.trimStart()
  if (!rest.startsWith(`(`)) {
    return rest
  }
  const close = rest.indexOf(`)`)
  const idText = close === -1 ? `` : rest.slice(1, close)
  if (!COMPRESSED_NAME_ID.test(idText)) {
    // A literal name starting with `(` (e.g. Valgrind's `(below main)`),
    // not a compression reference.
    return rest
  }

  const id = Number(idText)
  // The format's whitespace rules allow any run of spaces between `(N)` and
  // the name it defines, so an empty remainder distinguishes a reference from a
  // definition.
  const name = rest.slice(close + 1).trimStart()
  if (name.length > 0) {
    dictionary.set(id, name)
    return name
  }

  const known = dictionary.get(id)
  if (known === undefined) {
    // The name sets the position context for every line until the next spec
    // of its kind, so skipping one line would misattribute the lines after it.
    throw new FormatParseError(`name (${id}) referenced before definition`)
  }
  return known
}

/** A compressed name's numeric ID between its parentheses. */
const COMPRESSED_NAME_ID = /^\d+$/u

/**
 * Parses a subposition, throwing when it is invalid because the relative
 * subpositions on the lines after it would resolve against the wrong base.
 */
const parseSubposition = (token: string): number => {
  const value = parseCost(token)
  if (Number.isNaN(value)) {
    throw new FormatParseError(`invalid number, got: ${JSON.stringify(token)}`)
  }
  return value
}

/**
 * Parses a decimal or `0x`-prefixed hexadecimal integer, returning
 * `NaN` when the token is not one.
 */
const parseCost = (token: string): number =>
  // `Number('')` is `0`, so an empty token needs its own rejection. A bare `+`
  // or `-` subposition leaves one when its sign is sliced off.
  token.length === 0
    ? Number.NaN
    : token.startsWith(`0x`)
      ? Number.parseInt(token, 16)
      : Number(token)

/** Adds {@link values} into {@link target} element-wise, growing it. */
const addValues = (target: number[], values: number[]): void => {
  for (let i = 0; i < values.length; i++) {
    target[i] = (target[i] ?? 0) + (values[i] ?? 0)
  }
}

const mapValues = <K>(map: Map<K, number[]>, key: K): number[] => {
  let values = map.get(key)
  if (!values) {
    values = []
    map.set(key, values)
  }
  return values
}

const callgrindEventMetric = (
  name: string,
  longName: string | undefined,
  nanosecondSystemTime: boolean,
): Metric => {
  // A sampling profiler exporting callgrind (e.g. rbspy) counts samples as
  // its only event, so the output reads like a sampling profiler's: "Sampling
  // profile", "Collected 129 samples."
  if (name.toLowerCase() === `samples`) {
    return SAMPLES
  }

  const systemTimePhrases = SYSTEM_TIME_PHRASES.get(name)
  if (systemTimePhrases) {
    return metricWithPhrases(
      nanosecondSystemTime ? NANOSECONDS_METRIC : MILLISECONDS_METRIC,
      systemTimePhrases,
    )
  }

  const singular = KNOWN_EVENTS.get(name)
  if (singular) {
    // Each known event counts work the program made the machine do, so fewer
    // is an improvement.
    return countMetricOf(singular, { improvement: `decrease` })
  }

  const displayName = longName ?? name
  return (
    memoryMetric(displayName) ??
    parseMetric({ name: displayName, unit: displayName })
  )
}

/**
 * The event that identifies memprof, which is its only writer and records its
 * own name nowhere in a profile, see
 * https://github.com/arnaud-lb/php-memory-profiler/blob/3.1.0/memprof.c#L1423-L1530.
 */
const MEMPROF_SIZE_EVENT = `Memory_Size_(bytes)`

/**
 * The metric of an event of Valgrind's `--xtree-memory` report or Memcheck's
 * `--xtree-leak` report, or `undefined` for any other name.
 *
 * @see https://sourceware.org/git/?p=valgrind.git;a=blob;f=coregrind/m_xtmemory.c
 * @see https://sourceware.org/git/?p=valgrind.git;a=blob;f=memcheck/mc_leakcheck.c
 */
const memoryMetric = (longName: string): Metric | undefined => {
  const match = MEMORY_EVENT.exec(longName.toLowerCase())
  const memoryState = MEMORY_STATES.get(match?.groups!.state ?? ``)
  if (!match || !memoryState) {
    return undefined
  }

  const { change, state, unit } = match.groups!
  const prefix = change === undefined ? `` : CHANGE_PREFIXES.get(change)!
  // Memory that leaves one leak state can enter a worse one.
  const improvement =
    change === `decrease` ? `unknown` : memoryState.improvement
  const count = countMetricOf(`${prefix}${state!} ${unit!.slice(0, -1)}`, {
    improvement,
  })
  const named = metricWithPhrases(count, {
    titleNoun: count.phrases.columnNoun,
  })
  return unit === `blocks`
    ? named
    : metricWithPhrases(
        { ...BYTES_METRIC, improvement },
        {
          ...named.phrases,
          pastTenseVerb: `${prefix}${memoryState.pastTenseVerb}`,
        },
      )
}

/**
 * E.g. `total allocated bytes`, `increase possibly lost blocks`, and
 * `definitely lost bytes (direct plus indirect)`.
 *
 * Leaves `total` out of the state, because every event's values are sums.
 */
const MEMORY_EVENT =
  /^(?:total )?(?:(?<change>increase|decrease) )?(?<state>[a-z ]+) (?<unit>bytes|blocks)(?: \([a-z ]+\))?$/u

const MEMORY_STATES: ReadonlyMap<
  string,
  { pastTenseVerb: string; improvement: MetricImprovement }
> = new Map([
  [
    `currently allocated`,
    { pastTenseVerb: `retained`, improvement: `decrease` },
  ],
  [`allocated`, { pastTenseVerb: `allocated`, improvement: `decrease` }],
  // Freeing more memory is neither better nor worse without knowing how much
  // the program allocated.
  [`freed`, { pastTenseVerb: `freed`, improvement: `unknown` }],
  [`reachable`, { pastTenseVerb: `reached`, improvement: `decrease` }],
  [
    `possibly lost`,
    { pastTenseVerb: `possibly lost`, improvement: `decrease` },
  ],
  [
    `indirectly lost`,
    { pastTenseVerb: `indirectly lost`, improvement: `decrease` },
  ],
  [
    `definitely lost`,
    { pastTenseVerb: `definitely lost`, improvement: `decrease` },
  ],
  [
    `definitely indirectly lost`,
    { pastTenseVerb: `definitely indirectly lost`, improvement: `decrease` },
  ],
])

/** How a leak report's values changed since the leak check before it. */
const CHANGE_PREFIXES: ReadonlyMap<string, string> = new Map([
  [`increase`, `newly `],
  [`decrease`, `no longer `],
])

/** The event `--collect-systime=nsec` adds to `sysCount` and `sysTime`. */
const SYSTEM_CPU_TIME_EVENT = `sysCpuTime`

/**
 * The duration events `--collect-systime` records, for which the file contains
 * no unit. `nsec` is the only setting that also records
 * {@link SYSTEM_CPU_TIME_EVENT}, so its presence identifies nanoseconds. Every
 * other setting is read as the `yes`/`msec` default's milliseconds. That
 * misreads an explicit `--collect-systime=usec` by a factor of 1000.
 */
const SYSTEM_TIME_PHRASES: ReadonlyMap<
  string,
  Partial<MetricPhrases>
> = new Map([
  [
    `sysTime`,
    {
      titleNoun: `system call`,
      pastTenseVerb: `spent`,
      pastParticipleVerbPhrase: `time spent in system calls`,
    },
  ],
  [
    SYSTEM_CPU_TIME_EVENT,
    {
      titleNoun: `system call CPU`,
      pastTenseVerb: `spent`,
      pastParticipleVerbPhrase: `CPU time spent in system calls`,
    },
  ],
])

/**
 * The standard cachegrind/callgrind event abbreviations, named (in the
 * singular, ready for count pluralization) per the Valgrind manual.
 */
const KNOWN_EVENTS: ReadonlyMap<string, string> = new Map([
  [`Ir`, `instruction`],
  [`Dr`, `data read`],
  [`Dw`, `data write`],
  [`I1mr`, `I1 cache read miss`],
  [`D1mr`, `D1 cache read miss`],
  [`D1mw`, `D1 cache write miss`],
  [`ILmr`, `LL instruction read miss`],
  [`DLmr`, `LL data read miss`],
  [`DLmw`, `LL data write miss`],
  [`I2mr`, `L2 instruction read miss`],
  [`D2mr`, `L2 data read miss`],
  [`D2mw`, `L2 data write miss`],
  [`Bc`, `conditional branch`],
  [`Bcm`, `conditional branch misprediction`],
  [`Bi`, `indirect branch`],
  [`Bim`, `indirect branch misprediction`],
  [`Ge`, `global bus event`],
  [`sysCount`, `system call`],
])

/** Whether the calls state how many there were. True without any calls. */
const recordsCallCounts = (functions: CallgrindFunction[]): boolean => {
  let hasCalls = false
  for (const { calleeToCalls } of functions) {
    for (const { callCount } of calleeToCalls.values()) {
      if (callCount !== 0) {
        return true
      }
      hasCalls = true
    }
  }
  return !hasCalls
}

const callgrindStackFrame = (func: CallgrindFunction): StackFrame => ({
  // Callgrind writes `???` for an unknown function name, and dropping it shows
  // the frame as `(anonymous)` instead of literal question marks. A
  // recursion-separated instance (`--separate-recs`'s `fn'2`) is a distinct
  // function in the file, because its arcs partition the recursion levels.
  // Dropping the suffix here lets the aggregator fold the levels into one
  // function.
  name:
    func.name === UNKNOWN ? undefined : func.name.replace(RECURSION_SUFFIX, ``),
  // A function compiled without debug info has no source file. Its ELF object
  // (e.g. `/usr/lib/libc.so.6`) is the next best location. Without one, a
  // function of the program itself would categorize as native.
  definition: sourceOf(func.file) ?? sourceOf(func.object),
  ...(isKnown(func.object) && { module: func.object }),
})

/** Callgrind's recursion-separation suffix, e.g. `_dl_start'2`. */
const RECURSION_SUFFIX = /'\d+$/u

const sourceOf = (file: string): UnresolvedSourceReference | undefined =>
  isKnown(file) ? { type: `file`, urlOrPath: file } : undefined

const isKnown = (path: string): boolean => path !== `` && path !== UNKNOWN

const UNKNOWN = `???`

const callGraphFunction = (func: CallgrindFunction): CallGraphFunction => ({
  selfValues: func.selfValues,
  callCount: func.callCount,
  lineToValues: func.lineToValues,
  ...(func.fileToInlinedLineToValues.size > 0
    ? { inlinedLines: inlinedLinesOf(func) }
    : {}),
  arcs: Array.from(func.calleeToCalls, ([callee, call]) => ({
    callee: callee.index,
    callCount: call.callCount,
    totalValues: call.totalValues,
  })),
})

const inlinedLinesOf = ({
  fileToInlinedLineToValues,
}: CallgrindFunction): CallGraphFunction[`inlinedLines`] => {
  const inlinedLines: CallGraphFunction[`inlinedLines`] = []
  for (const [file, lineToValues] of fileToInlinedLineToValues) {
    const source = sourceOf(file)
    if (source) {
      inlinedLines.push({ source, lineToValues })
    }
  }
  return inlinedLines
}
