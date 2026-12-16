/** One line of a unified JVM log. */
export type LogLine = {
  /**
   * The nanoseconds its finest decorator states, on that decorator's clock.
   * Those since 1970 are past the integers a number represents exactly.
   */
  time: bigint | undefined
  level: string | undefined
  tags: readonly string[]
  message: string
}

/** Parses a line with at least one decorator. */
export const parseDecoratedLine = (line: string): LogLine | undefined => {
  const match = DECORATED_LINE.exec(line)
  if (!match) {
    return undefined
  }

  const {
    date,
    seconds,
    millis,
    nanos,
    host,
    level,
    // A lone decorator without a comma fits a host name and one tag alike.
    tags = host,
  } = match.groups!
  return {
    time: parseTime({ date, seconds, millis, nanos }),
    level,
    tags: tags?.split(`,`) ?? [],
    message: line.slice(match[0].length),
  }
}

const DATE = String.raw`\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[.,]\d{3}[+-]\d{4}`

/**
 * The decorators, in the only order HotSpot writes them, each padded to the
 * widest value written so far. See
 * https://github.com/openjdk/jdk/blob/jdk-27%2B35/src/hotspot/share/logging/logDecorators.hpp.
 *
 * A repeated clock decorator captures its last value. That one counts from the
 * JVM's start, which a change of the system's clock leaves alone.
 *
 * A message has at most 5 tags. See
 * https://github.com/openjdk/jdk/blob/jdk-27%2B35/src/hotspot/share/logging/logTag.hpp.
 * An unbounded repeat would overflow the regex engine's stack on a long list.
 */
const DECORATED_LINE = new RegExp(
  [
    String.raw`^(?=\[)`,
    String.raw`(?:\[(?<date>${DATE}) *\]){0,2}`,
    String.raw`(?:\[(?<seconds>\d{1,18}[.,]\d{3})s *\])?`,
    String.raw`(?:\[(?<millis>\d{1,18})ms *\]){0,2}`,
    String.raw`(?:\[(?<nanos>\d{1,19})ns *\]){0,2}`,
    String.raw`(?:\[(?<host>(?!\d+ *\]|(?:trace|debug|info|warning|error) *\])[\w.\-]+) *\])?`,
    String.raw`(?:\[\d+ *\]){0,2}`,
    String.raw`(?:\[(?<level>trace|debug|info|warning|error) *\])?`,
    String.raw`(?:\[(?<tags>[a-z0-9_]+(?:,[a-z0-9_]+){0,4}) *\])?`,
    `(?: |$)`,
  ].join(``),
  `u`,
)

/** Reads the finest of a line's clocks. */
const parseTime = ({
  date,
  seconds,
  millis,
  nanos,
}: Record<`date` | `seconds` | `millis` | `nanos`, string | undefined>):
  bigint | undefined => {
  if (nanos !== undefined) {
    return BigInt(nanos)
  }
  if (millis !== undefined) {
    return BigInt(millis) * NANOSECONDS_PER_MILLISECOND
  }
  if (seconds !== undefined) {
    // Three decimals follow a separator, which is the locale's.
    return BigInt(seconds.replace(/[.,]/u, ``)) * NANOSECONDS_PER_MILLISECOND
  }
  if (date === undefined) {
    return undefined
  }
  // ECMAScript's date format separates a time zone's hours and minutes.
  const milliseconds = Date.parse(
    `${date.slice(0, -2).replace(`,`, `.`)}:${date.slice(-2)}`,
  )
  return Number.isNaN(milliseconds)
    ? undefined
    : BigInt(milliseconds) * NANOSECONDS_PER_MILLISECOND
}

const NANOSECONDS_PER_MILLISECOND = 1_000_000n

/**
 * Matches a message of the collector or of a safepoint that no other program is
 * likely to write.
 */
export const isGcMessage = (message: string): boolean =>
  GC_MESSAGE.test(message)

const GC_MESSAGE =
  /^(?:GC\(\d+\) (?:[OYy]: )?(?:Pause |Concurrent |(?:Garbage|Major|Minor) Collection|(?:Full|Incremental) GC \(|Using )|Using (?:Serial|Parallel|G1|Shenandoah|Epsilon|The Z Garbage Collector|Concurrent Mark Sweep)$|Safepoint "\w+", Time since last: |Application time: \d+[.,]\d+ seconds$|Entering safepoint region: |Total time for which application threads were stopped: )/u

/**
 * Matches the first message of a log written without decorators, which is the
 * collector's first initialization message or a collection.
 */
export const isOpeningMessage = (message: string): boolean =>
  isGcMessage(message) || OPENING_MESSAGE.test(message)

const OPENING_MESSAGE =
  /^(?:CardTable entry size: \d+|Initializing The Z Garbage Collector|Heap [Rr]egion [Ss]ize: \d+[KM]|Regions: \d+ x \d+[KM]|Heuristics ergonomically sets .+)$/u
