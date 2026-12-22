import { MEGABYTES_METRIC } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { gcEvents } from '../../modalities/trace/gc.ts'
import type { TraceEventCategory } from '../../modalities/trace/type.ts'
import { categorizeGenericEntry, pathCategory } from '../categorize.ts'
import type { CategoryRule } from '../categorize.ts'
import { matchEntryFromRules, placeholderPathNormalizer } from '../spec.ts'
import type { EntryMatchRule, OriginSpec } from '../spec.ts'

/**
 * The identity hash Java's `Object.toString` ends an object's class name with,
 * which differs per run. Bazel names an event after the object and the method it
 * times, e.g.
 * `com.google.devtools.build.lib.includescanning.IncludeScanningModule$IncludeScannerLifecycleManager@29d08700.executionPhaseStarting`.
 * Events timing one method of two objects of a class share a match key once the
 * rule strips the hash.
 */
const IDENTITY_HASH = /^(?<className>[\w.$]+)@[\da-f]{1,8}(?=\.[A-Za-z]\w*$)/u

/**
 * The hash of the workspace's path that names the default output base, e.g. the
 * `/3f6b…` of `/home/user/.cache/bazel/_bazel_user/3f6b…/external/rules_cc+/cc/defs.bzl`.
 * Two checkouts of a project have different hashes. The files of one path in
 * two output bases share a match key once the rule strips the hash.
 *
 * @see https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/cpp/startup_options.cc#L777-L785
 */
const OUTPUT_BASE_HASH = /(?<outputUserRoot>\/_bazel_[^/]+)\/[\da-f]{32}(?=\/)/u

const OUTPUT_BASE_MATCH_RULE: EntryMatchRule = [
  OUTPUT_BASE_HASH,
  `$<outputUserRoot>`,
]

const EVENT_MATCH_RULES: EntryMatchRule[] = [
  [IDENTITY_HASH, `$<className>`],
  // Bazel names the event of parsing a Starlark file after the file's path.
  OUTPUT_BASE_MATCH_RULE,
]

/**
 * The version of a module in a registry, e.g. the `/0.2.17` of
 * `https://bcr.bazel.build/modules/rules_cc/0.2.17/MODULE.bazel`. The URL
 * without it identifies the file across versions. A registry can also be a
 * directory, given as a `file:` URL, see
 * https://bazel.build/external/registry#index_registry.
 *
 * Bazel evaluates the files of several versions of a module to select one. Once
 * the rule strips the versions, those files share a match key.
 */
const REGISTRY_MODULE_VERSION =
  /(?<module>\/modules\/[^/]+)\/[^/]+(?=\/MODULE\.bazel$)/u

const LOCATION_MATCH_RULES: EntryMatchRule[] = [
  OUTPUT_BASE_MATCH_RULE,
  [REGISTRY_MODULE_VERSION, `$<module>`],
]

/**
 * Bazel's `--profile`, which traces a build, and `--starlark_cpu_profile`, which
 * samples the Starlark code the build evaluates.
 *
 * A trace's events have no marker. A trace states the build's output base
 * outside its events, which the Trace Event Format parser passes on as an origin
 * hint.
 */
export const bazelOriginSpec = {
  id: `bazel`,
  title: `Bazel`,
  formats: [`trace-event`, `pprof`],
  isMarkerEntry: entry => bazelOwnCategory(entry) !== undefined,
  // A record's value is its ticks multiplied by the period, and Bazel records no
  // count of them.
  countMetric: () => null,
  categorizeFunction: entry =>
    bazelOwnCategory(entry) ??
    pathCategory(entry, `stdlib`, BAZEL_TOOLS_REPOSITORY) ??
    pathCategory(entry, `third-party`, DEPENDENCY_SOURCE) ??
    categorizeGenericEntry(entry),
  normalizeStackFrame: input =>
    dropBuiltinPath(moveLabelToLogicalReference(dropExecutingLine(input))),
  categorizeTraceEvent: ({ name, declaredCategories }) => {
    const task = declaredCategories?.find(category =>
      TASK_CATEGORIES.has(category),
    )
    if (task === undefined) {
      return undefined
    }
    return (
      (MIXED_TASKS.has(task) ? activityCategory(name) : undefined) ??
      TASK_CATEGORIES.get(task)
    )
  },
  normalizeTraceEvent: event => {
    if (event.type !== `span`) {
      return event
    }
    // Bazel logs only the collections that stop the program:
    // https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/metrics/PostGCMemoryUseRecorder.java#L295-L304
    if (event.declaredCategories?.includes(`gc notification`)) {
      return gcEvents({ span: event })
    }
    // These restate the actions that determined how long the build took, on a
    // thread that does not exist. Each action's time is already its thread's.
    return event.declaredCategories?.includes(`critical path component`)
      ? { ...event, async: true }
      : event
  },
  gaugeMetric: gauge =>
    MEMORY_GAUGE.test(gauge) ? MEGABYTES_METRIC : undefined,
  matchEntry: matchEntryFromRules({
    name: EVENT_MATCH_RULES,
    location: LOCATION_MATCH_RULES,
  }),
} as const satisfies OriginSpec

const bazelOwnCategory: CategoryRule = entry =>
  pathCategory(entry, `stdlib`, BAZEL_OWN_SOURCE)

/**
 * The files only Bazel writes: the placeholder of a function it implements in
 * Java, and the Starlark files in its executable.
 *
 * Bazel's executable contains the `@bazel_tools` repository too, but a C++
 * program Bazel built records paths under `external/bazel_tools/` in the
 * profiles of other profilers.
 */
const BAZEL_OWN_SOURCE = /^(?:<builtin>$|\/virtual_builtins_bzl\/)/u

const BAZEL_TOOLS_REPOSITORY = /\/external\/bazel_tools\//u

/**
 * A file of another module or repository than the project's. Bazel unpacks each
 * repository a build depends on to `<output base>/external/`. It records a
 * module's `MODULE.bazel` by the registry's URL, or by its label
 * (`@@rules_go+//:MODULE.bazel`) where the project overrides the module.
 *
 * A project in a directory named `external`, or with a `MODULE.bazel` two
 * directories below one named `modules`, matches too.
 */
const DEPENDENCY_SOURCE =
  /^@@|\/external\/[^/]+\/|\/modules\/[^/]+\/[^/]+\/MODULE\.bazel$/u

const dropBuiltinPath = placeholderPathNormalizer(new Set([`<builtin>`]))

/**
 * Bazel records the `MODULE.bazel` of an overridden module by its label, which
 * as a path would lose a slash. A frame of the file's top-level code, which
 * Bazel names after the file, loses its name.
 *
 * @see https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/bazel/bzlmod/ModuleFileFunction.java#L838-L846
 */
const moveLabelToLogicalReference = (input: StackFrame): StackFrame => {
  const { name, definition } = input
  if (definition?.type !== `file` || !definition.urlOrPath.startsWith(`@@`)) {
    return input
  }
  const { urlOrPath: label, position } = definition
  return {
    ...input,
    name: name === label ? undefined : name,
    definition: { type: `logical`, name: label, position },
  }
}

/**
 * Bazel records one location per function, whose line is where the function was
 * when a record first contained it:
 * https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/net/starlark/java/eval/CpuProfiler.java#L461-L476
 */
const dropExecutingLine = (input: StackFrame): StackFrame => {
  const { executing: _, ...frame } = input
  return frame
}

/**
 * The amounts of memory in use, such as `Memory usage (Bazel)`. Bazel converts
 * them to units of 1,048,576 bytes, see
 * https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/profiler/LocalResourceUsageCollectors.java.
 */
const MEMORY_GAUGE = /memory usage/iu

/**
 * The category of a `ProfilerTask`'s events, by the description Bazel writes as
 * an event's category, since Bazel 7.
 *
 * `gc notification` is absent because `gcEvents` categorizes it, and `Skycache`
 * because Bazel's public source never records it. The tasks that name and sort
 * threads are absent because Bazel writes them as metadata, and those of Bazel 7
 * that sample a quantity because a gauge has no category.
 *
 * The committed inputs contain only some of these tasks. The rest follow Bazel's
 * source, because a build's flags select which tasks it records, such as those
 * of remote execution and of persistent workers.
 *
 * @see https://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/profiler/ProfilerTask.java
 */
const TASK_CATEGORIES: ReadonlyMap<string, TraceEventCategory> = new Map([
  // Planning the build, and running its actions. An action's event covers the
  // program it runs, whether on this machine or a remote one.
  [`build phase marker`, `compilation`],
  [`general information`, `compilation`],
  [`bazel module processing`, `compilation`],
  [`skyfunction`, `compilation`],
  [`action processing`, `compilation`],
  [`discover inputs`, `compilation`],
  [`include scanner`, `compilation`],
  [`action dependency checking`, `compilation`],
  [`update action information`, `compilation`],
  [`action resource release`, `compilation`],
  [`complete action execution`, `compilation`],
  [`prepare action rewind plan`, `compilation`],
  [`Conflict checking`, `compilation`],
  [`action count (local)`, `compilation`],
  [`local action execution`, `compilation`],
  [`Local execution process wall time`, `compilation`],
  [`Sandbox execution process wall time`, `compilation`],
  [`local execution in worker`, `compilation`],
  [`waiting for response from worker`, `compilation`],
  [`Local parse to prepare for remote execution`, `compilation`],
  [`remote action execution`, `compilation`],
  [`Remote execution setup`, `compilation`],
  [`Remote execution process wall time`, `compilation`],
  [`logging spawn`, `compilation`],
  [`critical path`, `compilation`],
  [`critical path component`, `compilation`],

  [`Starlark Parser`, `parsing`],

  [`Starlark user function call`, `script`],
  [`Starlark compiled user function call`, `script`],
  [`Starlark builtin function call`, `script`],
  [`Starlark repository function call`, `script`],
  [`Starlark thread context`, `script`],
  [`load WebAssembly module`, `script`],
  [`execute WebAssembly function`, `script`],
  // The evaluation of one `BUILD` file.
  [`package creation`, `script`],

  [`Fetching repository`, `io`],
  [`Repository contents cache`, `io`],
  [`Vendoring repository`, `io`],
  [`remote action cache check`, `io`],
  [`remote output download`, `io`],
  [`remote network`, `io`],
  [`Remote execution upload time`, `io`],
  [`Remote execution file fetching`, `io`],
  [`RPC`, `io`],
  [`Staging per-action file system`, `io`],
  [`Sandbox setup`, `io`],
  [`Sandbox copying outputs`, `io`],
  [`setting up inputs for worker`, `io`],
  [`copying outputs from worker`, `io`],
  [`filesystem traversal`, `io`],
  [`globbing`, `io`],
  [`VFS stat`, `io`],
  [`VFS readdir`, `io`],
  [`VFS readlink`, `io`],
  [`VFS md5`, `io`],
  [`VFS xattr`, `io`],
  [`VFS delete`, `io`],
  [`VFS open`, `io`],
  [`VFS read`, `io`],
  [`VFS write`, `io`],
  [`VMFS stat`, `io`],
  [`VMFS readdir`, `io`],
  [`VMFS read`, `io`],

  // Waiting for a lock, another thread, or another program.
  [`skyframe evaluator`, `other`],
  [`thread wait`, `other`],
  [`action resource lock`, `other`],
  [`Acquiring dynamic execution output lock`, `other`],
  [`borrowing a worker`, `other`],
  [`Remote execution queuing time`, `other`],
  [`blocked on repo contents cache GC`, `other`],
  [`calling credential helper`, `other`],
  // The thread waits for a collection that a `gc notification` event times.
  [`manual GC`, `other`],

  // Bazel merges several short events into one of this task, named
  // `16x various events`, or `4x trashPath.deleteTree` where they share a name.
  [`Unknown event`, `other`],
])

/** The tasks whose events can be of another category, which their names state. */
const MIXED_TASKS: ReadonlySet<string> = new Set([
  `build phase marker`,
  `general information`,
  `bazel module processing`,
  `Conflict checking`,
  `Starlark builtin function call`,
  `Unknown event`,
])

const activityCategory = (name: string): TraceEventCategory | undefined => {
  if (IO_EVENT.test(name)) {
    return `io`
  }
  return WAITING_EVENTS.has(name) ? `other` : undefined
}

/**
 * Downloading, unpacking, and creating, reading, or deleting files.
 *
 * A Starlark function Bazel implements is listed only where no function of its
 * name does other work. `symlink` and `write` also declare actions, and `file`
 * also reads a field.
 */
const IO_EVENT =
  /^(?:\d+x )?(?:(?:delete|download|download_and_extract|extract|glob|patch|read|rename|template|Extracting Bazel binary|Create symlink tree)$|download file: |fetch module file: |fetching: |extracting: |sandbox\.|trashPath\.)/u

/** The events in which a thread waits for work other threads or programs do. */
const WAITING_EVENTS: ReadonlySet<string> = new Set([
  `ParallelEvaluator.eval`,
  `Awaiting signal from a prior key.`,
  `execute`,
  `wait`,
])
