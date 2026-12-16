import type { RootContent } from 'mdast'
import type { SourceLocation } from '../location.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileEntry,
  ProfileToMdContext,
} from '../options.ts'
import type { InputAggregator } from './aggregator.ts'
import type { CategorySet } from './category-sets.ts'

export type ModalitySpec<
  Parsed extends { type: string },
  Aggregated extends { type: Parsed[`type`]; context: ProfileToMdContext },
  Entry extends ProfileEntry,
  Diff,
  Match = undefined,
> = {
  /** Must be unique across modalities. */
  id: Parsed[`type`]

  categorySet: CategorySet

  /**
   * Returns the input's aggregator, which must read each lazily consumed
   * iterable of the input through {@link reader}.
   */
  aggregator: (
    input: Parsed,
    reader: RecordReader,
  ) => InputAggregator<Aggregated>

  /** Names the input in a message, such as `lock contention profile`. */
  name: (input: DiffedInput<Parsed>) => string

  /**
   * Matches what two inputs measure, or states why a diff can't compare them.
   *
   * Must not log, because the pipeline calls it on candidate pairs.
   */
  matchDiffed: (
    base: DiffedInput<Parsed>,
    current: DiffedInput<Parsed>,
  ) => DiffInputMatch<Match>

  /** Returns the input as the current side of a diff with an empty base side. */
  current: (input: Aggregated, options: FormattingProfileToMdOptions) => Diff

  diff: (
    base: Aggregated,
    current: Aggregated,
    match: Match,
    options: FormattingProfileToMdOptions,
  ) => Diff

  format: (diff: Diff, options: FormattingProfileToMdOptions) => RootContent[]

  locations: (input: Aggregated) => Iterable<EntityLocation>

  /** The entries a diff pairs by match key. */
  entries: (input: Aggregated) => Iterable<Entry>
}

export type DiffedInput<Parsed> = {
  input: Parsed
  context: ProfileToMdContext
}

export type DiffInputMatch<Match> =
  { type: `matched`; match: Match } | { type: `unmatched`; reason: string }

/**
 * Reports what a parsed input's records yield to the conversion pipeline, so it
 * classifies an error the parser throws while aggregation consumes them the
 * same way as one it throws before returning, and rejects an input with no
 * records.
 */
export type RecordReader = {
  /** Returns the lazily consumed {@link records}, noting each it yields. */
  records: <Value>(records: Iterable<Value>) => Iterable<Value>

  /** Returns a lazily consumed {@link iterable} that yields no records. */
  iterable: <Value>(iterable: Iterable<Value>) => Iterable<Value>

  /** Notes {@link count} records the parser read before returning. */
  parsed: (count: number) => void
}

/** `inferable` is whether the location may contribute to base URL inference. */
export type EntityLocation = { location: SourceLocation; inferable: boolean }
