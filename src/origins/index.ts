import type { Format } from '../formats/registry.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferenceId, sourceReferenceKind } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import type { Metric } from '../modalities/metric.ts'
import type { TraceEvent, TraceReading } from '../modalities/trace/type.ts'
import type {
  ProfileToMdContext,
  UncategorizedProfileEntry,
} from '../options.ts'
import type { OriginSpec } from './spec.ts'
import { originSpecs } from './specs/index.ts'

/**
 * The profiler tool or runtime that wrote an input (e.g. `node` for Node's
 * native V8 profiler, and `node-pprof` for the `pprof` npm package).
 */
export type Origin = RegisteredOriginSpec[`id`]

export const originSpecOf = (origin: Origin): ResolvedOriginSpec =>
  originToSpec.get(origin)!

/**
 * The origin's answer where the format's origins disagree, and {@link parsed},
 * the format's answer, otherwise.
 */
export const resolveCountMetric = (
  parsed: Metric | null,
  { origin, format }: ProfileToMdContext,
): Metric | null => {
  const originCountMetric = originSpecOf(origin).countMetric(format)
  return originCountMetric === undefined ? parsed : originCountMetric
}

/**
 * The origin's metric for each of {@link names} it defines, and the format's,
 * from the index-aligned {@link parsed}, for every other.
 */
export const resolveMetrics = (
  parsed: Metric[],
  names: string[] | undefined,
  { origin, format }: ProfileToMdContext,
): Metric[] => {
  if (!names) {
    return parsed
  }
  const { metric: originMetric } = originSpecOf(origin)
  return parsed.map(
    (metric, index) => originMetric(names[index]!, format) ?? metric,
  )
}

/**
 * Whether two locations are one source under their origins' entry matches,
 * which strip only an identifier that differs per run or build, such as a
 * store hash or a runtime address. A caller's `matchEntry` can pair two
 * different files, such as a renamed one, so it decides which entities pair
 * but not whether their locations are one source.
 */
export const isSameSourceForOrigins = (
  location1: DeepReadonly<SourceLocation>,
  origin1: Origin,
  location2: DeepReadonly<SourceLocation>,
  origin2: Origin,
): boolean =>
  sourceReferenceKind(location1) === sourceReferenceKind(location2) &&
  originSourceKey(location1, origin1) === originSourceKey(location2, origin2)

const originSourceKey = (
  location: DeepReadonly<SourceLocation>,
  origin: Origin,
): string =>
  originSpecOf(origin).matchEntry({ type: `location`, location })?.location ??
  sourceReferenceId(location)

/**
 * Resolves an input to the origin the caller specified, or else the one a
 * parser's origin hint names. Without either, it resolves to the
 * highest-priority origin with a marker among the added entries and events, or to
 * the format's fallback origin when none match.
 */
export class OriginDetector {
  readonly #format: Format
  readonly #candidates: readonly ResolvedOriginSpec[]
  readonly #fallback: ResolvedOriginSpec
  /**
   * Whether no entry can change the outcome, because the only candidate, if
   * any, is already the fallback.
   */
  readonly #fallbackDecided: boolean

  /**
   * The highest-priority match so far. Only a candidate outranking the matched
   * one can change the outcome, so `add` never evaluates candidates at or below
   * its index.
   */
  #match: OriginMatch = { type: `fallback` }

  public constructor(
    { id: format, fallbackOrigin }: { id: Format; fallbackOrigin: Origin },
    origin?: Origin,
  ) {
    this.#format = format
    this.#fallback = originSpecOf(fallbackOrigin)
    if (origin !== undefined) {
      this.#candidates = []
      this.#fallbackDecided = true
      this.#match = { type: `specified`, origin }
      return
    }

    this.#candidates = formatToOriginSpecs.get(format) ?? []
    this.#fallbackDecided = this.#candidates.every(
      candidate => candidate === this.#fallback,
    )
  }

  /**
   * Whether the origin is already decided, so a caller may skip building
   * further entries to add.
   */
  public get decided(): boolean {
    const match = this.#match
    switch (match.type) {
      case `specified`:
      case `hint`:
        return true
      case `marker`:
        // The highest-priority candidate matched; nothing can outrank it.
        return match.index === 0
      case `fallback`:
        return this.#fallbackDecided
    }
  }

  /**
   * Returns whether the origin is now decided, so a caller may stop adding
   * early. Adding further entries is harmless.
   */
  public add(entry: DeepReadonly<UncategorizedProfileEntry>): boolean {
    if (this.decided) {
      return true
    }

    const endIndex = Math.min(
      matchedIndex(this.#match),
      this.#candidates.length,
    )
    for (let index = 0; index < endIndex; index++) {
      if (!this.#candidates[index]!.isMarkerEntry(entry)) {
        continue
      }
      this.#match = { type: `marker`, index, marker: { type: `entry`, entry } }
      return this.decided
    }
    return false
  }

  /**
   * Reads {@link events} only where an origin that marks events could outrank
   * the match so far, because a trace can be large and its events lazily parsed.
   */
  public addTraceEvents(
    events: Iterable<DeepReadonly<TraceEvent | TraceReading>>,
  ): void {
    if (this.decided) {
      return
    }
    const markers: {
      index: number
      isMarkerTraceEvent: NonNullable<OriginSpec[`isMarkerTraceEvent`]>
    }[] = []
    const outranking = this.#candidates.slice(0, matchedIndex(this.#match))
    for (const [index, { isMarkerTraceEvent }] of outranking.entries()) {
      if (isMarkerTraceEvent) {
        markers.push({ index, isMarkerTraceEvent })
      }
    }
    if (markers.length === 0) {
      return
    }

    for (const event of events) {
      if (event.type === `reading`) {
        continue
      }
      const position = markers.findIndex(marker =>
        marker.isMarkerTraceEvent(event),
      )
      if (position === -1) {
        continue
      }
      this.#match = {
        type: `marker`,
        index: markers[position]!.index,
        marker: { type: `event`, event },
      }
      if (position === 0) {
        return
      }
      markers.length = position
    }
  }

  /**
   * A hint outranks every marker, because it is the writer identifying
   * itself. A specified origin and an earlier hint ignore it, and so does a
   * hint no candidate for the format accepts.
   */
  public hint(hint: string): void {
    if (this.#match.type === `specified` || this.#match.type === `hint`) {
      return
    }

    const candidate = this.#candidates.find(candidate =>
      candidate.isOriginHint(hint, this.#format),
    )
    if (candidate) {
      this.#match = { type: `hint`, origin: candidate.id }
    }
  }

  public addAll(
    entries: readonly DeepReadonly<UncategorizedProfileEntry>[],
  ): void {
    for (const entry of entries) {
      if (this.add(entry)) {
        break
      }
    }
  }

  public resolve(): Origin {
    const match = this.#match
    switch (match.type) {
      case `specified`:
      case `hint`:
        return match.origin
      case `marker`:
        return this.#candidates[match.index]!.id
      case `fallback`:
        return this.#fallback.id
    }
  }

  public get evidence(): OriginEvidence {
    const match = this.#match
    switch (match.type) {
      case `specified`:
      case `hint`:
      case `fallback`:
        return { type: match.type }
      case `marker`:
        return { type: match.type, marker: match.marker }
    }
  }

  /** In priority order. */
  public get candidates(): Origin[] {
    return this.#candidates.map(candidate => candidate.id)
  }
}

export type OriginEvidence =
  | { type: `specified` }
  | { type: `marker`; marker: OriginMarker }
  | { type: `hint` }
  | { type: `fallback` }

/** What marked an input as an origin's. */
export type OriginMarker =
  | { type: `entry`; entry: DeepReadonly<UncategorizedProfileEntry> }
  | { type: `event`; event: DeepReadonly<TraceEvent> }

type OriginMatch =
  | { type: `specified`; origin: Origin }
  | { type: `hint`; origin: Origin }
  | { type: `marker`; index: number; marker: OriginMarker }
  | { type: `fallback` }

/**
 * Returns `Infinity` when no marker matched yet, so any candidate
 * outranks it.
 */
const matchedIndex = (match: OriginMatch): number =>
  match.type === `marker` ? match.index : Infinity

type RegisteredOriginSpec = (typeof originSpecs)[number]

export const origins: Origin[] = originSpecs
  .map(originSpec => originSpec.id)
  .sort()

/** An {@link OriginSpec} with its optional fields set to their defaults. */
export type ResolvedOriginSpec = OriginSpec &
  Required<
    Pick<
      OriginSpec,
      keyof typeof ORIGIN_SPEC_DEFAULTS | `title` | `isOriginHint`
    >
  > & { id: Origin }

const ORIGIN_SPEC_DEFAULTS = {
  isMarkerEntry: () => false,
  normalizeStackFrame: frame => frame,
  normalizeSourceReference: reference => reference,
  isTruncationFrame: () => false,
  functionIdentity: `definition`,
  moduleCategorizer: () => () => undefined,
  matchEntry: () => undefined,
  countMetric: () => undefined,
  metric: () => undefined,
  selfCostLine: `executing`,
  hasRuntimeInsertedArcs: () => false,
  categorizeHeapSnapshotConstructor: () => undefined,
  heapSnapshotDeclaredType: () => undefined,
  heapSnapshotStringValueType: () => `whole`,
  matchHeapSnapshotEdgeName: () => undefined,
  normalizeTraceEvent: event => event,
  categorizeTraceEvent: () => undefined,
  gaugeMetric: () => undefined,
  gaugeOwnerOf: () => () => undefined,
} as const satisfies Partial<OriginSpec>

const resolveOriginSpec = (
  spec: OriginSpec & { id: Origin },
): ResolvedOriginSpec => ({
  title: spec.id,
  ...ORIGIN_SPEC_DEFAULTS,
  ...spec,
  isOriginHint: (hint, format) =>
    hint === spec.id || (spec.isOriginHint?.(hint, format) ?? false),
})

const resolvedOriginSpecs = originSpecs.map(resolveOriginSpec)

const originToSpec = new Map<Origin, ResolvedOriginSpec>(
  resolvedOriginSpecs.map(originSpec => [originSpec.id, originSpec]),
)

const makeFormatToOriginSpecs = (): Map<Format, ResolvedOriginSpec[]> => {
  const index = new Map<Format, ResolvedOriginSpec[]>()
  for (const originSpec of resolvedOriginSpecs) {
    for (const format of originSpec.formats) {
      let candidates = index.get(format)
      if (!candidates) {
        candidates = []
        index.set(format, candidates)
      }
      candidates.push(originSpec)
    }
  }
  return index
}

const formatToOriginSpecs = makeFormatToOriginSpecs()
