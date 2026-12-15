import type { ByteCursor } from '../../helpers/byte-cursor.ts'
import { makeSourceLocation } from '../../location.ts'
import type { SourceLocation } from '../../location.ts'
import { moduleFileName } from '../../modalities/stack-frame.ts'
import {
  beginObject,
  END_OBJECT_TAG,
  expectTag,
  OBJECT_REFERENCE_TAG,
  readReference,
  readString,
} from '../fast-serialization.ts'
import type { SerializedType } from '../fast-serialization.ts'

/** The type of a graph's nodes, such as a class or an array type. */
export type NodeType = {
  /** `undefined` where the writer did not know the type. */
  name: string | undefined

  /** The assembly that defines the type. */
  location: SourceLocation | undefined

  /** The size in bytes of each node that does not record its own. */
  size: number
}

export const readNodeTypes = (cursor: ByteCursor): NodeType[] => {
  const count = cursor.int32()
  const types: NodeType[] = []
  for (let index = 0; index < count; index++) {
    const name = readString(cursor)
    const size = cursor.int32()
    const modulePath = readString(cursor)
    types.push({
      name: name === undefined ? undefined : typeName(name),
      location: assemblyLocation(modulePath),
      size,
    })
  }
  return types
}

/**
 * Reads the types PerfView identifies by a number within a module instead of by
 * name, and sets the name and location of the matching {@link types}. Every
 * other type has an entry without a module.
 */
export const readDeferredTypes = (
  cursor: ByteCursor,
  types: readonly NodeType[],
  serializedTypes: Map<number, SerializedType>,
): void => {
  // A forward reference to the end of the region.
  cursor.int32()

  const modulePaths = new Map<number, string | null>()
  const count = cursor.int32()
  for (let index = 0; index < count; index++) {
    const typeId = cursor.uint32()
    const modulePath = readModulePath(cursor, modulePaths, serializedTypes)
    const suffix = readString(cursor) ?? ``
    const type = types[index]
    if (type && type.name === undefined && modulePath !== undefined) {
      type.name = typeName(`TypeID(0x${typeId.toString(16)})${suffix}`)
      type.location = assemblyLocation(modulePath ?? undefined)
    }
  }
  expectTag(cursor, END_OBJECT_TAG)
}

/**
 * Returns `undefined` for a type without a module, and null for a module
 * without a path.
 */
const readModulePath = (
  cursor: ByteCursor,
  modulePaths: Map<number, string | null>,
  serializedTypes: Map<number, SerializedType>,
): string | null | undefined => {
  const { offset } = cursor
  if (cursor.bytes[offset] === OBJECT_REFERENCE_TAG) {
    cursor.skip(1)
    return readReference(cursor, modulePaths)
  }
  if (!beginObject(cursor, serializedTypes)) {
    return undefined
  }

  const path = readString(cursor) ?? null
  // The base address, size, and build time.
  cursor.skip(8 + 4 + 8)
  readString(cursor)
  // The PDB's GUID and age.
  cursor.skip(16 + 4)
  expectTag(cursor, END_OBJECT_TAG)
  modulePaths.set(offset, path)
  return path
}

/**
 * Returns the type's own name, or `undefined` for the placeholder of a type the
 * runtime did not describe.
 *
 * The writers split a type by the size of its objects. They also replace every
 * square bracket of a name with an angle bracket and then every `<>` with `[]`,
 * which leaves a multidimensional array as `System.Int32<,>` and a class that
 * the C# compiler generated, such as `<>c`, as `[]c`.
 *
 * @see https://github.com/dotnet/diagnostics/blob/8de487645ad94aef4c835c1fc939507325152d9f/src/Tools/dotnet-gcdump/DotNetHeapDump/DotNetHeapDumpGraphReader.cs#L590-L597
 * @see https://github.com/dotnet/diagnostics/blob/8de487645ad94aef4c835c1fc939507325152d9f/src/Tools/dotnet-gcdump/DotNetHeapDump/DotNetHeapDumpGraphReader.cs#L889-L924
 */
const typeName = (name: string): string | undefined =>
  UNKNOWN_TYPE.test(name)
    ? undefined
    : name
        .replace(SIZE_RANGE_SUFFIX, ``)
        .replaceAll(MULTIDIMENSIONAL_RANK, `[$<commas>]`)
        .replaceAll(GENERATED_NAME_PREFIX, `<>`)

const UNKNOWN_TYPE = /^UNKNOWN 0x[0-9a-f]+(?: \(Bytes > \d+[KM]\))?$/u
const SIZE_RANGE_SUFFIX = / \(Bytes > \d+[KM]\)$/u
const MULTIDIMENSIONAL_RANK = /<(?<commas>,+)>/gu

/** An array's rank is never followed by an identifier. */
const GENERATED_NAME_PREFIX = /\[\](?=[\p{L}\p{Nd}_])/gu

/** The assembly whose file is at {@link path}, which a Windows path can be. */
const assemblyLocation = (
  path: string | undefined,
): SourceLocation | undefined =>
  path === undefined || UNKNOWN_MODULE.test(path)
    ? undefined
    : makeSourceLocation({
        type: `logical`,
        name: moduleFileName(path).replace(ASSEMBLY_EXTENSION, ``),
      })

/** The placeholder for a module the runtime did not describe. */
const UNKNOWN_MODULE = /^Module\(0x[0-9a-f]+\)$/u

const ASSEMBLY_EXTENSION = /\.(?:dll|exe)$/iu
