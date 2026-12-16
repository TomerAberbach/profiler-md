import { ByteCursor } from '../../helpers/byte-cursor.ts'
import { FormatParseError } from '../error.ts'
import { EdgeList } from './edge-list.ts'

/** Where a message is in the bytes. */
export type MessageRange = { start: number; end: number }

/** Reads the length before a message, and moves past the message. */
export const readMessageRange = (cursor: ByteCursor): MessageRange => {
  const length = cursor.varUint32()
  const start = cursor.skip(length)
  return { start, end: start + length }
}

export type NodeRecord = {
  size: number

  /** A {@link COARSE_TYPE}. */
  coarseType: number

  /** The name of the engine's C++ type. */
  typeName: string | undefined

  /** The class of a JavaScript object. */
  className: string | undefined

  scriptFilename: string | undefined

  /** The node name of a DOM node, e.g. `#text`. */
  descriptiveTypeName: string | undefined
}

/** The values of `JS::ubi::CoarseType`. */
export const COARSE_TYPE = {
  other: 0,
  object: 1,
  script: 2,
  string: 3,
  domNode: 4,
} as const

/**
 * Reads the nodes of a snapshot, which must be read in order, because a string
 * is written once and referenced after by how many were written before it.
 *
 * Firefox writes the fields of a message in the order of their numbers. Its
 * reader takes strings in that order too, except those of a stack frame.
 *
 * @see https://github.com/mozilla-firefox/firefox/blob/main/devtools/shared/heapsnapshot/CoreDump.proto
 * @see https://github.com/mozilla-firefox/firefox/blob/main/devtools/shared/heapsnapshot/HeapSnapshot.cpp
 */
export class NodeReader {
  /** The edges of every node read. */
  public readonly edges = new EdgeList()

  readonly #cursor: ByteCursor
  readonly #utf8Strings: string[] = []
  readonly #utf16Strings: string[] = []
  #missingStringCount = 0

  public constructor(bytes: Uint8Array) {
    this.#cursor = new ByteCursor(bytes)
  }

  /** The strings that the names of {@link edges} are in. */
  public get edgeNames(): readonly string[] {
    return this.#utf16Strings
  }

  /** How many strings the nodes read reference that no node wrote. */
  public get missingStringCount(): number {
    return this.#missingStringCount
  }

  /**
   * Returns a node, and its ID, which is its address and what the referents of
   * {@link edges} are.
   */
  public read({ start, end }: MessageRange): {
    id: number | undefined
    node: NodeRecord
  } {
    const cursor = this.#cursor
    cursor.seek(start, end)
    let id: number | undefined
    const node: NodeRecord = {
      size: 0,
      coarseType: COARSE_TYPE.other,
      typeName: undefined,
      className: undefined,
      scriptFilename: undefined,
      descriptiveTypeName: undefined,
    }
    while (cursor.remaining > 0) {
      const tag = cursor.varUint32()
      switch (tag) {
        case NODE_TAG.id:
          id = cursor.varInt64()
          break
        case NODE_TAG.typeName:
          node.typeName = this.#readUtf16()
          break
        case NODE_TAG.typeNameRef:
          node.typeName = this.#readReference(this.#utf16Strings)
          break
        case NODE_TAG.size:
          node.size = cursor.varInt64()
          break
        case NODE_TAG.edges:
          this.#readEdge(end)
          break
        case NODE_TAG.allocationStack:
          this.#readAllocationStack(end)
          break
        case NODE_TAG.className:
          node.className = this.#readUtf8()
          break
        case NODE_TAG.classNameRef:
          node.className = this.#readReference(this.#utf8Strings)
          break
        case NODE_TAG.coarseType:
          node.coarseType = cursor.varUint32()
          break
        case NODE_TAG.scriptFilename:
          node.scriptFilename = this.#readUtf8()
          break
        case NODE_TAG.scriptFilenameRef:
          node.scriptFilename = this.#readReference(this.#utf8Strings)
          break
        case NODE_TAG.descriptiveTypeName:
          node.descriptiveTypeName = this.#readUtf16()
          break
        case NODE_TAG.descriptiveTypeNameRef:
          node.descriptiveTypeName = this.#readReference(this.#utf16Strings)
          break
        default:
          this.#skipField(tag)
      }
    }
    return { id, node }
  }

  #readEdge(nodeEnd: number): void {
    const cursor = this.#cursor
    const { start, end } = readMessageRange(cursor)
    cursor.seek(start, end)
    let referent = Number.NaN
    let nameIndex = -1
    while (cursor.remaining > 0) {
      const tag = cursor.varUint32()
      switch (tag) {
        case EDGE_TAG.referent:
          referent = cursor.varInt64()
          break
        case EDGE_TAG.name:
          nameIndex = this.#utf16Strings.length
          this.#readUtf16()
          break
        case EDGE_TAG.nameRef:
          nameIndex = this.#readReferenceIndex(this.#utf16Strings)
          break
        default:
          this.#skipField(tag)
      }
    }
    this.edges.push(referent, nameIndex)
    cursor.seek(end, nodeEnd)
  }

  /**
   * Reads the strings a node's allocation stack writes, so references after it
   * count them.
   *
   * Firefox's reader takes a frame's strings before its caller's, though the
   * caller's field comes first.
   */
  #readAllocationStack(nodeEnd: number): void {
    const cursor = this.#cursor
    const allocationStack = readMessageRange(cursor)
    let frame: MessageRange | undefined = allocationStack
    while (frame) {
      const data = this.#findMessage(frame, FRAME_TAG.data)
      frame = data && this.#readFrameStrings(data)
    }
    cursor.seek(allocationStack.end, nodeEnd)
  }

  /** Returns the caller's frame. */
  #readFrameStrings({ start, end }: MessageRange): MessageRange | undefined {
    const cursor = this.#cursor
    cursor.seek(start, end)
    let caller: MessageRange | undefined
    while (cursor.remaining > 0) {
      const tag = cursor.varUint32()
      switch (tag) {
        case FRAME_DATA_TAG.parent:
          caller = readMessageRange(cursor)
          break
        case FRAME_DATA_TAG.source:
        case FRAME_DATA_TAG.functionDisplayName:
          this.#readUtf16()
          break
        default:
          this.#skipField(tag)
      }
    }
    return caller
  }

  #findMessage(
    { start, end }: MessageRange,
    messageTag: number,
  ): MessageRange | undefined {
    const cursor = this.#cursor
    cursor.seek(start, end)
    while (cursor.remaining > 0) {
      const tag = cursor.varUint32()
      if (tag === messageTag) {
        return readMessageRange(cursor)
      }
      this.#skipField(tag)
    }
    return undefined
  }

  #readUtf8(): string {
    const value = this.#cursor.utf8(this.#cursor.varUint32())
    this.#utf8Strings.push(value)
    return value
  }

  #readUtf16(): string {
    const value = this.#cursor.utf16(this.#cursor.varUint32())
    this.#utf16Strings.push(value)
    return value
  }

  #readReference(strings: readonly string[]): string | undefined {
    const index = this.#readReferenceIndex(strings)
    return index === -1 ? undefined : strings[index]
  }

  /** Returns -1 for a reference to a string no node wrote. */
  #readReferenceIndex({ length }: readonly string[]): number {
    const index = this.#cursor.varInt64()
    if (index >= 0 && index < length) {
      return index
    }
    this.#missingStringCount++
    return -1
  }

  #skipField(tag: number): void {
    const cursor = this.#cursor
    switch (tag & 0b111) {
      case WIRE_TYPE.varint:
        cursor.varInt64()
        break
      case WIRE_TYPE.fixed64:
        cursor.skip(8)
        break
      case WIRE_TYPE.lengthDelimited:
        cursor.skip(cursor.varUint32())
        break
      case WIRE_TYPE.fixed32:
        cursor.skip(4)
        break
      default:
        throw new FormatParseError(
          `unsupported protobuf wire type, got: ${tag & 0b111}`,
        )
    }
  }
}

/** See https://protobuf.dev/programming-guides/encoding/. */
const WIRE_TYPE = { varint: 0, fixed64: 1, lengthDelimited: 2, fixed32: 5 }

/** Each field's number and wire type, as the bytes before its value. */
export const NODE_TAG = {
  id: (1 << 3) | WIRE_TYPE.varint,
  typeName: (2 << 3) | WIRE_TYPE.lengthDelimited,
  typeNameRef: (3 << 3) | WIRE_TYPE.varint,
  size: (4 << 3) | WIRE_TYPE.varint,
  edges: (5 << 3) | WIRE_TYPE.lengthDelimited,
  allocationStack: (6 << 3) | WIRE_TYPE.lengthDelimited,
  className: (7 << 3) | WIRE_TYPE.lengthDelimited,
  classNameRef: (8 << 3) | WIRE_TYPE.varint,
  coarseType: (9 << 3) | WIRE_TYPE.varint,
  scriptFilename: (10 << 3) | WIRE_TYPE.lengthDelimited,
  scriptFilenameRef: (11 << 3) | WIRE_TYPE.varint,
  descriptiveTypeName: (12 << 3) | WIRE_TYPE.lengthDelimited,
  descriptiveTypeNameRef: (13 << 3) | WIRE_TYPE.varint,
}

const EDGE_TAG = {
  referent: (1 << 3) | WIRE_TYPE.varint,
  name: (2 << 3) | WIRE_TYPE.lengthDelimited,
  nameRef: (3 << 3) | WIRE_TYPE.varint,
}

const FRAME_TAG = { data: (1 << 3) | WIRE_TYPE.lengthDelimited }

const FRAME_DATA_TAG = {
  parent: (2 << 3) | WIRE_TYPE.lengthDelimited,
  source: (5 << 3) | WIRE_TYPE.lengthDelimited,
  functionDisplayName: (7 << 3) | WIRE_TYPE.lengthDelimited,
}
