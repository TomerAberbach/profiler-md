import type { DeepReadonly } from '../../helpers/types.ts'
import type { FunctionCategory } from '../../modalities/category-sets.ts'
import type { ProfileEntry } from '../../options.ts'
import {
  oursIfLocatedCategory,
  pathCategory,
  systemDirectoryCategory,
} from '../categorize.ts'
import type { CategoryRule } from '../categorize.ts'
import { systemFrameworkCategory } from '../macos.ts'
import { nativeMatchEntry } from '../native.ts'
import type { OriginSpec } from '../spec.ts'

const categorizeEntry = (entry: DeepReadonly<ProfileEntry>): FunctionCategory =>
  waitingCategory(entry) ??
  // The Swift runtime's directory is in a system library directory.
  pathCategory(entry, `stdlib`, SWIFT_RUNTIME_DIRECTORY) ??
  systemDirectoryCategory(entry) ??
  systemFrameworkCategory(entry) ??
  pathlessImageCategory(entry) ??
  // A report from Mac OS X 10.6 or earlier names no image, so nothing states
  // whose code a function is.
  oursIfLocatedCategory(entry)

/**
 * Categorizes the system calls a thread blocks in as `idle`, because `sample`
 * records a blocked thread like a running one.
 *
 * Only the kernel's own library defines these names. Misses a call that blocks
 * in some programs and does work in others (`read`).
 */
const waitingCategory: CategoryRule = ({ name, location }) =>
  name !== undefined &&
  WAITING_SYSTEM_CALLS.has(name) &&
  location?.type === `absolute` &&
  location.url.pathname === `/usr/lib/system/libsystem_kernel.dylib`
    ? `idle`
    : undefined

/** See https://github.com/apple-oss-distributions/xnu/tree/main/libsyscall. */
const WAITING_SYSTEM_CALLS: ReadonlySet<string> = new Set([
  // A condition variable.
  `__psynch_cvwait`,
  // A message, such as the next event of a run loop.
  `mach_msg2_trap`,
  // The next work item of a thread pool.
  `__workq_kernreturn`,
])

/**
 * Categorizes a function of an image the report names without a path.
 *
 * Rosetta's routines are the only image a complete list omits. Any other is
 * from a report with no list of images, which doesn't state whether the image
 * is the program's or the system's.
 */
const pathlessImageCategory: CategoryRule = ({ location }) => {
  if (location?.type !== `logical`) {
    return undefined
  }
  return location.name === `Rosetta Runtime Routines` ? `native` : `unknown`
}

const SWIFT_RUNTIME_DIRECTORY = /^\/usr\/lib\/swift\//u

/**
 * The `sample` tool of macOS, which suspends a process on a schedule and records
 * the call stack of every thread.
 *
 * Markerless: its stacks are native symbols in system libraries, which any
 * native profiler on macOS could record. It is the only tool that writes the
 * format, so its inputs resolve to it as the fallback origin.
 */
export const sampleOriginSpec = {
  id: `sample`,
  formats: [`sample`],
  isMarkerEntry: () => false,
  categorizeEntry,
  matchEntry: nativeMatchEntry,
} as const satisfies OriginSpec
