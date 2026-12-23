import { ByteBuffer } from '../../helpers/testing.ts'

export type JfrTestInput = {
  methods: JfrTestMethod[]
  stackTraces: JfrTestStack[]
  events: JfrTestEvent[]

  /** Event types declared and written without their value field. */
  eventTypesWithoutValueField?: JfrEventTypeWithoutValueField[]

  malformations?: JfrMalformations

  /**
   * Declares an array field on `jdk.types.StackFrame`, written empty in every
   * frame, so the parser reads stack traces through the generic field reader
   * instead of the flat frame reader.
   */
  unrecognizedFrameLayout?: boolean

  /**
   * Declares `jdk.types.StackTrace` without its `truncated` field, as a
   * recorder that never truncates may.
   */
  untruncatableStackTraces?: boolean

  /** The `nativemem` setting, in bytes, when the recorder states one. */
  nativeMemoryInterval?: number

  /** How long the chunk states it lasted, defaulting to `0`. */
  durationNanos?: number

  /** When the chunk started, since the epoch. */
  startNanos?: number
}

type JfrTestMethod = {
  name: string
  className: string

  /**
   * The module of the method's class, which the first method of a class sets for
   * all of them. Defaults to an unnamed module.
   */
  module?: string

  /** The JVM method descriptor, e.g. `(Ljava/lang/Object;)Z`. */
  descriptor?: string
}

type JfrTestStack = {
  frames: JfrTestStackFrame[]

  /** Whether the recorder dropped the stack's outermost frames. */
  truncated?: boolean
}

/** A frame referencing a {@link JfrTestMethod} by index. */
type JfrTestStackFrame = { method: number; line?: number }

/** An event referencing a {@link JfrTestStack} by index. */
type JfrTestEvent = {
  /**
   * The event type:
   * - `cpu`: `jdk.ExecutionSample`
   * - `native-method`: `jdk.NativeMethodSample`
   * - `wallclock`: async-profiler `profiler.WallClockSample` (coalesced)
   * - `alloc`: `jdk.ObjectAllocationSample` (the modern sampled event)
   * - `alloc-tlab`: `jdk.ObjectAllocationInNewTLAB` (legacy TLAB event)
   * - `nativemem`: async-profiler `profiler.Malloc` (native memory allocation)
   * - `live`: `jdk.OldObjectSample` (live-object sampling)
   * - `liveobject`: async-profiler `profiler.LiveObject`
   * - `lock`: `jdk.JavaMonitorEnter`
   * - `park`: `jdk.ThreadPark`
   * - `nativelock`: async-profiler `profiler.NativeLock`
   */
  type:
    | `cpu`
    | `native-method`
    | `park`
    | `wallclock`
    | `alloc`
    | `alloc-tlab`
    | `nativemem`
    | `live`
    | `liveobject`
    | `lock`
    | `nativelock`
  stack: number

  /**
   * Allocated bytes (alloc, nativemem) or blocked nanoseconds (lock); ignored
   * for cpu. An `alloc-tlab` event's value is its `tlabSize`.
   */
  value?: number

  /**
   * The `allocationSize` of the object that triggered an `alloc-tlab` event;
   * defaults to `0`.
   */
  objectSize?: number

  /** How many samples a `wallclock` event coalesces; defaults to `1`. */
  samples?: number
}

/**
 * The event types whose declaration and bodies can omit their value field, as
 * an older JDK writes them: `jdk.OldObjectSample` lacks `objectSize` before
 * JDK 21.
 */
type JfrEventTypeWithoutValueField = `live`

/** Structural defects for parser-robustness tests. */
type JfrMalformations = {
  /**
   * Constant pool type ids the metadata never declares, each emitted as an
   * empty pool before the known pools.
   */
  emptyUnknownPools?: number[]

  /**
   * JFR type names whose declaration gains a trailing field of an undeclared
   * type, making their events unreadable.
   */
  unreadableEventTypes?: string[]

  /** Event indexes whose last number continues into the bytes of the next event. */
  overlongEvents?: number[]

  /**
   * Stack trace indexes whose frame count claims one more frame than is
   * written, running past the end of the constant pool event.
   */
  overlongStackTraces?: number[]

  /** Appends a symbol pool entry whose string has an unknown encoding. */
  unknownStringEncoding?: boolean

  /** Appends a symbol pool entry whose string has a character past Unicode's. */
  outOfRangeCharacter?: boolean

  /**
   * Appends a pool of a type with no fields, which has one entry and claims
   * more.
   */
  overlongEmptyPool?: boolean

  /**
   * Appends a pool with one entry, of the first of a chain of types. Each type
   * has two fields of the next type, and the last has these fields.
   */
  doublingTypes?: { depth: number; leafFieldCount: number }

  /**
   * Appends a pool with this many entries, each an array of a type with no
   * fields, claiming as many elements as the pool's later entries have bytes.
   */
  emptyElementArrays?: number

  /** Declares a stack trace's `frames` as a type with a `length` field. */
  nonArrayFrames?: boolean

  /**
   * Declares an allocation sample's `weight` as a string, so a weight of 0 is
   * read as a null one.
   */
  stringWeights?: boolean

  /** Bytes appended to the chunk after its last event. */
  trailingBytes?: number[]

  /** Declares more metadata strings than the chunk has bytes. */
  overlongMetadataStrings?: boolean
}

/** Builds a single-chunk JFR recording from synthetic methods, stacks, events. */
export const makeJfr = ({
  methods,
  stackTraces,
  events,
  malformations: {
    emptyUnknownPools = [],
    unreadableEventTypes = [],
    overlongEvents = [],
    overlongStackTraces = [],
    unknownStringEncoding = false,
    outOfRangeCharacter = false,
    overlongEmptyPool = false,
    doublingTypes,
    emptyElementArrays = 0,
    nonArrayFrames = false,
    stringWeights = false,
    trailingBytes = [],
    overlongMetadataStrings = false,
  } = {},
  eventTypesWithoutValueField = [],
  unrecognizedFrameLayout = false,
  untruncatableStackTraces = false,
  nativeMemoryInterval,
  durationNanos = 0,
  startNanos = 0,
}: JfrTestInput): Uint8Array => {
  // Intern symbols and classes into 1-based constant pool keys.
  const symbolKeys = new Map<string, number>()
  const symbolKey = (string: string): number => {
    let key = symbolKeys.get(string)
    if (key === undefined) {
      key = symbolKeys.size + 1
      symbolKeys.set(string, key)
    }
    return key
  }

  const classes = new Map<string, { key: number; module: string }>()
  const classKey = (className: string, module: string): number => {
    let entry = classes.get(className)
    if (entry === undefined) {
      entry = { key: classes.size + 1, module }
      classes.set(className, entry)
    }
    return entry.key
  }

  const methodEntries = methods.map((method, index) => ({
    key: index + 1,
    classKey: classKey(method.className, method.module ?? ``),
    nameKey: symbolKey(method.name),
    descriptorKey: symbolKey(method.descriptor ?? ``),
  }))

  // Class and module names are referenced as symbols, so intern them before the symbol
  // pool is emitted below.
  for (const [className, { module }] of classes) {
    symbolKey(className)
    symbolKey(module)
  }

  // Constant pool event.
  const pool = new ByteWriter()
  pool.leb128(0) // Start time
  pool.leb128(0) // Duration
  pool.leb128(0) // Delta
  pool.byte(0) // Flush flags
  pool.leb128(
    6 +
      emptyUnknownPools.length +
      (doublingTypes ? 1 : 0) +
      (emptyElementArrays > 0 ? 1 : 0) +
      (overlongEmptyPool ? 1 : 0),
  ) // Pool count

  for (const typeId of emptyUnknownPools) {
    pool.leb128(typeId)
    pool.leb128(0)
  }

  pool.leb128(SYMBOL)
  pool.leb128(
    symbolKeys.size +
      (unknownStringEncoding ? 1 : 0) +
      (outOfRangeCharacter ? 1 : 0),
  )
  for (const [string, key] of symbolKeys) {
    pool.leb128(key)
    pool.string(string)
  }
  if (outOfRangeCharacter) {
    pool.leb128(symbolKeys.size + 1)
    pool.byte(4) // Character array encoding
    pool.leb128(1) // Length
    pool.leb128(0x11_00_00)
  }
  if (unknownStringEncoding) {
    pool.leb128(symbolKeys.size + 1)
    pool.byte(9) // Encoding
  }

  pool.leb128(CLASS)
  pool.leb128(classes.size)
  for (const [className, { key }] of classes) {
    pool.leb128(key)
    pool.leb128(symbolKey(className)) // Name symbol reference
    pool.leb128(key) // Package reference
  }

  // Each class has its own package and module, which share its key.
  pool.leb128(PACKAGE)
  pool.leb128(classes.size)
  for (const { key } of classes.values()) {
    pool.leb128(key)
    pool.leb128(key) // Module reference
  }

  pool.leb128(MODULE)
  pool.leb128(classes.size)
  for (const { key, module } of classes.values()) {
    pool.leb128(key)
    pool.leb128(symbolKey(module)) // Name symbol reference
  }

  pool.leb128(METHOD)
  pool.leb128(methodEntries.length)
  for (const { key, classKey, nameKey, descriptorKey } of methodEntries) {
    pool.leb128(key)
    pool.leb128(classKey)
    pool.leb128(nameKey)
    pool.leb128(descriptorKey)
  }

  pool.leb128(STACK_TRACE)
  pool.leb128(stackTraces.length)
  for (const [index, { frames, truncated }] of stackTraces.entries()) {
    pool.leb128(index + 1)
    if (!untruncatableStackTraces) {
      pool.byte(truncated ? 1 : 0)
    }
    pool.leb128(frames.length + (overlongStackTraces.includes(index) ? 1 : 0))
    for (const { method, line = 0xff_ff_ff_ff } of frames) {
      pool.leb128(method + 1) // Method key
      // Line number, or -1 (as an unsigned 32-bit int) when unknown.
      pool.leb128(line)
      if (unrecognizedFrameLayout) {
        pool.leb128(0) // Empty `tags` array
      }
    }
  }

  if (doublingTypes) {
    pool.leb128(FIRST_DOUBLING_TYPE)
    pool.leb128(1)
    pool.leb128(1) // Key
  }

  if (emptyElementArrays > 0) {
    pool.leb128(EMPTY_ELEMENT_ARRAY)
    pool.leb128(emptyElementArrays)
    for (let index = 0; index < emptyElementArrays; index++) {
      pool.leb128(index)
      // A key and a length are at least two bytes.
      pool.leb128(2 * (emptyElementArrays - index - 1))
    }
  }

  if (overlongEmptyPool) {
    pool.leb128(EMPTY)
    pool.leb128(2 ** 31)
    pool.leb128(1) // Key
  }

  // Events. Field order in each body must match the metadata declaration. A
  // trailing unreadable field (from `unreadableEventTypes`) carries no body
  // bytes: the parser throws on it before reading and skips to the event's end.
  const eventWriters: ByteWriter[] = []
  for (const {
    type,
    stack,
    value = 0,
    objectSize = 0,
    samples = 1,
  } of events) {
    const body = new ByteWriter()
    switch (type) {
      case `cpu`:
        body.leb128(stack + 1)
        eventWriters.push(sizedEvent(EXECUTION_SAMPLE, body))
        break
      case `native-method`:
        body.leb128(stack + 1)
        eventWriters.push(sizedEvent(NATIVE_METHOD_SAMPLE, body))
        break
      case `park`:
        body.leb128(value)
        body.leb128(stack + 1)
        eventWriters.push(sizedEvent(THREAD_PARK, body))
        break
      case `wallclock`:
        body.leb128(stack + 1)
        body.leb128(samples)
        eventWriters.push(sizedEvent(WALL_CLOCK_SAMPLE, body))
        break
      case `alloc`:
        body.leb128(stack + 1)
        body.leb128(value)
        eventWriters.push(sizedEvent(OBJECT_ALLOCATION_SAMPLE, body))
        break
      case `alloc-tlab`:
        body.leb128(stack + 1)
        body.leb128(objectSize)
        body.leb128(value)
        eventWriters.push(sizedEvent(OBJECT_ALLOCATION_IN_NEW_TLAB, body))
        break
      case `nativemem`:
        body.leb128(stack + 1)
        body.leb128(0) // Allocation address, read generically and ignored
        body.leb128(value)
        eventWriters.push(sizedEvent(MALLOC, body))
        break
      case `live`:
        body.leb128(stack + 1)
        if (!eventTypesWithoutValueField.includes(`live`)) {
          body.leb128(value)
        }
        eventWriters.push(sizedEvent(OLD_OBJECT_SAMPLE, body))
        break
      case `liveobject`:
        body.leb128(stack + 1)
        body.leb128(value)
        eventWriters.push(sizedEvent(LIVE_OBJECT, body))
        break
      case `lock`:
        body.leb128(value)
        body.leb128(stack + 1)
        eventWriters.push(sizedEvent(JAVA_MONITOR_ENTER, body))
        break
      case `nativelock`:
        body.leb128(value)
        body.leb128(stack + 1)
        eventWriters.push(sizedEvent(NATIVE_LOCK, body))
        break
    }
  }

  if (nativeMemoryInterval !== undefined) {
    const body = new ByteWriter()
    body.string(`nativemem`)
    body.string(String(nativeMemoryInterval))
    eventWriters.push(sizedEvent(ACTIVE_SETTING, body))
  }

  const metadata = makeMetadata(
    unreadableEventTypes,
    eventTypesWithoutValueField,
    unrecognizedFrameLayout,
    untruncatableStackTraces,
    doublingTypes,
    nonArrayFrames,
    stringWeights,
    overlongMetadataStrings,
  )
  const constantPool = sizedEvent(CONSTANT_POOL_EVENT, pool)

  const bodyParts = [
    metadata.toBytes(),
    constantPool.toBytes(),
    ...eventWriters.map((writer, index) => {
      const event = writer.toBytes()
      if (overlongEvents.includes(index)) {
        event[event.length - 1]! |= 0x80 // LEB128 continuation bit
      }
      return event
    }),
    Uint8Array.from(trailingBytes),
  ]
  const bodyLength = bodyParts.reduce((sum, part) => sum + part.length, 0)

  const HEADER_SIZE = 68
  const chunkSize = HEADER_SIZE + bodyLength
  const bytes = new Uint8Array(chunkSize)
  const view = new DataView(bytes.buffer)
  bytes.set([0x46, 0x4c, 0x52, 0x00], 0) // FLR\0
  view.setUint16(4, 2) // Major
  view.setUint16(6, 0) // Minor
  view.setBigInt64(8, BigInt(chunkSize))
  view.setBigInt64(16, BigInt(HEADER_SIZE + metadata.toBytes().length)) // Constant pool offset
  view.setBigInt64(24, BigInt(HEADER_SIZE)) // Metadata offset
  view.setBigInt64(32, BigInt(startNanos))
  view.setBigInt64(40, BigInt(durationNanos))
  view.setBigInt64(56, 1_000_000_000n) // Ticks per second

  let offset = HEADER_SIZE
  for (const part of bodyParts) {
    bytes.set(part, offset)
    offset += part.length
  }
  return bytes
}

class ByteWriter extends ByteBuffer {
  public string(value: string): void {
    const utf8 = new TextEncoder().encode(value)
    this.byte(3) // UTF-8 encoding
    this.leb128(utf8.length)
    this.bytes(utf8)
  }
}

/** Builds the metadata event declaring every type the parser reads. */
const makeMetadata = (
  unreadableEventTypes: string[],
  eventTypesWithoutValueField: JfrEventTypeWithoutValueField[],
  unrecognizedFrameLayout: boolean,
  untruncatableStackTraces: boolean,
  doublingTypes: JfrMalformations[`doublingTypes`],
  nonArrayFrames: boolean,
  stringWeights: boolean,
  overlongMetadataStrings: boolean,
): ByteWriter => {
  const strings = new StringTable()

  type Attr = [string, string]
  type El = { name: string; attrs: Attr[]; children: El[] }

  const primitive = (id: number, name: string): El => ({
    name: `class`,
    attrs: [
      [`id`, String(id)],
      [`name`, name],
      [`simpleType`, `true`],
    ],
    children: [],
  })

  const field = (
    name: string,
    classId: number,
    options: { constantPool?: boolean; array?: boolean } = {},
  ): El => ({
    name: `field`,
    attrs: [
      [`name`, name],
      [`class`, String(classId)],
      ...(options.constantPool ? ([[`constantPool`, `true`]] as Attr[]) : []),
      ...(options.array ? ([[`dimension`, `1`]] as Attr[]) : []),
    ],
    children: [],
  })

  const type = (id: number, name: string, fields: El[]): El => ({
    name: `class`,
    attrs: [
      [`id`, String(id)],
      [`name`, name],
    ],
    // A field of an undeclared type the parser can't size, so it can't be
    // skipped; reading it throws and the whole event is abandoned.
    children: unreadableEventTypes.includes(name)
      ? [...fields, field(`bad`, UNKNOWN_FIELD_CLASS)]
      : fields,
  })

  const classes: El[] = [
    primitive(LONG, `long`),
    primitive(INT, `int`),
    primitive(BOOLEAN, `boolean`),
    primitive(STRING, `java.lang.String`),
    type(SYMBOL, `jdk.types.Symbol`, [field(`string`, STRING)]),
    type(METHOD, `jdk.types.Method`, [
      field(`type`, CLASS, { constantPool: true }),
      field(`name`, SYMBOL, { constantPool: true }),
      field(`descriptor`, SYMBOL, { constantPool: true }),
    ]),
    type(CLASS, `java.lang.Class`, [
      field(`name`, SYMBOL, { constantPool: true }),
      field(`package`, PACKAGE, { constantPool: true }),
    ]),
    type(PACKAGE, `jdk.types.Package`, [
      field(`module`, MODULE, { constantPool: true }),
    ]),
    type(MODULE, `jdk.types.Module`, [
      field(`name`, SYMBOL, { constantPool: true }),
    ]),
    type(STACK_FRAME, `jdk.types.StackFrame`, [
      field(`method`, METHOD, { constantPool: true }),
      field(`lineNumber`, INT),
      ...(unrecognizedFrameLayout ? [field(`tags`, INT, { array: true })] : []),
    ]),
    type(STACK_TRACE, `jdk.types.StackTrace`, [
      ...(untruncatableStackTraces ? [] : [field(`truncated`, BOOLEAN)]),
      nonArrayFrames
        ? field(`frames`, FRAMES_WITH_LENGTH)
        : field(`frames`, STACK_FRAME, { array: true }),
    ]),
    type(FRAMES_WITH_LENGTH, `FramesWithLength`, [field(`length`, INT)]),
    type(EMPTY, `Empty`, []),
    type(EMPTY_ELEMENT_ARRAY, `EmptyElementArray`, [
      field(`elements`, EMPTY, { array: true }),
    ]),
    type(EXECUTION_SAMPLE, `jdk.ExecutionSample`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
    ]),
    type(NATIVE_METHOD_SAMPLE, `jdk.NativeMethodSample`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
    ]),
    type(THREAD_PARK, `jdk.ThreadPark`, [
      field(`duration`, LONG),
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
    ]),
    type(OBJECT_ALLOCATION_SAMPLE, `jdk.ObjectAllocationSample`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      field(`weight`, stringWeights ? STRING : LONG),
    ]),
    type(JAVA_MONITOR_ENTER, `jdk.JavaMonitorEnter`, [
      field(`duration`, LONG),
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
    ]),
    type(WALL_CLOCK_SAMPLE, `profiler.WallClockSample`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      field(`samples`, INT),
    ]),
    type(OBJECT_ALLOCATION_IN_NEW_TLAB, `jdk.ObjectAllocationInNewTLAB`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      field(`allocationSize`, LONG),
      field(`tlabSize`, LONG),
    ]),
    type(NATIVE_LOCK, `profiler.NativeLock`, [
      field(`duration`, LONG),
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
    ]),
    type(MALLOC, `profiler.Malloc`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      field(`address`, LONG),
      field(`size`, LONG),
    ]),
    type(ACTIVE_SETTING, `jdk.ActiveSetting`, [
      field(`name`, STRING),
      field(`value`, STRING),
    ]),
    type(OLD_OBJECT_SAMPLE, `jdk.OldObjectSample`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      ...(eventTypesWithoutValueField.includes(`live`)
        ? []
        : [field(`objectSize`, LONG)]),
    ]),
    type(LIVE_OBJECT, `profiler.LiveObject`, [
      field(`stackTrace`, STACK_TRACE, { constantPool: true }),
      field(`allocationSize`, LONG),
    ]),
  ]

  if (doublingTypes) {
    const { depth, leafFieldCount } = doublingTypes
    for (let index = 0; index < depth; index++) {
      const id = FIRST_DOUBLING_TYPE + index
      classes.push(
        type(id, `Doubling${index}`, [
          field(`left`, id + 1),
          field(`right`, id + 1),
        ]),
      )
    }
    classes.push(
      type(
        FIRST_DOUBLING_TYPE + depth,
        `DoublingLeaf`,
        Array.from({ length: leafFieldCount }, (_, index) =>
          field(`leaf${index}`, INT),
        ),
      ),
    )
  }

  const root: El = {
    name: `root`,
    attrs: [],
    children: [{ name: `metadata`, attrs: [], children: classes }],
  }

  // Intern all strings before emitting indices.
  const internElement = (element: El): void => {
    strings.intern(element.name)
    for (const [key, value] of element.attrs) {
      strings.intern(key)
      strings.intern(value)
    }
    for (const child of element.children) {
      internElement(child)
    }
  }
  internElement(root)

  const body = new ByteWriter()
  body.leb128(0) // Start time
  body.leb128(0) // Duration
  body.leb128(0) // Metadata ID

  body.leb128(overlongMetadataStrings ? 2 ** 35 - 1 : strings.list.length)
  for (const string of strings.list) {
    body.string(string)
  }

  const writeElement = (element: El): void => {
    body.leb128(strings.index(element.name))
    body.leb128(element.attrs.length)
    for (const [key, value] of element.attrs) {
      body.leb128(strings.index(key))
      body.leb128(strings.index(value))
    }
    body.leb128(element.children.length)
    for (const child of element.children) {
      writeElement(child)
    }
  }
  writeElement(root)

  return sizedEvent(METADATA_EVENT, body)
}

// Metadata class IDs. Avoid 0 and 1, which are reserved for the metadata and
// constant pool events in the chunk body.
const LONG = 2
const INT = 3
const BOOLEAN = 4
const STRING = 5
const SYMBOL = 6
const METHOD = 7
const CLASS = 8
const STACK_FRAME = 9
const STACK_TRACE = 10
const PACKAGE = 11
const MODULE = 12
const EXECUTION_SAMPLE = 20
const OBJECT_ALLOCATION_SAMPLE = 21
const JAVA_MONITOR_ENTER = 22
const WALL_CLOCK_SAMPLE = 23
const OBJECT_ALLOCATION_IN_NEW_TLAB = 24
const NATIVE_LOCK = 25
const MALLOC = 26
const OLD_OBJECT_SAMPLE = 27
const LIVE_OBJECT = 28
const NATIVE_METHOD_SAMPLE = 29
const THREAD_PARK = 30
const ACTIVE_SETTING = 31

const FRAMES_WITH_LENGTH = 80
const EMPTY = 81
const EMPTY_ELEMENT_ARRAY = 82
const FIRST_DOUBLING_TYPE = 1000

/** A class id used for a field whose type the metadata never declares. */
const UNKNOWN_FIELD_CLASS = 901

const CONSTANT_POOL_EVENT = 1
const METADATA_EVENT = 0

/** Wraps a body in `[size][typeId][body]` with `size` covering the whole event. */
const sizedEvent = (typeId: number, body: ByteWriter): ByteWriter => {
  const inner = new ByteWriter()
  inner.leb128(typeId)
  inner.bytes(body.toBytes())
  const innerBytes = inner.toBytes()

  let size = innerBytes.length + 1
  while (varintLength(size) + innerBytes.length !== size) {
    size = varintLength(size) + innerBytes.length
  }

  const event = new ByteWriter()
  event.leb128(size)
  event.bytes(innerBytes)
  return event
}

const varintLength = (value: number): number => {
  let length = 1
  while (value >= 0x80) {
    value = Math.floor(value / 128)
    length++
  }
  return length
}

class StringTable {
  public readonly list: string[] = []
  readonly #indices = new Map<string, number>()

  public intern(string: string): void {
    if (!this.#indices.has(string)) {
      this.#indices.set(string, this.list.length)
      this.list.push(string)
    }
  }

  public index(string: string): number {
    return this.#indices.get(string)!
  }
}
