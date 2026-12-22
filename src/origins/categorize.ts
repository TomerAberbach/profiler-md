import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferencePathOrName } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { ProfileEntryModule } from '../options.ts'

/** What an origin's rules read of an entry, whatever the entry is of. */
export type EntryIdentity = {
  name?: string
  location?: SourceLocation
  module?: ProfileEntryModule
}

/** A rule's category for an entry, or `undefined` where it does not apply. */
export type CategoryRule = (
  entry: DeepReadonly<EntryIdentity>,
) => FunctionCategory | undefined

/**
 * Applies only the rules that hold whichever profiler wrote the input, for an
 * origin with no runtime-specific conventions.
 */
export const categorizeGenericEntry = (
  entry: DeepReadonly<EntryIdentity>,
): FunctionCategory =>
  syntheticFrameCategory(entry) ??
  systemDirectoryCategory(entry) ??
  systemModuleCategory(entry) ??
  toolchainObjectCategory(entry) ??
  locationlessCategory(entry) ??
  `ours`

/**
 * Categorizes a frame a symbolizer attributed to an object file, or to GCC's C
 * runtime startup source, as `native`, because neither is the program's source.
 */
const toolchainObjectCategory: CategoryRule = entry =>
  pathCategory(entry, `native`, TOOLCHAIN_OBJECT)

const TOOLCHAIN_OBJECT = /(?:^|\/)crtstuff\.c$|\.o$/u

/**
 * Categorizes an engine's synthetic profiler frames, named like `(idle)` or
 * `(garbage collector)`, by the label inside the parentheses.
 *
 * Only a plain word label counts, and only one {@link SYNTHETIC_FRAME_LABEL_CATEGORIES}
 * names. A looser rule would promote arbitrary name fragments in languages whose
 * closure names are themselves parenthesized (Julia's
 * `(::JSON3.var"#f##2#f##3")(::Pair{Symbol, Any})`), and would admit a category
 * only the inventing engine produces, which nothing downstream can partition by.
 *
 * An unlisted label falls through to the remaining rules, which categorize the
 * frame by its location like any other. A pseudo-frame naming where the engine
 * was rather than what it was doing (V8's `(program)`, `(v8 api)`, and `(root)`)
 * has no activity to name and categorizes as `native` there.
 */
export const syntheticFrameCategory: CategoryRule = ({ name }) => {
  const label = name && SYNTHETIC_FRAME_LABEL.exec(name)?.groups!.label
  return label ? SYNTHETIC_FRAME_LABEL_CATEGORIES.get(label) : undefined
}

/** A whole-name `(label)` of plain words, e.g. `(garbage collector)`. */
const SYNTHETIC_FRAME_LABEL = /^\((?<label>[A-Za-z][\w -]*)\)$/u

/**
 * The category each `(label)` frame name names: the runtime activities an
 * engine reports as a pseudo-frame rather than as a function.
 *
 * An engine spelling an activity differently maps its own vocabulary onto these
 * labels in the format's parser (see the V8 heap profile's VM state frame
 * names). Excludes the categories recording where source code came from
 * (`ours`, `third-party`, `stdlib`), which a frame belonging to no source file
 * can't be, and those an engine names in a frame's location rather than its
 * name (`jit`, `kernel`, `native`).
 */
const SYNTHETIC_FRAME_LABEL_CATEGORIES: ReadonlyMap<string, FunctionCategory> =
  new Map([
    [`garbage collector`, `garbage-collector`],
    [`compiler`, `compiler`],
    [`idle`, `idle`],
    [`unknown`, `unknown`],
  ])

/**
 * Categorizes frames whose sources are in OS system directories, which native
 * profilers (e.g. gperftools) record for any language.
 *
 * Only the header directories are the standard library's own sources. A shared
 * library under `/usr/lib/` may be the C standard library, the dynamic loader,
 * or any installed dependency, and the path alone doesn't distinguish them.
 */
export const systemDirectoryCategory: CategoryRule = ({ location }) => {
  if (!location) {
    return undefined
  }
  const pathOrName = sourceReferencePathOrName(location)
  if (SYSTEM_INCLUDE_DIRECTORY.test(pathOrName)) {
    return `stdlib`
  }
  return SYSTEM_LIBRARY_DIRECTORY.test(pathOrName) ? `native` : undefined
}

/**
 * Categorizes a frame whose module is a shared library in an OS system
 * directory, and whose source path is relative to where that library was built
 * (glibc's `./string/../sysdeps/aarch64/strcmp.S`).
 *
 * Misses a library whose debug info records absolute paths, because a project
 * installed to `/usr/local/lib` records its own checkout there. Misses an
 * executable (`/usr/lib/postgresql/16/bin/postgres`), which can be the profiled
 * program.
 *
 * Apply this after {@link systemDirectoryCategory}, so a header inlined into a
 * library keeps the header's category.
 */
const systemModuleCategory: CategoryRule = ({ location, module }) =>
  module &&
  location?.type === `relative` &&
  SYSTEM_LIBRARY_DIRECTORY.test(module.name) &&
  NATIVE_LIBRARY.test(module.name)
    ? `native`
    : undefined

const SYSTEM_INCLUDE_DIRECTORY = /^\/usr\/(?:local\/)?include\//u

const SYSTEM_LIBRARY_DIRECTORY = /^\/usr\/(?:local\/)?(?:lib|lib64|libexec)\//u

/**
 * Categorizes a frame with no source location as `native`, or as `unknown` when
 * the profiler gave it no name either.
 *
 * Across every runtime, a sampled frame the profiler attributed to no source
 * file is compiled code rather than code the profiled language defines. The
 * profiler recorded nothing about a frame with neither a name nor a location.
 * An empty name parses to `(anonymous)`, and a real anonymous function is named
 * `(anonymous)` too, so the missing location separates the two.
 *
 * An origin whose profiler distinguishes compiled code from a named frame it
 * could not attribute must categorize that frame before this rule.
 */
export const locationlessCategory: CategoryRule = ({ name, location }) => {
  if (location) {
    return undefined
  }
  return name === ANONYMOUS_FUNCTION_NAME ? `unknown` : `native`
}

/** The name of the function stackless observations are attributed to. */
export const STACKLESS_FUNCTION_NAME = `(no call stack)`

/** The name of a function whose frame the profiler left unnamed. */
export const ANONYMOUS_FUNCTION_NAME = `(anonymous)`

/**
 * A profiler that walks native stacks reports the library (e.g. `libjvm.dylib`,
 * `libsystem_kernel.dylib`, or a versioned `libc.so.6`) as the location of a
 * frame it symbolicated to no source file.
 */
export const nativeLibraryCategory: CategoryRule = entry =>
  pathCategory(entry, `native`, NATIVE_LIBRARY)

export const NATIVE_LIBRARY = /\.(?:dylib|so|dll)[\d.]*$/u

/**
 * Matches {@link pattern} against a file reference's path, or a logical
 * reference's name.
 */
export const pathCategory = (
  { location }: DeepReadonly<EntryIdentity>,
  category: FunctionCategory,
  pattern: RegExp,
): FunctionCategory | undefined =>
  location && pattern.test(sourceReferencePathOrName(location))
    ? category
    : undefined

export const protocolCategory = (
  { location }: DeepReadonly<EntryIdentity>,
  category: FunctionCategory,
  protocols: string[],
): FunctionCategory | undefined =>
  hasProtocol(location, protocols) ? category : undefined

/**
 * Use this as the last rule of a profiler that locates every frame it
 * identifies, after the rules that categorize its location-less frames. A frame
 * left without a location is then code the profiler could not locate.
 */
export const oursIfLocatedCategory = ({
  location,
}: DeepReadonly<EntryIdentity>): FunctionCategory =>
  location ? `ours` : `unknown`

export const hasProtocol = (
  location: DeepReadonly<SourceLocation> | undefined,
  protocols: string[],
): boolean =>
  location?.type === `absolute` && protocols.includes(location.url.protocol)
