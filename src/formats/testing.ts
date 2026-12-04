import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { expect, inject } from 'vitest'
import type { CallStackProfile } from '../modalities/call-stack-profile/index.ts'
import { SAMPLES } from '../modalities/metrics.ts'
import type { NormalizedProfileToMdOptions } from '../options.ts'
import { aggregatePreparedInputs, prepareParseResult } from './aggregate.ts'
import { parseExampleFilename } from './examples.ts'
import { formatAggregatedInputs } from './format.ts'
import type { Format } from './index.ts'
import { parseBinaryStream, runParse, runParseAsync } from './parse.ts'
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
    format: Format
    inputs: string[]
  }
}

/**
 * The format provided by the current input-processing project (see
 * vitest.config.ts).
 */
export const injectedFormat = (): Format => inject(`format`)

/**
 * The partition of the injected format's committed inputs the current project
 * handles. A format's inputs may span several projects, so a test over them
 * must never read the input directory.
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
 * converted to.
 */
export const detectionLogs = (filename: string, md: string): unknown[] =>
  aggregationLogs(filename, {
    recorded: !md.startsWith(`No profiles were recorded.`),
  })

/**
 * The lines auto-detecting and aggregating a committed input logs. The origin
 * is the one the filename records, and how it is detected varies per input. An
 * input that recorded no profiling data logs no origin.
 */
export const aggregationLogs = (
  filename: string,
  { recorded }: { recorded: boolean },
): unknown[] => {
  const { format, origin } = parseExampleFilename(filename)
  const logs: unknown[] = [`info: detected format: ${format}`]
  if (recorded) {
    logs.push(
      expect.stringMatching(/^debug: origin candidates, in priority order: /u),
      expect.stringMatching(
        new RegExp(`^info: (?:detected|fallback) origin: ${origin}$`, `u`),
      ),
      expect.stringMatching(/^debug: /u),
    )
  }
  return logs
}

/**
 * The warnings converting a committed input logs, which only a profiler bug
 * the input reflects causes.
 */
export const inputWarnings = (filename: string): readonly string[] =>
  INPUT_WARNINGS.get(filename) ?? []

// V8's sampling heap profiler returns a sample whose node the call tree omits:
// https://issues.chromium.org/issues/566593637
const INPUT_WARNINGS: ReadonlyMap<string, readonly string[]> = new Map([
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
])

/**
 * The smallest of the given inputs, as a single-element array, or an empty
 * array when there are none. A `test.each` over the result registers nothing in
 * a project that received none.
 */
export const smallestInput = (filenames: string[]): string[] =>
  filenames.length === 0
    ? []
    : [
        filenames.reduce((smallest, filename) =>
          statSync(inputPath(filename)).size <
          statSync(inputPath(smallest)).size
            ? filename
            : smallest,
        ),
      ]

/** Records nothing, for a test that calls a parse directly. */
export const noopRecordTally: RecordTally = {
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
    runParse(formatSpec, recordTally => formatSpec.parse(json, recordTally)),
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
    runParse(formatSpec, recordTally => formatSpec.parse(bytes, recordTally)),
    options,
  )

export const convertToMdAsync = async (
  formatSpec: BinaryFormatSpec,
  stream: ReadableStream<Uint8Array>,
  options: NormalizedProfileToMdOptions,
): Promise<string> =>
  convertParseResultToMd(
    formatSpec,
    await runParseAsync(formatSpec, recordTally =>
      parseBinaryStream(formatSpec, stream, recordTally),
    ),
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
      prepareParseResult(result, options, format ?? (formatSpec.id as Format)),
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
