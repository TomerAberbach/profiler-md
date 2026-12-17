import {
  isArray,
  isNumber,
  isString,
  isUnknown,
  object,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import type { CallStackProfile } from '../../../modalities/call-stack-profile/index.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import {
  observations,
  recordedDuration,
  sampledProfile,
} from '../sample-tables.ts'
import type { SampleSource } from '../sample-tables.ts'
import { internFrames, prefixReader, ThreadTables } from '../thread-tables.ts'
import { FrameReader } from './frame-reader.ts'
import { Libraries } from './libraries.ts'
import { LocationParser } from './location.ts'
import { isGeckoTable, readColumn } from './table.ts'
import type { GeckoTable } from './table.ts'

/**
 * A process, and in {@link processes} the processes it started. Firefox writes
 * its parent process as the outermost one.
 *
 * @see https://github.com/firefox-devtools/profiler/blob/main/docs-developer/gecko-profile-format.md
 * @see https://github.com/firefox-devtools/profiler/blob/main/src/types/gecko-profile.ts
 */
const isGeckoProcess = object({
  meta: object({
    /** The version of the format. */
    version: isNumber,

    /** The time the times of the process's samples count from. */
    startTime: isUnknown,

    profilingStartTime: isUnknown,
    profilingEndTime: isUnknown,

    sampleUnits: isUnknown,

    /** The {@link isCategory} of each kind of code. */
    categories: isUnknown,

    /** The {@link hasFeatures} the profiler ran with. */
    configuration: isUnknown,
  }),

  /** The libraries mapped into the process's memory. */
  libs: isUnknown,

  /** A {@link GeckoTable} of the process's scripts, since version 32. */
  sources: isUnknown,

  /** The {@link isGeckoThread}s. */
  threads: isArray,

  processes: isUnknown,
})

type GeckoProcess = Decoded<typeof isGeckoProcess>

const isGeckoThread = object({
  samples: isGeckoTable,
  stackTable: isGeckoTable,
  frameTable: isGeckoTable,

  /** The strings the frame table references. */
  stringTable: isArray,
})

type GeckoThread = Decoded<typeof isGeckoThread>

export const parseGeckoProfile = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const parentProcess = requireGeckoProfile(profile)
  const frames: StackFrame[] = []
  const sources: SampleSource[] = []
  for (const process of processesOf(parentProcess, recordTally)) {
    const locationParser = new LocationParser(
      new Libraries(process.libs),
      process.sources,
    )
    const startTime = startTimeOf(process) - startTimeOf(parentProcess)
    for (const thread of process.threads) {
      const source = readThread(
        thread,
        { locationParser, startTime, frames },
        recordTally,
      )
      if (source) {
        sources.push(source)
      }
    }
  }

  const { meta } = parentProcess
  recordTally.skipped(
    `allocation type`,
    `sampled as markers`,
    allocationFeatureCount(meta.configuration),
  )
  const sampled = sampledProfile(sources, meta.sampleUnits)
  const duration = recordedDuration(meta, sources)
  const originHint = originHintOf(meta.categories)
  return [
    {
      type: `call-stack-profile`,
      frames,
      metrics: sampled.metrics,
      countMetric: sampled.countMetric,
      ...(duration !== undefined && { duration }),
      observations: observations(sampled, recordTally),
      originHint,
    },
  ]
}

const requireGeckoProfile = (profile: unknown): GeckoProcess => {
  if (!isGeckoProcess(profile)) {
    throw new FormatParseError(
      `meta.version must be a number and threads must be an array`,
    )
  }
  const { version } = profile.meta
  // Earlier versions store each child process as a string of JSON.
  if (version < OLDEST_VERSION) {
    throw new FormatParseError(
      `the profile's version must be at least ${OLDEST_VERSION}, got: ${version}\n  hint: open it in the Firefox Profiler and save it from there`,
    )
  }
  return profile
}

const OLDEST_VERSION = 5

/** A process and every process under it. */
const processesOf = (
  parentProcess: GeckoProcess,
  recordTally: RecordTally,
): GeckoProcess[] => {
  const processes: GeckoProcess[] = []
  const unvisited = [parentProcess]
  while (unvisited.length > 0) {
    const process = unvisited.pop()!
    processes.push(process)
    if (!isArray(process.processes)) {
      continue
    }
    for (const childProcess of process.processes) {
      if (isGeckoProcess(childProcess)) {
        unvisited.push(childProcess)
      } else {
        recordTally.skipped(`process`, `of another shape`)
      }
    }
  }
  return processes
}

const startTimeOf = ({ meta }: GeckoProcess): number =>
  isNumber(meta.startTime) ? meta.startTime : 0

/**
 * Reads a thread's samples, and adds the frames they reference to
 * {@link frames}.
 *
 * Returns `undefined` for a thread whose tables it cannot read, which it
 * tallies.
 */
const readThread = (
  thread: unknown,
  {
    locationParser,
    startTime,
    frames,
  }: {
    locationParser: LocationParser
    startTime: number
    frames: StackFrame[]
  },
  recordTally: RecordTally,
): SampleSource | undefined => {
  if (isGeckoThread(thread)) {
    const tables = readThreadTables(thread, locationParser, frames, recordTally)
    const table = readSamples(thread.samples, startTime, recordTally)
    if (tables && table) {
      return { table, tables }
    }
  }
  recordTally.skipped(`thread`, `without readable tables`)
  return undefined
}

/** Returns `undefined` for a table without a column of call stacks. */
const readSamples = (
  { schema, data }: GeckoTable,
  startTime: number,
  recordTally: RecordTally,
): SampleSource[`table`] | undefined => {
  const rows = data.filter(row => isArray(row))
  recordTally.skipped(`sample`, `of another shape`, data.length - rows.length)

  const samples = { schema, data: rows }
  const stack = readColumn(samples, `stack`)
  return (
    stack && {
      stack,
      time: readColumn(samples, `time`)?.map(time =>
        isNumber(time) ? startTime + time : null,
      ),
      threadCPUDelta: readColumn(samples, `threadCPUDelta`),
    }
  )
}

/**
 * Adds the frames that the thread's stacks reference to {@link frames}.
 *
 * Returns `undefined` where a table lacks a required column.
 */
const readThreadTables = (
  { stackTable, frameTable, stringTable }: GeckoThread,
  locationParser: LocationParser,
  frames: StackFrame[],
  recordTally: RecordTally,
): ThreadTables | undefined => {
  const stackFrames = readColumn(stackTable, `frame`)
  const prefixes = readColumn(stackTable, `prefix`)
  const frameReader = FrameReader.create(
    { frameTable, stringTable },
    locationParser,
    recordTally,
  )
  return stackFrames && prefixes && frameReader
    ? new ThreadTables(
        prefixReader(prefixes),
        internFrames(stackFrames, frame => frameReader.read(frame), frames),
      )
    : undefined
}

/** How many kinds of allocations the profiler sampled, each as markers. */
const allocationFeatureCount = (configuration: unknown): number =>
  hasFeatures(configuration)
    ? ALLOCATION_FEATURES.filter(feature =>
        configuration.features.includes(feature),
      ).length
    : 0

const hasFeatures = object({ features: isArray })

const ALLOCATION_FEATURES = [`jsallocations`, `nativeallocations`]

/**
 * Returns the ID of the origin that writes exactly {@link categories}.
 *
 * Firefox writes others, and the metadata of the scripts is otherwise alike.
 */
const originHintOf = (categories: unknown): string | undefined =>
  isArray(categories)
    ? ORIGIN_CATEGORIES.find(
        ([, names]) =>
          categories.length === names.length &&
          categories.every(
            (category, index) =>
              isCategory(category) && category.name === names[index],
          ),
      )?.[0]
    : undefined

const isCategory = object({ name: isString })

const ORIGIN_CATEGORIES: readonly (readonly [string, readonly string[]])[] = [
  // https://github.com/torvalds/linux/blob/v6.12/tools/perf/scripts/python/gecko.py
  [`perf`, [`User`, `Kernel`]],
  // https://android.googlesource.com/platform/system/extras/+/refs/tags/android-16.0.0_r2/simpleperf/scripts/gecko_profile_generator.py
  [
    `simpleperf`,
    [`User`, `Kernel`, `Native`, `DEX`, `OAT`, `Off-CPU`, `Other`, `JIT`],
  ],
]
