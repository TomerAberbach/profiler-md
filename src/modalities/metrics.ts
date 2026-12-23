import { countMetricOf, metricWithPhrases } from './metric.ts'
import type {
  CountMetric,
  Metric,
  MetricClock,
  MetricImprovement,
  MetricPhrases,
  TimeMetric,
} from './metric.ts'
import { nameOrUnnamed } from './name.ts'

/** What one count measures for a profiler that samples the call stack. */
export const SAMPLES: CountMetric = metricWithPhrases(
  countMetricOf(`sample`, { improvement: `decrease` }),
  {
    titleNoun: `sampling`,
    pastTenseVerb: `collected`,
    pastParticipleVerbPhrase: `samples collected`,
  },
)

/** What one count measures for a profiler that records every call. */
export const CALLS: CountMetric = countMetricOf(`call`, {
  improvement: `decrease`,
})

/**
 * Samples of one kind among several a profiler takes (e.g. `wall clock`),
 * which headings and columns name with the qualifier and prose calls samples.
 */
export const qualifiedSamples = (qualifier: string): CountMetric =>
  metricWithPhrases(SAMPLES, {
    titleNoun: `${qualifier} sample`,
    columnNoun: `${qualifier} samples`,
  })

/** Samples of every thread, whether it was running or blocked. */
export const WALL_CLOCK_SAMPLES = qualifiedSamples(`wall clock`)

const timeMetric = (milliseconds: number): TimeMetric => ({
  type: `time`,
  milliseconds,
  clock: `unknown`,
  improvement: `decrease`,
  phrases: {
    titleNoun: `CPU`,
    columnNoun: `time`,
    proseNoun: `time`,
    pastTenseVerb: `spent`,
    pastParticipleVerbPhrase: `time spent`,
  },
})

export const NANOSECONDS_METRIC = timeMetric(1e-6)
export const MICROSECONDS_METRIC = timeMetric(0.001)
export const MILLISECONDS_METRIC = timeMetric(1)
export const SECONDS_METRIC = timeMetric(1000)

export const CPU_TIME_METRIC: TimeMetric = {
  ...NANOSECONDS_METRIC,
  clock: `cpu`,
}

/**
 * Wall-clock time, named because a bare time unit titles a profile `sampling`.
 */
export const WALL_TIME_METRIC: TimeMetric = metricWithPhrases(
  { ...MICROSECONDS_METRIC, clock: `wall` },
  {
    titleNoun: `wall time`,
    pastParticipleVerbPhrase: `wall time spent`,
  },
)

export const OFF_CPU_TIME_METRIC: TimeMetric = metricWithPhrases(
  { ...MICROSECONDS_METRIC, clock: `wall` },
  {
    titleNoun: `off-CPU time`,
    pastTenseVerb: `waited`,
    pastParticipleVerbPhrase: `time spent off a CPU`,
  },
)

export const THREAD_PARK_TIME_METRIC: TimeMetric = metricWithPhrases(
  { ...NANOSECONDS_METRIC, clock: `wall` },
  {
    titleNoun: `thread park`,
    pastTenseVerb: `parked`,
    pastParticipleVerbPhrase: `time parked`,
  },
)

export const LOCK_CONTENTION_TIME_METRIC: TimeMetric = metricWithPhrases(
  { ...NANOSECONDS_METRIC, clock: `wall` },
  {
    titleNoun: `lock contention`,
    pastTenseVerb: `blocked`,
    pastParticipleVerbPhrase: `time blocked`,
  },
)

/** Time spent blocked in contention, as Go's block and mutex profiles record. */
const CONTENTION_TIME_METRIC: TimeMetric = metricWithPhrases(
  { ...NANOSECONDS_METRIC, clock: `wall` },
  {
    titleNoun: `contention`,
    pastTenseVerb: `blocked`,
    pastParticipleVerbPhrase: `time blocked`,
  },
)

const sizeMetric = (bytes: number): Metric => ({
  type: `size`,
  bytes,
  improvement: `decrease`,
  phrases: {
    titleNoun: `heap`,
    columnNoun: `size`,
    proseNoun: `size`,
    pastTenseVerb: `allocated`,
    pastParticipleVerbPhrase: `bytes allocated`,
  },
})

export const BYTES_METRIC = sizeMetric(1)
const KILOBYTES_METRIC = sizeMetric(1 << 10)
export const MEGABYTES_METRIC = sizeMetric(1 << 20)
const GIGABYTES_METRIC = sizeMetric(1 << 30)

/** Bytes allocated over the profile. */
export const ALLOCATED_HEAP_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `allocated heap`,
})

/**
 * Bytes a sampling heap profiler reports, which it may limit to the objects
 * still alive, by options the profile does not record.
 */
export const SAMPLED_HEAP_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  pastTenseVerb: `recorded`,
  pastParticipleVerbPhrase: `bytes recorded`,
})

/** Bytes allocated and still retained when the profile was captured. */
export const RETAINED_HEAP_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `retained heap`,
  pastTenseVerb: `retained`,
  pastParticipleVerbPhrase: `bytes retained`,
})

/** Bytes of the pages a program has mapped, whatever it uses them for. */
export const MAPPED_PAGES_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `mapped pages`,
  pastTenseVerb: `held`,
  pastParticipleVerbPhrase: `bytes of mapped pages held`,
})

/** Bytes allocated outside the managed heap. */
export const ALLOCATED_NATIVE_MEMORY_METRIC: Metric = metricWithPhrases(
  BYTES_METRIC,
  {
    titleNoun: `allocated native memory`,
    pastParticipleVerbPhrase: `native bytes allocated`,
  },
)

/** Bytes allocated outside the managed heap and never freed while recording. */
export const RETAINED_NATIVE_MEMORY_METRIC: Metric = metricWithPhrases(
  BYTES_METRIC,
  {
    titleNoun: `retained native memory`,
    pastTenseVerb: `retained`,
    pastParticipleVerbPhrase: `native bytes retained`,
  },
)

/**
 * How much more memory an allocator had in use after the calls than before them.
 * It is negative where the calls freed more than they allocated.
 */
export const MEMORY_GROWTH_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `memory growth`,
  columnNoun: `memory growth`,
  proseNoun: `memory growth`,
  pastTenseVerb: `raised memory use by`,
  pastParticipleVerbPhrase: `memory growth`,
})

/** Bytes live at the moment the profile's total memory was highest. */
export const PEAK_MEMORY_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `peak memory`,
  pastTenseVerb: `held`,
  pastParticipleVerbPhrase: `bytes held at peak memory`,
})

/** Bytes still live when the profile ended. */
export const LEAKED_MEMORY_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `leaked memory`,
  pastTenseVerb: `leaked`,
  pastParticipleVerbPhrase: `bytes never freed`,
})

/** Bytes that calls such as `memcpy` copied. */
export const COPIED_MEMORY_METRIC: Metric = metricWithPhrases(BYTES_METRIC, {
  titleNoun: `copied memory`,
  pastTenseVerb: `copied`,
  pastParticipleVerbPhrase: `bytes copied`,
})

/**
 * CPU cycles, counted rather than timed, because converting cycles to time
 * needs a clock frequency the profile omits.
 */
export const CPU_CYCLES_METRIC: CountMetric = {
  type: `count`,
  proseUnit: `cycle`,
  improvement: `decrease`,
  phrases: {
    titleNoun: `CPU cycles`,
    columnNoun: `CPU cycles`,
    proseNoun: `CPU cycles`,
    pastTenseVerb: `recorded`,
    pastParticipleVerbPhrase: `CPU cycles recorded`,
  },
}

/** Threads entering uninterruptible sleep, counted per entry. */
export const UNINTERRUPTIBLE_SLEEPS_METRIC: CountMetric = {
  type: `count`,
  proseUnit: `time`,
  improvement: `decrease`,
  phrases: {
    titleNoun: `uninterruptible sleep`,
    columnNoun: `sleeps`,
    proseNoun: `sleeps`,
    pastTenseVerb: `slept`,
    pastParticipleVerbPhrase: `uninterruptible sleeps entered`,
  },
}

/** Threads entering interruptible sleep, counted per entry. */
export const INTERRUPTIBLE_SLEEPS_METRIC: CountMetric = metricWithPhrases(
  UNINTERRUPTIBLE_SLEEPS_METRIC,
  {
    titleNoun: `interruptible sleep`,
    pastParticipleVerbPhrase: `interruptible sleeps entered`,
  },
)

/**
 * The metric for the name and unit a profiler writes for its values.
 *
 * The unit selects the scale from {@link UNIT_METRICS}. The name selects
 * phrases from {@link NAME_PHRASES} where that table contains it. A unit
 * missing from {@link UNIT_METRICS} becomes a count in that unit, named
 * verbatim, because a string the profiler chose states no grammatical number to
 * inflect from.
 *
 * Such a unit also states nothing about which direction of change is an
 * improvement, so pass {@link MetricImprovement} wherever the profiler's own
 * documentation states what its values measure.
 */
export const parseMetric = ({
  name,
  unit,
  improvement,
}: {
  name: string
  unit: string

  /** Overrides the direction derived from {@link unit}. */
  improvement?: MetricImprovement
}): Metric => {
  const noun = nameOrUnnamed(name)
  const metric: Metric = UNIT_METRICS.get(unit.toLowerCase()) ?? {
    type: `count`,
    proseUnit: unit,
    improvement: `unknown`,
    phrases: {
      titleNoun: noun,
      columnNoun: noun,
      proseNoun: noun,
      pastTenseVerb: `recorded`,
      pastParticipleVerbPhrase: `${noun} recorded`,
    },
  }
  return {
    ...namedMetric(metric, name.toLowerCase()),
    improvement: improvement ?? metric.improvement,
  }
}

/** The metric with what its lowercase name states beyond its unit. */
const namedMetric = (metric: Metric, name: string): Metric => {
  switch (metric.type) {
    case `time`: {
      const named = TIME_NAMES.get(name)
      return named
        ? metricWithPhrases({ ...metric, clock: named.clock }, named.phrases)
        : metric
    }
    case `size`:
      return metricWithPhrases(metric, SIZE_NAMES.get(name)?.phrases ?? {})
    case `count`:
      return metric
  }
}

/** A count of occurrences the profiler leaves unnamed, speedscope's `none`. */
const OCCURRENCES_METRIC: CountMetric = metricWithPhrases(
  // A profiler stating its values have no unit states nothing about what they
  // measure, so a diff ranks neither direction of change as better or worse.
  countMetricOf(`occurrence`, { improvement: `unknown` }),
  { titleNoun: `count` },
)

/**
 * The metric, with its default phrases, for each spelling of a unit that a
 * profiler writes in a supported format. Add a spelling when a committed input
 * writes it. What the value measures beyond its unit comes from the name.
 */
const UNIT_METRICS: ReadonlyMap<string, Metric> = new Map<string, Metric>([
  [`nanoseconds`, NANOSECONDS_METRIC],
  [`nanosecond`, NANOSECONDS_METRIC],
  [`nanos`, NANOSECONDS_METRIC],
  [`ns`, NANOSECONDS_METRIC],

  [`microseconds`, MICROSECONDS_METRIC],
  [`microsecond`, MICROSECONDS_METRIC],
  [`micros`, MICROSECONDS_METRIC],
  [`us`, MICROSECONDS_METRIC],
  [`μs`, MICROSECONDS_METRIC],
  // The micro sign (U+00B5), where the spelling above has the Greek letter.
  [`µs`, MICROSECONDS_METRIC],

  [`milliseconds`, MILLISECONDS_METRIC],
  [`millisecond`, MILLISECONDS_METRIC],
  [`millis`, MILLISECONDS_METRIC],
  [`ms`, MILLISECONDS_METRIC],

  [`seconds`, SECONDS_METRIC],
  [`second`, SECONDS_METRIC],
  [`secs`, SECONDS_METRIC],
  [`sec`, SECONDS_METRIC],
  [`s`, SECONDS_METRIC],

  [`bytes`, BYTES_METRIC],
  [`byte`, BYTES_METRIC],
  [`b`, BYTES_METRIC],

  [`kilobytes`, KILOBYTES_METRIC],
  [`kilobyte`, KILOBYTES_METRIC],
  [`kbytes`, KILOBYTES_METRIC],
  [`kbyte`, KILOBYTES_METRIC],
  [`kb`, KILOBYTES_METRIC],

  [`megabytes`, MEGABYTES_METRIC],
  [`megabyte`, MEGABYTES_METRIC],
  [`mbytes`, MEGABYTES_METRIC],
  [`mbyte`, MEGABYTES_METRIC],
  [`mb`, MEGABYTES_METRIC],

  [`gigabytes`, GIGABYTES_METRIC],
  [`gigabyte`, GIGABYTES_METRIC],
  [`gbytes`, GIGABYTES_METRIC],
  [`gbyte`, GIGABYTES_METRIC],
  [`gb`, GIGABYTES_METRIC],

  [`none`, OCCURRENCES_METRIC],
])

/**
 * The clock and the phrases for the names profilers write for a time, for a name
 * that states more than its unit does (e.g. `wall` states what the nanoseconds
 * are). Add a name when a committed input writes it and its unit's defaults
 * misstate it. A name matches every time unit (e.g. `wall` in milliseconds keeps
 * milliseconds).
 */
const TIME_NAMES: ReadonlyMap<string, TimeName> = new Map<string, TimeName>([
  // A name that is only a time unit states nothing about what was measured, so
  // call it a "sampling" profile.
  ...[...UNIT_METRICS]
    .filter(([, metric]) => metric.type === `time`)
    .map(
      ([alias]) =>
        [
          alias,
          { clock: `unknown`, phrases: { titleNoun: `sampling` } },
        ] as const,
    ),
  [`block_time`, LOCK_CONTENTION_TIME_METRIC],
  [`cpu`, CPU_TIME_METRIC],
  [`delay`, CONTENTION_TIME_METRIC],
  [`wall`, WALL_TIME_METRIC],
])

type TimeName = { clock: MetricClock; phrases: Partial<MetricPhrases> }

/** Like {@link TIME_NAMES}, for the names profilers write for a size. */
const SIZE_NAMES: ReadonlyMap<string, { phrases: MetricPhrases }> = new Map([
  [`alloc_space`, ALLOCATED_HEAP_METRIC],
  [`inuse_space`, RETAINED_HEAP_METRIC],
  [`space`, SAMPLED_HEAP_METRIC],
])
