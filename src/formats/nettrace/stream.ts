import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { startsWith } from '../../helpers/bytes.ts'
import { FormatParseError } from '../error.ts'
import {
  beginObject,
  END_OBJECT_TAG,
  expectTag,
  readFastSerializationHeader,
} from '../fast-serialization.ts'
import type { RecordTally } from '../spec.ts'
import { eventTypeOf } from './event-type.ts'
import type { EventType } from './event-type.ts'

/** The magic a trace of format version 4 or later begins with. */
export const NETTRACE_MAGIC = new TextEncoder().encode(`Nettrace`)

export type NettraceHeader = {
  ticksPerSecond: number

  /** How many bytes an address takes up. */
  pointerSize: number

  /** The process a thread belongs to unless the thread states another. */
  process: number
}

/** One thread, the same object for every event it recorded. */
export type NettraceThread = { process: number }

/**
 * An event of a type {@link eventTypeOf} recognizes. Reading the next event
 * overwrites it.
 */
export type NettraceEvent = {
  type: EventType

  /** In ticks of {@link NettraceHeader.ticksPerSecond}. */
  time: number

  /** The thread the event was recorded on. */
  thread: NettraceThread

  /**
   * The offset of the event's call stack in the trace, at the stack's byte
   * length. It is {@link NO_STACK} for an event recorded without a call stack,
   * and `undefined` for one whose stack the trace lacks.
   */
  stack: number | undefined

  /** The range of the event's payload in the trace. */
  payload: number
  payloadEnd: number
}

export const NO_STACK = 0

/**
 * Calls {@link onEvent} with each event of a type {@link eventTypeOf}
 * recognizes, in file order, which is chronological within a thread. Returns
 * whether the trace reaches its end-of-stream marker.
 *
 * Format versions 4 and 5 store blocks as FastSerialization objects. Version 6
 * stores them with a four-byte header each, and numbers threads per trace.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/TraceEvent/EventPipe/NetTraceFormat_v5.md
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/TraceEvent/EventPipe/NetTraceFormat.md
 */
export const readNettraceEvents = (
  bytes: Uint8Array,
  recordTally: RecordTally,
  onEvent: (event: NettraceEvent, header: NettraceHeader) => void,
): boolean => {
  const cursor = new ByteCursor(bytes)
  if (!startsWith(bytes, NETTRACE_MAGIC)) {
    throw new FormatParseError(`missing magic`)
  }

  const reader = new BlockReader(bytes, recordTally, onEvent)
  try {
    cursor.skip(NETTRACE_MAGIC.length)
    // The length of the FastSerialization signature in versions 4 and 5, and
    // reserved as 0 in later ones.
    if (cursor.uint32() === 0) {
      readBlocks(cursor, reader)
    } else {
      cursor.seek(NETTRACE_MAGIC.length, bytes.length)
      readBlockObjects(cursor, reader)
    }
    return true
  } catch (error: unknown) {
    if (!(error instanceof ByteCursorEndError)) {
      throw error
    }
    return false
  }
}

/** The newest version of the `Trace` object this reader knows. */
const TRACE_OBJECT_VERSION = 4

/** Reads the blocks of a version 4 or 5 trace. */
const readBlockObjects = (cursor: ByteCursor, reader: BlockReader): void => {
  readFastSerializationHeader(cursor)
  for (
    let type = beginObject(cursor);
    type !== undefined;
    type = beginObject(cursor)
  ) {
    if (type.name === `Trace`) {
      if (type.minReaderVersion > TRACE_OBJECT_VERSION) {
        throw new FormatParseError(
          `unsupported version ${type.version}, expected 4, 5, or 6`,
        )
      }
      reader.readTraceObject(cursor)
    } else {
      const size = cursor.uint32()
      cursor.skip(-cursor.offset & 3)
      const start = cursor.skip(size)
      const kind = BLOCK_OBJECT_KINDS.get(type.name)
      if (kind !== undefined) {
        reader.readBlock(kind, start, size, OBJECT_VERSION)
      }
    }
    expectTag(cursor, END_OBJECT_TAG)
  }
}

/** The format versions by how they store blocks. */
const OBJECT_VERSION = 5
const BLOCK_VERSION = 6
type Version = typeof OBJECT_VERSION | typeof BLOCK_VERSION

const END_OF_STREAM = 0
const TRACE_BLOCK = 1
const EVENT_BLOCK = 2
const METADATA_BLOCK = 3
const SEQUENCE_POINT_BLOCK = 4
const STACK_BLOCK = 5
const THREAD_BLOCK = 6
const REMOVE_THREAD_BLOCK = 7

const BLOCK_OBJECT_KINDS: ReadonlyMap<string, number> = new Map([
  [`EventBlock`, EVENT_BLOCK],
  [`MetadataBlock`, METADATA_BLOCK],
  [`SPBlock`, SEQUENCE_POINT_BLOCK],
  [`StackBlock`, STACK_BLOCK],
])

/** Reads the blocks of a version 6 trace, after its magic and reserved bytes. */
const readBlocks = (cursor: ByteCursor, reader: BlockReader): void => {
  const version = cursor.uint32()
  if (version !== BLOCK_VERSION) {
    throw new FormatParseError(
      `unsupported version ${version}, expected 4, 5, or 6`,
    )
  }
  cursor.skip(4) // Minor version

  while (true) {
    const header = cursor.uint32()
    const kind = header >>> 24
    if (kind === END_OF_STREAM) {
      return
    }
    const size = header & 0xff_ff_ff
    reader.readBlock(kind, cursor.skip(size), size, BLOCK_VERSION)
  }
}

/** Reads the contents of blocks, and what later blocks reference in them. */
class BlockReader {
  readonly #recordTally: RecordTally
  readonly #onEvent: (event: NettraceEvent, header: NettraceHeader) => void

  readonly #cursor: ByteCursor
  #header: NettraceHeader | undefined

  /** Each event type's ID in the trace to its type, if this parser reads it. */
  readonly #eventTypes = new Map<number, EventType | undefined>()

  /** By thread ID, or by the number a version 6 trace gives each thread. */
  readonly #threads = new Map<number, NettraceThread>()

  /** The offset of each call stack since the last sequence point. */
  readonly #stacks = new Map<number, number>()

  public constructor(
    bytes: Uint8Array,
    recordTally: RecordTally,
    onEvent: (event: NettraceEvent, header: NettraceHeader) => void,
  ) {
    this.#cursor = new ByteCursor(bytes)
    this.#recordTally = recordTally
    this.#onEvent = onEvent
  }

  /** Reads the trace's header, which versions 4 and 5 store without a size. */
  public readTraceObject(cursor: ByteCursor): void {
    cursor.skip(16 + 8) // Start time
    const ticksPerSecond = cursor.int64()
    const pointerSize = cursor.int32()
    const process = cursor.int32()
    cursor.skip(4 + 4) // Processor count and sampling rate
    this.#setHeader({ ticksPerSecond, pointerSize, process })
  }

  public readBlock(
    kind: number,
    start: number,
    size: number,
    version: Version,
  ): void {
    const cursor = this.#cursor
    cursor.seek(start, start + size)
    try {
      switch (kind) {
        case TRACE_BLOCK:
          this.#readTraceBlock(cursor)
          break
        case EVENT_BLOCK:
          this.#readEventBlock(cursor, version)
          break
        case METADATA_BLOCK:
          if (version === BLOCK_VERSION) {
            this.#readMetadataBlock(cursor)
          } else {
            this.#readMetadataEvents(cursor)
          }
          break
        case SEQUENCE_POINT_BLOCK:
          this.#readSequencePoint(cursor, version)
          break
        case STACK_BLOCK:
          this.#readStackBlock(cursor)
          break
        case THREAD_BLOCK:
          this.#readThreadBlock(cursor)
          break
        case REMOVE_THREAD_BLOCK:
          while (cursor.remaining > 0) {
            this.#threads.delete(cursor.varInt64())
            cursor.varUint32() // Sequence number
          }
          break
      }
    } catch (error: unknown) {
      if (!(error instanceof ByteCursorEndError)) {
        throw error
      }
      this.#recordTally.skipped(`block`, `ending inside a record`)
    }
  }

  #readTraceBlock(cursor: ByteCursor): void {
    cursor.skip(16 + 8) // Start time
    const ticksPerSecond = cursor.int64()
    const pointerSize = cursor.int32()
    let process = 0
    for (let count = cursor.uint32(); count > 0; count--) {
      const key = cursor.utf8(cursor.varUint32())
      const value = cursor.utf8(cursor.varUint32())
      if (key === `ProcessId`) {
        process = Number(value)
      }
    }
    this.#setHeader({ ticksPerSecond, pointerSize, process })
  }

  #setHeader(header: NettraceHeader): void {
    const { ticksPerSecond, pointerSize } = header
    if (pointerSize !== 4 && pointerSize !== 8) {
      throw new FormatParseError(
        `unsupported pointer size, got: ${pointerSize}`,
      )
    }
    if (ticksPerSecond <= 0) {
      throw new FormatParseError(
        `invalid clock frequency, got: ${ticksPerSecond}`,
      )
    }
    this.#header = header
  }

  #readEventBlock(cursor: ByteCursor, version: Version): void {
    const header = this.#header
    if (!header) {
      throw new FormatParseError(`missing the trace header`)
    }

    const event: NettraceEvent = {
      type: `thread sample`,
      time: 0,
      thread: { process: 0 },
      stack: NO_STACK,
      payload: 0,
      payloadEnd: 0,
    }
    readEvents(cursor, version, fields => {
      const type = this.#eventTypes.get(fields.eventType)
      if (type === undefined) {
        if (!this.#eventTypes.has(fields.eventType)) {
          this.#recordTally.skipped(`event`, `referencing missing metadata`)
        }
        return
      }

      const thread = this.#threadOf(fields.thread, version, header)
      if (!thread) {
        this.#recordTally.skipped(`event`, `referencing a missing thread`)
        return
      }

      event.type = type
      event.time = fields.time
      event.thread = thread
      event.stack =
        this.#stacks.get(fields.stack) ??
        (fields.stack === 0 ? NO_STACK : undefined)
      event.payload = fields.payload
      event.payloadEnd = fields.payloadEnd
      this.#onEvent(event, header)
    })
  }

  #threadOf(
    id: number,
    version: Version,
    header: NettraceHeader,
  ): NettraceThread | undefined {
    let thread = this.#threads.get(id)
    if (!thread && version === OBJECT_VERSION) {
      thread = { process: header.process }
      this.#threads.set(id, thread)
    }
    return thread
  }

  /** Reads a version 4 or 5 metadata block, whose rows are stored as events. */
  #readMetadataEvents(cursor: ByteCursor): void {
    const payload = new ByteCursor(cursor.bytes)
    readEvents(cursor, OBJECT_VERSION, fields => {
      payload.seek(fields.payload, fields.payloadEnd)
      const id = payload.int32()
      const provider = payload.nullTerminatedUtf16()
      const eventId = payload.int32()
      const name = payload.nullTerminatedUtf16()
      this.#eventTypes.set(id, eventTypeOf(provider, eventId, name))
    })
  }

  #readMetadataBlock(cursor: ByteCursor): void {
    cursor.skip(cursor.uint16())
    readRows(cursor, () => {
      const id = cursor.varUint32()
      const provider = cursor.utf8(cursor.varUint32())
      const eventId = cursor.varUint32()
      const name = cursor.utf8(cursor.varUint32())
      this.#eventTypes.set(id, eventTypeOf(provider, eventId, name))
    })
  }

  #readThreadBlock(cursor: ByteCursor): void {
    const defaultProcess = this.#header?.process ?? 0
    readRows(cursor, end => {
      const index = cursor.varInt64()
      let process = defaultProcess
      while (cursor.offset < end) {
        switch (cursor.uint8()) {
          case THREAD_PROCESS_ID:
            process = cursor.varInt64()
            break
          case THREAD_OS_ID:
            cursor.varInt64()
            break
          case THREAD_KEY_VALUE:
            cursor.skip(cursor.varUint32())
            cursor.skip(cursor.varUint32())
            break
          case THREAD_NAME:
            cursor.skip(cursor.varUint32())
            break
          default:
            // The field's length depends on its kind.
            cursor.skip(end - cursor.offset)
        }
      }
      this.#threads.set(index, { process })
    })
  }

  #readSequencePoint(cursor: ByteCursor, version: Version): void {
    this.#stacks.clear()
    if (version !== BLOCK_VERSION) {
      return
    }
    cursor.skip(8) // Time
    const flags = cursor.uint32()
    if ((flags & FLUSH_THREADS) !== 0) {
      this.#threads.clear()
    }
    if ((flags & FLUSH_METADATA) !== 0) {
      this.#eventTypes.clear()
    }
  }

  #readStackBlock(cursor: ByteCursor): void {
    let id = cursor.uint32()
    cursor.skip(4) // Stack count
    while (cursor.remaining > 0) {
      const stack = cursor.offset
      cursor.skip(cursor.uint32())
      this.#stacks.set(id, stack)
      id++
    }
  }
}

/** Reads rows that each begin with their size, at most 65,535 bytes. */
const readRows = (cursor: ByteCursor, readRow: (end: number) => void): void => {
  while (cursor.remaining > 0) {
    const size = cursor.uint16()
    const end = cursor.offset + size
    const blockEnd = cursor.offset + cursor.remaining
    readRow(end)
    cursor.seek(end, blockEnd)
  }
}

const THREAD_NAME = 1
const THREAD_PROCESS_ID = 2
const THREAD_OS_ID = 3
const THREAD_KEY_VALUE = 4

const FLUSH_THREADS = 1
const FLUSH_METADATA = 2

/** Calls {@link onFields} per event of an event or metadata block. */
const readEvents = (
  cursor: ByteCursor,
  version: Version,
  onFields: (fields: EventFields) => void,
): void => {
  const headerSize = cursor.uint16()
  const flags = cursor.uint16()
  cursor.skip(headerSize - 4)

  const readFields =
    (flags & COMPRESSED_HEADERS) === 0 ? readEventFields : readCompressedFields
  const fields: EventFields = {
    eventType: 0,
    thread: 0,
    stack: 0,
    time: 0,
    payload: 0,
    payloadEnd: 0,
    payloadSize: 0,
  }
  while (cursor.remaining > 0) {
    readFields(cursor, version, fields)
    onFields(fields)
  }
}

const COMPRESSED_HEADERS = 1

/** One event's header. A block's reader overwrites it with the next event's. */
type EventFields = {
  /** The event type's ID in the trace. */
  eventType: number

  thread: number

  /** The call stack's ID since the last sequence point, or 0 for none. */
  stack: number

  time: number
  payload: number
  payloadEnd: number
  payloadSize: number
}

const HAS_EVENT_TYPE = 1
const HAS_SEQUENCE_NUMBER = 2
const HAS_THREAD = 4
const HAS_STACK = 8
/** The activity ID in versions 4 and 5, and the label list ID in version 6. */
const HAS_ACTIVITY = 16
const HAS_RELATED_ACTIVITY = 32
const HAS_PAYLOAD_SIZE = 128

const GUID_SIZE = 16

/** Reads the fields that differ from the previous event's. */
const readCompressedFields = (
  cursor: ByteCursor,
  version: Version,
  fields: EventFields,
): void => {
  const flags = cursor.uint8()
  if ((flags & HAS_EVENT_TYPE) !== 0) {
    fields.eventType = cursor.varUint32()
  }
  if ((flags & HAS_SEQUENCE_NUMBER) !== 0) {
    cursor.varUint32() // Sequence number
    cursor.varInt64() // Capturing thread
    cursor.varUint32() // Processor
  }
  if ((flags & HAS_THREAD) !== 0) {
    fields.thread = cursor.varInt64()
  }
  if ((flags & HAS_STACK) !== 0) {
    fields.stack = cursor.varUint32()
  }
  fields.time += cursor.varInt64()
  if ((flags & HAS_ACTIVITY) !== 0) {
    if (version === BLOCK_VERSION) {
      cursor.varUint32()
    } else {
      cursor.skip(GUID_SIZE)
    }
  }
  if (version !== BLOCK_VERSION && (flags & HAS_RELATED_ACTIVITY) !== 0) {
    cursor.skip(GUID_SIZE)
  }
  if ((flags & HAS_PAYLOAD_SIZE) !== 0) {
    fields.payloadSize = cursor.varUint32()
  }
  readPayload(cursor, fields)
}

/** An uncompressed event type ID's bits other than its sorted flag. */
const EVENT_TYPE_MASK = 0x7f_ff_ff_ff

const readEventFields = (
  cursor: ByteCursor,
  version: Version,
  fields: EventFields,
): void => {
  cursor.skip(4) // Event size
  fields.eventType = cursor.uint32() & EVENT_TYPE_MASK
  cursor.skip(4) // Sequence number
  fields.thread = cursor.int64()
  cursor.skip(8 + 4) // Capturing thread and processor
  fields.stack = cursor.uint32()
  fields.time = cursor.int64()
  // The label list ID, or the activity and related activity IDs
  cursor.skip(version === BLOCK_VERSION ? 4 : 2 * GUID_SIZE)
  fields.payloadSize = cursor.uint32()
  readPayload(cursor, fields)
  if (version !== BLOCK_VERSION) {
    cursor.skip(Math.min(-cursor.offset & 3, cursor.remaining))
  }
}

const readPayload = (cursor: ByteCursor, fields: EventFields): void => {
  fields.payload = cursor.skip(fields.payloadSize)
  fields.payloadEnd = cursor.offset
}
