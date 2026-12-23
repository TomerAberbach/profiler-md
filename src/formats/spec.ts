import type { LanguageId } from '../languages.ts'
import type { ParsedInput } from '../modalities/registry.ts'

export type FormatSpec = JsonFormatSpec | BinaryFormatSpec

export type JsonFormatSpec = FormatMeta &
  Detect<unknown> & {
    type: `json`

    /**
     * The paths from the document's root to the arrays whose elements are
     * records, with {@link anyIndex} for each array index along the way. When
     * a document is cut short inside a record, the pipeline drops that record
     * before {@link Parse.parse} reads the document, so its missing fields
     * cannot read as absent.
     */
    recordPaths: readonly RecordPath[]

    /**
     * The encoding a profiler writes the same document in besides JSON text
     * (e.g. its language's own serialization).
     */
    binaryEncoding?: BinaryEncoding
  } & Parse<unknown>

/** An encoding of a document that decodes to the value its JSON text would. */
type BinaryEncoding = Detect<Uint8Array> & {
  /**
   * The bytes that start every document in the encoding and no JSON text. A
   * document of a specified format that starts with them is decoded as the
   * encoding even where {@link Detect.matches} rejects it.
   */
  signature: Uint8Array

  /**
   * Decodes the bytes, throwing a `FormatParseError` where they violate the
   * encoding.
   */
  decode: (bytes: Uint8Array) => DecodedInput<unknown>
}

export type DecodedInput<Input> = {
  value: Input

  /**
   * Where decoding found that the input is cut short.
   * {@link DecodedInput.value} is then the part that decoded.
   */
  cutShort?: {
    endsBefore: string

    /**
     * The keys and indexes from {@link DecodedInput.value} to the innermost
     * array or object that the cut left open. Absent where the decoder doesn't
     * record it, so the format reads the record the cut is inside.
     */
    openPath?: readonly (string | number)[]
  }
}

/** Matches every index of an array in a {@link RecordPath}. */
export const anyIndex = Symbol(`anyIndex`)

export type RecordPath = readonly [
  ...(string | typeof anyIndex)[],
  typeof anyIndex,
]

export type BinaryFormatSpec = FormatMeta &
  Detect<Uint8Array> & {
    type: `binary`

    /**
     * Parses a byte stream, the streaming analogue of {@link Parse.parse}, for
     * a format that can consume its stream incrementally (e.g. line-based
     * text). Omit it when the parser needs all the bytes at once, and the
     * pipeline buffers the stream for {@link Parse.parse}.
     */
    parseAsync?: (
      stream: ReadableStream<Uint8Array>,
      recordTally: RecordTally,
    ) => Promise<ParsedInput[]>
  } & Parse<Uint8Array>

type FormatMeta = {
  /**
   * The format's ID: the `--format` value and `--help` topic that select it.
   * Must be unique across formats.
   */
  id: string

  title: string

  /**
   * The filename extension of the format's `examples/input/` files. Detection
   * parses an input no format accepts as the format whose extension its name
   * ends with.
   *
   * Multi-segment extensions (e.g. `speedscope.json`) are allowed. Must be
   * unique across formats.
   */
  extension: string

  /**
   * Matches the other filenames the format's files commonly have, in lowercase
   * and without a directory or a compression extension. Omit a name that other kinds of files
   * have too (e.g. one ending in `.json`).
   */
  filenamePattern?: RegExp

  /** The languages whose profilers emit this format. */
  languages: readonly LanguageId[]

  /**
   * The origin to resolve to when no specific origin matches any input entry:
   * the format's canonical origin, the tool or runtime whose definition of the
   * format the other origins write to match. `unknown` when no origin that
   * writes the format is canonical.
   */
  fallbackOrigin: string
}

/**
 * Returns whether the input should be auto-detected as this format.
 *
 * Skipped when the user specifies a format.
 *
 * Keep it **cheap**. Recognize the format's canonical structure (a magic
 * number, a header, a well-formed first record), and accept every version or
 * variant of it, including one {@link Parse.parse} rejects, so detection
 * reports the parser's reason. Never throw, because detection runs every
 * format's `matches` on each input it can't otherwise identify.
 */
type Detect<Input> = {
  matches: (input: Input) => boolean
}

/**
 * Converts a format's input into its uniform {@link ParsedInput}s.
 *
 * Runs both when a user specifies the format and during auto-detection (after
 * {@link Detect.matches} returns true), so accept every valid instance of the
 * format, and throw a `FormatParseError` on input that isn't this format.
 *
 * Record on `recordTally` only data the specification forbids, data of a part
 * of the specification the parser doesn't support, or an input cut short,
 * never a record the parser reads. The parsed inputs' lazy iterables may record
 * on it too.
 */
export type Parse<Input> = {
  parse: (input: Input, recordTally: RecordTally) => ParsedInput[]
}

/**
 * Records why a parse used only part of its input, so the pipeline warns about
 * the partial result, or rejects an input that produced no records.
 */
export type RecordTally = {
  /**
   * Whether decoding found the input cut short, so a number it states of itself
   * can exceed what it contains.
   */
  isCutShort: boolean

  /**
   * Records that the parser skipped `count` records of `unit` (e.g. `sample`)
   * for `reason`, a participle phrase (e.g. `referencing a missing node`). A
   * `count` of `0` records nothing.
   */
  skipped: (unit: string, reason: string, count?: number) => void

  /**
   * Records that the input ends before `missing` (e.g.
   * `the end-of-data marker`), which a complete input contains.
   */
  endsBefore: (missing: string) => void
}
