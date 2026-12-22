import { logicalReferenceName } from '../../location.ts'
import type {
  ModuleCategorizer,
  StackFrame,
} from '../../modalities/stack-frame.ts'
import type { CategoryRule } from '../categorize.ts'
import {
  locationlessCategory,
  nativeLibraryCategory,
  pathCategory,
} from '../categorize.ts'
import { categorizeLinuxEntry } from '../linux.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { EntryMatchRule, OriginSpec } from '../spec.ts'

/**
 * The method table address the runtime writes for a parameter type it cannot
 * name, which differs per run: a compiled regex's
 * `Regex2_Scan(pMT: 0x105526b78,pMT: 0x104f4f7f0<wchar>)`, or the comment
 * `MT: 0xffff4418d308` after a type in the name of a compiled expression in a
 * `perf` map. The kept `pMT` or `MT` and the parameter list around it identify
 * the method across runs.
 */
const METHOD_TABLE_ADDRESS_REGEX = /(?<kept>\bp?MT): 0x[0-9a-fA-F]+/gu

const DOTNET_NAME_MATCH_RULES: EntryMatchRule[] = [
  [METHOD_TABLE_ADDRESS_REGEX, `$<kept>`],
]

/**
 * `dotnet-trace`, the .NET CLI sampling profiler, whose speedscope export
 * (produced by the TraceEvent library) packs a managed frame's whole identity
 * into its name as `Assembly!Namespace.Type.Method(signature)`.
 */
export const dotnetTraceOriginSpec = {
  id: `dotnet-trace`,
  formats: [`speedscope`, `nettrace`],
  isMarkerEntry: entry => isDotnetTraceStackFrame(entry.name),
  // `dotnet-trace` exports speedscope with the name of its exporting library,
  // TraceEvent.
  isOriginHint: hint =>
    hint.startsWith(`Microsoft.Diagnostics.Tracing.TraceEvent`),
  categorizeFunction: entry =>
    dotnetFrameworkCategory(entry) ??
    generatedCodeCategory(entry) ??
    entry.module?.category ??
    unidentifiedCategory(entry) ??
    locationlessCategory(entry) ??
    nativeLibraryCategory(entry) ??
    hostCategory(entry) ??
    categorizeLinuxEntry(entry),
  moduleCategorizer: frames => categorizeAssemblies(frames),
  matchEntry: matchEntryFromRules({ name: DOTNET_NAME_MATCH_RULES }),
  normalizeStackFrame: input => {
    const name = input.name ?? ``
    if (input.definition) {
      return normalizeLocatedFrame(name, input)
    }

    if (isPseudoFrame(name)) {
      return null
    }

    // `?` is TraceEvent's unknown assembly (a bare `?!?` frame), which has no
    // location. Leave it location-less so it categorizes as `unknown`.
    const bang = name.indexOf(`!`)
    if (bang <= 0 || name.startsWith(`?!`)) {
      return input
    }

    // TraceEvent writes one assembly in several casings
    // (`System.Private.CoreLib` and `system.private.corelib`), sometimes for
    // the same method within one profile.
    const module = name.slice(0, bang).toLowerCase()

    // The parameter list stays in the name so overloads stay distinguishable,
    // the way JFR's `add(Object, Object[], int)` does.
    const qualified = name.slice(bang + 1)
    const paren = qualified.indexOf(`(`)
    const path = paren === -1 ? qualified : qualified.slice(0, paren)
    const signature =
      paren === -1 ? `` : simplifySignature(qualified.slice(paren))
    let dot = path.lastIndexOf(`.`)
    if (dot === -1) {
      // A type-less function; the assembly is the best location available.
      return {
        name: path + signature,
        definition: {
          type: `logical`,
          name: module,
        },
        module,
      }
    }
    // A constructor frame is `Type..ctor()`; keep the leading dot with the
    // method rather than leaving it dangling on the type.
    if (path[dot - 1] === `.`) {
      dot--
    }

    return {
      name: path.slice(dot + 1) + signature,
      definition: { type: `logical`, name: path.slice(0, dot) },
      module,
    }
  },
} as const satisfies OriginSpec

/**
 * Normalizes a frame of a nettrace file, which states a method's type and
 * module apart from its name. Code compiled just in time is the exception in a
 * `dotnet-trace collect-linux` trace, where its name packs them like the names
 * the runtime writes to a `perf` map.
 */
const normalizeLocatedFrame = (name: string, input: StackFrame): StackFrame => {
  const compiled = parsePerfMapMethod(name)
  if (compiled) {
    return compiled
  }
  if (input.module !== undefined) {
    return {
      ...input,
      name: simplifyParameters(name),
      module: input.module.toLowerCase(),
    }
  }

  // Code compiled ahead of time is in the assembly's file, which is the only
  // place a frame without a symbol states its assembly.
  const { definition } = input
  const assembly =
    definition?.type === `file` &&
    ASSEMBLY_FILE.exec(definition.urlOrPath)?.groups!.name
  return assembly ? { ...input, module: assembly.toLowerCase() } : input
}

/**
 * Splits the name of a method compiled just in time, e.g.
 * `instance void [System.Linq] System.Linq.Enumerable::ToLookup()[Tier0]`.
 * A type in the return type or the parameters can have its own bracketed
 * assembly, with no space after it.
 *
 * @see https://github.com/dotnet/runtime/blob/v10.0.0/src/coreclr/vm/perfmap.cpp
 */
const parsePerfMapMethod = (name: string): StackFrame | undefined => {
  const tier = PERF_MAP_TIER.exec(name)
  const assembly = PERF_MAP_ASSEMBLY.exec(name)
  if (!tier || !assembly) {
    return undefined
  }

  const typeStart = assembly.index + assembly[0].length
  const typeEnd = name.indexOf(`::`, typeStart)
  if (typeEnd === -1) {
    return undefined
  }
  return {
    name: simplifyParameters(name.slice(typeEnd + 2, tier.index + 1)),
    definition: { type: `logical`, name: name.slice(typeStart, typeEnd) },
    module: assembly.groups!.name!.toLowerCase(),
  }
}

const PERF_MAP_ASSEMBLY = / \[(?<name>[^[\]]+)\] /u

/** A parameter list's end and the tier the method was compiled at. */
const PERF_MAP_TIER = /\)\[\w+\]$/u

const ASSEMBLY_FILE = /(?:^|\/)(?<name>[^/]+)\.dll$/u

/** Simplifies the parameter list a method's name ends with. */
const simplifyParameters = (name: string): string => {
  const paren = name.indexOf(`(`)
  return paren === -1
    ? name
    : name.slice(0, paren) + simplifySignature(name.slice(paren))
}

const isDotnetTraceStackFrame = (name: string | undefined): boolean =>
  name !== undefined &&
  (ASSEMBLY_BANG_METHOD.test(name) ||
    name === `CPU_TIME` ||
    name === `UNMANAGED_CODE_TIME`)

/**
 * A TraceEvent managed frame: a dotted assembly, `!`, and a method whose
 * qualified path contains no spaces, followed by its parenthesized signature.
 */
const ASSEMBLY_BANG_METHOD = /^[\w.]+!\S[^\s(]*\(.*\)$/u

/**
 * Categorizes the .NET framework's assemblies, and the rest by whether they are
 * the program's, where the frames identify the program's assembly.
 *
 * Nothing in the input distinguishes a package from a class library of the
 * program, so an assembly is the program's when its name starts with the same
 * dotted segment as the entry point's (`Contoso.Web` and `Contoso.Data`). A
 * class library named otherwise categorizes as `third-party`.
 */
const categorizeAssemblies = (
  frames: readonly (StackFrame | null)[],
): ModuleCategorizer => {
  const programPrefix = programAssemblyPrefix(frames)
  return assembly => {
    if (DOTNET_STDLIB_ASSEMBLY.test(assembly)) {
      return `stdlib`
    }
    if (programPrefix === undefined) {
      return undefined
    }
    return firstSegment(assembly) === programPrefix ? `ours` : `third-party`
  }
}

/** The framework's assemblies, lowercased, and F#'s core library. */
const DOTNET_STDLIB_ASSEMBLY =
  /^(?:(?:system|microsoft)(?:\.|$)|(?:fsharp\.core|mscorlib|netstandard)$)/u

/**
 * Returns the first dotted segment of the name of the assembly with the
 * program's entry point, or `undefined` when no assembly or several have one.
 */
const programAssemblyPrefix = (
  frames: readonly (StackFrame | null)[],
): string | undefined => {
  const prefixes = new Set<string>()
  for (const frame of frames) {
    if (frame?.module !== undefined && isProgramEntryPoint(frame)) {
      prefixes.add(firstSegment(frame.module))
    }
  }
  return prefixes.size === 1 ? [...prefixes][0] : undefined
}

const firstSegment = (assembly: string): string => assembly.split(`.`, 1)[0]!

const isProgramEntryPoint = ({ name, definition }: StackFrame): boolean =>
  name !== undefined &&
  ENTRY_POINT.test(name) &&
  !(definition?.type === `logical` && HOST_NAMESPACE.test(definition.name))

/**
 * An entry point's name and parameters: `Main` in C#, `main` by convention in
 * F#, and the ones the compilers synthesize.
 *
 * Roslyn names the one for top-level statements `<Main>$` and the one that
 * awaits an async `Main` `<Main>`. F# names the one for a file without an
 * explicit entry point `main@`.
 *
 * @see https://github.com/dotnet/roslyn/blob/main/src/Compilers/Core/Portable/Symbols/WellKnownMemberNames.cs
 * @see https://github.com/dotnet/roslyn/blob/main/src/Compilers/CSharp/Portable/Symbols/Synthesized/SynthesizedEntryPointSymbol.cs
 * @see https://github.com/dotnet/fsharp/blob/main/src/Compiler/CodeGen/IlxGen.fs
 */
const ENTRY_POINT = /^(?:[Mm]ain|<Main>\$?|main@)\((?:[Ss]tring\[\])?\)$/u

/**
 * The namespaces whose entry point hosts the program's code instead of being
 * part of it: `dotnet test`'s test host, the xUnit and NUnit console runners,
 * and the executable BenchmarkDotNet generates per benchmark.
 *
 * @see https://github.com/microsoft/vstest/blob/main/src/testhost.x86/Program.cs
 * @see https://github.com/xunit/xunit/blob/v2-2.9.3/src/xunit.console/Program.cs
 * @see https://github.com/nunit/nunit-console/blob/main/src/NUnitConsole/nunit4-console/Program.cs
 * @see https://github.com/dotnet/BenchmarkDotNet/blob/master/src/BenchmarkDotNet/Templates/BenchmarkProgram.txt
 */
const HOST_NAMESPACE =
  /^(?:Microsoft|BenchmarkDotNet|Xunit\.ConsoleClient|NUnit\.ConsoleRunner)\./u

/**
 * Applies before an assembly's category, because some framework assemblies are
 * named unlike the rest (e.g. WPF's `WindowsBase`).
 */
const dotnetFrameworkCategory: CategoryRule = ({ location }) => {
  const namespace = location && logicalReferenceName(location)
  return namespace !== undefined && DOTNET_STDLIB_NAMESPACE.test(namespace)
    ? `stdlib`
    : undefined
}

/**
 * .NET runtime and framework namespace roots: `System.*`, `Microsoft.*`
 * (including F#'s core `Microsoft.FSharp.*`), and CoreLib's `Internal.*`. The
 * root must be followed by a namespace/nested-type separator (or end the type)
 * so an application type like `SystemUtils` isn't mistaken for the framework.
 */
const DOTNET_STDLIB_NAMESPACE = /^(?:System|Microsoft|Internal)(?:[.+`]|$)/u

/**
 * Categorizes a method the program generated through `System.Reflection.Emit`,
 * such as a compiled expression tree or regex, whose type the runtime names
 * `dynamicClass`, and code in the memory the runtime writes compiled code to
 * that no symbol covers.
 */
const generatedCodeCategory: CategoryRule = entry =>
  pathCategory(entry, `jit`, GENERATED_CODE)

const GENERATED_CODE = /^dynamicClass(?:\.|$)|^\/?memfd:doublemapper/u

/**
 * Categorizes a frame that records nothing about what the code is: TraceEvent's
 * `?!?`, for which it resolved neither the assembly nor the method, and an
 * address that neither a method nor a mapped file contains.
 *
 * `UNMANAGED_CODE_TIME`, also location-less, does record something: time in
 * CoreCLR's own compiled code outside the managed stack, which falls through to
 * `native`.
 */
const unidentifiedCategory: CategoryRule = ({ name, location }) =>
  !location && name !== undefined && UNIDENTIFIED.test(name)
    ? `unknown`
    : undefined

const UNIDENTIFIED = /^\?!|^0x[0-9a-f]+$/u

/** Categorizes the `dotnet` executable, which loads the runtime. */
const hostCategory: CategoryRule = entry =>
  pathCategory(entry, `native`, /(?:^|\/)dotnet$/u)

/**
 * Whether a frame is a TraceEvent pseudo-frame rather than a function: the
 * grouping frames wrapping every stack
 * (`Process64 Process(1234)…` \> `(Non-Activities)` \> `Threads` \> `Thread (…)`),
 * or the `CPU_TIME` bucket each sample's leaf time is recorded under. Dropping
 * `CPU_TIME` returns each sample's self time to the method that was executing.
 * `UNMANAGED_CODE_TIME` is native execution outside the managed stack, so it
 * stays as a location-less frame.
 */
const isPseudoFrame = (name: string): boolean =>
  name === `CPU_TIME` ||
  name === `Threads` ||
  name === `(Non-Activities)` ||
  name === `(Activities)` ||
  PROCESS_FRAME.test(name) ||
  THREAD_FRAME.test(name)

/** TraceEvent's process root, e.g. `Process64 Process(76492) (76492) Args: `. */
const PROCESS_FRAME = /^Process(?:32|64)? Process\(\d+\)/u

/** TraceEvent's per-thread frame, e.g. `Thread (22921464)`. */
const THREAD_FRAME = /^Thread \(\d+\)$/u

/**
 * Rewrites a TraceEvent IL-style parameter list the way JFR writes method
 * parameters: `class`/`value class`/`valuetype` modifiers and a type's assembly
 * (`[System.Runtime]System.Type`) dropped, every namespace-qualified type
 * reduced to its simple name, and parameters separated by `, `, so
 * `(class System.String,value class System.Threading.CancellationToken)` becomes
 * `(String, CancellationToken)`. Pointer/byref suffixes (`wchar**`),
 * IL primitives (`int32`), and generic parameter references (`!0`) pass
 * through unchanged.
 */
const simplifySignature = (signature: string): string =>
  signature
    .replaceAll(/\b(?:valuetype |(?:value )?class )/gu, ``)
    .replaceAll(/(?<![\w`])\[[\w.-]+\]\b/gu, ``)
    .replaceAll(/[\w.]+\.\b/gu, ``)
    .replaceAll(`,`, `, `)
