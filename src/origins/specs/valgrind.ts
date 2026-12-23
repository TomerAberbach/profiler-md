import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { CategoryRule } from '../categorize.ts'
import { categorizeGenericEntry, pathCategory } from '../categorize.ts'
import {
  nativeMatchEntry,
  nativeNormalizeStackFrame,
  nativeToolchainCategory,
} from '../native.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Valgrind's tools: callgrind, which counts every executed instruction and
 * records the call graph, DHAT, which records every heap block, Massif, which
 * records how much memory the program holds over time, and Memcheck, which
 * records the memory each function allocated or leaked.
 *
 * Markerless: its frames are native symbols with system source paths (plus
 * locationless symbols and quirks like `(below main)`) that any native
 * profiler could emit. An input with no other origin's marker resolves here
 * anyway, because Valgrind defines these formats and is their fallback origin.
 *
 * Categorization is generic apart from the toolchains' own conventions, because
 * Valgrind observes native binaries of any language.
 */
export const valgrindOriginSpec = {
  id: `valgrind`,
  title: `Valgrind`,
  formats: [`callgrind`, `dhat`, `massif`],
  // A native frame from Valgrind looks like one from any other native
  // profiler, so only a header identifies it: the versioned `creator:` of
  // callgrind or of an `--xtree-memory` report, or the mode of a DHAT profile.
  isOriginHint: hint =>
    hint.startsWith(`callgrind`) || hint.startsWith(`xtree-`),
  categorizeFunction: entry =>
    glibcCategory(entry) ??
    nativeToolchainCategory(entry) ??
    categorizeGenericEntry(entry),
  matchEntry: nativeMatchEntry,
  normalizeStackFrame: (frame, format) =>
    format === `dhat` && isReplacementFunction(frame)
      ? null
      : nativeNormalizeStackFrame(frame),
  // The dynamic linker's lazy-binding trampoline intersperses real call chains
  // (`X → _dl_runtime_resolve → Y` on each first call), so walking its outgoing
  // arcs joins unrelated functions into a single spurious recursion cycle.
  // Lazy binding resolves each symbol once, so the recursion the cycle
  // analysis then misses cannot repeat.
  hasRuntimeInsertedArcs: ({ name }) =>
    name.startsWith(LAZY_BINDING_TRAMPOLINE),
} as const satisfies OriginSpec

/** Glibc's lazy-binding trampoline, e.g. `_dl_runtime_resolve_xsavec`. */
const LAZY_BINDING_TRAMPOLINE = `_dl_runtime_resolve`

/**
 * Categorizes glibc's own source files as `native`. Valgrind records no module
 * for a frame with a source file, and a distribution builds glibc with paths
 * relative to its source tree, e.g. `malloc/./malloc/malloc.c`.
 *
 * Misses a glibc built with absolute paths, the files of a directory
 * {@link GLIBC_SOURCE} leaves out (`string/string/strdup.c`), and every file of
 * a profile taken without `--fullpath-after`, which records a basename alone.
 */
const glibcCategory: CategoryRule = entry =>
  pathCategory(entry, `native`, GLIBC_SOURCE)

/**
 * A file in glibc's source tree. A compilation in a subdirectory names its file
 * from the tree's root, so the path repeats the subdirectory. A path that does
 * not must be one only glibc has, because the program can have a directory of
 * the same name (`elf/reader.c`).
 */
const GLIBC_SOURCE =
  /^(?:(?<directory>elf|libio|malloc|misc|nptl|stdlib)\/\k<directory>|sysdeps\/(?:unix\/sysv\/linux|aarch64|arm|i386|mips|powerpc|riscv|s390|x86_64))\/|^(?:elf\/dl-map-segments|include\/rtld-malloc)\.h$/u

/**
 * Whether a frame is one of the functions Valgrind replaces the program's own
 * with to observe a call, such as `malloc` and `memcpy`.
 *
 * Every call stack DHAT records begins in one, so keeping them would attribute
 * every block to them instead of to the functions that allocated the blocks.
 * DHAT drops the allocation functions for the same reason, but only where
 * Valgrind's own debug information is installed.
 */
const isReplacementFunction = ({ definition, module }: StackFrame): boolean =>
  (module !== undefined && PRELOADED_TOOL_OBJECT.test(module)) ||
  (definition?.type === `file` && REPLACEMENT_SOURCE.test(definition.urlOrPath))

/** The object Valgrind preloads for a tool, e.g. `vgpreload_dhat-arm64-linux.so`. */
const PRELOADED_TOOL_OBJECT = /(?:^|\/)vgpreload_[^/]+\.so$/u

const REPLACEMENT_SOURCE = /(?:^|\/)vg_replace_(?:malloc|strmem)\.c$/u
