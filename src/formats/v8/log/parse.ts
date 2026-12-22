import type {
  CallStackProfile,
  Observation,
} from '../../../modalities/call-stack-profile/index.ts'
import { SAMPLES } from '../../../modalities/metrics.ts'
import { moduleFileName } from '../../../modalities/stack-frame.ts'
import type {
  Trace,
  TraceAttribute,
  TraceEventCategory,
} from '../../../modalities/trace/type.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import {
  attributesOf,
  isSummable,
  V8_ACTIVITY_LABELS,
  v8Deoptimization,
} from '../common.ts'
import { AddressMap } from './address-map.ts'
import { LogEvents } from './events.ts'
import { decodeDebugName, LogFunctions } from './functions.ts'

/**
 * Builds a call stack profile from a log's ticks and a trace from its other
 * timed records.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/log.cc
 */
export class V8LogBuilder {
  readonly #recordTally: RecordTally

  /**
   * The line {@link addLine} received last, whose record it adds once another
   * line shows that it is whole.
   */
  #pendingLine: string | undefined

  #embedder: string | undefined
  #hasHeader = false
  #end = 0

  readonly #functions = new LogFunctions()
  readonly #code = new AddressMap<Code>()
  readonly #libraries = new AddressMap<Code>()
  readonly #events: LogEvents
  readonly #observations: Observation[] = []

  readonly #typeToAdder: ReadonlyMap<string, RecordAdder> = new Map([
    [`v8-version`, fields => this.#addVersion(fields)],
    [`shared-library`, fields => this.#addLibrary(fields)],
    [`script-details`, fields => this.#addScriptDetails(fields)],
    [`script-source`, fields => this.#addScriptSource(fields)],
    [`code-creation`, fields => this.#addCode(fields)],
    [`code-move`, fields => this.#moveCode(fields)],
    [`tick`, fields => this.#addTick(fields)],
    [`code-deopt`, fields => this.#addDeoptimization(fields)],
    [`map`, fields => this.#addMapChange(fields)],
    [`function`, fields => this.#addFunctionActivity(fields)],
    [
      `timer-event-start`,
      fields =>
        this.#addTimer(fields, (name, time) =>
          this.#events.startTimer(name, time),
        ),
    ],
    [
      `timer-event-end`,
      fields =>
        this.#addTimer(fields, (name, time) =>
          this.#events.endTimer(name, time),
        ),
    ],
    [
      `timer-event`,
      fields =>
        this.#addTimer(fields, (name, time) =>
          this.#events.addInstant({
            type: `instant`,
            name,
            category: `other`,
            time,
          }),
        ),
    ],
  ] satisfies [string, RecordAdder][])

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
    this.#events = new LogEvents(recordTally)
  }

  public addLine(line: string): void {
    if (this.#pendingLine !== undefined) {
      this.#addRecord(this.#pendingLine)
    }
    this.#pendingLine = line
  }

  public build(): (CallStackProfile | Trace)[] {
    if (!this.#hasHeader) {
      throw new FormatParseError(`the input contains no v8-version record`)
    }
    // V8 ends every record with a line ending, after which the last line is
    // empty.
    if (this.#pendingLine !== ``) {
      this.#recordTally.endsBefore(`the end of its last record`)
    }

    this.#functions.locateCode()

    const duration = this.#end / 1000
    const hasEvents = !this.#events.isEmpty
    const inputs: (CallStackProfile | Trace)[] = []
    if (this.#observations.length > 0 || !hasEvents) {
      inputs.push({
        type: `call-stack-profile`,
        originHint: this.#embedder,
        frames: this.#functions.frames,
        metrics: [],
        countMetric: SAMPLES,
        duration,
        observations: this.#observations,
      })
    }
    if (hasEvents) {
      // Adds the frames of functions no code record defines, so it runs before
      // an aggregator reads them.
      const events = [...this.#events.events(this.#functions)]
      inputs.push({
        type: `trace`,
        originHint: this.#embedder,
        millisecondsPerTimeUnit: 1e-3,
        recordingStart: 0,
        recordingEnd: this.#end,
        threads: [],
        frames: this.#functions.frames,
        events,
      })
    }
    return inputs
  }

  #addRecord(line: string): void {
    const typeEnd = line.indexOf(`,`)
    const type = typeEnd === -1 ? line : line.slice(0, typeEnd)
    if (line === `` || UNREAD_RECORDS.has(type)) {
      return
    }
    const add = this.#adderOf(type)
    if (!add) {
      this.#recordTally.skipped(
        `${unescape(type)} record`,
        `of an unsupported type`,
      )
    } else if (!add(line.split(`,`))) {
      this.#recordTally.skipped(`${type} record`, `of another shape`)
    }
  }

  #adderOf(type: string): RecordAdder | undefined {
    return (
      this.#typeToAdder.get(type) ??
      (INLINE_CACHE_TYPE.test(type)
        ? fields => this.#addInlineCacheChange(type, fields)
        : undefined)
    )
  }

  #addVersion(fields: string[]): boolean {
    this.#hasHeader = true
    // The embedder is absent where V8's embedder set none.
    this.#embedder = fields.length > 6 ? unescape(fields[5]) : undefined
    return true
  }

  #addLibrary([, path, startField, endField]: string[]): boolean {
    const start = numberOf(startField)
    const end = numberOf(endField)
    if (path === undefined || start === undefined || end === undefined) {
      return false
    }
    this.#libraries.set(start, end - start, {
      type: `library`,
      // The profiler records no symbols.
      frame: this.#functions.named(moduleFileName(unescape(path))),
    })
    return true
  }

  #addScriptDetails([, id, name, lineOffset, columnOffset]: string[]): boolean {
    if (id === undefined || name === undefined) {
      return false
    }
    this.#functions.addScriptDetails(
      id,
      unescape(name),
      numberOf(lineOffset) ?? 0,
      numberOf(columnOffset) ?? 0,
    )
    return true
  }

  #addScriptSource([, id, name, source]: string[]): boolean {
    if (id === undefined || name === undefined || source === undefined) {
      return false
    }
    this.#functions.addScriptSource(
      id,
      name === UNNAMED_SCRIPT ? `` : unescape(name),
      source,
    )
    return true
  }

  #addCode(fields: string[]): boolean {
    const tag = fields[1]
    const start = numberOf(fields[4])
    const size = numberOf(fields[5])
    const nameField = fields[6]
    const functionAddress = fields[7]
    if (start === undefined || size === undefined || nameField === undefined) {
      return false
    }
    const name = unescape(nameField)
    this.#code.set(
      start,
      size,
      tag === `BytecodeHandler`
        ? { type: `bytecode-handler` }
        : functionAddress === undefined
          ? {
              type: `runtime`,
              frame: this.#functions.named(
                tag === `RegExp` ? `RegExp: ${name}` : name,
              ),
            }
          : { type: `function`, frame: this.#functions.ofCode(name) },
    )
    return true
  }

  #moveCode([, fromField, toField]: string[]): boolean {
    const from = numberOf(fromField)
    const to = numberOf(toField)
    if (from === undefined || to === undefined) {
      return false
    }
    this.#code.move(from, to)
    return true
  }

  #addTick(fields: string[]): boolean {
    const [, pcField, timeField, hasCallback, topField, stateField] = fields
    const pc = numberOf(pcField)
    const top = numberOf(topField)
    const state = numberOf(stateField)
    if (
      pc === undefined ||
      top === undefined ||
      state === undefined ||
      this.#addTime(timeField) === undefined
    ) {
      return false
    }

    // A tick in a callback of the embedder states the callback's address, and
    // any other the address at the top of the stack, where the function that
    // called the code at `pc` can have left its return address.
    const isCallback = hasCallback === `1`
    const leafAddress = isCallback ? top : pc
    const frameIndices: number[] = []
    const leafFrame = this.#leafFrameOf(this.#codeAt(leafAddress), state)
    if (leafFrame !== undefined) {
      frameIndices.push(leafFrame)
    }
    const caller = isCallback ? undefined : this.#code.get(top)
    if (caller?.type === `function`) {
      frameIndices.push(caller.frame)
    }

    const firstFrame = fields[6] === `overflow` ? 7 : 6
    let address = leafAddress
    for (let index = firstFrame; index < fields.length; index++) {
      const field = fields[index]!
      const isOffset = field.startsWith(`+`) || field.startsWith(`-`)
      const value = numberOf(isOffset ? field.slice(1) : field)
      if (value === undefined) {
        return false
      }
      address = isOffset
        ? address + (field.startsWith(`-`) ? -value : value)
        : value
      const code = this.#codeAt(address)
      if (code?.type !== `bytecode-handler`) {
        frameIndices.push(code?.frame ?? this.#functions.named(UNKNOWN))
      }
    }

    this.#observations.push({
      values: [],
      frameIndices,
      truncated: fields.length - firstFrame >= MAX_FRAME_COUNT,
    })
    return true
  }

  /** Returns `undefined` for a bytecode handler, which is no frame. */
  #leafFrameOf(leaf: Code | undefined, state: number): number | undefined {
    if (leaf?.type === `bytecode-handler`) {
      return undefined
    }
    const activity =
      leaf === undefined || leaf.type === `library`
        ? V8_ACTIVITY_LABELS.get(VM_STATE_TAGS[state] ?? ``)
        : undefined
    return activity === undefined
      ? (leaf?.frame ?? this.#functions.named(UNKNOWN))
      : this.#functions.named(activity)
  }

  #codeAt(address: number): Code | undefined {
    return this.#code.get(address) ?? this.#libraries.get(address)
  }

  #addDeoptimization(fields: string[]): boolean {
    const [, timeField, , address, , offsetField, kind, positions, reason] =
      fields
    const offset = numberOf(offsetField)
    const codeFrame = this.#codeFrameOf(address)
    const time = this.#addTime(timeField)
    if (
      offset === undefined ||
      kind === undefined ||
      reason === undefined ||
      codeFrame === undefined ||
      time === undefined
    ) {
      return false
    }

    const instant = {
      ...v8Deoptimization({
        kind: unescape(kind),
        reason: unescape(reason),
        time,
      }),
      ...codeFrame,
    }
    const position = INLINED_POSITION.exec(unescape(positions))?.groups
    if (position) {
      this.#events.addInlinedDeoptimization(instant, {
        script: decodeDebugName(position.script!),
        offset,
        text: decodeDebugName(position.text!),
      })
    } else {
      this.#events.addInstant(instant)
    }
    return true
  }

  #addInlineCacheChange(type: string, fields: string[]): boolean {
    const previousState = fields[5]
    const state = fields[6]
    if (previousState === undefined || state === undefined) {
      return false
    }
    return this.#addCodeInstant({
      name: `${type} ${inlineCacheState(state)}`,
      category: `other`,
      time: fields[2],
      address: fields[1],
      attributes: attributesOf({
        'previous state': inlineCacheState(previousState),
        key: propertyName(fields[8]),
        modifier: unescape(fields[9]),
        'slow reason': unescape(fields[10]),
      }),
    })
  }

  #addMapChange(fields: string[]): boolean {
    const type = fields[1]
    const reason = fields[8]
    const name = fields[9]
    if (type === undefined || reason === undefined) {
      return false
    }
    return this.#addCodeInstant({
      name: unescape(type),
      category: `other`,
      time: fields[2],
      address: fields[5],
      attributes: attributesOf({
        reason: unescape(reason),
        // An initial map's name is its constructor's, then the ID V8 gave it.
        ...(type === `InitialMap`
          ? {
              constructor: decodeDebugName(unescape(name)).replace(
                / \d+$/u,
                ``,
              ),
            }
          : { key: propertyName(name) }),
      }),
    })
  }

  #addCodeInstant({
    time: timeField,
    address,
    ...instant
  }: {
    name: string
    category: TraceEventCategory
    time: string | undefined
    address: string | undefined
    attributes: TraceAttribute[]
  }): boolean {
    const codeFrame = this.#codeFrameOf(address)
    const time = this.#addTime(timeField)
    if (codeFrame === undefined || time === undefined) {
      return false
    }
    this.#events.addInstant({ type: `instant`, ...instant, time, ...codeFrame })
    return true
  }

  /**
   * Returns the frame of the function whose code is at an address, if any, or
   * `undefined` where the field is no address.
   */
  #codeFrameOf(field: string | undefined): { frame?: number } | undefined {
    const address = numberOf(field)
    if (address === undefined) {
      return undefined
    }
    const code = this.#code.get(address)
    return code?.type === `function` ? { frame: code.frame } : {}
  }

  #addFunctionActivity(fields: string[]): boolean {
    const [, activity, scriptId, startField, endField, duration, time, name] =
      fields
    const start = numberOf(startField)
    const end = numberOf(endField)
    const microseconds = timeOf(duration, 1000)
    const endTime = this.#addTime(time)
    if (
      activity === undefined ||
      scriptId === undefined ||
      start === undefined ||
      end === undefined ||
      microseconds === undefined ||
      endTime === undefined
    ) {
      return false
    }
    const isWholeScript = start === WHOLE_SCRIPT
    const source = {
      scriptId,
      ...(isWholeScript
        ? { start: 0, end: Number.POSITIVE_INFINITY }
        : { start, end }),
      // V8 writes the bytes of a name with two-byte characters in the machine's
      // order, so a little-endian machine's parser records swap them, see
      // https://issues.chromium.org/issues/597427362.
      name: unescape(name),
    }
    if (!isWholeScript) {
      this.#functions.addSource(source)
    }
    this.#events.addFunctionActivity(
      unescape(activity),
      source,
      microseconds,
      endTime,
    )
    return true
  }

  #addTimer(
    [, nameField, timeField]: string[],
    add: (name: string, time: number) => void,
  ): boolean {
    const time = this.#addTime(timeField)
    if (nameField === undefined || time === undefined) {
      return false
    }
    add(unescape(nameField), time)
    return true
  }

  /** Returns a record's time, having extended the recording to it. */
  #addTime(field: string | undefined): number | undefined {
    const time = timeOf(field)
    if (time !== undefined) {
      this.#end = Math.max(this.#end, time)
    }
    return time
  }
}

/** Returns whether the record has the shape V8 writes. */
type RecordAdder = (fields: string[]) => boolean

/** The code at an address, and the frame of what the code belongs to. */
type Code =
  | { type: `function` | `library` | `runtime`; frame: number }

  /**
   * Part of V8's interpreter. The bytecode it was executing is the next frame,
   * so a tick in it counts as one in the interpreted function, as it does in
   * V8's own profile processor and CPU profiler.
   */
  | { type: `bytecode-handler` }

/**
 * The records that state nothing about an event, or whose contents another
 * record repeats.
 */
const UNREAD_RECORDS: ReadonlySet<string> = new Set([
  `code-disassemble`,
  `code-source-info`,
  `compilation-cache`,
  `current-time`,
  `delete`,
  `heap-available`,
  `heap-capacity`,
  `map-move`,
  `new`,
  `profiler`,
  `script`,
  `sfi-move`,
  `shared-library-end`,
  `v8-platform`,
])

/**
 * The tag of each of V8's states, by its number. A library is identified by its
 * name instead in a state {@link V8_ACTIVITY_LABELS} leaves out.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/include/v8-unwinder.h#L40-L52
 */
const VM_STATE_TAGS: readonly string[] = [
  `(JS)`,
  `(GC)`,
  `(PARSER)`,
  `(BYTECODE_COMPILER)`,
  `(COMPILER)`,
  `(OTHER)`,
  `(EXTERNAL)`,
  `(ATOMICS_WAIT)`,
  `(IDLE)`,
]

/**
 * The name of code the log has no record of. V8 logs no record for the code in
 * a startup snapshot, as Node's own modules can be.
 */
const UNKNOWN = `(unknown)`

/**
 * V8 records at most this many frames of a call stack, from its innermost.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/profiler/tick-sample.h#L78-L79
 */
const MAX_FRAME_COUNT = 255

/**
 * The start and end V8 writes for a whole script passed to `eval`, or compiled
 * as the body of a function.
 */
const WHOLE_SCRIPT = -1

/**
 * Matches the positions of a deoptimization in an inlined function, from the
 * innermost: `<a.js:1:2> inlined at <b.js:3:4>`.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/codegen/source-position.cc#L133-L152
 */
const INLINED_POSITION =
  /^<(?<text>(?<script>(?:(?!> inlined at ).)*):\d+:\d+)> inlined at </su

/**
 * The name V8 writes for a script with none.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/log.cc#L1870-L1875
 */
const UNNAMED_SCRIPT = `<unknown>`

const INLINE_CACHE_TYPE = /^(?:Keyed)?[A-Z]\w*IC$/u

const inlineCacheState = (mark: string): string =>
  INLINE_CACHE_STATES.get(mark) ?? unescape(mark)

/** @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/ic/ic.cc#L62-L82 */
const INLINE_CACHE_STATES: ReadonlyMap<string, string> = new Map([
  [`X`, `no feedback`],
  [`0`, `uninitialized`],
  [`1`, `monomorphic`],
  [`^`, `recompute handler`],
  [`P`, `polymorphic`],
  [`N`, `megamorphic`],
  [`D`, `megadom`],
  [`G`, `generic`],
])

/** V8 writes a symbol as `symbol("name" hash 1a2b)`, whose hash is random. */
const propertyName = (field?: string): string =>
  unescape(field).replace(
    /^symbol\((?:"(?<name>.*)" )?hash [\da-f]+\)$/su,
    `Symbol($<name>)`,
  )

/** Parses a field's decimal number or `0x` address. */
const numberOf = (field: string | undefined): number | undefined => {
  const number = field ? Number(field) : Number.NaN
  return Number.isFinite(number) ? number : undefined
}

/** Parses a time or a duration. */
const timeOf = (field: string | undefined, scale = 1): number | undefined => {
  const number = numberOf(field)
  const time = number === undefined ? undefined : number * scale
  return time !== undefined && isSummable(time) ? time : undefined
}

/** Undoes the escaping of a field's commas, line endings, and other characters. */
const unescape = (field = ``): string =>
  field.includes(`\\`) ? field.replaceAll(ESCAPE, unescapeMatch) : field

const unescapeMatch = (escape: string): string => {
  if (escape === `\\n`) {
    return `\n`
  }
  return escape === `\\\\`
    ? `\\`
    : String.fromCodePoint(Number.parseInt(escape.slice(2), 16))
}

const ESCAPE = /\\(?:x[\dA-Fa-f]{2}|u[\dA-Fa-f]{4}|n|\\)/gu
