import { countMetricOf, metricWithPhrases } from './metric.ts'
import type {
  CountMetric,
  Metric,
  MetricImprovement,
  MetricPhrases,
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

/**
 * Samples of one kind among several a profiler takes (e.g. `wall clock`),
 * which headings and columns name with the qualifier and prose calls samples.
 */
export const qualifiedSamples = (qualifier: string): CountMetric =>
  metricWithPhrases(SAMPLES, {
    titleNoun: `${qualifier} sample`,
    columnNoun: `${qualifier} samples`,
  })

const timeMetric = (milliseconds: number): Metric => ({
  type: `time`,
  milliseconds,
  improvement: `decrease`,
  phrases: {
    titleNoun: `CPU`,
    columnNoun: `time`,
    proseNoun: `time`,
    pastTenseVerb: `took`,
    pastParticipleVerbPhrase: `time spent`,
  },
})

export const NANOSECONDS_METRIC = timeMetric(1e-6)
export const MICROSECONDS_METRIC = timeMetric(0.001)
export const MILLISECONDS_METRIC = timeMetric(1)
export const SECONDS_METRIC = timeMetric(1000)

/**
 * Wall-clock time, named because a bare time unit titles a profile `sampling`.
 */
export const WALL_TIME_METRIC: Metric = metricWithPhrases(MICROSECONDS_METRIC, {
  titleNoun: `wall time`,
  pastParticipleVerbPhrase: `wall time spent`,
})

/** Time a thread stayed parked. */
export const THREAD_PARK_TIME_METRIC: Metric = metricWithPhrases(
  NANOSECONDS_METRIC,
  {
    titleNoun: `thread park`,
    pastTenseVerb: `parked`,
    pastParticipleVerbPhrase: `time parked`,
  },
)

/** Time spent blocked acquiring a lock. */
export const LOCK_CONTENTION_TIME_METRIC: Metric = metricWithPhrases(
  NANOSECONDS_METRIC,
  {
    titleNoun: `lock contention`,
    pastTenseVerb: `blocked`,
    pastParticipleVerbPhrase: `time blocked`,
  },
)

/** Time spent blocked in contention, as Go's block and mutex profiles record. */
const CONTENTION_TIME_METRIC: Metric = metricWithPhrases(NANOSECONDS_METRIC, {
  titleNoun: `contention`,
  pastTenseVerb: `blocked`,
  pastParticipleVerbPhrase: `time blocked`,
})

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

/** Bytes allocated outside the managed heap. */
export const ALLOCATED_NATIVE_MEMORY_METRIC: Metric = metricWithPhrases(
  BYTES_METRIC,
  {
    titleNoun: `allocated native memory`,
    pastParticipleVerbPhrase: `native bytes allocated`,
  },
)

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
  const phrases = NAME_PHRASES.get(metric.type)?.get(name.toLowerCase())
  return {
    ...(phrases ? metricWithPhrases(metric, phrases) : metric),
    improvement: improvement ?? metric.improvement,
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
 * The phrases for the metric names profilers write, for a name that states
 * more than its unit does (e.g. `alloc_space` states what the bytes are). Add a
 * name when a committed input writes it and its unit's default phrases misstate
 * it. Keyed by the metric type the phrases fit, so a name matches only the
 * units of that type. Within that type it matches every unit (e.g.
 * `alloc_space` in kilobytes keeps kilobytes).
 */
const NAME_PHRASES: ReadonlyMap<
  Metric[`type`],
  ReadonlyMap<string, Partial<MetricPhrases>>
> = new Map([
  [
    `time`,
    new Map<string, Partial<MetricPhrases>>([
      // A name that is only a time unit states nothing about what was
      // measured, so call it a "sampling" profile.
      ...[...UNIT_METRICS]
        .filter(([, metric]) => metric.type === `time`)
        .map(([alias]) => [alias, { titleNoun: `sampling` }] as const),
      [`block_time`, LOCK_CONTENTION_TIME_METRIC.phrases],
      [`delay`, CONTENTION_TIME_METRIC.phrases],
      [`wall`, WALL_TIME_METRIC.phrases],
    ]),
  ],
  [
    `size`,
    new Map<string, Partial<MetricPhrases>>([
      [`alloc_space`, ALLOCATED_HEAP_METRIC.phrases],
      [`inuse_space`, RETAINED_HEAP_METRIC.phrases],
      [`space`, SAMPLED_HEAP_METRIC.phrases],
    ]),
  ],
])
