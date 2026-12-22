import { protocolCategory } from '../categorize.ts'
import {
  javaScriptCategory,
  javaScriptConstructorCategory,
  javaScriptMatchHeapSnapshotEdgeName,
  NODE_PROTOCOLS,
} from '../javascript.ts'
import { jscConstructorCategory, jscRegExpCategory } from '../jsc.ts'
import type { OriginSpec } from '../spec.ts'

export const bunOriginSpec = {
  id: `bun`,
  title: `Bun`,
  formats: [`v8-cpu-profile`, `jsc-heap-snapshot`, `v8-heap-snapshot`],
  // Both sets are native, so their frames and heap nodes have no source
  // location. In CPU profiles the no-location guard alone excludes user code,
  // since V8 and JSC record every JavaScript function's script location. Heap
  // snapshots are weaker: most nodes are location-less, including instances of
  // user-defined classes, so each marker name must additionally be one no user
  // or library would plausibly define.
  isMarkerEntry: ({ name, location }) =>
    location === undefined &&
    name !== undefined &&
    (JSC_MODULE_LOADER_BUILTINS.has(name) || BUN_RUNTIME_CLASSES.has(name)),
  categorizeFunction: entry =>
    jscRegExpCategory(entry) ??
    javaScriptCategory(entry) ??
    protocolCategory(entry, `stdlib`, BUN_STDLIB_PROTOCOLS) ??
    `ours`,
  categorizeHeapSnapshotConstructor: name =>
    jscConstructorCategory(name) ?? javaScriptConstructorCategory(name),
  // See
  // https://github.com/oven-sh/WebKit/blob/main/Source/JavaScriptCore/heap/BunV8HeapSnapshotBuilder.cpp.
  heapSnapshotStringValueType: (value, category) => {
    if (category !== `string` && value === UNRESOLVED_ROPE) {
      return `unknown`
    }
    return value.length === BUN_STRING_LIMIT ? `prefix` : `whole`
  },
  matchHeapSnapshotEdgeName: javaScriptMatchHeapSnapshotEdgeName,
} as const satisfies OriginSpec

/** What Bun records for a concatenated or sliced string too long to flatten. */
const UNRESOLVED_ROPE = `(concatenated string)`

/** The length Bun cuts a string's value to in a V8 heap snapshot. */
const BUN_STRING_LIMIT = 1024

/**
 * JavaScriptCore module-loader builtins. These appear in Bun profiles (Bun runs
 * on JavaScriptCore) but never in V8 profiles (Node and Deno).
 */
const JSC_MODULE_LOADER_BUILTINS = new Set([
  `linkAndEvaluateModule`,
  `loadAndEvaluateModule`,
  `moduleDeclarationInstantiation`,
  `loadModule`,
  `newRegistryEntry`,
  `cacheSatisfyAndReturn`,
  `ensureRegistered`,
])

/**
 * Bun's own runtime C++ classes, which appear as heap-snapshot node class
 * names in both the JSC and V8 snapshot formats Bun writes. Safari (the other
 * JSC snapshot writer) and Node/Chrome (the other V8 snapshot writers) never
 * register these classes. The set excludes names user code might define
 * (`Bun`, `FileSink`, `NextTickQueue`) in favor of ones only Bun's internals
 * spell.
 */
const BUN_RUNTIME_CLASSES = new Set([
  `NodeJSFS`,
  `InternalModuleRegistry`,
  `ProcessBindingConstants`,
  `FileInternalReadableStreamSource`,
])

/**
 * `internal:` is the scheme of Bun's own bundled JS modules
 * (`internal:primordials`, `internal:fs/streams`), which back the
 * `node:`/`bun:` builtins.
 */
const BUN_STDLIB_PROTOCOLS = [...NODE_PROTOCOLS, `bun:`, `internal:`]
