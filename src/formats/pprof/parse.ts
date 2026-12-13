import { Profile as PprofProto } from 'pprof-format'
import type { SourcePosition } from '../../location.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { countMetricOf } from '../../modalities/metric.ts'
import type { CountMetric, Metric } from '../../modalities/metric.ts'
import { parseMetric, SAMPLES } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

export const parsePprof = (
  bytes: Uint8Array,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const profile = decodeProfile(bytes)
  const string = makeStringReader(profile)

  const originHint = pprofOriginHint(profile, string)
  const duration = Number(profile.durationNanos) / 1e6
  const layouts = parseValueLayouts(profile, string)
  const { frames, framesByLocationId } = parseStackFrames(
    profile,
    string,
    recordTally,
  )

  return layouts.map(
    ({ metrics, countMetric, metricValueIndices, countValueIndex }, index) => ({
      type: `call-stack-profile`,
      ...(originHint && { originHint }),
      frames,
      metrics,
      countMetric,
      duration,
      observations: parseObservations(
        profile,
        framesByLocationId,
        metricValueIndices,
        countValueIndex,
        // Every layout reads the same samples, so only the first tallies skips.
        index === 0 ? recordTally : undefined,
      ),
    }),
  )
}

const decodeProfile = (bytes: Uint8Array): PprofProto => {
  let profile
  try {
    profile = PprofProto.decode(bytes)
  } catch (error) {
    throw new FormatParseError(`invalid protobuf encoding`, { cause: error })
  }
  if (endsInsideTopLevelField(bytes)) {
    throw new FormatParseError(`truncated protobuf encoding`)
  }
  return profile
}

/**
 * Whether a top-level field's length runs past the end of {@link bytes}.
 * `pprof-format` clamps such a field to the bytes that remain, so it decodes a
 * truncated profile without an error. Every nested field is inside a top-level
 * one, so the top-level fields alone establish that the profile is complete.
 */
const endsInsideTopLevelField = (bytes: Uint8Array): boolean => {
  let offset = 0
  while (offset < bytes.length) {
    // A tag is one byte, as `pprof-format` reads it, because every field number
    // of `profile.proto` is below 16.
    const wireType = bytes[offset++]! & 0b111
    const varintEnd = endOfVarint(bytes, offset)
    if (varintEnd === undefined) {
      return true
    }
    if (wireType === WIRE_TYPE_LENGTH_DELIMITED) {
      offset = varintEnd + readVarint(bytes, offset, varintEnd)
      if (offset > bytes.length) {
        return true
      }
    } else {
      // Decoding rejects every other wire type but a varint.
      offset = varintEnd
    }
  }
  return false
}

const WIRE_TYPE_LENGTH_DELIMITED = 2

/** The offset after the varint at {@link offset}, or `undefined` past the end. */
const endOfVarint = (bytes: Uint8Array, offset: number): number | undefined => {
  for (let index = offset; index < bytes.length; index++) {
    if (!(bytes[index]! & 0x80)) {
      return index + 1
    }
  }
  return undefined
}

const readVarint = (bytes: Uint8Array, start: number, end: number): number => {
  let value = 0
  for (let index = end - 1; index >= start; index--) {
    value = value * 128 + (bytes[index]! & 0x7f)
  }
  return value
}

type StringReader = (index: number | bigint) => string

/**
 * Reads a string by its index into the string table. Index 0 is the empty
 * string, which a profile with no strings leaves out of its table.
 */
const makeStringReader = (profile: PprofProto): StringReader => {
  const { strings } = profile.stringTable
  return index => {
    const string = strings[Number(index)]
    if (string === undefined) {
      if (Number(index) === 0) {
        return ``
      }
      throw new FormatParseError(
        `string index is past the end of the string table, got: ${index}`,
      )
    }
    return string
  }
}

const pprofOriginHint = (
  profile: PprofProto,
  string: StringReader,
): string | undefined => {
  const frameFilters = `${string(profile.dropFrames)}\n${string(profile.keepFrames)}`
  // `pprof` sets these filters when it converts a legacy gperftools profile to
  // the proto format. `jeprof` converts a jemalloc dump the same way, so it
  // also resolves to gperftools unless the user specifies the origin.
  if (GPERFTOOLS_FRAME_FILTER.test(frameFilters)) {
    return `gperftools`
  }
  // A Go `threadcreate` profile's stacks are unsymbolized thread-spawn sites
  // containing none of Go's frame markers.
  return profile.sampleType.some(({ type }) => string(type) === `threadcreate`)
    ? `go`
    : undefined
}

/** Gperftools' own internal function names in a legacy profile's frame filters. */
const GPERFTOOLS_FRAME_FILTER =
  /CpuProfiler::prof_handler|ProfileData::prof_handler|tcmalloc::/u

/**
 * How one profile reads a sample's values: which of them are metrics, and which
 * counts the occurrences the sample aggregates.
 */
type ValueLayout = {
  /** The metric each of `metricValueIndices` measures, in the same order. */
  metrics: Metric[]
  /** What one unit of the count measures, or `null` when there is no count. */
  countMetric: Metric | null
  metricValueIndices: number[]
  /**
   * The value index the count is read from, or `undefined` when no value type
   * states how many occurrences a sample aggregates, leaving each sample to
   * count as one.
   */
  countValueIndex: number | undefined
}

/**
 * The value types split into one profile each.
 *
 * A count of occurrences is how many of them a record aggregates, because pprof
 * merges identical stacks into one record. Its type names what one occurrence
 * is. Every other value type becomes a metric.
 *
 * Counts of occurrences count different things, so each pairs with the metrics
 * it was counted over in a profile of its own.
 */
const parseValueLayouts = (
  profile: PprofProto,
  string: StringReader,
): ValueLayout[] => {
  const valueTypes = parseSampleTypes(profile, string)

  if (valueTypes.filter(isOccurrenceCountValueType).length < 2) {
    return [layoutOf(valueTypes)]
  }

  const groups = groupValueTypesByCount(valueTypes)
  return groups
    ? // A group with no count of its own reports its metrics alone, because
      // another group's count already states what a record is.
      groups.map(group =>
        group.some(isOccurrenceCountValueType)
          ? layoutOf(group)
          : layoutWithCountsAsMetrics(group),
      )
    : // A group holds several counts, so which one each metric was measured over
      // is unknown.
      [layoutWithCountsAsMetrics(valueTypes)]
}

/** One sample type, with its index into a sample's parallel value list. */
type ValueType = {
  index: number
  /** The sample type's name, such as `alloc_objects` or `cpu`. */
  name: string
  /** The sample type's unit, such as `count`, `bytes`, or `nanoseconds`. */
  unit: string
}

const parseSampleTypes = (
  profile: PprofProto,
  string: StringReader,
): ValueType[] =>
  profile.sampleType.map(({ type, unit }, index) => ({
    index,
    name: string(type),
    unit: string(unit),
  }))

/**
 * The layout of one profile's value types.
 *
 * Without a count, each record counts as one sample.
 */
const layoutOf = (valueTypes: ValueType[]): ValueLayout => {
  const countValueType = recordCountValueTypeOf(valueTypes)
  return {
    ...metricsOf(valueTypes.filter(valueType => valueType !== countValueType)),
    countMetric: countValueType
      ? (countedAs(countValueType.name) ?? parseMetric(countValueType))
      : SAMPLES,
    countValueIndex: countValueType?.index,
  }
}

/**
 * The value type whose count is how many occurrences a record aggregates.
 *
 * A count of occurrences takes precedence over a count in an unrecognized name,
 * which measures a quantity of its own wherever a recognized count states what
 * a record is: `perf_data_converter` writes a hardware event's total beside its
 * `sample` count. With no recognized count, the first count states what a
 * record is, since a profile counting nothing would report no records.
 */
const recordCountValueTypeOf = (
  valueTypes: ValueType[],
): ValueType | undefined => {
  const counts = valueTypes.filter(isCountValueType)
  return counts.find(isOccurrenceCountValueType) ?? counts[0]
}

/**
 * The value types grouped by their type name's prefix. Go and gperftools name a
 * heap profile's types `alloc_objects`, `alloc_space`, `inuse_objects`, and
 * `inuse_space`, so the prefix states which count each size was measured over.
 *
 * A count with no metric beside it forms a group of its own, so a count the
 * prefixes pair with nothing is still reported.
 *
 * Returns `undefined` when a group holds several counts, a layout the prefixes
 * fail to explain.
 */
const groupValueTypesByCount = (
  valueTypes: ValueType[],
): ValueType[][] | undefined => {
  const groups = [...Map.groupBy(valueTypes, namePrefix).values()]
  return groups.every(
    group => group.filter(isOccurrenceCountValueType).length <= 1,
  )
    ? groups
    : undefined
}

const namePrefix = ({ name }: ValueType): string =>
  name.toLowerCase().split(`_`)[0]!

/**
 * Whether a value type counts occurrences of something this package has a noun
 * for, rather than measuring a quantity in an unspecified unit.
 */
const isOccurrenceCountValueType = (valueType: ValueType): boolean =>
  isCountValueType(valueType) && countedAs(valueType.name) !== undefined

const isCountValueType = ({ unit }: ValueType): boolean =>
  unit.toLowerCase() === `count`

/**
 * What a count-typed sample type counts, by its type name, or `undefined` for a
 * name this package has no noun for.
 *
 * The `alloc_` and `inuse_` prefixes state when the same entity was counted,
 * not what it is.
 */
const countedAs = (type: string): CountMetric | undefined => {
  const name = type.toLowerCase().replace(/^(?:alloc|inuse)_/u, ``)
  if (SAMPLE_TYPE_NAMES.has(name)) {
    return SAMPLES
  }
  const noun = COUNT_TYPE_NOUNS.get(name)
  // Every name in the table counts something the profiled program spends,
  // allocates, or blocks on, so fewer is an improvement.
  return noun === undefined
    ? undefined
    : countMetricOf(noun, { improvement: `decrease` })
}

/** The type names for a count of call stack samples. */
const SAMPLE_TYPE_NAMES: ReadonlySet<string> = new Set([
  `sample`,
  `samples`,
  `event`,
  `events`,
])

/**
 * The singular noun for what one unit of each known count-typed sample type
 * counts.
 */
const COUNT_TYPE_NOUNS: ReadonlyMap<string, string> = new Map([
  [`objects`, `object`],
  [`allocs`, `allocation`],
  [`contentions`, `contention`],
  [`goroutine`, `goroutine`],
  [`goroutineleak`, `leaked goroutine`],
  [`threadcreate`, `thread creation`],
])

/**
 * The layout with every count reported as a measured quantity rather than as a
 * record count, leaving the profile with no rate to state.
 */
const layoutWithCountsAsMetrics = (valueTypes: ValueType[]): ValueLayout => ({
  ...metricsOf(valueTypes),
  countMetric: null,
  countValueIndex: undefined,
})

const metricsOf = (
  valueTypes: ValueType[],
): Pick<ValueLayout, `metrics` | `metricValueIndices`> => ({
  metrics: valueTypes.map(({ name, unit }) => parseMetric({ name, unit })),
  metricValueIndices: valueTypes.map(({ index }) => index),
})

/**
 * Each distinct (function, mapping, executing position) triple is a frame.
 * `Function.start_line` is the definition line. `Line.line` and `Line.column`
 * are where the frame was when sampled: the executing position in the leaf,
 * and the call site in a caller.
 *
 * A location without lines, or whose line's function has neither a name nor a
 * file, is unsymbolized, and is one {@link PprofMapping} frame. gperftools'
 * `pprof` writes one nameless function for every address it could not
 * symbolize, so reading it as a function would merge them.
 *
 * A line whose function is absent from the table is dropped rather than
 * passing a reference to a missing function into aggregation. PProf.jl before
 * 3.1.1 writes such lines: https://github.com/JuliaPerf/PProf.jl/pull/98
 *
 * A `mapping_id` of 0 means the location has no mapping. A nonzero one absent
 * from the table resolves as no mapping too.
 *
 * IDs are keyed raw (pprof-format decodes a given varint to `number`, or
 * `bigint` past 4 encoded bytes, deterministically per value) so the
 * per-location lookups never build key strings.
 */
const parseStackFrames = (
  profile: PprofProto,
  string: StringReader,
  recordTally: RecordTally,
): {
  frames: StackFrame[]
  framesByLocationId: Map<number | bigint, number[]>
} => {
  const functionById = parseFunctions(profile, string)
  const mappingById = parseMappings(profile, string)
  const unmapped = new PprofMapping(undefined, string)

  const frames: StackFrame[] = []
  const framesByLocationId = new Map<number | bigint, number[]>()
  let missingFunctionLines = 0
  let missingMappingLocations = 0
  for (const location of profile.location) {
    const { mappingId } = location
    const mapping = mappingById.get(mappingId) ?? unmapped
    if (mapping === unmapped && mappingId !== 0 && mappingId !== 0n) {
      missingMappingLocations++
    }
    if (
      location.line.every(
        ({ functionId }) => functionById.get(functionId)?.isUnsymbolized,
      )
    ) {
      framesByLocationId.set(location.id, [
        mapping.frameFor(location.address, frames),
      ])
      continue
    }
    const frameIndices: number[] = []
    for (const { functionId, line, column } of location.line) {
      const func = functionById.get(functionId)
      if (func === undefined) {
        missingFunctionLines++
      } else {
        frameIndices.push(
          func.frameFor(mapping, knownPprofPosition(line, column), frames),
        )
      }
    }
    framesByLocationId.set(location.id, frameIndices)
  }
  recordTally.skipped(
    `location line`,
    `referencing a missing function`,
    missingFunctionLines,
  )
  recordTally.skipped(
    `location`,
    `referencing a missing mapping`,
    missingMappingLocations,
  )
  return { frames, framesByLocationId }
}

/**
 * A function in the profile's table, owning the frames of the executing
 * positions sampled within it so a position interns without a composite key.
 */
class PprofFunction {
  readonly #frame: Pick<StackFrame, `name` | `definition`>

  /**
   * An executing position to its index in the profile's frames, keyed by
   * mapping, line, and then column. 0 stands for an unknown line or column
   * because `knownPprofLine` returns only positive numbers.
   */
  readonly #frames = new Map<PprofMapping, Map<number, Map<number, number>>>()

  public constructor(frame: Pick<StackFrame, `name` | `definition`>) {
    this.#frame = frame
  }

  public get isUnsymbolized(): boolean {
    return !this.#frame.name && !this.#frame.definition
  }

  public frameFor(
    mapping: PprofMapping,
    executing: SourcePosition | undefined,
    frames: StackFrame[],
  ): number {
    let byLine = this.#frames.get(mapping)
    if (!byLine) {
      byLine = new Map()
      this.#frames.set(mapping, byLine)
    }

    const lineKey = executing?.line ?? 0
    let byColumn = byLine.get(lineKey)
    if (!byColumn) {
      byColumn = new Map()
      byLine.set(lineKey, byColumn)
    }

    const columnKey = executing?.column ?? 0
    let index = byColumn.get(columnKey)
    if (index === undefined) {
      index = frames.length
      const { module } = mapping
      frames.push({
        ...this.#frame,
        ...(executing && { executing }),
        ...(module !== undefined && { module }),
      })
      byColumn.set(columnKey, index)
    }
    return index
  }
}

const parseFunctions = (
  profile: PprofProto,
  string: StringReader,
): Map<number | bigint, PprofFunction> => {
  const functionById = new Map<number | bigint, PprofFunction>()
  for (const func of profile.function) {
    // An unset filename decodes to the empty string, which references no
    // file: the function has no location rather than one at path ``, and a
    // definition line without a file references nothing either.
    const filename = string(func.filename)
    functionById.set(
      func.id,
      new PprofFunction({
        name: string(func.name) || string(func.systemName),
        ...(filename
          ? {
              definition: {
                type: `file` as const,
                urlOrPath: filename,
                position: knownPprofPosition(func.startLine),
              },
            }
          : {}),
      }),
    )
  }
  return functionById
}

const knownPprofPosition = (
  line: number | bigint | undefined,
  column?: number | bigint,
): SourcePosition | undefined => {
  const knownLine = knownPprofLine(line)
  if (knownLine === undefined) {
    return undefined
  }
  const knownColumn = knownPprofLine(column)
  return knownColumn === undefined
    ? { line: knownLine }
    : { line: knownLine, column: knownColumn }
}

/**
 * Normalizes a pprof line or column to `undefined` when unknown.
 *
 * proto3 has no field presence for scalars, so an unset `Function.start_line`,
 * `Line.line`, or `Line.column` decodes to `0`.
 *
 * Some profilers (e.g. PProf.jl) write `-1` for an unknown line, which
 * `pprof-format` decodes as the unsigned 64-bit value, so a line is read back
 * as the signed integer the field is declared as.
 */
const knownPprofLine = (
  line: number | bigint | undefined,
): number | undefined => {
  if (line === undefined) {
    return undefined
  }
  const signedLine = signedPprofInt64(line)
  return signedLine > 0 ? signedLine : undefined
}

/**
 * Reads an `int64` back as signed, because `pprof-format` decodes a negative one
 * as the unsigned 64-bit value.
 */
const signedPprofInt64 = (value: number | bigint): number =>
  typeof value === `bigint` ? Number(BigInt.asIntN(64, value)) : value

/**
 * A mapped file, owning the frames of the unsymbolized addresses sampled
 * within it so an address interns without a composite key.
 *
 * A frame in a named file is named by its offset into the file, as `pprof`
 * names it, because the offset is the same across runs. A frame in an
 * anonymous mapping, such as JIT code, is named by its address, because the
 * same offset into two anonymous mappings is two different pieces of code.
 */
class PprofMapping {
  /** The mapped file, or `undefined` for an anonymous mapping. */
  public readonly module: string | undefined

  /**
   * Subtracted from an address to give its offset into the file, or `0n` for
   * an anonymous mapping.
   */
  readonly #offsetDelta: bigint

  /** A frame's name, as a number, to its index in the profile's frames. */
  readonly #frames = new Map<bigint, number>()

  public constructor(
    mapping: PprofProto[`mapping`][number] | undefined,
    string: StringReader,
  ) {
    const filename = mapping ? string(mapping.filename) : ``
    this.module = filename === `` ? undefined : filename
    this.#offsetDelta =
      mapping && this.module !== undefined
        ? BigInt(mapping.memoryStart) - BigInt(mapping.fileOffset)
        : 0n
  }

  public frameFor(address: number | bigint, frames: StackFrame[]): number {
    const key = BigInt(address) - this.#offsetDelta
    let index = this.#frames.get(key)
    if (index === undefined) {
      index = frames.length
      frames.push({
        name: `0x${key.toString(16)}`,
        ...(this.module !== undefined && {
          definition: { type: `file`, urlOrPath: this.module },
          module: this.module,
        }),
      })
      this.#frames.set(key, index)
    }
    return index
  }
}

const parseMappings = (
  profile: PprofProto,
  string: StringReader,
): Map<number | bigint, PprofMapping> => {
  const mappingById = new Map<number | bigint, PprofMapping>()
  for (const mapping of profile.mapping) {
    mappingById.set(mapping.id, new PprofMapping(mapping, string))
  }
  return mappingById
}

/**
 * Each profile reads the samples again, so no profile stores its own copy.
 *
 * A sample without locations is a stackless observation. PProf.jl writes one
 * for a sample whose every frame it filtered out.
 */
function* parseObservations(
  profile: PprofProto,
  framesByLocationId: Map<number | bigint, number[]>,
  metricValueIndices: number[],
  countValueIndex: number | undefined,
  recordTally: RecordTally | undefined,
): Iterable<Observation> {
  const valueCount = profile.sampleType.length
  let skippedSamples = 0
  let shortSamples = 0
  for (const { locationId, value } of profile.sample) {
    if (value.length < valueCount) {
      shortSamples++
      continue
    }
    const frameIndices = resolveCallStack(locationId, framesByLocationId)
    if (frameIndices === undefined) {
      skippedSamples++
      continue
    }
    const recordedCount =
      countValueIndex === undefined
        ? 1
        : signedPprofInt64(value[countValueIndex]!)
    // A record's metric values are totals across its aggregated occurrences,
    // and the aggregator scales values by the count, so divide them back to
    // per-occurrence. A count of zero still describes one occurrence wherever a
    // metric value remains, because some profilers zero the count.
    const count = recordedCount === 0 ? 1 : recordedCount
    const values = metricValueIndices.map(
      index => signedPprofInt64(value[index]!) / count,
    )
    // A record the count counted none of and measured nothing in stands for no
    // occurrence. A heap profile's `inuse_objects` and `inuse_space` are both
    // zero for every allocation freed before the dump.
    if (recordedCount === 0 && values.every(value => value === 0)) {
      continue
    }
    yield { values, frameIndices, count }
  }
  recordTally?.skipped(
    `sample`,
    `referencing a missing location`,
    skippedSamples,
  )
  recordTally?.skipped(
    `sample`,
    `with fewer values than the profile has sample types`,
    shortSamples,
  )
}

/** The sample's frames, or `undefined` if it references a missing location. */
const resolveCallStack = (
  locationId: readonly (number | bigint)[],
  framesByLocationId: Map<number | bigint, number[]>,
): number[] | undefined => {
  const frameIndices: number[] = []
  for (const id of locationId) {
    const frames = framesByLocationId.get(id)
    if (frames === undefined) {
      return undefined
    }
    for (const frame of frames) {
      frameIndices.push(frame)
    }
  }
  return frameIndices
}
