import {
  makeSourceLocation,
  normalizeSourceLocation,
  unresolvedSourceReferenceString,
  withSourceReferenceId,
} from '../location.ts'
import type {
  SourceLocation,
  SourcePosition,
  SourceReferenceNormalizer,
  UnresolvedSourceReference,
} from '../location.ts'
import type {
  AggregationProfileToMdOptions,
  ProfileEntry,
  ProfileEntryModule,
  ProfileToMdContext,
} from '../options.ts'
import {
  ANONYMOUS_FUNCTION_NAME,
  STACKLESS_FUNCTION_NAME,
} from '../origins/categorize.ts'
import { originSpecOf } from '../origins/index.ts'
import type { OriginDetector } from '../origins/index.ts'
import type { OtherSideInput } from './aggregator.ts'
import type { FunctionCategory } from './category-sets.ts'

/**
 * A frame record: a parser's record of one function reference.
 *
 * Frame records that share a {@link name} and {@link definition} are the same
 * function, whatever their {@link executing} position.
 *
 * A parser stores each position in the slot for what the profiler recorded, per
 * the profiler's own source or specification. It leaves a slot the profiler
 * doesn't record empty, and NEVER infers one position from another. The
 * origin's `normalizeStackFrame` then fills the slots from a source or position
 * packed into the name, and moves a position the profiler records under a
 * different semantic into its slot.
 */
export type StackFrame = {
  name?: string

  /**
   * Where the function is defined, if known.
   *
   * The position is within the source, so it can't exist without one.
   */
  definition?: UnresolvedSourceReference & {
    position?: SourcePosition
  }

  /**
   * The position this frame was at when recorded, if known.
   *
   * It can exist without a {@link definition}, because the line is still a line
   * of the function.
   */
  executing?: SourcePosition

  /**
   * Text that tells the function apart from others with its name and identifying
   * reference (e.g. a JVM method's return type, `: Map`). It ends the display
   * name of a function that shares both with another of the input's frames whose
   * text differs, and is dropped from every other function.
   */
  distinguisher?: string

  /**
   * The module (e.g. an assembly or a shared library) that contains the
   * function's code, if the profiler recorded it. Its file name ends the
   * display name of a function that shares its name and identifying reference
   * with a function of a module with another file name.
   */
  module?: string

  /**
   * Where this function was called: a position in the caller's source, if the
   * profiler recorded it.
   *
   * Identifies and locates the function only under an origin declaring
   * `call-site` identity (`OriginSpec.functionIdentity`), for a profiler that
   * records no other position.
   */
  callSite?: UnresolvedSourceReference & { position: SourcePosition }
}

export type StackFrameFunction = {
  name: string

  /** The {@link ProfileEntry.displayName}. */
  displayName: string

  /** The definition, or the call site under `call-site` identity. */
  location: SourceLocation | undefined

  module?: ProfileEntryModule

  /** The identity key. Frames that parse to the same key are one function. */
  key: string
}

/**
 * Which recorded position identifies and locates a profile's functions:
 * `definition` (the default), or `call-site` for an origin whose profiler
 * records only where each function was called. Under `call-site`, a function
 * called from several sites is one function per site.
 */
export type FunctionIdentity = `definition` | `call-site`

/**
 * An input's distinct frame records and everything derived from them.
 *
 * One table exists per frames array, so inputs of one format that share their
 * frames also share the derived data.
 */
export class StackFrameTable {
  /**
   * A `WeakMap`, so sharing needs no extra parameter passed through the
   * pipeline, and each table is reclaimed with its frames array.
   */
  static readonly #tables = new WeakMap<StackFrame[], StackFrameTable>()

  public static for(frames: StackFrame[]): StackFrameTable {
    let table = StackFrameTable.#tables.get(frames)
    if (!table) {
      table = new StackFrameTable(frames)
      StackFrameTable.#tables.set(frames, table)
    }
    return table
  }

  readonly #frames: StackFrame[]
  readonly #functions: StackFrameFunctions

  #detected = false
  #functionTable: StackFrameFunctionTable | undefined

  private constructor(frames: StackFrame[]) {
    this.#frames = frames
    this.#functions = new StackFrameFunctions(
      frames,
      `definition`,
      reference => reference,
      () => undefined,
    )
  }

  /** Does nothing after the first call, because inputs can share a table. */
  public addToDetector(detector: OriginDetector): void {
    if (this.#detected) {
      return
    }
    this.#detected = true

    const { length } = this.#frames
    for (let index = 0; !detector.decided && index < length; index++) {
      const { name, location, module } = this.#functions.get(index)!
      detector.add({ name, location, module })
    }
  }

  public resolve(context: ProfileToMdContext): StackFrameFunctionTable {
    // Ignores a later call's context. A frames array comes from one raw input
    // and is parsed fresh each conversion, so its context never changes.
    this.#functionTable ??= this.#normalize(context)
    return this.#functionTable
  }

  #normalize(context: ProfileToMdContext): StackFrameFunctionTable {
    const {
      categorizeModules,
      functionIdentity,
      isTruncationMarker,
      normalizeStackFrame,
      normalizeSourceReference,
    } = originSpecOf(context.origin)
    const frames = distinguishFunctions(
      distinguishFunctions(
        this.#frames.map(frame =>
          dropLocationName(frame, normalizeStackFrame(frame, context.format)),
        ),
        functionIdentity,
        frame => frame.distinguisher,
      ),
      functionIdentity,
      // An unnamed function has no name for the module to end.
      frame => frame.name && frame.module && moduleDistinguisher(frame.module),
    )
    return new StackFrameFunctionTable(
      frames,
      new StackFrameFunctions(
        frames,
        functionIdentity,
        normalizeSourceReference,
        categorizeModules(frames),
      ),
      index => isTruncationMarker(this.#frames[index]!),
    )
  }
}

/**
 * Drops the name of a frame named with its own file reference, unless
 * normalization changed the name, because such a frame has no function name.
 *
 * Unrelated profilers converged on this idiom (e.g. Excimer, rbspy), so it
 * applies to every origin and format. Only a file reference qualifies,
 * because a function can share its logical reference's name, like a method named
 * after its class or module. A reference normalization dropped or moved into a
 * logical reference was no file, so it says nothing about the name.
 */
const dropLocationName = (
  frame: StackFrame,
  normalized: StackFrame | null,
): StackFrame | null =>
  normalized &&
  frame.name !== undefined &&
  frame.definition?.type === `file` &&
  frame.name === frame.definition.urlOrPath &&
  normalized.name === frame.name &&
  normalized.definition?.type === `file`
    ? { ...normalized, name: undefined }
    : normalized

/** A normalized frame, with a display name where its name is ambiguous. */
type DistinguishedStackFrame = StackFrame & { displayName?: string }

/**
 * Ends the display name of each frame whose function shares its display name and
 * identifying reference with another with the frame's {@link distinguisherOf}.
 */
const distinguishFunctions = (
  frames: (DistinguishedStackFrame | null)[],
  identity: FunctionIdentity,
  distinguisherOf: (frame: StackFrame) => string | undefined,
): (DistinguishedStackFrame | null)[] => {
  const keyOf = (frame: DistinguishedStackFrame) =>
    functionIdentityKey(
      frame.displayName ?? frame.name,
      identifyingReference(frame, identity),
    )
  const keyToDistinguisher = new Map<string, string>()
  const sharedKeys = new Set<string>()
  for (const frame of frames) {
    const distinguisher = frame && distinguisherOf(frame)
    if (!distinguisher) {
      continue
    }
    const key = keyOf(frame)
    const otherDistinguisher = keyToDistinguisher.get(key)
    if (otherDistinguisher === undefined) {
      keyToDistinguisher.set(key, distinguisher)
    } else if (otherDistinguisher !== distinguisher) {
      sharedKeys.add(key)
    }
  }
  return sharedKeys.size === 0
    ? frames
    : frames.map(frame => {
        const distinguisher = frame && distinguisherOf(frame)
        return distinguisher && sharedKeys.has(keyOf(frame))
          ? {
              ...frame,
              displayName: `${frame.displayName ?? frame.name ?? ANONYMOUS_FUNCTION_NAME}${distinguisher}`,
            }
          : frame
      })
}

/**
 * The text that ends the display name of a function in {@link module} when
 * functions of several modules share a name and an identifying reference.
 */
const moduleDistinguisher = (module: string): string =>
  ` (${moduleFileName(module)})`

/**
 * Returns the part of a module's path that identifies the module across builds.
 *
 * One program's directories can differ per build (Go's
 * `/tmp/go-build123/b001/app.test`). Its functions then stay one function in a
 * profile that merges or subtracts several builds, and pair across a diff.
 */
export const moduleFileName = (module: string): string =>
  module.slice(Math.max(module.lastIndexOf(`/`), module.lastIndexOf(`\\`)) + 1)

export class StackFrameFunctionTable {
  /**
   * A `null` slot is a pseudo-frame the origin dropped from every call stack.
   */
  readonly #frames: (StackFrame | null)[]

  readonly #functions: StackFrameFunctions

  #linelessFunctionKeys: Set<string> | undefined

  /** Whether the raw frame at an index is the origin's truncation marker. */
  readonly #isTruncationMarker: (index: number) => boolean

  public constructor(
    frames: (StackFrame | null)[],
    functions: StackFrameFunctions,
    isTruncationMarker: (index: number) => boolean,
  ) {
    this.#frames = frames
    this.#functions = functions
    this.#isTruncationMarker = isTruncationMarker
  }

  /** Returns the frame's function, or `undefined` for a dropped frame. */
  public function(index: number): StackFrameFunction | undefined {
    return this.#functions.get(index)
  }

  public linelessFunctionKeys(): ReadonlySet<string> {
    if (!this.#linelessFunctionKeys) {
      this.#linelessFunctionKeys = new Set()
      for (let index = 0; index < this.#frames.length; index++) {
        const func = this.function(index)
        if (func && func.location?.line === undefined) {
          this.#linelessFunctionKeys.add(func.key)
        }
      }
    }
    return this.#linelessFunctionKeys
  }

  public executingLine(index: number): number | undefined {
    return this.#frames[index]?.executing?.line
  }

  public isTruncationMarker(index: number): boolean {
    return this.#isTruncationMarker(index)
  }
}

export const STACKLESS_FUNCTION: StackFrameFunction = {
  name: STACKLESS_FUNCTION_NAME,
  displayName: STACKLESS_FUNCTION_NAME,
  location: undefined,
  key: ``,
}

/** The function a frame with no name or location parses to. */
export const ANONYMOUS_STACK_FRAME_FUNCTION: StackFrameFunction = {
  name: ANONYMOUS_FUNCTION_NAME,
  displayName: ANONYMOUS_FUNCTION_NAME,
  location: undefined,
  key: ``,
}

/**
 * Each frame's function, memoized per frame index.
 *
 * Frames sharing an identity key resolve to one function, so each distinct
 * location is resolved once.
 */
class StackFrameFunctions {
  readonly #frames: readonly (DistinguishedStackFrame | null)[]
  readonly #identity: FunctionIdentity
  readonly #normalizeSourceReference: SourceReferenceNormalizer
  readonly #categorizeModule: ModuleCategorizer

  readonly #functions: StackFrameFunction[] = []
  readonly #keyToFunction = new Map<string, StackFrameFunction>()
  readonly #nameToModule = new Map<string, ProfileEntryModule>()

  public constructor(
    frames: readonly (DistinguishedStackFrame | null)[],
    identity: FunctionIdentity,
    normalizeSourceReference: SourceReferenceNormalizer,
    categorizeModule: ModuleCategorizer,
  ) {
    this.#frames = frames
    this.#identity = identity
    this.#normalizeSourceReference = normalizeSourceReference
    this.#categorizeModule = categorizeModule
  }

  public get(index: number): StackFrameFunction | undefined {
    let func = this.#functions[index]
    if (!func) {
      const frame = this.#frames[index]
      if (!frame) {
        return undefined
      }
      const identifying = identifyingReference(frame, this.#identity)
      const key = functionIdentityKey(
        frame.displayName ?? frame.name,
        identifying,
      )
      func = this.#keyToFunction.get(key)
      if (!func) {
        func = makeStackFrameFunction(
          frame,
          identifying,
          key,
          this.#normalizeSourceReference,
          this.#module(frame.module),
        )
        this.#keyToFunction.set(key, func)
      }
      this.#functions[index] = func
    }
    return func
  }

  #module(name: string | undefined): ProfileEntryModule | undefined {
    if (name === undefined) {
      return undefined
    }
    let module = this.#nameToModule.get(name)
    if (!module) {
      module = { name, category: this.#categorizeModule(name) }
      this.#nameToModule.set(name, module)
    }
    return module
  }
}

export type ModuleCategorizer = (module: string) => FunctionCategory | undefined

const identifyingReference = (
  frame: StackFrame,
  identity: FunctionIdentity,
): StackFrame[`definition`] =>
  identity === `call-site` ? frame.callSite : frame.definition

const makeStackFrameFunction = (
  frame: DistinguishedStackFrame,
  identifying: StackFrame[`definition`],
  key: string,
  normalizeSourceReference: SourceReferenceNormalizer,
  module: ProfileEntryModule | undefined,
): StackFrameFunction => {
  const location = makeSourceLocation(identifying, identifying?.position)
  // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
  const name = frame.name || ANONYMOUS_FUNCTION_NAME
  return {
    name,
    displayName: frame.displayName ?? name,
    location:
      location && normalizeSourceLocation(location, normalizeSourceReference),
    module,
    key,
  }
}

/** What every modality records of a function. */
export type RegisteredFunction = {
  type: `function`

  /** An index that uniquely identifies this function. */
  id: number
  name: string
  displayName: string
  location?: SourceLocation
  module?: ProfileEntryModule

  /**
   * Whether the function merges several functions of a diff side, so the entry
   * match names and locates it.
   */
  merged?: boolean
  category: FunctionCategory
}

/**
 * An input's functions, each registered when a record first references it.
 *
 * A function's identity is its display name and location, so frames that
 * normalize alike (e.g. one function recorded at several lines) are one
 * function.
 */
export class FunctionRegistry<Func extends RegisteredFunction> {
  readonly #frameFunctions: StackFrameFunctionTable
  readonly #newFunction: (func: RegisteredFunction) => Func
  readonly #merger: FunctionMerger

  readonly #keyToFunction = new Map<string | symbol, Func>()
  readonly #frameIndexToFunction: Func[] = []

  /** {@link newFunction} adds what the modality records of a function. */
  public constructor(
    frameFunctions: StackFrameFunctionTable,
    newFunction: (func: RegisteredFunction) => Func,
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSide?: OtherSideInput,
  ) {
    this.#frameFunctions = frameFunctions
    this.#newFunction = newFunction
    this.#merger = new FunctionMerger(
      options,
      context,
      otherSide &&
        (otherSide.aggregator.linelessFunctionKeys?.(otherSide.context) ??
          new Set()),
    )
  }

  public get size(): number {
    return this.#keyToFunction.size
  }

  /** Returns the functions in the order of their IDs. */
  public functions(): Func[] {
    return [...this.#keyToFunction.values()]
  }

  /** Returns the frame's function, or `undefined` for a dropped frame. */
  public ofFrame(index: number): Func | undefined {
    const cached = this.#frameIndexToFunction[index]
    if (cached) {
      return cached
    }
    const frameFunction = this.#frameFunctions.function(index)
    if (!frameFunction) {
      return undefined
    }
    const func = this.#merger.resolve(
      frameFunction,
      this.#keyToFunction,
      (key, func) => this.#register(key, func),
    )
    this.#frameIndexToFunction[index] = func
    return func
  }

  /** Returns a function no frame references. */
  public ofKey(key: symbol, func: StackFrameFunction): Func {
    return this.#keyToFunction.get(key) ?? this.#register(key, func)
  }

  #register(
    key: string | symbol,
    { name, displayName, location, module }: StackFrameFunction,
  ): Func {
    const func = this.#newFunction({
      type: `function`,
      id: this.#keyToFunction.size,
      name,
      displayName,
      location,
      module,
      // The aggregator categorizes every function in one pass at its end.
      category: `unknown`,
    })
    this.#keyToFunction.set(key, func)
    return func
  }
}

/**
 * Resolves each frame's function to the aggregated function it adds to.
 *
 * A diff side merges the functions with no definition line that share a match
 * key and whose identity keys are absent from the other side, because the diff
 * has no position to pair them by (e.g. the lambdas of one JVM class, whose
 * names differ only by a runtime address). A function the other side has pairs
 * with itself instead.
 *
 * A merged function takes the entry match's name and location once a second
 * function merges into it. A function alone with its match key keeps its own.
 */
class FunctionMerger {
  readonly #options: AggregationProfileToMdOptions
  readonly #context: ProfileToMdContext

  /**
   * The identity keys of the other side's functions with no line, or
   * `undefined` outside a diff.
   */
  readonly #otherSideKeys: ReadonlySet<string> | undefined

  readonly #ownKeyToMatch = new Map<string, FunctionMatch>()

  /** Each merged function's key to the own key of its first function. */
  readonly #keyToFirstOwnKey = new Map<string, string>()

  public constructor(
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSideKeys: ReadonlySet<string> | undefined,
  ) {
    this.#options = options
    this.#context = context
    this.#otherSideKeys = otherSideKeys
  }

  public resolve<Func extends ProfileEntry & MergeableFunction>(
    frameFunction: StackFrameFunction,
    keyToFunction: ReadonlyMap<unknown, Func>,
    register: (key: string, frameFunction: StackFrameFunction) => Func,
  ): Func {
    const match = this.#matchOf(frameFunction)
    if (!match) {
      return (
        keyToFunction.get(frameFunction.key) ??
        register(frameFunction.key, frameFunction)
      )
    }

    const func = keyToFunction.get(match.key)
    if (!func) {
      this.#keyToFirstOwnKey.set(match.key, frameFunction.key)
      const first = register(match.key, frameFunction)
      // Caches the match keys of the function's own name and location, so the
      // diff pairs it by those once a merge renames it.
      this.#options.entryMatchKeys(first, this.#context)
      return first
    }
    if (
      !func.merged &&
      this.#keyToFirstOwnKey.get(match.key) !== frameFunction.key
    ) {
      func.name = match.name
      func.displayName = match.name
      func.location = match.location
      func.merged = true
    }
    return func
  }

  #matchOf(func: StackFrameFunction): FunctionMatch | undefined {
    const otherSideKeys = this.#otherSideKeys
    if (
      !otherSideKeys ||
      func.location?.line !== undefined ||
      otherSideKeys.has(func.key)
    ) {
      return undefined
    }
    const cached = this.#ownKeyToMatch.get(func.key)
    if (cached) {
      return cached
    }

    const keys = this.#options.entryMatchKeys(
      {
        name: func.name,
        displayName: func.displayName,
        location: func.location,
        module: func.module,
      },
      this.#context,
    )
    const match = {
      key: `\0match\0${keys.nameAndLocation}`,
      name: keys.name,
      location: withSourceReferenceId(func.location, keys.location),
    }
    this.#ownKeyToMatch.set(func.key, match)
    return match
  }
}

type MergeableFunction = {
  name: string
  displayName: string
  location?: SourceLocation
  merged?: boolean
}

/** An entry match that pairs by name alone leaves the function no location. */
type FunctionMatch = {
  key: string
  name: string
  location: SourceLocation | undefined
}

const functionIdentityKey = (
  name = ``,
  identifying?: StackFrame[`definition`],
): string =>
  identifying === undefined
    ? name
    : `${name}\0${identifying.type}\0${unresolvedSourceReferenceString(identifying)}\0${identifying.position?.line ?? ``}\0${identifying.position?.column ?? ``}`
