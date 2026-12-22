import { isNumber, isRecord, isString } from '../../../helpers/decode.ts'

/** A garbage collection, as `--trace-gc` or `--trace-gc-nvp` prints it. */
export type GcLine = {
  /** Identifies the isolate, whose times count from when it started. */
  isolate: string

  /** The milliseconds at which the collection ended. */
  end: number

  name: string

  /** How long the collection paused the program, in milliseconds. */
  pause: number

  /**
   * How long the steps of incremental marking before the pause took, in
   * milliseconds.
   */
  incrementalMarking?: number

  /** What the collection also did (e.g. `reduce`), as `--trace-gc` prints it. */
  modes: readonly string[]
  reason?: string
  collectorReason?: string
  heapUsedBefore?: number
  heapUsedAfter?: number
  heapCapacityAfter?: number

  /**
   * The milliseconds each phase took, by its name. A name such as
   * `mark.roots` is of a phase of `mark`.
   */
  phases: ReadonlyMap<string, number>
}

export const parseGcLine = (line: string): GcLine | undefined => {
  const groups = ISOLATE_LINE.exec(line)?.groups
  if (!groups) {
    return undefined
  }
  const { isolate, time, message } = groups
  const collection =
    parseSentence(message!) ??
    parseValues(
      message!.startsWith(JSON_PREFIX)
        ? jsonValues(message!.slice(JSON_PREFIX.length))
        : pairValues(message!),
    )
  return collection && { isolate: isolate!, end: Number(time), ...collection }
}

/**
 * Matches a line about an isolate, after any text the program printed without a
 * line ending.
 *
 * Newer versions of V8 end the isolate's address with its group's ID. Windows
 * writes the address in uppercase with no `0x`.
 */
const ISOLATE_LINE =
  /^.*\[(?<isolate>\d+:(?:0x)?[\dA-Fa-f]+(?::\d+)?)\] +(?<time>\d+) ms: (?<message>.*)$/u

type Collection = Omit<GcLine, `isolate` | `end`>

/**
 * Parses a collection as `--trace-gc` prints it.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/heap/gc-tracer.cc#L717-L767
 * @see https://github.com/nodejs/node/blob/v26.14.0/deps/v8/src/heap/gc-tracer.cc
 */
const parseSentence = (message: string): Collection | undefined => {
  const groups = SENTENCE.exec(message)?.groups
  if (!groups) {
    return undefined
  }
  const {
    name,
    modes,
    usedBefore,
    usedAfter,
    capacityAfter,
    pause,
    incrementalMarking,
    reason,
    collectorReason,
  } = groups
  return {
    name: name!,
    pause: Number(pause),
    ...(incrementalMarking !== undefined && {
      incrementalMarking: Number(incrementalMarking),
    }),
    modes: Array.from(modes!.matchAll(MODE), ({ groups }) => groups!.mode!),
    reason,
    collectorReason,
    heapUsedBefore: Number(usedBefore) * MEGABYTE,
    heapUsedAfter: Number(usedAfter) * MEGABYTE,
    heapCapacityAfter: Number(capacityAfter) * MEGABYTE,
    phases: new Map(),
  }
}

const DECIMAL = String.raw`\d+(?:\.\d+)?`

const SENTENCE = new RegExp(
  [
    String.raw`^(?<name>[A-Z][\w-]*(?: [A-Z][\w-]*)*)`,
    String.raw`(?<modes>(?: \([a-z ]+\))*)`,
    String.raw` (?<usedBefore>${DECIMAL}) \(${DECIMAL}\)`,
    String.raw` -> (?<usedAfter>${DECIMAL}) \((?<capacityAfter>${DECIMAL})\) MB,`,
    ` (?:pooled: ${DECIMAL} MB, )?`,
    String.raw`(?<pause>${DECIMAL}) \/ ${DECIMAL} ms +`,
    String.raw`(?:\(\+ (?<incrementalMarking>${DECIMAL}) ms in \d+ steps [^)]*\) +)?`,
    String.raw`(?:\(average mu = [^)]*\) +)?`,
    `(?<reason>[^;]+)(?:; (?<collectorReason>.+)?)?`,
  ].join(``),
  `u`,
)

const MODE = /\((?<mode>[a-z ]+)\)/gu

const MEGABYTE = 1024 * 1024

/**
 * Reads the values of a collection that `--trace-gc-nvp` prints, whose names
 * differ between versions of V8.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/heap/gc-tracer.cc#L769
 * @see https://github.com/nodejs/node/blob/v26.14.0/deps/v8/src/heap/gc-tracer.cc
 */
const parseValues = (
  values: ReadonlyMap<string, unknown> | undefined,
): Collection | undefined => {
  const type = values?.get(`gc`)
  const pause = values?.get(`pause`)
  if (!values || !isString(type) || !isNumber(pause)) {
    return undefined
  }

  const string = (key: string): string | undefined => {
    const value = values.get(key)
    return isString(value) && value !== `` ? value : undefined
  }
  const number = (...keys: string[]): number | undefined =>
    keys.map(key => values.get(key)).find(isNumber)
  const phases = new Map<string, number>()
  for (const [key, value] of values) {
    if (PHASE.test(key) && isNumber(value)) {
      phases.set(key, value)
    }
  }
  return {
    name: COLLECTION_NAMES.get(type) ?? type,
    pause,
    incrementalMarking: number(`incremental`),
    modes: MODE_KEYS.filter(([key]) => isSet(values.get(key))).map(
      ([, mode]) => mode,
    ),
    reason: string(`reason`),
    collectorReason: string(`collector_reason`),
    heapUsedBefore: number(`start_object_size`, `total_size_before`),
    heapUsedAfter: number(`end_object_size`, `total_size_after`),
    heapCapacityAfter: number(`end_memory_size`),
    phases,
  }
}

const COLLECTION_NAMES: ReadonlyMap<string, string> = new Map([
  [`s`, `Scavenge`],
  [`mc`, `Mark-Compact`],
  [`mms`, `Minor Mark-Sweep`],
])

const MODE_KEYS = [
  [`reduce_memory`, `reduce`],
  [`interleaved`, `interleaved`],
  [`during_sweeping`, `during sweeping`],
] as const

const isSet = (value: unknown): boolean => value === 1 || value === true

/**
 * Matches the name of a phase's duration. The other values are sizes, counts,
 * and rates, and `minor_ms`, which is the whole pause again.
 */
const PHASE =
  /^(?:background\.|incremental\.(?!steps_)|(?:clear|complete|conservative_stack_scanning|epilogue|evacuate|finish|heap|mark|prologue|scavenge|sweep|time_to_safepoint|weakness_handling)(?:\.|$))/u

const JSON_PREFIX = `GC: `

const jsonValues = (text: string): ReadonlyMap<string, unknown> | undefined => {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    // The end of the input or another thread's output cut the line.
    return undefined
  }
  return isRecord(value) ? new Map(Object.entries(value)) : undefined
}

const pairValues = (
  text: string,
): ReadonlyMap<string, string | number> | undefined => {
  if (!text.startsWith(FIRST_PAIR)) {
    return undefined
  }
  const values = new Map<string, string | number>()
  for (const pair of text.split(` `)) {
    const separator = pair.indexOf(`=`)
    const value = pair.slice(separator + 1)
    const number = Number(value)
    values.set(pair.slice(0, separator), Number.isNaN(number) ? value : number)
  }
  return values
}

const FIRST_PAIR = `pause=`
