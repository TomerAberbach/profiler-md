import type { DeepReadonly } from '../../helpers/types.ts'
import { sourceReferencePathOrName } from '../../location.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { EntryMatch, ProfileEntry } from '../../options.ts'
import type { CategoryRule } from '../categorize.ts'
import {
  hasProtocol,
  nativeLibraryCategory,
  pathCategory,
  protocolCategory,
} from '../categorize.ts'
import {
  javaScriptCategory,
  javaScriptConstructorCategory,
  javaScriptMatchHeapSnapshotEdgeName,
} from '../javascript.ts'
import { NATIVE_LOCATION_MATCH_RULES } from '../native.ts'
import { rustStdlibCategory } from '../rust.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'
import { spiderMonkeyConstructorCategory } from '../spidermonkey.ts'
import {
  rustRepositoryCategory,
  SYMBOL_SERVER_LOCATION_MATCH_RULES,
} from '../symbol-servers.ts'

/**
 * Firefox, whose built-in profiler samples the JavaScript of pages and of the
 * browser's own interface, and the browser's native code, and whose developer
 * tools save heap snapshots.
 *
 * Firefox writes a Gecko profile, and the Firefox Profiler saves it as a
 * processed one, with native functions resolved by Mozilla's symbol server.
 *
 * Markerless: a page's frames look as they do in any browser's profile. The
 * parser of a processed profile detects Firefox from the profile's metadata, and
 * Firefox is the fallback origin of its other formats.
 */
export const firefoxOriginSpec = {
  id: `firefox`,
  title: `Firefox`,
  formats: [
    `firefox-processed-profile`,
    `gecko-profile`,
    `spidermonkey-heap-snapshot`,
  ],
  isMarkerEntry: () => false,
  categorizeEntry: entry =>
    generatedCodeCategory(entry) ??
    activityLabelCategory(entry) ??
    javaScriptCategory(entry) ??
    protocolCategory(entry, `third-party`, [`moz-extension:`]) ??
    protocolCategory(entry, `stdlib`, BROWSER_SCRIPT_PROTOCOLS) ??
    pathCategory(entry, `stdlib`, SELF_HOSTED_SCRIPT) ??
    engineCategory(entry) ??
    // Firefox's build records the Rust standard library at a path of its own.
    rustRepositoryCategory(entry) ??
    rustStdlibCategory(entry) ??
    browserCodeCategory(entry) ??
    nativeLibraryCategory(entry) ??
    `ours`,
  matchEntry: entry => matchGeneratedCode(entry) ?? matchNativeEntry(entry),
  normalizeStackFrame: input =>
    isRootFrame(input) || isAllocationHook(input) ? null : input,
  categorizeHeapSnapshotConstructor: name =>
    spiderMonkeyConstructorCategory(name) ??
    javaScriptConstructorCategory(name),
  matchHeapSnapshotEdgeName: javaScriptMatchHeapSnapshotEdgeName,
} as const satisfies OriginSpec

/** The pseudo-frame Firefox roots every call stack at. */
const isRootFrame = ({ name, definition }: StackFrame): boolean =>
  name === `(root)` && definition === undefined

/**
 * Whether a frame is of the hooks Firefox's profiler replaces the allocator
 * with. Dropping them returns each allocation to the function that made it.
 */
const isAllocationHook = ({ definition }: StackFrame): boolean =>
  definition?.type === `file` &&
  definition.urlOrPath.includes(`:tools/profiler/core/memory_hooks.cpp:`)

/**
 * Categorizes a label frame, which Firefox's native code pushes to name what
 * it is doing, by the activities that have a category.
 */
const activityLabelCategory: CategoryRule = ({ name, location }) => {
  if (location || name === undefined) {
    return undefined
  }
  if (COLLECTION_LABEL.test(name)) {
    return `garbage-collector`
  }
  return COMPILATION_LABEL.test(name) ? `compiler` : undefined
}

/**
 * Matches a label of the JavaScript engine's garbage collector, of the cycle
 * collector that frees what spans JavaScript and C++, or of what starts either.
 * Misses the labels of the tasks that schedule a collection.
 */
const COLLECTION_LABEL =
  /^(?:(?:Major|Minor|Incremental) GC|Incremental CC|CC \(.+\)|js::GCRuntime::\w+|nsJSContext::GarbageCollectNow .+|nsCycleCollector_\w+|UnmarkGrayGCThing)$/u

const COMPILATION_LABEL =
  /^(?:(?:Baseline|Ion) script compilation|script parsing)$/u

/**
 * Categorizes an address outside every library Firefox loaded, which is in
 * memory its JavaScript engine wrote code to.
 */
const generatedCodeCategory: CategoryRule = entry =>
  isGeneratedCode(entry) ? `jit` : undefined

const isGeneratedCode = ({
  name,
  location,
}: DeepReadonly<ProfileEntry>): boolean =>
  location === undefined &&
  name !== undefined &&
  (ADDRESS.test(name) || name === GENERATED_CODE_NAME)

/** What a diff names the generated code it merges by its match key. */
const GENERATED_CODE_NAME = `(generated code)`

const ADDRESS = /^0x[0-9a-f]+$/u

/**
 * Every address the JavaScript engine wrote code to shares a match key, because
 * the engine's memory is at another address in each run.
 */
const matchGeneratedCode = (
  entry: DeepReadonly<ProfileEntry>,
): EntryMatch | undefined =>
  isGeneratedCode(entry) ? { name: GENERATED_CODE_NAME } : undefined

const matchNativeEntry = matchEntryFromRules({
  location: [
    ...NATIVE_LOCATION_MATCH_RULES,
    ...SYMBOL_SERVER_LOCATION_MATCH_RULES,
  ],
})

/** The protocols Firefox loads its own interface's scripts over. */
const BROWSER_SCRIPT_PROTOCOLS = [`chrome:`, `moz-src:`, `resource:`]

/** The name of the script containing the built-ins written in JavaScript. */
const SELF_HOSTED_SCRIPT = /^self-hosted$/u

/** Categorizes the JavaScript engine's native code by its source directory. */
const engineCategory: CategoryRule = ({ location }) => {
  if (!hasProtocol(location, REPOSITORY_PROTOCOLS)) {
    return undefined
  }
  const path = sourceReferencePathOrName(location!)
  return ENGINE_SOURCE_CATEGORIES.find(([source]) => source.test(path))?.[1]
}

const REPOSITORY_PROTOCOLS = [`git:`, `hg:`]

const ENGINE_SOURCE_CATEGORIES = [
  [/:(?:js\/src\/gc\/|xpcom\/base\/nsCycleCollector)/u, `garbage-collector`],
  [/:js\/src\/(?:frontend|jit)\//u, `compiler`],
  [/:js\/src\/irregexp\//u, `regexp`],
] as const

/**
 * Categorizes the sources of the native code of Firefox and its system
 * libraries: one in a repository, one generated by the build, or one at a path
 * of the machine that built it.
 */
const browserCodeCategory: CategoryRule = entry =>
  protocolCategory(entry, `native`, [...REPOSITORY_PROTOCOLS, `s3:`]) ??
  (entry.module ? `native` : undefined)
