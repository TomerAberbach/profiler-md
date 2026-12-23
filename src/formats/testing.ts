import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, inject } from 'vitest'
import type { CallStackProfile } from '../modalities/call-stack-profile/index.ts'
import { SAMPLES } from '../modalities/metrics.ts'
import type { NormalizedProfileToMdOptions } from '../options.ts'
import { ORIGIN_CANDIDATES_LOG } from '../testing.ts'
import { aggregatePreparedInputs, prepareParsedInput } from './aggregate.ts'
import { parseExampleFilename } from './examples.ts'
import { formatAggregatedInputs } from './format.ts'
import type { Format } from './index.ts'
import { parseBinaryStream, parseDecoded } from './parse.ts'
import type { ParseResult } from './parse.ts'
import type {
  BinaryFormatSpec,
  FormatSpec,
  JsonFormatSpec,
  RecordTally,
} from './spec.ts'

declare module 'vitest' {
  // Module augmentation only merges through an interface.
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface ProvidedContext {
    inputs: string[]
  }
}

/**
 * The partition of a format's committed inputs the current project handles (see
 * vitest.config.ts). A format's inputs may span several projects, so a test over
 * them must never read the input directory.
 */
export const injectedInputs = (): string[] => inject(`inputs`)

export const readInput = (filename: string): Buffer =>
  readFileSync(inputPath(filename))

export const inputPath = (filename?: string): string =>
  path.join(
    import.meta.dirname,
    `../../examples/input`,
    ...(filename ? [filename] : []),
  )

/**
 * The lines auto-detecting a committed input logs, given the Markdown it
 * converted to. The origin is the one the filename records, and how it is
 * detected varies per input. An input with no profiling data logs no origin.
 */
export const detectionLogs = (filename: string, md: string): unknown[] => {
  const { format, origin } = parseExampleFilename(filename)
  const logs: unknown[] = [`info: detected format: ${format}`]
  if (!md.startsWith(`No profiles were recorded.`)) {
    logs.push(
      ORIGIN_CANDIDATES_LOG,
      expect.stringMatching(
        new RegExp(`^info: (?:detected|fallback) origin: ${origin}$`, `u`),
      ),
      expect.stringMatching(/^debug: /u),
    )
  }
  return logs
}

/**
 * The warnings converting a committed input logs. Only a profiler bug the input
 * reflects, a profiler killed before it finished writing, or events its format's
 * parser leaves unread cause one.
 */
export const inputWarnings = (filename: string): readonly string[] =>
  INPUT_WARNINGS.get(filename) ?? []

const INPUT_WARNINGS: ReadonlyMap<string, readonly string[]> = new Map([
  // The Dart VM records the end of loading a script and never its begin:
  // https://github.com/dart-lang/sdk/blob/3.14.4/runtime/bin/main_impl.cc
  [
    `dart.dart.base.trace-event.json`,
    [`warn: skipped 1 end event ending nothing begun`],
  ],
  [
    `dart.dart.current.trace-event.json`,
    [`warn: skipped 1 end event ending nothing begun`],
  ],
  // V8's sampling heap profiler returns a sample whose node the call tree omits:
  // https://issues.chromium.org/issues/566593637
  [
    `javascript.chrome.base.heapprofile`,
    [
      `warn: skipped 1 sample referencing a missing node, whose 16.8\u{A0}KiB stay out of the totals`,
    ],
  ],
  [
    `javascript.node.base.heapprofile`,
    [
      `warn: skipped 1 sample referencing a missing node, whose 1.47\u{A0}MiB stay out of the totals`,
    ],
  ],
  // https://github.com/TomerAberbach/profiler-md/issues/752
  [
    `javascript.node.events.base.v8.log`,
    [
      `warn: skipped 14,404 map-create records of an unsupported type`,
      `warn: skipped 14,460 map-details records of an unsupported type`,
    ],
  ],
  [
    `javascript.node.events.current.v8.log`,
    [
      `warn: skipped 14,439 map-create records of an unsupported type`,
      `warn: skipped 14,496 map-details records of an unsupported type`,
    ],
  ],
  [
    `javascript.node.killed.base.trace-event.json`,
    [`warn: the input ends before the end of its JSON document`],
  ],
  [
    `javascript.node.killed.current.trace-event.json`,
    [`warn: the input ends before the end of its JSON document`],
  ],
  // The flows that link a forward operator to its backward one:
  // https://github.com/TomerAberbach/profiler-md/issues/738
  [
    `python.pytorch.base.trace-event.json`,
    [
      `warn: skipped 3,830 events in a phase this format's parser leaves unread`,
    ],
  ],
  [
    `python.pytorch.current.trace-event.json`,
    [
      `warn: skipped 3,830 events in a phase this format's parser leaves unread`,
    ],
  ],
])

/** Ends every line with a newline, including the last. */
export const encodeLines = (lines: readonly string[]): Uint8Array =>
  textEncoder.encode(lines.map(line => `${line}\n`).join(``))

const textEncoder = new TextEncoder()

/** Records nothing, for a test that calls a parse directly. */
export const noopRecordTally: RecordTally = {
  isCutShort: false,
  skipped: () => {},
  endsBefore: () => {},
}

export const convertJsonToMd = (
  formatSpec: JsonFormatSpec,
  json: unknown,
  options: NormalizedProfileToMdOptions,
  // For ad-hoc format specs not in the registry, whose format can't be derived.
  format?: Format,
): string =>
  convertParseResultToMd(
    formatSpec,
    parseDecoded(formatSpec, { value: json }),
    options,
    format,
  )

export const convertBytesToMd = (
  formatSpec: BinaryFormatSpec,
  bytes: Uint8Array,
  options: NormalizedProfileToMdOptions,
): string =>
  convertParseResultToMd(
    formatSpec,
    parseDecoded(formatSpec, { value: bytes }),
    options,
  )

export const convertToMdAsync = async (
  formatSpec: BinaryFormatSpec,
  stream: ReadableStream<Uint8Array>,
  options: NormalizedProfileToMdOptions,
): Promise<string> =>
  convertParseResultToMd(
    formatSpec,
    await parseBinaryStream(formatSpec, stream),
    options,
  )

const convertParseResultToMd = (
  formatSpec: FormatSpec,
  result: ParseResult,
  options: NormalizedProfileToMdOptions,
  format?: Format,
): string =>
  formatAggregatedInputs(
    aggregatePreparedInputs(
      prepareParsedInput(
        { ...result, format: format ?? (formatSpec.id as Format) },
        options,
      ),
      options,
    ),
    options,
  )

const crash = (): never => {
  throw new TypeError(`parser crash`)
}

/** Ways a parser can fail with an error it did not classify. */
export const parserCrashes: {
  scenario: string
  parse: () => CallStackProfile[]
}[] = [
  { scenario: `before parse returns`, parse: crash },
  {
    scenario: `while aggregation consumes the parse's lazy iterable`,
    parse: () => [
      {
        type: `call-stack-profile`,
        frames: [],
        metrics: [],
        countMetric: SAMPLES,
        observations: { [Symbol.iterator]: () => ({ next: crash }) },
      },
    ],
  },
]
