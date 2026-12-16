import { countMetricOf } from '../../modalities/metric.ts'
import type { Metric } from '../../modalities/metric.ts'
import type {
  TraceAttribute,
  TraceReading,
  TraceSpan,
} from '../../modalities/trace/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The Rocq prover's `-profile`, which traces Rocq checking one file.
 *
 * @see https://github.com/rocq-prover/rocq/blob/V9.3.0/lib/newProfile.ml
 */
export const rocqOriginSpec = {
  id: `rocq`,
  title: `Rocq`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  // Rocq begins every trace with a span of the whole run, whose `fname`
  // argument is the trace's filename.
  isMarkerTraceEvent: ({ type, name, arguments: args }) =>
    type === `span` && name === `process` && typeof args?.fname === `string`,
  categorizeEntry: categorizeGenericEntry,
  // Every event is Rocq at work on the file.
  categorizeTraceEvent: ({ name }) =>
    name === `parse_command` ? `parsing` : `compilation`,
  normalizeTraceEvent: event => {
    if (event.type !== `span` || !isWords(event.arguments?.major_words)) {
      return event
    }
    const { heap_words: heapWords, ...args } = event.arguments
    const normalized = withAttributes(event, args)
    return typeof heapWords === `number`
      ? { event: normalized, readings: [heapSizeAtEnd(event, heapWords)] }
      : normalized
  },
} as const satisfies OriginSpec

const withAttributes = (
  span: TraceSpan,
  {
    cmd,
    major_words: majorWords,
    minor_words: minorWords,
    major_collect: majorCollections,
    minor_collect: minorCollections,
    instr: instructions,
    ...rest
  }: Readonly<Record<string, unknown>>,
): TraceSpan => ({
  ...span,
  // Rocq writes how much each counter grew during the span, so an amount
  // includes those of the spans nested in it.
  attributes: [
    ...commandAttributes(cmd),
    ...amountAttributes(`major_words`, wordsOf(majorWords), WORDS_METRIC),
    ...amountAttributes(`minor_words`, wordsOf(minorWords), WORDS_METRIC),
    ...amountAttributes(`major_collect`, majorCollections, COLLECTIONS_METRIC),
    ...amountAttributes(`minor_collect`, minorCollections, COLLECTIONS_METRIC),
    ...amountAttributes(`instr`, instructions, INSTRUCTIONS_METRIC),
  ],
  arguments: rest,
})

const commandAttributes = (cmd: unknown): TraceAttribute[] =>
  typeof cmd === `string`
    ? [{ key: `cmd`, value: cmd.replace(COMMAND, `$<text>`) }]
    : []

/**
 * A command's character range in the file and the start of its source text, e.g.
 * `Chars 43 - 49 [Proof.] `. An edit to the file moves every later command's
 * range, so only the text pairs a command across a diff.
 *
 * @see https://github.com/rocq-prover/rocq/blob/V9.3.0/vernac/topfmt.ml#L438
 */
const COMMAND = /^Chars \d+ - \d+ \[(?<text>.*)\] $/su

const amountAttributes = (
  key: string,
  amount: unknown,
  metric: Metric,
): TraceAttribute[] =>
  typeof amount === `number` ? [{ key, value: { amount, metric } }] : []

const wordsOf = (value: unknown): number | undefined =>
  isWords(value) ? Number.parseFloat(value) : undefined

/** Whether a value is a number of words as Rocq writes it, e.g. `7.13E+04 w`. */
const isWords = (value: unknown): value is string =>
  typeof value === `string` && WORDS.test(value)

const WORDS = /^\d+(?:\.\d+)?(?:E[+-]\d+)? w$/u

const heapSizeAtEnd = (
  { start, duration, thread }: TraceSpan,
  words: number,
): TraceReading => ({
  type: `reading`,
  gauge: `Heap size`,
  thread,
  metric: WORDS_METRIC,
  time:
    start === undefined || duration === undefined
      ? undefined
      : start + duration,
  value: words,
})

const WORDS_METRIC = countMetricOf(`word`, { improvement: `decrease` })

const COLLECTIONS_METRIC = countMetricOf(`collection`, {
  improvement: `decrease`,
})

const INSTRUCTIONS_METRIC = countMetricOf(`instruction`, {
  improvement: `decrease`,
})
