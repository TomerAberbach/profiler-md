import globals from 'globals'
import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferencePathOrName } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type {
  HeapSnapshotNodeCategory,
  HeapSnapshotStringValueType,
} from '../modalities/heap-snapshot/type.ts'
import type { ProfileEntry } from '../options.ts'
import { locationlessCategory, syntheticFrameCategory } from './categorize.ts'

/**
 * The categorization rules shared by the origins that observe V8 running
 * JavaScript. Compose an origin's own rules (module-specifier protocols) after
 * it with `??`.
 */
export const v8JavaScriptCategory = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory | undefined =>
  v8RegExpCategory(entry) ?? javaScriptCategory(entry)

/**
 * The categorization rules shared by the origins that observe any JavaScript
 * engine. Compose an origin's own rules after it with `??`.
 */
export const javaScriptCategory = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory | undefined =>
  syntheticFrameCategory(entry) ??
  ecmaScriptBuiltinCategory(entry) ??
  locationlessCategory(entry) ??
  nodeModulesCategory(entry)

/** The module specifiers Node resolves to runtime builtins. */
export const NODE_PROTOCOLS = [`node:`]

const v8RegExpCategory = ({
  name,
}: DeepReadonly<ProfileEntry>): FunctionCategory | undefined =>
  name?.startsWith(`RegExp: `) ? `regexp` : undefined

/**
 * Categorizes a frame the engine implements itself, named after a global the
 * language defines or a method on one, as `stdlib`.
 *
 * A JavaScript engine records a script location for every function the profiled
 * program defines, so a frame with no location is one the engine implements in
 * its own compiled code. That makes matching a bare name safe only here. The
 * engine's other location-less frames, the DOM and the host's APIs, fall
 * through to `native`, separating the language's own library from the
 * browser's.
 *
 * This also categorizes a runtime function sharing a built-in's name as
 * `stdlib` (Bun's module `resolve`, rather than `Promise.resolve`). The name is
 * the only evidence for either, and both are library code the runtime ships.
 */
const ecmaScriptBuiltinCategory = ({
  name,
  location,
}: DeepReadonly<ProfileEntry>): FunctionCategory | undefined =>
  !location && name !== undefined && getBuiltinNames().has(name)
    ? `stdlib`
    : undefined

let builtinNames: ReadonlySet<string> | undefined

/**
 * The names of the globals the language defines and of the methods on them,
 * derived from the running engine rather than listed, so the set matches
 * whatever the engine defines.
 *
 * Built on first use, since walking the globals costs time wasted on an input
 * with no JavaScript frames.
 */
const getBuiltinNames = (): ReadonlySet<string> => {
  if (builtinNames) {
    return builtinNames
  }

  const names = new Set<string>()
  const addMethodNames = (object: object | undefined): void => {
    if (!object) {
      return
    }
    for (const key of Reflect.ownKeys(object)) {
      if (
        typeof Object.getOwnPropertyDescriptor(object, key)?.value ===
        `function`
      ) {
        names.add(typeof key === `symbol` ? `[${key.description}]` : key)
      }
    }
  }

  for (const name of Object.keys(globals.builtin)) {
    const value = (globalThis as Record<string, unknown>)[name]
    if (typeof value === `function`) {
      names.add(name)
      addMethodNames(value)
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
      addMethodNames(value.prototype as object | undefined)
    }
  }

  // The iterator prototypes are intrinsics with no global of their own, so
  // `next` and the other protocol methods are reachable only through an
  // instance.
  for (const iterator of ITERATORS) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    const prototype = Object.getPrototypeOf(iterator) as object
    addMethodNames(prototype)
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    addMethodNames(Object.getPrototypeOf(prototype) as object)
  }

  builtinNames = names
  return names
}

/** One iterator per intrinsic iterator prototype the language defines. */
const ITERATORS = [
  [][Symbol.iterator](),
  ``[Symbol.iterator](),
  new Map()[Symbol.iterator](),
]

/**
 * Categorizes a frame resolved from a `node_modules/` directory as
 * `third-party`.
 *
 * Specific to the npm package ecosystem, whose package managers install only
 * dependencies there, including native libraries.
 */
export const nodeModulesCategory = ({
  location,
}: DeepReadonly<ProfileEntry>): FunctionCategory | undefined =>
  hasNodeModulesPath(location) ? `third-party` : undefined

export const hasNodeModulesPath = (
  location: DeepReadonly<SourceLocation> | undefined,
): boolean => {
  if (!location) {
    return false
  }
  const path = sourceReferencePathOrName(location)
  return path.startsWith(`node_modules/`) || path.includes(`/node_modules/`)
}

/**
 * The heap snapshot category of a constructor named {@link name} under
 * JavaScript's own conventions: the classes the language specifies whose
 * instances a format types as plain objects.
 *
 * An engine names these classes after the language, not its own internals, so
 * the same names appear whichever snapshot format it writes. Engine classes
 * (JSC's `FunctionExecutable`, V8's `system / Context`) are the engine's own
 * and categorize in the format's code instead.
 *
 * Covers only the classes whose category the format gets wrong: an `Array`
 * instance is an `array` though every format types it as an object. A class the
 * host implements natively is left to the format, since a name alone can't
 * establish that the host allocated a node. A program may define a class named
 * `Cache` or `Range` as readily as the web platform does. V8 states host
 * allocation in the `native` node type. JavaScriptCore states nothing, so a
 * Safari snapshot reports the DOM as ordinary objects.
 *
 * Returns `undefined` for every other name, leaving the format's category in
 * place.
 */
export const javaScriptConstructorCategory = (
  name: string,
): HeapSnapshotNodeCategory | undefined =>
  getConstructorNameToCategory().get(name)

let constructorNameToCategory: Map<string, HeapSnapshotNodeCategory> | undefined

const getConstructorNameToCategory = (): Map<
  string,
  HeapSnapshotNodeCategory
> => {
  constructorNameToCategory ??= new Map(
    CATEGORY_CLASS_NAMES.flatMap(([category, names]) =>
      names.map(name => [name, category] as const),
    ),
  )
  return constructorNameToCategory
}

/** The classes JavaScript defines, by the category they belong to. */
const CATEGORY_CLASS_NAMES: readonly (readonly [
  HeapSnapshotNodeCategory,
  readonly string[],
])[] = [
  [
    `array`,
    [
      `Array`,
      `Array Iterator`,
      `Int8Array`,
      `Uint8Array`,
      `Uint8ClampedArray`,
      `Int16Array`,
      `Uint16Array`,
      `Int32Array`,
      `Uint32Array`,
      `Float16Array`,
      `Float32Array`,
      `Float64Array`,
      `BigInt64Array`,
      `BigUint64Array`,
    ],
  ],
  [
    `function`,
    [
      `Function`,
      `GeneratorFunction`,
      `AsyncFunction`,
      `AsyncGeneratorFunction`,
    ],
  ],
  [`regexp`, [`RegExp`]],
  // The primitive wrappers (`Number`, `String`, `Boolean`, `Symbol`, `BigInt`)
  // are absent: a wrapper is an object holding a primitive, and every format
  // types the primitives themselves directly.
  [
    `object`,
    [
      `Object`,
      `Arguments`,
      `Generator`,
      `AsyncGenerator`,
      `Map Iterator`,
      `Set Iterator`,
      `String Iterator`,
      `RegExp String Iterator`,
      `AsyncIterator`,
      `AsyncFromSyncIterator`,
    ],
  ],
]

/**
 * How much of a heap snapshot string's value V8 recorded in {@link value}.
 *
 * V8 writes a placeholder for every concatenated or sliced string, see
 * https://github.com/v8/v8/blob/main/src/profiler/heap-snapshot-generator.cc.
 */
export const v8StringValueType = (
  value: string,
  category: HeapSnapshotNodeCategory,
): HeapSnapshotStringValueType => {
  if (category === `concatenated-string` || category === `sliced-string`) {
    return `unknown`
  }
  return value.length === V8_STRING_LIMIT ? `prefix` : `whole`
}

/**
 * The length V8 cuts a string's value to by default, see
 * `heap_snapshot_string_limit` in
 * https://github.com/v8/v8/blob/main/src/flags/flag-definitions.h.
 */
const V8_STRING_LIMIT = 1024

/**
 * Strips the per-page-load part of the property jQuery stores a DOM node's data
 * under. jQuery names it by its expando, `"jQuery"` followed by its version's
 * and a `Math.random()`'s digits
 * ([core.js](https://github.com/jquery/jquery/blob/3.7.1/src/core.js#L208)),
 * and appends the counter of the data store
 * ([Data.js](https://github.com/jquery/jquery/blob/3.7.1/src/data/Data.js#L11)).
 *
 * The random digits vary in number, so the counter can't be told apart from
 * them, and the property of jQuery's private data store shares a match key
 * with that of the page's.
 */
export const javaScriptMatchHeapSnapshotEdgeName = (
  name: string,
): string | undefined => (JQUERY_EXPANDO.test(name) ? `jQuery` : undefined)

const JQUERY_EXPANDO = /^jQuery\d+$/u
