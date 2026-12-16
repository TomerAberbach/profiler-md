import { ByteBuffer } from '../../helpers/testing.ts'

/** An event of a test trace, recorded on thread 1 of process 1 by default. */
export type NettraceTestEvent = {
  provider: string

  /** Universal events have no fixed ID, so their tests leave it out. */
  eventId?: number

  name?: string

  /** In nanoseconds. */
  time?: number

  thread?: number

  /** The process of the event's thread, which only version 6 states. */
  process?: number

  /** Addresses, callee first. */
  stack?: number[]

  payload?: Uint8Array

  /** What the event references that the trace lacks. */
  missing?: `metadata` | `stack` | `thread`
}

type NettraceTestOptions = {
  /** Defaults to 5, whose events version 4 encodes alike. */
  version?: number

  /** Whether an event stores only the fields that differ from the last one's. */
  compressed?: boolean

  ticksPerSecond?: number
  pointerSize?: number
  events: NettraceTestEvent[]
}

/**
 * Builds a trace. Version 6 stores blocks with a four-byte header, and earlier
 * versions store them as FastSerialization objects.
 */
export const makeNettrace = (options: NettraceTestOptions): Uint8Array =>
  (options.version ?? 5) >= 6 ? makeBlocks(options) : makeBlockObjects(options)

export const threadSample = (
  fields: Partial<NettraceTestEvent> & { isManaged?: boolean },
): NettraceTestEvent => ({
  provider: `Microsoft-DotNETCore-SampleProfiler`,
  eventId: 0,
  payload: payloadOf(writer =>
    writer.uint32((fields.isManaged ?? true) ? 2 : 1),
  ),
  ...fields,
})

export const allocationTick = (
  allocatedBytes: number,
  fields: Partial<NettraceTestEvent> = {},
): NettraceTestEvent => ({
  provider: `Microsoft-Windows-DotNETRuntime`,
  eventId: 10,
  payload: payloadOf(writer => {
    writer.uint32(allocatedBytes % 2 ** 32)
    writer.uint32(0) // The kind of heap
    writer.uint16(0) // The runtime's ID
    writer.uint64(allocatedBytes)
  }),
  ...fields,
})

/** A method the rundown records at the end of a trace. */
export const method = (
  {
    address,
    size = 0x100,
    module = 0,
    type = ``,
    name,
    signature = `void  ()`,
    isHelper = false,
  }: {
    address: number
    size?: number
    module?: number
    type?: string
    name: string

    /** The return type, a space or two, and the parameters. */
    signature?: string

    isHelper?: boolean
  },
  fields: Partial<NettraceTestEvent> = {},
): NettraceTestEvent => ({
  provider: `Microsoft-Windows-DotNETRuntimeRundown`,
  eventId: 144,
  time: RUNDOWN_TIME,
  payload: payloadOf(writer => {
    writer.uint64(0) // Method ID
    writer.uint64(module)
    writer.uint64(address)
    writer.uint32(size)
    writer.uint32(0) // Metadata token
    writer.uint32(isHelper ? 0x10 : 0)
    writer.utf16(type)
    writer.utf16(name)
    writer.utf16(signature)
  }),
  ...fields,
})

export const module = (id: number, ilPath: string): NettraceTestEvent => ({
  provider: `Microsoft-Windows-DotNETRuntimeRundown`,
  eventId: 154,
  time: RUNDOWN_TIME,
  payload: payloadOf(writer => {
    writer.uint64(id)
    writer.uint64(0) // Assembly ID
    writer.uint64(0) // Flags and reserved
    writer.utf16(ilPath)
    writer.utf16(``) // Native path
  }),
})

const RUNDOWN_TIME = 1e9

export const cpuSample = (
  fields: Partial<NettraceTestEvent>,
): NettraceTestEvent => ({
  provider: `Universal.Events`,
  name: `cpu`,
  payload: payloadOf(writer => writer.varint(1)),
  ...fields,
})

export const contextSwitch = (
  nanoseconds: number,
  fields: Partial<NettraceTestEvent>,
): NettraceTestEvent => ({
  provider: `Universal.Events`,
  name: `cswitch`,
  payload: payloadOf(writer => writer.varint(nanoseconds)),
  ...fields,
})

export const mapping = ({
  id,
  start,
  end,
  fileOffset = 0,
  path,
  ...fields
}: {
  id: number
  start: number
  end: number
  fileOffset?: number
  path: string
} & Partial<NettraceTestEvent>): NettraceTestEvent => ({
  provider: `Universal.System`,
  eventId: 3,
  payload: payloadOf(writer => {
    writer.varint(id)
    writer.varint(start)
    writer.varint(end)
    writer.varint(fileOffset)
    writer.shortUtf8(path)
    writer.varint(0) // Metadata ID
  }),
  ...fields,
})

export const symbol = ({
  mapping,
  start,
  lastAddress,
  name,
}: {
  mapping: number
  start: number
  lastAddress: number
  name: string
}): NettraceTestEvent => ({
  provider: `Universal.System`,
  eventId: 4,
  payload: payloadOf(writer => {
    writer.varint(1) // Symbol ID
    writer.varint(mapping)
    writer.varint(start)
    writer.varint(lastAddress)
    writer.shortUtf8(name)
  }),
})

const payloadOf = (write: (writer: ByteWriter) => void): Uint8Array => {
  const writer = new ByteWriter()
  write(writer)
  return writer.toBytes()
}

const makeBlockObjects = (options: NettraceTestOptions): Uint8Array => {
  const { version = 5, ticksPerSecond = 1e9, pointerSize = 8 } = options
  const { eventTypes, events } = resolveEvents(options)
  const writer = new ByteWriter()
  writer.utf8(`Nettrace`)
  writer.sizedUtf8(`!FastSerialization.1`)

  writer.beginObject(`Trace`, version)
  writer.bytes(new Uint8Array(16 + 8)) // Start time
  writer.uint64(ticksPerSecond)
  writer.uint32(pointerSize)
  writer.uint32(1) // Process ID
  writer.uint64(0) // Processor count and sampling rate
  writer.byte(END_OBJECT)

  const writeBlock = (type: string, block: Uint8Array): void => {
    writer.beginObject(type, 2)
    writer.uint32(block.length)
    writer.align()
    writer.bytes(block)
    writer.byte(END_OBJECT)
  }
  writeBlock(
    `MetadataBlock`,
    eventBlock(
      eventTypes.map(({ provider, eventId = 1, name = `` }, index) => ({
        eventType: 0,
        stack: 0,
        thread: 0,
        process: 0,
        time: 0,
        payload: payloadOf(payload => {
          payload.uint32(index + 1)
          payload.utf16(provider)
          payload.uint32(eventId)
          payload.utf16(name)
        }),
      })),
      options,
    ),
  )
  writeBlock(`StackBlock`, stackBlock(options))
  writeBlock(`EventBlock`, eventBlock(events, options))
  writer.byte(NULL_REFERENCE)
  return writer.toBytes()
}

const makeBlocks = (options: NettraceTestOptions): Uint8Array => {
  const { version, ticksPerSecond = 1e9, pointerSize = 8 } = options
  const { eventTypes, events } = resolveEvents(options)
  const writer = new ByteWriter()
  writer.utf8(`Nettrace`)
  writer.uint32(0) // Reserved
  writer.uint32(version!)
  writer.uint32(0) // Minor version

  const writeBlock = (kind: number, block: Uint8Array): void => {
    writer.uint32(kind * 2 ** 24 + block.length)
    writer.bytes(block)
  }
  writeBlock(
    1,
    payloadOf(block => {
      block.bytes(new Uint8Array(16 + 8)) // Start time
      block.uint64(ticksPerSecond)
      block.uint32(pointerSize)
      block.uint32(0) // Key and value count
    }),
  )
  writeBlock(
    3,
    payloadOf(block => {
      block.uint16(0) // Header size
      for (const [index, eventType] of eventTypes.entries()) {
        block.row(row => {
          row.varint(index + 1)
          row.varintUtf8(eventType.provider)
          row.varint(eventType.eventId ?? 1)
          row.varintUtf8(eventType.name ?? ``)
        })
      }
    }),
  )
  writeBlock(
    6,
    payloadOf(block => {
      const processes = new Map(
        events.map(event => [event.thread, event.process]),
      )
      for (const [thread, process] of processes) {
        if (thread !== MISSING_ID) {
          block.row(row => {
            row.varint(thread)
            row.byte(1) // The thread's name
            row.varintUtf8(`main`)
            row.byte(4) // A key and a value
            row.varintUtf8(`key`)
            row.varintUtf8(`value`)
            row.byte(2) // The process's ID
            row.varint(process)
            row.byte(3) // The thread's ID in the operating system
            row.varint(1)
          })
        }
      }
    }),
  )
  writeBlock(5, stackBlock(options))
  writeBlock(2, eventBlock(events, options))
  writer.uint32(0) // The end-of-stream block
  return writer.toBytes()
}

/** An event with what it references replaced by IDs. */
type ResolvedEvent = {
  eventType: number
  stack: number
  thread: number
  process: number
  time: number
  payload: Uint8Array
}

/** An ID no test trace defines. */
const MISSING_ID = 99

const resolveEvents = ({
  events,
}: NettraceTestOptions): {
  eventTypes: NettraceTestEvent[]
  events: ResolvedEvent[]
} => {
  const keyOf = ({ provider, eventId, name }: NettraceTestEvent): string =>
    JSON.stringify([provider, eventId, name])
  const eventTypes = [
    ...new Map(events.map(event => [keyOf(event), event])).values(),
  ]
  const keys = eventTypes.map(keyOf)
  const stackKeys = distinctStacks(events).map(stack => JSON.stringify(stack))
  return {
    eventTypes,
    events: events.map(event => ({
      eventType:
        event.missing === `metadata`
          ? MISSING_ID
          : keys.indexOf(keyOf(event)) + 1,
      stack:
        event.missing === `stack`
          ? MISSING_ID
          : stackKeys.indexOf(JSON.stringify(event.stack)) + 1,
      thread: event.missing === `thread` ? MISSING_ID : (event.thread ?? 1),
      process: event.process ?? 1,
      time: event.time ?? 0,
      payload: event.payload ?? new Uint8Array(),
    })),
  }
}

/** The trace stores a call stack once, whatever process its events are of. */
const distinctStacks = (events: NettraceTestEvent[]): number[][] => [
  ...new Map(
    events
      .flatMap(({ stack }) => (stack ? [stack] : []))
      .map(stack => [JSON.stringify(stack), stack]),
  ).values(),
]

/** A block with each distinct call stack at its index plus one. */
const stackBlock = ({
  events,
  pointerSize = 8,
}: NettraceTestOptions): Uint8Array =>
  payloadOf(writer => {
    const stacks = distinctStacks(events)
    writer.uint32(1) // The first stack's ID
    writer.uint32(stacks.length)
    for (const stack of stacks) {
      writer.uint32(stack.length * pointerSize)
      for (const address of stack) {
        if (pointerSize === 8) {
          writer.uint64(address)
        } else {
          writer.uint32(address)
        }
      }
    }
  })

const eventBlock = (
  events: ResolvedEvent[],
  { version = 5, compressed = true }: NettraceTestOptions,
): Uint8Array =>
  payloadOf(writer => {
    writer.uint16(20) // Header size
    writer.uint16(compressed ? 1 : 0)
    writer.bytes(new Uint8Array(16)) // Time range
    let lastTime = 0
    for (const { eventType, stack, thread, time, payload } of events) {
      if (compressed) {
        writer.byte(0b1000_1111) // Every field but the activity IDs
        writer.varint(eventType)
        writer.varint(0) // Sequence number
        writer.varint(thread) // Capturing thread
        writer.varint(0) // Processor
        writer.varint(thread)
        writer.varint(stack)
        writer.varint(time - lastTime)
        lastTime = time
        writer.varint(payload.length)
        writer.bytes(payload)
        continue
      }

      writer.uint32(0) // Event size, which no reader needs
      writer.uint32(eventType)
      writer.uint32(0) // Sequence number
      writer.uint64(thread)
      writer.uint64(thread) // Capturing thread
      writer.uint32(0) // Processor
      writer.uint32(stack)
      writer.uint64(time)
      writer.bytes(new Uint8Array(version >= 6 ? 4 : 32)) // Activity IDs
      writer.uint32(payload.length)
      writer.bytes(payload)
      if (version < 6) {
        writer.align()
      }
    }
  })

const NULL_REFERENCE = 1
const BEGIN_PRIVATE_OBJECT = 5
const END_OBJECT = 6

class ByteWriter {
  readonly #buffer = new ByteBuffer()
  #length = 0

  public bytes(bytes: Uint8Array): void {
    this.#buffer.bytes(bytes)
    this.#length += bytes.length
  }

  public byte(value: number): void {
    this.bytes(Uint8Array.of(value))
  }

  public uint16(value: number): void {
    this.byte(value)
    this.byte(value >>> 8)
  }

  public uint32(value: number): void {
    this.uint16(value % 2 ** 16)
    this.uint16(value / 2 ** 16)
  }

  public uint64(value: number): void {
    this.uint32(value % 2 ** 32)
    this.uint32(Math.floor(value / 2 ** 32))
  }

  /** Writes the 64 bits of a value, which can be negative. */
  public varint(value: number): void {
    let remaining = BigInt.asUintN(64, BigInt(value))
    while (remaining >= 0x80n) {
      this.byte(Number(remaining & 0x7fn) | 0x80)
      remaining >>= 7n
    }
    this.byte(Number(remaining))
  }

  public utf8(value: string): void {
    this.bytes(new TextEncoder().encode(value))
  }

  /** Writes a string after its length as 32 bits. */
  public sizedUtf8(value: string): void {
    this.uint32(value.length)
    this.utf8(value)
  }

  /** Writes a string after its length as 16 bits. */
  public shortUtf8(value: string): void {
    this.uint16(value.length)
    this.utf8(value)
  }

  /** Writes a string after its length as a variable-length integer. */
  public varintUtf8(value: string): void {
    this.varint(value.length)
    this.utf8(value)
  }

  /** Writes a string and the null character that ends it. */
  public utf16(value: string): void {
    for (const codeUnit of `${value}\0`) {
      this.uint16(codeUnit.codePointAt(0)!)
    }
  }

  /** Writes a row after its size. */
  public row(write: (row: ByteWriter) => void): void {
    const row = payloadOf(write)
    this.uint16(row.length)
    this.bytes(row)
  }

  public beginObject(type: string, version: number): void {
    this.byte(BEGIN_PRIVATE_OBJECT)
    this.byte(BEGIN_PRIVATE_OBJECT)
    this.byte(NULL_REFERENCE)
    this.uint32(version)
    this.uint32(type === `Trace` ? Math.min(version, 4) : 0)
    this.sizedUtf8(type)
    this.byte(END_OBJECT)
  }

  /** Pads to a multiple of four bytes. */
  public align(): void {
    this.bytes(new Uint8Array(-this.#length & 3))
  }

  public toBytes(): Uint8Array {
    return this.#buffer.toBytes()
  }
}
