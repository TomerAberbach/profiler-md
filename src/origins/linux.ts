import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferencePathOrName } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { ProfileEntry } from '../options.ts'
import type { CategoryRule } from './categorize.ts'
import {
  oursIfLocatedCategory,
  pathCategory,
  systemDirectoryCategory,
} from './categorize.ts'
import { nodeModulesCategory } from './javascript.ts'

/** Categorizes an entry a `perf.data` recording resolved to a mapped file. */
export const categorizeLinuxEntry = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory =>
  // The kernel also brackets the names of a process's own memory.
  anonymousMappingCategory(entry) ??
  kernelMappingCategory(entry) ??
  // A global npm install is in a system directory.
  nodeModulesCategory(entry) ??
  systemDirectoryCategory(entry) ??
  // A profiler resolving addresses against the process's mappings states where
  // every other address came from, so one no mapping covered is code it
  // recorded nothing about.
  oursIfLocatedCategory(entry)

/**
 * Categorizes the code a Linux kernel maps into a process rather than the
 * process mapping from a file: the kernel's own text, its modules, and the vDSO
 * the process calls into. `perf` names the kernel and the vDSO rather than
 * backing them with a file, so the rule reads a logical reference. `perf` names
 * a module by the object file it was loaded from, or by its name in brackets
 * when it found no such file.
 */
const kernelMappingCategory: CategoryRule = entry =>
  pathCategory(entry, `kernel`, KERNEL_MAPPING)

/**
 * A bracketed mapping name, or a kernel module's object file, `ext4.ko`, which
 * the kernel may store compressed under `/lib/modules/<release>/`.
 *
 * `perf` reads every bracketed name but the kernel's, the vDSO's, and the ones
 * the kernel gives a process's own memory as a module (`kmod_path__parse` in
 * `tools/perf/util/dso.c`).
 */
const KERNEL_MAPPING = /^\[.*\]$|\.ko(?:\.(?:gz|xz|zst))?$/u

/**
 * The name the kernel's own mappings share, whatever section each covers,
 * after {@link isKernelMapping} matches the section suffix off.
 */
export const KERNEL_MAPPING_NAME = `[kernel.kallsyms]`

/**
 * Returns whether a mapping is the kernel's own text, which `perf` names after
 * the symbol table it would be symbolized from, with the section it covers
 * appended: `[kernel.kallsyms]_text`, `[kernel.kallsyms]_stext`.
 */
export const isKernelMapping = (path: string): boolean =>
  path === KERNEL_MAPPING_NAME || path.startsWith(`${KERNEL_MAPPING_NAME}_`)

/**
 * Categorizes an address in memory a program obtained without a file, under
 * the names the kernel reports such a mapping by, as code the program generated
 * at run time: `perf` treats these mappings as a JIT's, and looks their
 * addresses up in the `/tmp/perf-<pid>.map` a JIT writes rather than on disk.
 */
const anonymousMappingCategory: CategoryRule = ({ location }) =>
  location && isAnonymousMapping(sourceReferencePathOrName(location))
    ? `jit`
    : undefined

/**
 * Returns whether a mapping is of anonymous memory: by the names `perf` itself
 * treats as anonymous (`is_anon_memory` in `tools/perf/util/map.c`), and by
 * the names the kernel gives a process's heap, its stacks, and a region the
 * process named (`[anon:<name>]`) in `/proc/<pid>/maps`.
 */
export const isAnonymousMapping = (path: string): boolean =>
  path === `//anon` ||
  path.startsWith(`/dev/zero`) ||
  path.startsWith(`/anon_hugepage`) ||
  path === `[heap]` ||
  path === `[stack]` ||
  path.startsWith(`[stack:`) ||
  path.startsWith(`[anon:`)
