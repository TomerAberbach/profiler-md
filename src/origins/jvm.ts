import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferencePathOrName } from '../location.ts'
import type { FunctionCategory } from '../modalities/category-sets.ts'
import type { HeapSnapshotNodeCategory } from '../modalities/heap-snapshot/type.ts'
import type { ProfileEntry } from '../options.ts'
import {
  locationlessCategory,
  NATIVE_LIBRARY,
  nativeLibraryCategory,
  pathCategory,
} from './categorize.ts'
import { matchEntryFromRules } from './spec.ts'
import type { EntryMatchRule } from './spec.ts'

/**
 * The runtime address HotSpot appends to a hidden class's name, differing per
 * JVM run: a lambda (`Foo$$Lambda.0x00000070011868b8`), a lambda form
 * (`java.lang.invoke.LambdaForm$MH.0x000000e801031800`), or an injected
 * invoker (`CachedMethod$$InjectedInvoker.0x0000000401121000`). A recording
 * separates it with `.`, and a heap dump with `+`, which is how HotSpot's own
 * external name spells it. A Java identifier cannot start with a digit, so the
 * separator followed by `0x` occurs only before a hidden class's address. The
 * class name without it identifies the class across runs. Several lambda forms
 * with the same method then share a match key, and because they have no line
 * and their addresses differ per run, a call stack profile or heap snapshot
 * diff merges them into one row.
 */
const HIDDEN_CLASS_ADDRESS_REGEX = /(?<=[\w$])[.+]0x[0-9a-fA-F]+(?![\w$])/gu

/**
 * The runtime address of HotSpot's interpreter/compiled transition stubs
 * (`I2C/C2I adapters(0xba)`), which differs per JVM run.
 */
const ADAPTER_ADDRESS_REGEX = /(?<kept>I2C\/C2I adapters)\(0x[0-9a-fA-F]+\)/gu

const JVM_ENTRY_MATCH_RULES: EntryMatchRule[] = [
  [HIDDEN_CLASS_ADDRESS_REGEX, ``],
  [ADAPTER_ADDRESS_REGEX, `$<kept>`],
]

/**
 * The random ID in the file name jansi extracts its native library to
 * (`jansi-2.4.0-a2f0bf3ff9fce776-libjansi.jnilib`), which is
 * `Long.toHexString(new Random().nextLong())` for each extraction.
 */
const JANSI_LIBRARY_ID_REGEX =
  /(?<kept>\bjansi-[^-/]+)-[0-9a-f]{1,16}(?=-[^/]*$)/u

/** The return type {@link jvmMethodFrame} distinguishes a method by. */
const RETURN_TYPE_REGEX = /(?<=\)): [^():]+$/u

export const jvmMatchEntry = matchEntryFromRules({
  // A runtime address can sit in the name (`I2C/C2I adapters(0xba)`, or a
  // hidden class in a heap dump) or in the location (a hidden class reported
  // as the declaring class).
  // The return type that distinguishes a method ends its name only where an
  // input has several, which can be one side of a diff. The methods it
  // distinguishes share a match key, and because they have no line, a call stack
  // profile diff merges the ones the other side lacks into one row.
  name: [...JVM_ENTRY_MATCH_RULES, [RETURN_TYPE_REGEX, ``]],
  location: [...JVM_ENTRY_MATCH_RULES, [JANSI_LIBRARY_ID_REGEX, `$<kept>`]],
})

export const categorizeJvmEntry = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory =>
  pathCategory(entry, `stdlib`, JVM_STDLIB_PACKAGE) ??
  hotspotRuntimeCategory(entry) ??
  unresolvedFrameCategory(entry) ??
  nativeLibraryCategory(entry) ??
  nativeModuleCategory(entry) ??
  // JFR and collapsed both carry a Java frame's declaring class as its
  // location, so a frame with no location is a native symbol (JVM C++
  // internals, malloc, unresolved native code) rather than Java code.
  locationlessCategory(entry) ??
  `ours`

/**
 * Whether a raw async-profiler frame name is in a JVM standard-library package,
 * before its `/`s become `.`s.
 */
export const isJvmStdlibNameStackFrame = (name: string | undefined): boolean =>
  name !== undefined && JVM_STDLIB_PACKAGE.test(name)

/**
 * JVM standard-library and JDK-internal package roots, in both spellings a
 * frame can carry them: the dot-form fully-qualified class JVM frames report as
 * their location (e.g. `java.util.concurrent.ForkJoinPool`) and the raw
 * slash-form async-profiler collapsed name (e.g. `java/util/HashMap.put`), so
 * detection (over raw names) and categorization (over normalized locations)
 * share one rule.
 *
 * `kotlin`/`kotlinx`, `scala`, and the Groovy runtime (`groovy.*`,
 * `org.codehaus.groovy.*`, `org.apache.groovy.*`, and the `groovyjarjar*`
 * packages Groovy shades its bundled dependencies into) are the JVM guest
 * languages' analogue of `java.*`. Dependency jars (e.g. `com.intellij.*`,
 * `scopt.*`) carry no marker distinguishing them from application packages, so
 * they fall to `ours`, like dotnet-trace's NuGet namespaces.
 */
const JVM_STDLIB_PACKAGE =
  /^(?:(?:java|javax|jdk|sun|com[./]sun|kotlin|kotlinx|scala|groovy|org[./](?:codehaus|apache)[./]groovy)[./]|groovyjarjar)/u

/**
 * Categorizes the HotSpot frames async-profiler walks that aren't Java: its
 * generated code stubs, reported by stub name without a location, and its
 * compiler's own C++ frames. Only async-profiler observes either, so a
 * categorized entry is also a marker entry. The JDK's own recorder writes
 * Java-only stacks, and never reaches these rules.
 *
 * A GC write barrier is generated code executed inline in a compiled method, so
 * it satisfies `jit` as literally as the dispatch stubs do. It is
 * `garbage-collector` because a named activity takes precedence, leaving `jit`
 * for generated code with no more specific one. Folding it into `jit` would
 * hide the cost of collection and leave `jit` meaning two unrelated things.
 */
export const hotspotRuntimeCategory = (
  entry: DeepReadonly<ProfileEntry>,
): FunctionCategory | undefined => {
  const { name } = entry
  if (name === undefined || !isHotspotNativeStackFrame(entry)) {
    return undefined
  }
  if (JIT_STUB.test(name)) {
    return `jit`
  }
  if (GC_STUB.test(name)) {
    return `garbage-collector`
  }
  return HOTSPOT_COMPILER.test(name) ? `compiler` : undefined
}

/**
 * Whether a frame is HotSpot's own compiled code rather than a Java method.
 *
 * HotSpot's symbol rules match a bare symbol, which a Java method name can satisfy
 * (`getNode` looks like C2's `*Node` classes), so they need a guard that
 * excludes the profiled program's code. A Java frame's location is always its
 * declaring class, so a frame with none is native. A located native frame
 * reports a shared library or a bare module rather than a package, and its name
 * lacks the parenthesized signature JFR writes for a Java method.
 */
const isHotspotNativeStackFrame = ({
  name = ``,
  location,
}: DeepReadonly<ProfileEntry>): boolean => {
  if (!location) {
    return true
  }
  const pathOrName = sourceReferencePathOrName(location)
  return (
    (NATIVE_LIBRARY.test(pathOrName) || !pathOrName.includes(`.`)) &&
    !name.includes(`(`)
  )
}

/**
 * HotSpot JIT stubs: virtual-dispatch stubs (`vtable stub`, `itable stub`),
 * interpreter/compiled transition adapters (`I2C/C2I adapters(0x...)`), the
 * interpreter's entry stub (`call_stub`), and generated intrinsics like
 * `zero_blocks`.
 */
const JIT_STUB =
  /^(?:vtable stub|itable stub|call_stub|zero_blocks|I2C\/C2I adapters)/u

const PARALLEL_COLLECTOR_CLASSES = [
  `PSCardTable`,
  `PSParallelCompact`,
  `PSPromotionManager`,
  `PSPushContentsClosure`,
  `PSRootsClosure`,
  `PSScavenge`,
  `PSThreadRootsTaskClosure`,
  `PSVirtualSpace`,
  `PSYoungGen`,
  `ParCompactionManager`,
  `ParMarkBitMap`,
  `ParallelCompactData`,
  `ParallelScavengeHeap`,
  `MutableSpace`,
]

const SERIAL_COLLECTOR_CLASSES = [
  `CardTableRS`,
  `ContiguousSpace`,
  `DefNewGeneration`,
  `GenCollectedHeap`,
  `GenMarkSweep`,
  `MarkAndPushClosure`,
  `MarkSweep`,
  `OldGenScanClosure`,
  `SerialHeap`,
  `TenuredGeneration`,
  `TenuredSpace`,
  `YoungGenScanClosure`,
]

/**
 * What the names of Z's classes start with after the prefix `Z`, or `X` for the
 * non-generational ones of JDK 21 to 23.
 */
const Z_COLLECTOR_CLASSES = [
  `Barrier`,
  `CollectedHeap`,
  `CompiledIC`,
  `Director`,
  `Driver`,
  `Flip`,
  `Forwarding`,
  `Generation`,
  `Heap`,
  `IsUnloading`,
  `JavaThreads`,
  `LiveMap`,
  `LoadBarrier`,
  `Mark`,
  `Metronome`,
  `NMethod`,
  `Obj`,
  `Page`,
  `Phantom`,
  `PhysicalMemory`,
  `ProcessWeakRoots`,
  `Relocat`,
  `Remap`,
  `Remembered`,
  `RootsIterator`,
  `StackWatermark`,
  `Task`,
  `ThreadLocalAlloc`,
  `Unload`,
  `Unmapper`,
  `WeakRoots`,
  `Workers`,
].map(name => String.raw`[XZ]${name}\w*`)

/**
 * A class of one of HotSpot's collectors, except one that compiles a method's
 * barriers. G1's and Shenandoah's share a prefix.
 */
const COLLECTOR_CLASS = String.raw`(?!\w*(?:Assembler|C[12]\w*|Node)\b)(?:(?:G1|Shenandoah)\w+|HeapRegion\w*|(?:${[
  ...PARALLEL_COLLECTOR_CLASSES,
  ...SERIAL_COLLECTOR_CLASSES,
  ...Z_COLLECTOR_CLASSES,
].join(`|`)})(?=::|[,<>]))`

/**
 * G1's generated barriers, a collector's own functions, and HotSpot's object
 * iteration instantiated with a collector's closure.
 *
 * The C++ demangler writes a function template's return type before its name
 * (`void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`), and the
 * iteration's closure as a template argument
 * (`void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<…>`).
 *
 * Misses the functions HotSpot's collectors share (`TaskTerminator`),
 * which stay `native`.
 */
const GC_STUB = new RegExp(
  String.raw`^(?:g1_(?:pre|post)_barrier_slow$|(?:\w+\**\s)?${COLLECTOR_CLASS}|void (?:OopOopIterate\w*Dispatch<|\w+::oop_(?:oop_)?iterate\w*<(?:(?:narrowOop|oopDesc\*), )?)${COLLECTOR_CLASS})`,
  `u`,
)

/**
 * HotSpot's compiler internals: the compile broker and tiering policy, C1's
 * HIR/LIR pipeline and linear-scan allocator, C2's ideal-graph phases, nodes,
 * and types, the compiler interface (`ci*`) both read the class file through,
 * and the assemblers and metadata recorders that emit the resulting nmethod.
 *
 * Matches by name because the frame's own symbol identifies compilation. The
 * stack root (`CompileBroker::compiler_thread_loop`) is the stronger signal but
 * is unavailable to a per-entry rule. Deliberately excludes the symbols the
 * whole VM shares (`Arena`, `Dict`, `BitMap`, `CodeCache`, `InstanceKlass`), and
 * the runtime classes whose names begin like a compiler one (`TypeArrayKlass`
 * allocates arrays, `OopMapCache` serves the interpreter), which all stay
 * `native`.
 *
 * Measured over the committed async-profiler CPU inputs, partitioning leaf
 * frames by whether their stack is rooted at the compile broker: 99.3% of what
 * it matches is compilation, and it matches 74% of compilation's samples,
 * missing the symbols the whole VM shares.
 */
const HOTSPOT_COMPILER =
  /^(?:Compil(?:e|ation)(?:Broker|Task|Queue|Policy|Log)?(?:::|$)|AbstractCompiler|C[12]Compiler|C[12]_MacroAssembler|Phase[A-Z]|GraphBuilder|GraphKit|IdealKit|Matcher::|Scheduling::|LinearScan|IntervalWalker|LIR|Canonicalizer|Value(?:Stack|Map)|Block(?:Begin|End|List|_)|ci[A-Z]|Type(?!ArrayKlass)[A-Z]|Type::|\w*Node(?:::|$)|Node_|NodeHash|Unique_Node_List|IndexSet|RegMask|ConnectionGraph|MethodLiveness|BCEscapeAnalyzer|AbstractAssembler|Assembler::|MacroAssembler|CodeBuffer|CodeSection|DebugInformationRecorder|OopMap(?!Cache)|RelocIterator|AdapterHandlerLibrary|JVMState|OopFlow|NTarjan)/u

/**
 * Categorizes the frames async-profiler emits for a stack entry it could not
 * resolve as `unknown`.
 *
 * These name the failure rather than the code: `[unknown]` for an unwalkable
 * frame and `[stale_jmethodID]` for a method whose ID no longer resolves. The
 * code behind them is as likely to be Java as native.
 */
const unresolvedFrameCategory = ({
  name,
}: DeepReadonly<ProfileEntry>): FunctionCategory | undefined =>
  name !== undefined && UNRESOLVED_FRAME.has(name) ? `unknown` : undefined

/** Async-profiler's markers for a stack entry it could not resolve. */
const UNRESOLVED_FRAME: ReadonlySet<string> = new Set([
  `[unknown]`,
  `[stale_jmethodID]`,
  `[unknown_Java]`,
  `[not_walkable_Java]`,
  `[unknown_not_Java]`,
  `[not_walkable_not_Java]`,
  `[break_deopt]`,
  `[break_stack_range]`,
])

/**
 * Categorizes native frames whose location is a bare module name without an
 * extension (e.g. macOS's `CoreFoundation` framework or the `java` launcher
 * binary) as `native`.
 *
 * A dot-less location alone could also be a default-package class, but JFR
 * writes Java method names with their parenthesized signature (`main(String[])`)
 * while native symbols are bare (`__CFRunLoopRun`), so a signature-less name
 * disambiguates.
 */
const nativeModuleCategory = ({
  name = ``,
  location,
}: DeepReadonly<ProfileEntry>): FunctionCategory | undefined =>
  location &&
  !sourceReferencePathOrName(location).includes(`.`) &&
  !name.includes(`(`)
    ? `native`
    : undefined

/**
 * Whether a frame reports a native shared library as its location while its
 * name lacks a Java method's parenthesized signature. Only async-profiler's
 * own stack walker mixes such native frames into JFR or collapsed output; JFR
 * written by the JDK's recorder carries Java-only stacks.
 *
 * {@link NATIVE_LIBRARY} anchors the extension to the end, so a class whose
 * package contains a segment named `so`/`dll`/`dylib` (e.g.
 * `com.acme.so.Helper`) does not match. A class whose simple name is
 * `so`/`dll`/`dylib` would match, but its method names include parenthesized
 * signatures, which the check excludes. The check cannot require a library
 * name to differ from a class name, since `libc.so.6` and `libjvm.dylib` are
 * valid dotted class shapes.
 */
export const isNativeLibraryStackFrame = ({
  name = ``,
  location,
}: DeepReadonly<ProfileEntry>): boolean =>
  location !== undefined &&
  NATIVE_LIBRARY.test(sourceReferencePathOrName(location)) &&
  !name.includes(`(`)

/**
 * The heap snapshot category of a constructor named {@link name} under the
 * JVM's conventions: the classes the Java platform defines whose instances a
 * dump reports as ordinary objects.
 *
 * A JVM heap holds no primitive nodes, so the platform's classes are how a
 * string, a number, or a compiled pattern exists in it. A class the profiled
 * program defines is left to the format's category, since a name alone says
 * nothing about what its instances hold.
 */
export const jvmConstructorCategory = (
  name: string,
): HeapSnapshotNodeCategory | undefined => CLASS_NAME_TO_CATEGORY.get(name)

const CLASS_NAME_TO_CATEGORY = new Map<string, HeapSnapshotNodeCategory>(
  Object.entries({
    'java.lang.String': `string`,
    // A class object describes the layout its instances share, whether the dump
    // reports it as a class or as an instance of `java.lang.Class`.
    'java.lang.Class': `object-shape`,
    'java.util.regex.Pattern': `regexp`,
    'java.lang.Byte': `number`,
    'java.lang.Short': `number`,
    'java.lang.Integer': `number`,
    'java.lang.Long': `number`,
    'java.lang.Float': `number`,
    'java.lang.Double': `number`,
    'java.math.BigInteger': `big-number`,
    'java.math.BigDecimal': `big-number`,
  } satisfies Record<string, HeapSnapshotNodeCategory>),
)

/** Converts an internal class name (`java/util/Arrays`) to source form. */
export const jvmSourceClassName = (internalName: string): string =>
  internalName.replaceAll(`/`, `.`)

export type JvmMethodFrame = {
  /** The method name with its parameter types, e.g. `compute(int, String)`. */
  name: string

  /** The return type, as `StackFrame.distinguisher` takes it. */
  distinguisher?: string
}

/**
 * Builds a frame's name from a method's bare name and JVM method descriptor,
 * appending the parameter types in Java source syntax so overloads stay
 * distinguishable: `add` with descriptor
 * `(Ljava/lang/Object;[Ljava/lang/Object;I)V` becomes
 * `add(Object, Object[], int)`. Generics are erased in descriptors, so type
 * parameters appear as their erasure (`Object`). The bare name is returned
 * unchanged when the descriptor is absent or unparseable, including
 * async-profiler's `()L;` sentinel for non-Java frames (runtime stubs, native
 * functions), whose names aren't method names to append `()` to.
 *
 * The return type only distinguishes methods, because the parameters identify a
 * method in Java source. A compiler adds a bridge method that differs from its
 * target by the return type alone. Types appear without their packages, so two
 * that differ by package alone distinguish nothing.
 */
export const jvmMethodFrame = (
  name: string,
  descriptor: string,
): JvmMethodFrame => {
  const close = descriptor.indexOf(`)`)
  if (
    name === `` ||
    !descriptor.startsWith(`(`) ||
    close === -1 ||
    descriptor === `()L;`
  ) {
    return { name }
  }

  const [returnType] = parseDescriptorTypes(descriptor.slice(close + 1))
  return {
    name: `${name}(${parseDescriptorTypes(descriptor.slice(1, close)).join(`, `)})`,
    ...(returnType ? { distinguisher: `: ${returnType}` } : {}),
  }
}

/** Parses a run of JVM field descriptors into Java source type names. */
const parseDescriptorTypes = (descriptors: string): string[] => {
  const types: string[] = []
  let i = 0
  while (i < descriptors.length) {
    let arrayDepth = 0
    while (descriptors[i] === `[`) {
      arrayDepth++
      i++
    }

    const code = descriptors[i]
    let type: string
    if (code === `L`) {
      const end = descriptors.indexOf(`;`, i)
      // A malformed descriptor with no terminator: stop rather than loop.
      if (end === -1) {
        break
      }
      type = simpleClassName(descriptors.slice(i + 1, end))
      i = end + 1
    } else {
      type = (code && JVM_PRIMITIVE_DESCRIPTOR_NAMES.get(code)) ?? code ?? ``
      i++
    }

    types.push(type + `[]`.repeat(arrayDepth))
  }
  return types
}

/** The bare class name (`Map`) from an internal name (`java/util/Map`). */
const simpleClassName = (internalName: string): string =>
  internalName.slice(internalName.lastIndexOf(`/`) + 1)

/** The Java name of each JVM primitive field descriptor code. */
export const JVM_PRIMITIVE_DESCRIPTOR_NAMES: ReadonlyMap<string, string> =
  new Map([
    [`B`, `byte`],
    [`C`, `char`],
    [`D`, `double`],
    [`F`, `float`],
    [`I`, `int`],
    [`J`, `long`],
    [`S`, `short`],
    [`Z`, `boolean`],
    [`V`, `void`],
  ])
