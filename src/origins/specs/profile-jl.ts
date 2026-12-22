import type {
  HeapSnapshotDeclaredType,
  HeapSnapshotNodeCategory,
} from '../../modalities/heap-snapshot/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Julia's built-in `Profile` standard-library module, which writes V8-format
 * heap snapshots.
 *
 * Julia's runtime is the format's sole writer for Julia, so its snapshot
 * writer's own labels are origin-level markers. Detection ignores `.jl` file
 * extensions, which are language-level.
 */
export const profileJlOriginSpec = {
  id: `profile-jl`,
  title: `Profile`,
  formats: [`v8-heap-snapshot`],
  isMarkerEntry: ({ name, location }) =>
    location === undefined &&
    name !== undefined &&
    JULIA_MEMORY_NODES.has(name),
  categorizeFunction: categorizeGenericEntry,
  heapSnapshotDeclaredType: declaredType => ({
    // A type no rule matches is a struct.
    category: juliaTypeCategory(declaredType) ?? `object`,
    entity: juliaTypeEntity(declaredType),
  }),
  // Julia cuts a string at its first NUL, which the value doesn't show.
  heapSnapshotStringValueType: value =>
    value === `<redacted>` ? `unknown` : `prefix`,
} as const satisfies OriginSpec

const juliaTypeEntity = (
  declaredType: string,
): HeapSnapshotDeclaredType[`entity`] => {
  if (declaredType === `String`) {
    return { type: `string` }
  }
  return VALUE_NAMED_TYPES.has(declaredType)
    ? { type: `constructor`, name: declaredType }
    : { type: `constructor` }
}

/**
 * The types whose nodes Julia names by value. It names any other node by its
 * type, see
 * https://github.com/JuliaLang/julia/blob/v1.13.1/src/gc-heap-snapshot.cpp.
 */
const VALUE_NAMED_TYPES = new Set([`jl_sym_t`, `jl_module_t`, `jl_datatype_t`])

/**
 * Julia writes the concrete type of every node into V8's `meta.node_types`, so
 * the table holds thousands of names built from the program's own types rather
 * than the fifteen V8 defines. The rules match the type constructors Julia's
 * runtime and standard library define.
 */
const juliaTypeCategory = (
  declaredType: string,
): HeapSnapshotNodeCategory | undefined => {
  // The runtime's own C structs, named for the C type rather than the Julia
  // one, are the only names that can't be a program's type.
  if (declaredType.startsWith(`jl_`)) {
    return JULIA_C_STRUCT_CATEGORIES.get(declaredType) ?? `internal`
  }

  const category = JULIA_TYPE_CATEGORIES.get(declaredType)
  if (category !== undefined) {
    return category
  }

  // A parameterized type is written `Name{...}`, so its type constructor is
  // the name before the first brace.
  const braceIndex = declaredType.indexOf(`{`)
  if (braceIndex > 0) {
    return JULIA_TYPE_CONSTRUCTOR_CATEGORIES.get(
      declaredType.slice(0, braceIndex),
    )
  }

  // A function's type is written `typeof(f)`, and a closure's generated name
  // contains Julia's `var"#...#"` escape for a non-identifier binding.
  return declaredType.startsWith(`typeof(`) || declaredType.includes(`var"#`)
    ? `function`
    : undefined
}

const JULIA_C_STRUCT_CATEGORIES = new Map<string, HeapSnapshotNodeCategory>([
  [`jl_array_t`, `array`],
  [`jl_genericmemory_t`, `array`],
  [`jl_svec_t`, `array`],
  [`jl_string_t`, `string`],
  [`jl_sym_t`, `symbol`],
  [`jl_code_instance_t`, `code`],
  [`jl_method_t`, `code`],
  [`jl_method_instance_t`, `code`],
])

/** The categories of the unparameterized type names Julia's runtime defines. */
const JULIA_TYPE_CATEGORIES = new Map<string, HeapSnapshotNodeCategory>([
  [`String`, `string`],
  [`Symbol`, `symbol`],
  [`Regex`, `regexp`],
  [`Base.Regex`, `regexp`],
  [`BigInt`, `big-number`],
  [`BigFloat`, `big-number`],
  [`Base.BitSet`, `array`],
  [`Core.SimpleVector`, `array`],

  // Numbers, whose bit widths Julia spells out in the type name.
  ...([`Bool`, `Char`] as const).map(name => [name, `number`] as const),
  ...([8, 16, 32, 64, 128] as const).flatMap(
    bits =>
      [
        [`Int${bits}`, `number`],
        [`UInt${bits}`, `number`],
      ] as const,
  ),
  ...([16, 32, 64] as const).map(bits => [`Float${bits}`, `number`] as const),

  // Compiled code and the syntax it came from.
  ...(
    [
      `Method`,
      `Expr`,
      `QuoteNode`,
      `LineNumberNode`,
      `GlobalRef`,
      `Core.CodeInfo`,
      `Core.CodeInstance`,
      `Core.DebugInfo`,
      `Core.MethodInstance`,
      `Core.PhiNode`,
      `Core.PhiCNode`,
      `Core.PiNode`,
      `Core.UpsilonNode`,
      `Core.GotoNode`,
      `Core.GotoIfNot`,
      `Core.ReturnNode`,
      `Core.SlotNumber`,
      `Core.SSAValue`,
      `Core.NewvarNode`,
      `Core.Binding`,
    ] as const
  ).map(name => [name, `code`] as const),

  // Types and the dispatch tables keyed on them: the runtime's bookkeeping,
  // which points at the program's code rather than holding its data.
  ...(
    [
      `DataType`,
      `Union`,
      `UnionAll`,
      `TypeVar`,
      `Core.Const`,
      `Core.MethodTable`,
      `Core.PartialStruct`,
      `Core.TypeMapEntry`,
      `Core.TypeMapLevel`,
      `Core.TypeName`,
      `Core.TypeofVararg`,
      `Module`,
      `Task`,
    ] as const
  ).map(name => [name, `internal`] as const),
])

const JULIA_TYPE_CONSTRUCTOR_CATEGORIES = new Map<
  string,
  HeapSnapshotNodeCategory
>([
  [`Array`, `array`],
  [`Memory`, `array`],
  [`MemoryRef`, `array`],
  [`GenericMemory`, `array`],
  [`GenericMemoryRef`, `array`],
  [`Tuple`, `array`],
  [`NTuple`, `array`],
  [`Vector`, `array`],
  [`Matrix`, `array`],
  [`Base.BitArray`, `array`],
  [`SubString`, `string`],
  [`Base.AnnotatedString`, `string`],
  [`Base.SubstitutionString`, `string`],
  [`Ptr`, `native`],
  [`Core.LLVMPtr`, `native`],
  [`Core.AddrSpace`, `internal`],
  [`Base.ComposedFunction`, `function`],
])

/**
 * The synthetic class names Julia's snapshot writer assigns to memory buffer
 * nodes. Before 1.13, the name contains a `Memory{T}` buffer's allocation kind.
 * From 1.13, the name marks a buffer allocated outside the GC. V8's own writers
 * label synthetic nodes with parenthesized or `system /`-prefixed names, never
 * angle brackets.
 */
const JULIA_MEMORY_NODES = new Set([
  `<generic memory - inline alloc>`,
  `<generic memory - malloc>`,
  `<generic memory - pool alloc>`,
  `<foreign memory - malloc>`,
])
