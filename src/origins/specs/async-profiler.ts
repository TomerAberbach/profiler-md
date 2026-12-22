import type { StackFrame } from '../../modalities/stack-frame.ts'
import {
  categorizeJvmEntry,
  categorizeJvmModule,
  hotspotRuntimeCategory,
  isJvmStdlibNameStackFrame,
  isNativeLibraryStackFrame,
  jvmMatchEntry,
  jvmMethodFrame,
  jvmSourceClassName,
} from '../jvm.ts'
import type { OriginSpec } from '../spec.ts'

export const asyncProfilerOriginSpec = {
  id: `async-profiler`,
  formats: [`jfr`, `collapsed`],
  // Every marker is a frame async-profiler's own stack walker writes and no
  // other JVM profiler writes into either format: raw slash-form Java names
  // (collapsed), HotSpot code stubs, and native shared-library frames mixed
  // into Java stacks (JFR written by the JDK's recorder is Java-only).
  isMarkerEntry: entry =>
    isJvmStdlibNameStackFrame(entry.name) ||
    hotspotRuntimeCategory(entry) !== undefined ||
    isNativeLibraryStackFrame(entry),
  categorizeFunction: categorizeJvmEntry,
  moduleCategorizer: () => categorizeJvmModule,
  matchEntry: jvmMatchEntry,
  normalizeStackFrame: input => {
    // A sourced (JFR) frame already has its declaring class. Only collapsed
    // names need splitting.
    if (input.definition) {
      return isAllocationHook(input) ? null : input
    }

    let name = input.name ?? ``
    // A thread frame is not a function.
    if (THREAD_FRAME.test(name)) {
      return null
    }
    // A class frame is not a function.
    if (isClassFrame(name)) {
      return null
    }
    // A compilation annotation is not part of the method's identity.
    name = name.replace(COMPILATION_ANNOTATION, ``)

    const [method, descriptor] = splitMethodDescriptor(name)

    // Native (C++/JNI) frames stay location-less.
    const lastDot = method.lastIndexOf(`.`)
    if (lastDot === -1 || !isJavaMethod(method)) {
      return name === input.name ? input : { name }
    }

    return {
      ...jvmMethodFrame(method.slice(lastDot + 1), descriptor),
      definition: {
        type: `logical`,
        name: jvmSourceClassName(method.slice(0, lastDot)),
      },
    }
  },
} as const satisfies OriginSpec

/**
 * Whether a frame is one of the functions async-profiler's `nativemem` mode
 * replaces the process's allocation functions with, and records the call stack
 * from:
 * https://github.com/async-profiler/async-profiler/blob/499904dce79a3b4ae9711fd5bae0da933fee7312/src/mallocTracer.cpp#L35-L98
 */
const isAllocationHook = ({ name, definition }: StackFrame): boolean =>
  name !== undefined &&
  ALLOCATION_HOOKS.has(name) &&
  definition?.type === `logical` &&
  definition.name.startsWith(`libasyncProfiler.`)

const ALLOCATION_HOOKS: ReadonlySet<string> = new Set([
  `malloc_hook`,
  `calloc_hook`,
  `realloc_hook`,
  `free_hook`,
  `posix_memalign_hook`,
  `aligned_alloc_hook`,
])

/**
 * The frame the `threads` option roots every stack at: the thread's name and
 * id, e.g. `[ForkJoinPool-1-worker-1 tid=35079]`, or the id alone for a thread
 * without a name, e.g. `[tid=16387]`.
 */
const THREAD_FRAME = /^\[(?:.* )?tid=\d+\]$/u

/**
 * Whether a collapsed frame is the class an allocation, lock, or park event ends
 * its stack with (e.g. `java.lang.String_[i]`, `byte[]_[k]` for an allocation
 * outside a TLAB, or `byte[]` with `dot`). With `dot`, method frames are dotted
 * too, so Java's naming conventions tell them apart. Over the committed inputs,
 * this matches every class frame and no method frame. It misses a class in the
 * default package and matches a capitalized method of a lowercase class.
 */
const isClassFrame = (name: string): boolean => {
  const className = name.replace(CLASS_FRAME_SUFFIX, ``)
  return ARRAY_CLASS.test(className) || CLASS.test(className)
}

/**
 * The suffix a class frame ends with without `dot`: `_[k]` for an allocation
 * outside a TLAB, and `_[i]` otherwise.
 */
const CLASS_FRAME_SUFFIX = /_\[[ik]\]$/u

const IDENTIFIER_REST = String.raw`[\p{L}\p{N}_$]*`
const IDENTIFIER = String.raw`[\p{L}_$]${IDENTIFIER_REST}`
const PACKAGE_PATH = String.raw`(?:${IDENTIFIER}\.)+`
const HIDDEN_CLASS_ADDRESS = `0x[0-9a-f]+`

/** A dotted array type name, e.g. `byte[]` or `java.lang.Object[][]`. */
const ARRAY_CLASS = new RegExp(
  String.raw`^(?:${IDENTIFIER}\.)*${IDENTIFIER}(?:\[\])+$`,
  `u`,
)

/**
 * A dotted class name ending in a hidden class's address (e.g.
 * `groovy.lang.MetaClassImpl$$Lambda.0x0000007801080990`), or in a capitalized
 * simple name after a lowercase package (e.g. `java.lang.String`).
 */
const CLASS = new RegExp(
  String.raw`^${PACKAGE_PATH}${HIDDEN_CLASS_ADDRESS}$|^(?:${IDENTIFIER}\.)*[\p{Ll}_]${IDENTIFIER_REST}\.\p{Lu}${IDENTIFIER_REST}$`,
  `u`,
)

/**
 * The suffix the `ann` option appends to a Java frame: `_[j]` for JIT-compiled,
 * `_[i]` for inlined, `_[0]` for interpreted, and `_[1]` for C1-compiled.
 */
const COMPILATION_ANNOTATION = /_\[[ji01]\]$/u

/**
 * Splits a collapsed frame name into the method and the JVM method descriptor
 * the `sig` option appends to it, or an empty descriptor without the option.
 * The descriptor's `;` terminators are written as `|` because `;` separates
 * collapsed frames, so the split restores them.
 */
const splitMethodDescriptor = (
  name: string,
): [method: string, descriptor: string] => {
  const open = name.indexOf(`(`)
  return open === -1
    ? [name, ``]
    : [name.slice(0, open), name.slice(open).replaceAll(`|`, `;`)]
}

/**
 * Whether a method is `package/path/Class.method`, or dotted with `dot`. A dotted
 * name requires a package, so a native symbol like
 * `tiny_malloc_from_free_list.cold.4` stays native.
 */
const isJavaMethod = (method: string): boolean =>
  method.includes(`/`) || DOTTED_METHOD.test(method)

/**
 * A dotted method name: a package, a class or hidden class address, and a
 * method, to which Kotlin's name mangling can add a `-` (e.g. `box-impl`).
 */
const DOTTED_METHOD = new RegExp(
  String.raw`^${PACKAGE_PATH}(?:${IDENTIFIER}|${HIDDEN_CLASS_ADDRESS})\.(?:<init>|<clinit>|[\p{L}_$][\p{L}\p{N}_$-]*)$`,
  `u`,
)
