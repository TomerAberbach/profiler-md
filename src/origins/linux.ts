import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferencePathOrName } from '../location.ts'
import type { UnresolvedSourceReference } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { CategoryRule, EntryIdentity } from './categorize.ts'
import {
  oursIfLocatedCategory,
  pathCategory,
  systemDirectoryCategory,
} from './categorize.ts'
import { nodeModulesCategory } from './javascript.ts'

export const categorizeLinuxEntry = (
  entry: DeepReadonly<EntryIdentity>,
): FunctionCategory =>
  linuxMappingCategory(entry) ??
  // A global npm install is in a system directory.
  nodeModulesCategory(entry) ??
  systemDirectoryCategory(entry) ??
  // A profiler resolving addresses against the process's mappings states where
  // every other address came from, so one no mapping covered is code it
  // recorded nothing about.
  oursIfLocatedCategory(entry)

/**
 * Categorizes an address in a mapping no file of the program backs, which
 * {@link mappingReference} references by name.
 */
export const linuxMappingCategory: CategoryRule = entry =>
  // The kernel also brackets the names of a process's own memory.
  anonymousMappingCategory(entry) ?? kernelMappingCategory(entry)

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
 * A bracketed mapping name, the kernel's image without a path, or a kernel
 * module's object file, `ext4.ko`, which the kernel may store compressed under
 * `/lib/modules/<release>/`.
 *
 * `perf` reads every bracketed name but the kernel's, the vDSO's, and the ones
 * the kernel gives a process's own memory as a module (`kmod_path__parse` in
 * `tools/perf/util/dso.c`).
 */
const KERNEL_MAPPING = /^\[.*\]$|^vmlinux$|\.ko(?:\.(?:gz|xz|zst))?$/u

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

/**
 * References what a process's address range was mapped from, by the name the
 * kernel or `perf` gives the mapping: the file, or the name itself where no file
 * backs the mapping, e.g. `[vdso]`, `vmlinux`, or `//anon`.
 *
 * Returns `undefined` for a mapping with no name.
 */
export const mappingReference = (
  name: string,
): UnresolvedSourceReference | undefined => {
  if (!name) {
    return undefined
  }
  if (isKernelMapping(name)) {
    return { type: `logical`, name: KERNEL_MAPPING_NAME }
  }
  return /[/\\]/u.test(name) && !isAnonymousMapping(name)
    ? { type: `file`, urlOrPath: name }
    : { type: `logical`, name }
}

/**
 * Returns whether a mapping is the kernel's own text, which `perf` names after
 * the symbol table it would be symbolized from, with the section it covers
 * appended: `[kernel.kallsyms]_text`, `[kernel.kallsyms]_stext`.
 */
const isKernelMapping = (name: string): boolean =>
  name === KERNEL_MAPPING_NAME || name.startsWith(`${KERNEL_MAPPING_NAME}_`)

const KERNEL_MAPPING_NAME = `[kernel.kallsyms]`
