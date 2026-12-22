import type { Format } from '../formats/registry.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferenceId } from '../location.ts'
import type { SourceReferenceNormalizer } from '../location.ts'
import type { SelfCostLine } from '../modalities/call-graph/type.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type {
  HeapSnapshotDeclaredType,
  HeapSnapshotNodeCategory,
  HeapSnapshotStringValueType,
} from '../modalities/heap-snapshot/type.ts'
import type { Metric } from '../modalities/metric.ts'
import type {
  FunctionIdentity,
  ModuleCategorizer,
  StackFrame,
} from '../modalities/stack-frame.ts'
import type {
  TraceEvent,
  TraceEventCategory,
  TraceEventWithReadings,
  TraceReading,
} from '../modalities/trace/type.ts'
import type {
  EntryMatch,
  UncategorizedFunctionEntry,
  UncategorizedProfileEntry,
} from '../options.ts'
import type { EntryIdentity } from './categorize.ts'

/**
 * The internal spec of an origin: a profiler tool or runtime that writes
 * inputs.
 *
 * Origins sharing runtime conventions share helper modules, never a spec. An
 * origin whose inputs contain no markers still registers, without
 * {@link OriginSpec.isMarkerEntry} and {@link OriginSpec.isMarkerTraceEvent}.
 * Its inputs resolve to the format's fallback origin unless an origin hint names
 * the origin or the caller specifies it.
 */
export type OriginSpec = {
  id: string

  /**
   * The origin's display name for generated docs and example labels (e.g.
   * `Node.js` for `node`). Defaults to {@link OriginSpec.id}.
   */
  title?: string

  formats: Format[]

  /**
   * Returns whether {@link entry} is a discriminating marker of this origin.
   * The detector treats the origin as matched once any entry satisfies this, so
   * be strict to avoid false positives.
   *
   * Receives an input's functions, or a heap snapshot's constructors and
   * functions.
   *
   * Match on the entry's name and location, never on the input's format. An
   * input converted to another format keeps its original profiler's markers.
   *
   * The marker must be origin-level: a convention of this profiler or runtime
   * (a synthetic frame name it invents, a runtime's install-layout path, its
   * packed-name shape). A shape any profiler observing the same language would
   * produce (a `.rb` or `.py` file extension, idiomatic function names) is
   * language-level.
   *
   * When no entry is an origin-level marker but the format's own metadata
   * identifies the writer (a recorder's event-type definitions, a
   * self-identification field), set `CallStackProfile.originHint` in the
   * format's parser instead. Converting the input to another format drops the
   * hint, so it supplements markers rather than replacing them.
   *
   * Defaults to no entry being a marker when omitted.
   */
  isMarkerEntry?: (entry: DeepReadonly<UncategorizedProfileEntry>) => boolean

  /**
   * Returns whether {@link event} is a discriminating marker of this origin, the
   * counterpart of {@link OriginSpec.isMarkerEntry} for a trace's events. Match
   * on what the profiler writes into the event, never on what the profiled
   * program chose.
   *
   * Receives the event before {@link OriginSpec.normalizeTraceEvent}.
   *
   * Omit it when no event is a marker. Detection then skips reading the events
   * for this origin.
   */
  isMarkerTraceEvent?: (event: DeepReadonly<TraceEvent>) => boolean

  /**
   * Returns whether a parser's origin hint names this origin besides its ID,
   * which always does. The hint is the writer's name as the format's metadata
   * spells it (e.g. speedscope's `exporter` or an executable's
   * filename), so a writer that names itself in several formats checks the
   * `format` param.
   *
   * Defaults to accepting only the ID when omitted.
   */
  isOriginHint?: (hint: string, format: Format) => boolean

  /**
   * Normalizes a raw stack frame to a canonical form.
   *
   * Most commonly it splits the frame's display name, source, and optional
   * executing line out of {@link StackFrame.name}, for profilers that
   * pack a function's source into its frame string rather than carrying it
   * separately. It also moves a position into the slot with its semantic, for
   * an origin that records a position under a different semantic from the one
   * the format's parser assumed (e.g. a speedscope `line` that is an executing
   * line rather than a definition line).
   *
   * Returning `null` drops the frame: the aggregator removes it from every
   * call stack, attributing its metrics to the surrounding real frames. For a
   * profiler whose export wraps stacks in pseudo-frames that aren't functions
   * (e.g. dotnet-trace's `Threads` grouping and `CPU_TIME` time bucket),
   * dropping them keeps self and total values on the sampled functions.
   *
   * MUST return {@link input} unchanged for a frame lacking the origin's
   * marker. That keeps it safe to run on every format.
   *
   * Defaults to the identity when omitted.
   */
  normalizeStackFrame?: (input: StackFrame, format: Format) => StackFrame | null

  /**
   * Returns the source reference of a function, constructor, or heap snapshot
   * retainer the format located at {@link reference}. Rewrites a source name
   * this origin's runtime gives code it compiled into itself, which the format
   * read as a file reference.
   *
   * Applies after {@link normalizeStackFrame}, to the reference that identifies
   * the function.
   *
   * Defaults to the identity when omitted.
   */
  normalizeSourceReference?: SourceReferenceNormalizer

  /**
   * Whether a call stack's root frame is the one the profiler writes in place
   * of the outermost frames it dropped (e.g. Excimer's `excimer_truncated`). The
   * aggregator removes the frame and marks the call stack as truncated.
   *
   * Receives the raw frame, before {@link normalizeStackFrame}.
   *
   * Defaults to no frame being a truncation frame when omitted.
   */
  isTruncationFrame?: (input: StackFrame) => boolean

  /**
   * Which recorded position identifies and locates this origin's functions.
   *
   * `call-site` keys and locates each function by {@link StackFrame.callSite}
   * instead of its source and definition, for a profiler that records only
   * where each function was called. A function called from several sites is
   * then one function per site, matching the profiler's own attribution.
   * Keying by name alone would instead merge every anonymous function into one
   * row.
   *
   * Defaults to `definition` when omitted.
   */
  functionIdentity?: FunctionIdentity

  /**
   * Returns the category of {@link func} under this origin's runtime
   * conventions, e.g. which module specifiers denote builtins (`stdlib`) and
   * which denote external dependencies (`third-party`).
   */
  categorizeFunction: (
    func: DeepReadonly<UncategorizedFunctionEntry>,
  ) => FunctionCategory

  /**
   * Returns a function from a {@link StackFrame.module} of a raw input to its
   * category, or to `undefined` where the input doesn't determine one.
   * {@link categorizeFunction} receives the category in `func.module.category`.
   *
   * Receives every normalized frame of the input, because a module's category
   * can depend on another frame, such as the program's entry point. A thread's
   * own profile can lack that frame.
   *
   * Defaults to categorizing no module when omitted.
   */
  moduleCategorizer?: (
    frames: readonly (StackFrame | null)[],
  ) => ModuleCategorizer

  /**
   * Returns an entry match, the name and location to match {@link entry} by
   * across diffed profiles, with this origin's run-varying identifiers (build
   * hashes, runtime addresses embedded in names or paths) stripped.
   *
   * MUST return `undefined` for an entry with none of the origin's markers, so
   * unmarked entries match by their own name and location.
   */
  matchEntry?: (
    entry: DeepReadonly<UncategorizedProfileEntry>,
  ) => EntryMatch | undefined

  /**
   * What one unit of {@link format}'s count measures (a call stack profile's
   * observation count, or a call graph's call count), overriding the format's
   * own answer for an origin that counts something else. For example, eflambe
   * writes one collapsed count per microsecond of traced time, where every
   * other collapsed profiler writes one per sample.
   *
   * This is the same field as `CallStackProfile.countMetric` and
   * `CallGraph.callCountMetric`, so `null` states that the counts measure nothing.
   * A format whose origins agree sets it in the parser instead.
   */
  countMetric?: (format: Format) => Metric | null | undefined

  /**
   * What the values {@link format} records under {@link name} measure, or
   * `undefined` to keep the format's own answer, for an origin that writes
   * metric names the format's specification leaves undefined.
   *
   * Applies to a call graph whose parser sets `CallGraph.metricNames`.
   *
   * Defaults to keeping the format's metrics when omitted.
   */
  metric?: (name: string, format: Format) => Metric | undefined

  /**
   * What the line of a function's self cost is in this origin's call graphs.
   *
   * Defaults to `executing` when omitted.
   */
  selfCostLine?: SelfCostLine

  /**
   * Returns whether this origin's runtime makes {@link func}'s outgoing call
   * graph arcs rather than the profiled program, so the cycle analysis skips
   * them and the functions they intersperse cannot form one cycle through
   * {@link func}.
   *
   * The arcs record real calls, so they still count toward totals and appear
   * in the caller/callee metrics. Dropping the frame instead would lose its
   * self cost too.
   *
   * Defaults to walking every arc when omitted.
   */
  hasRuntimeInsertedArcs?: (
    func: DeepReadonly<UncategorizedFunctionEntry>,
  ) => boolean

  /**
   * Returns the heap snapshot category of a constructor named {@link name}
   * under this origin's language conventions (e.g. which class names the
   * language itself defines), or `undefined` to keep the category the format
   * derived.
   *
   * Applies to constructors alone: a function node's name is a function name
   * and a string's is its value, either of which a class name can collide
   * with.
   *
   * Defaults to keeping the format's category when omitted.
   */
  categorizeHeapSnapshotConstructor?: (
    name: string,
  ) => HeapSnapshotNodeCategory | undefined

  /**
   * Returns the category of the heap snapshot nodes of {@link declaredType} and
   * the entity they aggregate into, where the format's own type table doesn't
   * name the type. Returns `undefined` for nodes that are `unknown` and
   * aggregate into no entity.
   *
   * Applies to an origin whose language writes its own type names into a
   * format's type table (Julia into V8's `meta.node_types`), so the names are
   * that language's rather than the engine's.
   *
   * Defaults to `undefined` for every type when omitted.
   */
  heapSnapshotDeclaredType?: (
    declaredType: string,
  ) => HeapSnapshotDeclaredType | undefined

  /**
   * Returns how much of a heap snapshot string's value this origin's profiler
   * recorded in {@link value}, so strings that only look equal are not merged.
   *
   * Defaults to `whole` when omitted.
   */
  heapSnapshotStringValueType?: (
    value: string,
    category: HeapSnapshotNodeCategory,
  ) => HeapSnapshotStringValueType

  /**
   * Returns the name to match a heap snapshot property edge by across diffed
   * snapshots, with a run-varying identifier the program writes into the
   * property's name stripped, or `undefined` for a name with none.
   */
  matchHeapSnapshotEdgeName?: (name: string) => string | undefined

  /**
   * Normalizes a parsed trace event to a canonical form: turns one of the
   * format's {@link TraceEvent.arguments} into an attribute or a gauge reading
   * recorded beside the event, and removes an argument that is neither. Each
   * argument left that holds a string becomes an attribute.
   *
   * Returning `null` drops the event, for an event the profiler writes to
   * restate others (e.g. a per-name rollup), whose time would count twice.
   *
   * MUST return {@link input} unchanged for an event lacking the origin's
   * marker. That keeps it safe to run on every format.
   *
   * Defaults to the identity when omitted.
   */
  normalizeTraceEvent?: (
    input: TraceEvent,
    format: Format,
  ) => NormalizedTraceEvent

  /**
   * Returns the category of a trace event under this origin's naming, from the
   * event's name and the category names its format records, or `undefined` for
   * an event the origin has no rule for, which is categorized `other`.
   *
   * An event whose parser or shared constructor set its category skips this.
   */
  categorizeTraceEvent?: (
    event: DeepReadonly<
      Pick<TraceEvent, `type` | `name` | `declaredCategories`>
    >,
  ) => TraceEventCategory | undefined

  /**
   * Whether an async span is its thread's own work, for a profiler that marks
   * such a span async only because it can overlap its thread's other spans. The
   * thread's time in the span, and in no span that started since, then counts
   * toward the span's category.
   *
   * Defaults to no async span being its thread's work when omitted.
   */
  isThreadWork?: (span: DeepReadonly<Pick<TraceEvent, `name`>>) => boolean

  /**
   * Returns what the gauge named {@link gauge} measures where the format records
   * its readings without a unit, or `undefined` to keep the format's own answer.
   */
  gaugeMetric?: (gauge: string) => Metric | undefined

  /**
   * Returns a function from an event of the trace to the name of what the gauges
   * read beside it are quantities of, such as the one of several heaps that a
   * collection collected. It returns `undefined` where they are the program's.
   *
   * Receives every event before {@link OriginSpec.normalizeTraceEvent}, because
   * an event can record the name of what another event refers to by an ID.
   *
   * Defaults to every gauge being the program's when omitted.
   */
  gaugeOwnerOf?: (
    events: Iterable<DeepReadonly<TraceEvent | TraceReading>>,
  ) => (event: DeepReadonly<TraceEvent>) => string | undefined
}

export type NormalizedTraceEvent = TraceEvent | TraceEventWithReadings | null

/**
 * Builds an {@link OriginSpec.normalizeStackFrame} for a profiler that packs a
 * frame's function, file, and executing line into its name, matched by the
 * first of {@link regexes} that matches, through its named groups `func`,
 * `file`, and `line`. A regex without a `line` group splits a frame whose name
 * packs no line.
 *
 * A frame no regex matches passes through unchanged.
 *
 * The packed line is where the frame was sampling, not where the function is
 * defined, so it becomes the executing line (feeding the per-line breakdown)
 * and the location alone identifies the function.
 */
export const packedLocationNormalizer =
  (...regexes: RegExp[]) =>
  (input: StackFrame): StackFrame => {
    // A frame with a source has none packed into its name, and splitting the
    // name would corrupt one that only looks packed.
    if (input.definition) {
      return input
    }

    const name = input.name ?? ``
    let frame: RegExpExecArray | null = null
    for (const regex of regexes) {
      frame = regex.exec(name)
      if (frame) {
        break
      }
    }
    if (!frame) {
      return input
    }

    const { func, file, line } = frame.groups!
    return {
      ...input,
      name: func!,
      definition: { type: `file`, urlOrPath: file! },
      ...(line === undefined ? {} : { executing: { line: Number(line) } }),
    }
  }

/**
 * Builds an {@link OriginSpec.normalizeStackFrame} for a profiler that writes
 * one of {@link paths} as the file of a frame whose source it could not
 * resolve. The frame keeps its name and executing position and loses its
 * source, so it prints as location-less and no path-based category rule
 * matches the placeholder.
 */
export const placeholderPathNormalizer =
  (paths: ReadonlySet<string>) =>
  (input: StackFrame): StackFrame => {
    if (
      input.definition?.type !== `file` ||
      !paths.has(input.definition.urlOrPath)
    ) {
      return input
    }
    const { definition, ...frame } = input
    return frame
  }

/**
 * A pattern for a run-varying identifier, and the replacement that strips it.
 */
export type EntryMatchRule = readonly [RegExp, string]

/**
 * Builds an {@link OriginSpec.matchEntry} from rules over an entry's name and
 * its location's URL or path string.
 *
 * The result contains only the fields a rule changed, and is `undefined` when
 * no rule changed any.
 */
export const matchEntryFromRules =
  ({
    name: nameRules = [],
    location: locationRules = [],
  }: {
    name?: readonly EntryMatchRule[]
    location?: readonly EntryMatchRule[]
  }) =>
  (entry: DeepReadonly<EntryIdentity>): EntryMatch | undefined => {
    const { name: originalName, location: originalLocation } = entry

    let name = originalName
    for (const [regex, replacement] of nameRules) {
      name = name?.replace(regex, replacement)
    }

    let location
    if (originalLocation) {
      const id = sourceReferenceId(originalLocation)
      let normalizedId = id
      for (const [regex, replacement] of locationRules) {
        normalizedId = normalizedId.replace(regex, replacement)
      }
      if (normalizedId !== id) {
        location = normalizedId
      }
    }

    const nameChanged = name !== undefined && name !== originalName
    if (!nameChanged && location === undefined) {
      return undefined
    }
    return {
      ...(nameChanged ? { name } : {}),
      ...(location === undefined ? {} : { location }),
    }
  }

/**
 * Reinterprets a speedscope frame's parsed definition line as its executing
 * line, for an origin that emits one speedscope frame per executing line
 * rather than per function.
 *
 * The speedscope format leaves the field's semantics undefined, so only the
 * origin knows the line is where the frame was sampling, not where the function
 * is defined. The parsed column is dropped rather than moved, because these
 * profilers write no column, so one could come only from a hand-edited file.
 *
 * A frame from any other format passes through unchanged.
 */
export const normalizeSpeedscopeExecutingLine = (
  input: StackFrame,
  format: Format,
): StackFrame => {
  if (format !== `speedscope` || input.definition?.position === undefined) {
    return input
  }
  const { position, ...reference } = input.definition
  return {
    ...input,
    definition: reference,
    executing: { line: position.line },
  }
}
