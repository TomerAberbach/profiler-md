import {
  isArray,
  isNumber,
  isRecord,
  isString,
  isUnknown,
  object,
} from '../../../helpers/decode.ts'
import type { Decoded } from '../../../helpers/decode.ts'
import type { CallStackProfile } from '../../../modalities/call-stack-profile/index.ts'
import { metricWithPhrases } from '../../../modalities/metric.ts'
import type { Metric } from '../../../modalities/metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  ALLOCATED_NATIVE_MEMORY_METRIC,
  BYTES_METRIC,
  LEAKED_MEMORY_METRIC,
  MILLISECONDS_METRIC,
  PEAK_MEMORY_METRIC,
  qualifiedSamples,
  RETAINED_HEAP_METRIC,
  RETAINED_NATIVE_MEMORY_METRIC,
  SAMPLES,
} from '../../../modalities/metrics.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import { geckoProfileFormatSpec } from '../gecko-profile/index.ts'
import { matchesGeckoProfile } from '../gecko-profile/matches.ts'
import {
  isSampleTable,
  observations,
  recordedDuration,
  sampledProfile,
} from '../sample-tables.ts'
import type {
  SampleSource,
  SampleTable,
  TableProfile,
} from '../sample-tables.ts'
import { ThreadTablesReader } from './tables.ts'

/**
 * A profile the Firefox Profiler web app saves and loads.
 *
 * @see https://github.com/firefox-devtools/profiler/blob/main/docs-developer/processed-profile-format.md
 * @see https://github.com/firefox-devtools/profiler/blob/main/src/types/profile.ts
 */
const isProcessedProfile = object({
  meta: object({
    /** The version of the format, which moves tables between versions. */
    preprocessedProfileVersion: isNumber,

    /** The tool whose own format the web app or the writer converted. */
    importedFrom: isUnknown,

    /** The profiled application. */
    product: isUnknown,

    /** Firefox's Gecko version (e.g. `rv:164.0`). */
    misc: isUnknown,

    /** The settings Firefox's profiler ran with. */
    configuration: isUnknown,

    /** The {@link isNamed} categories frames can have. */
    categories: isUnknown,

    sourceCodeIsNotOnSearchfox: isUnknown,

    /** The {@link isNamed} of each type of marker. */
    markerSchema: isUnknown,

    sampleUnits: isUnknown,

    profilingStartTime: isUnknown,
    profilingEndTime: isUnknown,
  }),

  /** The libraries of every thread, since version 41. */
  libs: isUnknown,

  /** The tables of every thread, since versions 56 to 60. */
  shared: isUnknown,

  /** The {@link Thread}s. */
  threads: isArray,
})

type ProcessedProfile = Decoded<typeof isProcessedProfile>

const isThread = object({
  name: isUnknown,
  processName: isUnknown,
  processType: isUnknown,
  pid: isUnknown,

  /** A {@link SampleTable} of the thread's samples. */
  samples: isUnknown,

  /** A {@link SampleTable} of sampled JavaScript object allocations. */
  jsAllocations: isUnknown,

  /** A {@link SampleTable} of sampled native allocations and deallocations. */
  nativeAllocations: isUnknown,
})

type Thread = Decoded<typeof isThread>

/** The tables of a thread's samples or allocations. */
type Source = SampleSource & { threadName: unknown }

export const parseFirefoxProcessedProfile = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const processedProfile = requireProcessedProfile(profile)
  const { meta, threads } = processedProfile
  const reader = new ThreadTablesReader(processedProfile, recordTally)
  const { samples, jsAllocations, nativeAllocations } = sourcesOf(
    recordedThreads(threads, recordTally),
    reader,
    recordTally,
  )

  // A profile always has a table of samples, which a recording of allocations
  // alone leaves empty.
  const hasAllocations =
    jsAllocations.length > 0 || nativeAllocations.length > 0
  const observedSamples = samples.filter(
    ({ table }) => table.stack.length > 0 || !hasAllocations,
  )

  const originHint = originHintOf(meta)
  const duration = recordedDuration(meta, samples)
  return [
    ...sampleProfiles(observedSamples, meta),
    ...allocationProfiles(jsAllocations, nativeAllocations, meta.importedFrom),
  ].map(profile => ({
    type: `call-stack-profile`,
    originHint,
    frames: reader.frames,
    metrics: profile.metrics,
    countMetric: profile.countMetric,
    ...(duration !== undefined && { duration }),
    observations: observations(profile, recordTally),
  }))
}

const requireProcessedProfile = (profile: unknown): ProcessedProfile => {
  if (!isProcessedProfile(profile)) {
    if (matchesGeckoProfile(profile)) {
      throw new FormatParseError(
        `the profile is a raw Gecko profile, not a processed one\n  hint: specify the format ${geckoProfileFormatSpec.id} instead`,
      )
    }
    throw new FormatParseError(
      `meta.preprocessedProfileVersion must be a number and threads must be an array`,
    )
  }
  const { preprocessedProfileVersion } = profile.meta
  // Earlier versions pack a JavaScript function's URL and line into its name.
  if (preprocessedProfileVersion < OLDEST_VERSION) {
    throw new FormatParseError(
      `the profile's version must be at least ${OLDEST_VERSION}, got: ${preprocessedProfileVersion}\n  hint: open it in the Firefox Profiler and save it from there`,
    )
  }
  return profile
}

const OLDEST_VERSION = 4

/** Every thread's tables of each type. */
const sourcesOf = (
  threads: readonly Thread[],
  reader: ThreadTablesReader,
  recordTally: RecordTally,
): Record<`samples` | `jsAllocations` | `nativeAllocations`, Source[]> => {
  const samples: Source[] = []
  const jsAllocations: Source[] = []
  const nativeAllocations: Source[] = []
  for (const thread of threads) {
    const tables = reader.read(thread)
    if (!tables) {
      recordTally.skipped(`thread`, `without a readable stack table`)
      continue
    }
    for (const [table, sources] of [
      [thread.samples, samples],
      [thread.jsAllocations, jsAllocations],
      [thread.nativeAllocations, nativeAllocations],
    ] as const) {
      if (isSampleTable(table)) {
        sources.push({ table, tables, threadName: thread.name })
      } else if (table !== undefined && table !== null) {
        recordTally.skipped(`table`, `without a stack column`)
      }
    }
  }
  return { samples, jsAllocations, nativeAllocations }
}

/**
 * The threads the profiler recorded, without those that repeat other threads'
 * samples.
 */
const recordedThreads = (
  values: readonly unknown[],
  recordTally: RecordTally,
): Thread[] => {
  const threads: Thread[] = []
  for (const value of values) {
    if (isThread(value)) {
      threads.push(value)
    } else {
      recordTally.skipped(`thread`, `of another shape`)
    }
  }
  const recorded = threads.filter(thread => !isDerivedThread(thread))
  return recorded.length > 0 ? recorded : threads
}

/**
 * Whether a thread's samples are other threads' samples. The web app derives
 * one from the threads the user compares or merges. Samply's
 * `--per-cpu-threads` adds a process named `CPU` that has each sample again
 * under the CPU that ran it.
 *
 * @see https://github.com/mstange/samply/blob/samply-v0.13.1/samply/src/shared/per_cpu.rs#L115
 */
const isDerivedThread = ({ processType, processName, pid }: Thread): boolean =>
  processType === `comparison` ||
  processType === `merged` ||
  (processName === `CPU` && (pid === `0` || pid === 0))

/**
 * One profile per unit the samples' weights are in, because two units don't
 * sum.
 */
const sampleProfiles = (
  sources: readonly Source[],
  { sampleUnits, product }: ProcessedProfile[`meta`],
): TableProfile[] => {
  const tracing: Source[] = []
  const sizes: Source[] = []
  const samples: Source[] = []
  for (const source of sources) {
    const { weightType } = source.table
    if (weightType === `tracing-ms`) {
      tracing.push(source)
    } else if (weightType === `bytes`) {
      sizes.push(source)
    } else {
      samples.push(source)
    }
  }

  const profiles: TableProfile[] = []
  if (samples.length > 0) {
    profiles.push(sampledProfile(samples, sampleUnits))
  }
  if (tracing.length > 0) {
    profiles.push(weightProfile(tracing, TRACED_TIME_METRIC))
  }
  if (sizes.length > 0) {
    profiles.push(
      weightProfile(
        sizes,
        product === `Ruby/Vernier`
          ? RETAINED_HEAP_METRIC
          : RECORDED_SIZE_METRIC,
      ),
    )
  }
  return profiles
}

/** The time between the events of a trace, as `tracing-ms` weights. */
const TRACED_TIME_METRIC = metricWithPhrases(MILLISECONDS_METRIC, {
  titleNoun: `tracing`,
})

/**
 * `bytes` weights, which the format gives no meaning beyond the unit. Only
 * Vernier is known to record them of memory, in its mode that profiles what an
 * operation retains.
 *
 * @see https://github.com/jhawthorn/vernier/blob/v1.12.0/lib/vernier/output/firefox.rb#L559
 */
const RECORDED_SIZE_METRIC = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `size`,
  pastTenseVerb: `recorded`,
  pastParticipleVerbPhrase: `bytes recorded`,
})

/** A profile whose weights are its only measure. */
const weightProfile = (
  sources: readonly Source[],
  metric: Metric,
  countMetric: Metric | null = null,
): TableProfile => ({
  sources,
  metrics: [metric],
  countMetric,
  weigh: () => (_row, weight, sums, callStack) => {
    sums.counts[callStack]!++
    sums.values[0]![callStack]! += weight
  },
})

const allocationProfiles = (
  jsAllocations: readonly Source[],
  nativeAllocations: readonly Source[],
  importedFrom: unknown,
): TableProfile[] => {
  const profiles: TableProfile[] = []

  const sizes = jsAllocations.filter(
    ({ table }) => table.weightType === `bytes` || table.duration,
  )
  if (sizes.length > 0) {
    profiles.push(weightProfile(sizes, ALLOCATED_HEAP_METRIC, SAMPLES))
  }
  // Vernier records which call stacks allocated without the objects' sizes.
  const counts = jsAllocations.filter(source => !sizes.includes(source))
  if (counts.length > 0) {
    profiles.push({
      sources: counts,
      metrics: [],
      countMetric: qualifiedSamples(`allocation`),
      weigh: () => (_row, weight, sums, callStack) => {
        sums.counts[callStack]! += weight
      },
    })
  }

  if (nativeAllocations.length > 0) {
    // The web app imports each of DHAT's totals as a thread, named for what it
    // measures.
    if (importedFrom === `dhat`) {
      for (const source of nativeAllocations) {
        profiles.push(
          weightProfile(
            [source],
            DHAT_METRICS.get(source.threadName) ?? RECORDED_SIZE_METRIC,
          ),
        )
      }
    } else {
      profiles.push(nativeAllocationProfile(nativeAllocations))
    }
  }
  return profiles
}

/** Bytes each call stack held when it held the most, each at its own time. */
const MAXIMUM_MEMORY_METRIC = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `maximum memory`,
  pastTenseVerb: `held`,
  pastParticipleVerbPhrase: `bytes held at each call stack's own maximum`,
})

/**
 * What each of the threads the web app imports a DHAT profile as measures, by
 * the thread's name.
 *
 * @see https://github.com/firefox-devtools/profiler/blob/f57639ea6c2ac15d43ac8b69f166d4bbeecbf61c/src/profile-logic/import/dhat.ts
 */
const DHAT_METRICS: ReadonlyMap<unknown, Metric> = new Map([
  [`Total Bytes`, ALLOCATED_HEAP_METRIC],
  [`Maximum Bytes`, MAXIMUM_MEMORY_METRIC],
  [`Bytes at Global Max`, PEAK_MEMORY_METRIC],
  [`Bytes at End`, LEAKED_MEMORY_METRIC],
])

const nativeAllocationProfile = (sources: readonly Source[]): TableProfile => {
  const hasAddresses = sources.every(({ table }) => table.memoryAddress)
  return {
    sources,
    metrics: hasAddresses
      ? [ALLOCATED_NATIVE_MEMORY_METRIC, RETAINED_NATIVE_MEMORY_METRIC]
      : [ALLOCATED_NATIVE_MEMORY_METRIC],
    countMetric: SAMPLES,
    weigh: table => {
      const isRetained = retainedAllocations(table)
      return (row, weight, { counts, values }, callStack) => {
        // A negative weight is a deallocation.
        if (weight <= 0) {
          return
        }
        counts[callStack]!++
        values[0]![callStack]! += weight
        if (isRetained[row]) {
          values[1]![callStack]! += weight
        }
      }
    },
  }
}

/**
 * Returns a 1 for each row that allocates an address no later row deallocates.
 */
const retainedAllocations = ({
  weight,
  memoryAddress,
}: SampleTable): Uint8Array => {
  const isRetained = new Uint8Array(memoryAddress?.length ?? 0)
  const addressToRow = new Map<unknown, number>()
  for (let row = 0; row < isRetained.length; row++) {
    const address = memoryAddress![row]
    const bytes = weight?.[row]
    if (!isNumber(bytes)) {
      continue
    }
    if (bytes > 0) {
      isRetained[row] = 1
      addressToRow.set(address, row)
      continue
    }
    const allocation = addressToRow.get(address)
    if (allocation !== undefined) {
      isRetained[allocation] = 0
      addressToRow.delete(address)
    }
  }
  return isRetained
}

/**
 * The tool that recorded the profile.
 *
 * Firefox names the application in `product` (`Firefox`, `Thunderbird`), so the
 * Gecko version or the profiler settings identify it. Wasmtime and samply name
 * the profiled program there and themselves nowhere. Wasmtime declares a type of
 * marker for each call into the host. Samply has a category of its own, and the
 * serializer the two share always sets `sourceCodeIsNotOnSearchfox`.
 *
 * @see https://github.com/mozilla-firefox/firefox/blob/main/tools/profiler/core/platform.cpp
 * @see https://github.com/bytecodealliance/wasmtime/blob/v48.0.11/crates/wasmtime/src/runtime/profiling.rs
 * @see https://github.com/mstange/samply/blob/samply-v0.13.1/fxprof-processed-profile/src/profile.rs#L1040
 */
const originHintOf = ({
  importedFrom,
  misc,
  configuration,
  categories,
  sourceCodeIsNotOnSearchfox,
  markerSchema,
  product,
}: ProcessedProfile[`meta`]): string | undefined => {
  if (isString(importedFrom) && importedFrom) {
    return importedFrom
  }
  if ((isString(misc) && misc.startsWith(`rv:`)) || isRecord(configuration)) {
    return `firefox`
  }
  if (hasNamed(markerSchema, `hostcall`)) {
    return `wasmtime`
  }
  if (sourceCodeIsNotOnSearchfox === true && hasNamed(categories, `User`)) {
    return `samply`
  }
  return isString(product) && product ? product : undefined
}

const hasNamed = (values: unknown, name: string): boolean =>
  isArray(values) && values.some(value => isNamed(value) && value.name === name)

const isNamed = object({ name: isString })
