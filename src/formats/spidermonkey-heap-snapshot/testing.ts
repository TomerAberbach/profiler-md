import { COARSE_TYPE } from './node-reader.ts'

type Edge = { to: number; name?: string }

type Node = {
  id: number
  coarseType?: keyof typeof COARSE_TYPE
  typeName?: string
  size?: number
  edges?: Edge[]

  /** From the function that allocated the node to its outermost caller. */
  allocationStack?: { functionName: string; source: string }[]

  className?: string
  scriptFilename?: string
  descriptiveTypeName?: string
}

/** The node that lists the GC roots, which a snapshot starts with. */
export const makeRoot = (edges: Edge[]): Node => ({
  id: 1,
  coarseType: `other`,
  typeName: `JS::ubi::RootList`,
  size: 0,
  edges,
})

/** Encodes a snapshot, writing each string once as Firefox does. */
export const makeSnapshot = (nodes: Node[]): Uint8Array => {
  const utf8 = makeStringWriter(string => Buffer.from(string))
  const utf16 = makeStringWriter(string => Buffer.from(string, `utf-16le`))
  const metadata = varintField(1, 1_797_401_144_842_000)
  return Buffer.concat(
    [metadata, ...nodes.map(node => encodeNode(node, utf8, utf16))].map(
      message => Buffer.concat([varint(message.length), message]),
    ),
  )
}

/** Writes a string in one field, or its index in the field after. */
type StringWriter = (field: number, string: string | undefined) => Buffer

const makeStringWriter = (encode: (string: string) => Buffer): StringWriter => {
  const stringToIndex = new Map<string, number>()
  return (field, string) => {
    if (string === undefined) {
      return Buffer.alloc(0)
    }
    const index = stringToIndex.get(string)
    if (index !== undefined) {
      return varintField(field + 1, index)
    }
    stringToIndex.set(string, stringToIndex.size)
    return bytesField(field, encode(string))
  }
}

const encodeNode = (
  {
    id,
    coarseType = `object`,
    typeName = `JSObject`,
    size = 0,
    edges = [],
    allocationStack = [],
    className,
    scriptFilename,
    descriptiveTypeName,
  }: Node,
  utf8: StringWriter,
  utf16: StringWriter,
): Buffer =>
  Buffer.concat([
    varintField(1, id),
    utf16(2, typeName),
    varintField(4, size),
    ...edges.map(({ to, name }) =>
      bytesField(5, Buffer.concat([varintField(1, to), utf16(2, name)])),
    ),
    ...(allocationStack.length > 0
      ? [bytesField(6, encodeStack(allocationStack, utf16))]
      : []),
    utf8(7, className),
    varintField(9, COARSE_TYPE[coarseType]),
    utf8(10, scriptFilename),
    utf16(12, descriptiveTypeName),
  ])

/** Takes a frame's strings before its caller's, though it writes them after. */
const encodeStack = (
  [frame, ...callers]: { functionName: string; source: string }[],
  utf16: StringWriter,
): Buffer => {
  const strings = [utf16(5, frame!.source), utf16(7, frame!.functionName)]
  const parent =
    callers.length > 0 ? [bytesField(2, encodeStack(callers, utf16))] : []
  return bytesField(
    1,
    Buffer.concat([varintField(1, 1), ...parent, ...strings]),
  )
}

const varintField = (field: number, value: number): Buffer =>
  Buffer.concat([varint(field << 3), varint(value)])

const bytesField = (field: number, bytes: Buffer): Buffer =>
  Buffer.concat([varint((field << 3) | 2), varint(bytes.length), bytes])

const varint = (value: number): Buffer => {
  const bytes: number[] = []
  let rest = value
  while (rest >= 0x80) {
    bytes.push((rest % 0x80) | 0x80)
    rest = Math.floor(rest / 0x80)
  }
  return Buffer.from([...bytes, rest])
}
