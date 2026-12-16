import plur from 'plur'
import { formatConjunction, toOneLine } from '../helpers/format.ts'
import type { Logger } from '../logger.ts'

export type Metric = (
  | {
      type: `time`

      /** The number of milliseconds this time unit takes up. */
      milliseconds: number

      clock: MetricClock
    }
  | {
      type: `size`

      /** The number of bytes this space unit takes up. */
      bytes: number
    }
  | {
      /**
       * A metric in a unit with no known scale, formatted as a bare count.
       * {@link MetricPhrases.columnNoun} (a plural noun, e.g. `instructions`)
       * names the unit in table headers.
       */
      type: `count`

      /**
       * The singular noun following a count in prose, pluralized by the count
       * (e.g. `cycle` → "84 cycles"). For a metric counting occurrences of the
       * event its verb already names, use `time` → "slept 84 times".
       */
      proseUnit: string

      /** The plural of {@link proseUnit}, where the profiler states it. */
      proseUnitPlural?: string
    }
) & {
  phrases: MetricPhrases
  improvement: MetricImprovement
}

export type TimeMetric = Extract<Metric, { type: `time` }>
export type CountMetric = Extract<Metric, { type: `count` }>

/**
 * Which clock the profiler states it measured a time with.
 *
 * Every core adds to CPU time at once, and a waiting thread adds nothing. Wall
 * time passes whether or not a thread runs. A metric titled "CPU" can have an
 * `unknown` clock, because V8's CPU profiles include idle time.
 */
export type MetricClock = `cpu` | `wall` | `unknown`

/**
 * Which direction of change in a metric's value is an improvement.
 *
 * A profiler records what a program consumed, so a smaller value is a better
 * one for every unit this package recognizes. `increase` is for a metric
 * measuring something a program produces, and `unknown` for a metric whose
 * profiler named a unit this package cannot classify, where a diff states the
 * direction of each change and calls neither better nor worse.
 */
export type MetricImprovement = `decrease` | `increase` | `unknown`

export type MetricPhrases = {
  /** A noun to use in headings, like "CPU", "heap", etc. */
  titleNoun: string

  /** A noun to use in columns like "time", "size", etc. */
  columnNoun: string

  /**
   * A noun to use in prose like "time", "samples", etc. It is shorter than
   * {@link columnNoun} where the title already states the qualifier it drops
   * (e.g. "samples" for "wall clock samples").
   */
  proseNoun: string

  /** A verb to use in prose like "spent", "allocated", etc. */
  pastTenseVerb: string

  /** A verb phrase to use in prose like "time spent", "bytes allocated", etc. */
  pastParticipleVerbPhrase: string
}

type CountMetricOptions = {
  /**
   * An occurrence the profiled program incurs is a cost, so fewer of them is an
   * improvement. An occurrence it achieves (a cache hit, a completed request)
   * improves as it grows.
   */
  improvement: MetricImprovement

  /** The plural of the noun, where the profiler states it. */
  plural?: string
}

/**
 * The metric for a count of things, named by the singular noun for one of them
 * (e.g. `entry`, `object`, `contention`), phrased as "recorded".
 *
 * A profiler that counts occurrences of a named event instead of sampling the
 * call stack records them under that event's noun, so the output states no
 * rate per a sample the profiler never took.
 */
export const countMetricOf = (
  noun: string,
  { improvement, plural: statedPlural }: CountMetricOptions,
): CountMetric => {
  const plural = statedPlural ?? plur(noun, 2)
  return {
    type: `count`,
    proseUnit: noun,
    ...(statedPlural !== undefined && { proseUnitPlural: statedPlural }),
    improvement,
    phrases: {
      titleNoun: noun,
      columnNoun: plural,
      proseNoun: plural,
      pastTenseVerb: `recorded`,
      pastParticipleVerbPhrase: `${plural} recorded`,
    },
  }
}

export const metricWithPhrases = <M extends Metric>(
  metric: M,
  phrases: Partial<MetricPhrases>,
): M => ({ ...metric, phrases: { ...metric.phrases, ...phrases } })

export type DiffMetric = {
  metric: Metric
  baseIndex: number
  currentIndex: number
}

export const matchDiffedMetrics = (
  baseMetrics: Metric[],
  currentMetrics: Metric[],
): DiffMetric[] => {
  const matchedMetrics: DiffMetric[] = []
  const matchedCurrentIndexes = new Set<number>()
  for (let baseIndex = 0; baseIndex < baseMetrics.length; baseIndex++) {
    for (
      let currentIndex = 0;
      currentIndex < currentMetrics.length;
      currentIndex++
    ) {
      if (
        !matchedCurrentIndexes.has(currentIndex) &&
        metricsEqual(baseMetrics[baseIndex]!, currentMetrics[currentIndex]!)
      ) {
        matchedMetrics.push({
          metric: baseMetrics[baseIndex]!,
          baseIndex,
          currentIndex,
        })
        matchedCurrentIndexes.add(currentIndex)
        break
      }
    }
  }
  return matchedMetrics
}

export const warnUnmatchedMetrics = (
  baseMetrics: Metric[],
  currentMetrics: Metric[],
  matchedMetrics: DiffMetric[],
  logger: Logger,
): void => {
  warnSideUnmatchedMetrics(
    `base`,
    baseMetrics.filter(
      (_, index) =>
        !matchedMetrics.some(({ baseIndex }) => baseIndex === index),
    ),
    logger,
  )
  warnSideUnmatchedMetrics(
    `current`,
    currentMetrics.filter(
      (_, index) =>
        !matchedMetrics.some(({ currentIndex }) => currentIndex === index),
    ),
    logger,
  )
}

const warnSideUnmatchedMetrics = (
  side: string,
  metrics: Metric[],
  logger: Logger,
): void => {
  if (metrics.length > 0) {
    logger.warn?.(
      `diff omits metrics only the ${side} side measures, got: ${formatConjunction(
        metrics.map(metric =>
          toOneLine(metric.phrases.pastParticipleVerbPhrase),
        ),
      )}`,
    )
  }
}

export const matchDiffedMetric = (
  base: Metric | null,
  current: Metric | null,
): Metric | null =>
  base && current && metricsEqual(base, current) ? base : null

/**
 * Metrics that disagree on which direction is an improvement are unequal
 * whatever their units, because a diff pairing them would rank every change by
 * one side's direction alone. Metrics that differ only in their clock are equal,
 * because one profiler can state the clock for one input and not for another.
 */
export const metricsEqual = (left: Metric, right: Metric): boolean => {
  if (
    left.type !== right.type ||
    left.improvement !== right.improvement ||
    !phrasesEqual(left.phrases, right.phrases)
  ) {
    return false
  }

  // The types are equal, but TypeScript narrows only `left`.
  switch (left.type) {
    case `time`:
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      return left.milliseconds === (right as typeof left).milliseconds
    case `size`:
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      return left.bytes === (right as typeof left).bytes
    case `count`:
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      return left.proseUnit === (right as typeof left).proseUnit
  }
}

const phrasesEqual = (left: MetricPhrases, right: MetricPhrases): boolean =>
  left.titleNoun === right.titleNoun &&
  left.columnNoun === right.columnNoun &&
  left.proseNoun === right.proseNoun &&
  left.pastTenseVerb === right.pastTenseVerb &&
  left.pastParticipleVerbPhrase === right.pastParticipleVerbPhrase
