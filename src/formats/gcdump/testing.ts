import { GCDUMP_TYPE } from './parse.ts'

export type GcdumpTestNode = {
  /** The type's name, or the number PerfView identifies it by in a module. */
  type: string | number

  /** The path of the module that defines the type. */
  module?: string

  /** In bytes. */
  size?: number

  /** The indexes of the referenced nodes. */
  references?: number[]

  /** Whether no record describes the node. */
  isUndescribed?: boolean

  /** Whether the node's record is past the end of the records. */
  isOutOfRange?: boolean

  /** Defaults to an address other than 0. */
  address?: number
}

export type GcdumpTestOptions = {
  version?: number
  minReaderVersion?: number
  graphMinReaderVersion?: number

  /** The index of the GC root. */
  root?: number

  objectsPerNode?: number

  /** Defaults to the length of the node records. */
  declaredRecordsLength?: number

  /** Whether every node has the first node's record. */
  sharesFirstRecord?: boolean

  nodes: GcdumpTestNode[]
}

export const makeGcdump = ({
  version = 10,
  minReaderVersion = 8,
  nodes,
  root = 0,
  objectsPerNode = 1,
  declaredRecordsLength,
  sharesFirstRecord = false,
  graphMinReaderVersion = nodes.some(({ type }) => typeof type === `number`)
    ? 1
    : 0,
}: GcdumpTestOptions): Uint8Array => {
  const writer = new GcdumpWriter()
  writer.string(`!FastSerialization.1`)
  writer.beginObject(GCDUMP_TYPE, version, minReaderVersion)
  writer.beginObject(`Graphs.MemoryGraph`, 1, graphMinReaderVersion)
  writer.int64(nodes.reduce((sum, { size = 0 }) => sum + size, 0))
  writer.int32(root)

  // The type of a node without a record comes first.
  const types: GcdumpTestNode[] = [{ type: `UNDEFINED` }, ...nodes]
  writer.int32(types.length)
  for (const { type, module, size = 0 } of types) {
    writer.string(typeof type === `number` ? undefined : type)
    // A node's record states its size where it differs from its type's.
    writer.int32(size % 2 === 0 ? size : 0)
    writer.string(typeof type === `number` ? undefined : module)
  }

  const records = new GcdumpWriter()
  records.compressedInt(0)
  records.compressedInt(0)
  const firstRecordOffset = records.length
  writer.int32(nodes.length)
  for (const [
    index,
    { size = 0, references = [], isUndescribed, isOutOfRange },
  ] of nodes.entries()) {
    if (isUndescribed) {
      writer.int32(0)
    } else if (isOutOfRange) {
      writer.int32(OUT_OF_RANGE_OFFSET)
    } else {
      writer.int32(sharesFirstRecord ? firstRecordOffset : records.length)
    }
    const typeIndex = index + 1
    if (size % 2 === 0) {
      records.compressedInt(typeIndex << 1)
    } else {
      records.compressedInt((typeIndex << 1) | 1)
      records.compressedInt(size)
    }
    records.compressedInt(references.length)
    for (const reference of references) {
      records.compressedInt(reference - index)
    }
  }
  writer.int32(declaredRecordsLength ?? records.length)
  writer.bytes(records.toBytes())

  if (graphMinReaderVersion > 0) {
    writer.deferredTypes(types)
  }
  writer.int32(nodes.length)
  for (const [index, { address = 0x1000 + index }] of nodes.entries()) {
    writer.int64(address)
  }
  if (version >= 9) {
    writer.byte(BYTE)
    writer.byte(1)
    writer.byte(END_OBJECT)
    writer.byte(1)
    writer.float32(objectsPerNode)
  } else {
    writer.byte(END_OBJECT)
  }
  return writer.toBytes()
}

/** Past the end of any test dump's records. */
const OUT_OF_RANGE_OFFSET = 1_000_000

const NULL_REFERENCE = 1
const OBJECT_REFERENCE = 2
const BEGIN_OBJECT = 4
const END_OBJECT = 6
const BYTE = 8

class GcdumpWriter {
  readonly #bytes: number[] = []

  /** The offset of each type and module written so far. */
  readonly #typeOffsets = new Map<string, number>()
  readonly #moduleOffsets = new Map<string, number>()

  public get length(): number {
    return this.#bytes.length
  }

  public byte(value: number): void {
    this.#bytes.push(value & 0xff)
  }

  public bytes(bytes: Iterable<number>): void {
    for (const byte of bytes) {
      this.byte(byte)
    }
  }

  public int32(value: number): void {
    this.#scalar(4, view => view.setInt32(0, value, true))
  }

  public int64(value: number): void {
    this.#scalar(8, view => view.setBigInt64(0, BigInt(value), true))
  }

  public float32(value: number): void {
    this.#scalar(4, view => view.setFloat32(0, value, true))
  }

  #scalar(byteLength: number, set: (view: DataView) => void): void {
    const bytes = new Uint8Array(byteLength)
    set(new DataView(bytes.buffer))
    this.bytes(bytes)
  }

  /** Writes a string of characters that UTF-8 encodes in up to three bytes. */
  public string(value: string | undefined): void {
    this.int32(value === undefined ? -1 : value.length)
    this.bytes(new TextEncoder().encode(value))
  }

  public compressedInt(value: number): void {
    let groupCount = 1
    while (
      groupCount < 5 &&
      (value << (32 - 7 * groupCount)) >> (32 - 7 * groupCount) !== value
    ) {
      groupCount++
    }
    for (let group = groupCount - 1; group >= 0; group--) {
      this.byte(((value >> (7 * group)) & 0x7f) | (group === 0 ? 0 : 0x80))
    }
  }

  public beginObject(
    type: string,
    version: number,
    minReaderVersion: number,
  ): void {
    this.byte(BEGIN_OBJECT)
    const typeOffset = this.#typeOffsets.get(type)
    if (typeOffset !== undefined) {
      this.byte(OBJECT_REFERENCE)
      this.int32(typeOffset)
      return
    }

    this.#typeOffsets.set(type, this.length)
    this.byte(BEGIN_OBJECT)
    this.byte(NULL_REFERENCE)
    this.int32(version)
    this.int32(minReaderVersion)
    this.string(type)
    this.byte(END_OBJECT)
  }

  public deferredTypes(
    types: readonly Pick<GcdumpTestNode, `type` | `module`>[],
  ): void {
    this.int32(0) // The forward reference to the end
    this.int32(types.length)
    for (const { type, module } of types) {
      const isDeferred = typeof type === `number`
      this.int32(isDeferred ? type : 0)
      if (isDeferred && module !== undefined) {
        this.#module(module)
      } else {
        this.byte(NULL_REFERENCE)
      }
      this.string(undefined) // The suffix
    }
    this.byte(END_OBJECT)
  }

  #module(path: string): void {
    const offset = this.#moduleOffsets.get(path)
    if (offset !== undefined) {
      this.byte(OBJECT_REFERENCE)
      this.int32(offset)
      return
    }

    this.#moduleOffsets.set(path, this.length)
    this.beginObject(`Graphs.Module`, 0, 0)
    this.string(path)
    this.int64(0) // The base address
    this.int32(0) // The size
    this.int64(0) // The build time
    this.string(undefined) // The PDB's path
    this.bytes(new Uint8Array(16)) // The PDB's GUID
    this.int32(0) // The PDB's age
    this.byte(END_OBJECT)
  }

  public toBytes(): Uint8Array {
    return Uint8Array.from(this.#bytes)
  }
}
