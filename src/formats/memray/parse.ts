import { concatUint8Arrays } from '../../helpers/bytes.ts'
import { HASH_SEED, HashInterner, mixHash } from '../../helpers/intern.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { countMetricOf } from '../../modalities/metric.ts'
import {
  LEAKED_MEMORY_METRIC,
  PEAK_MEMORY_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * Parses a memray capture file into a profile of the memory live at the
 * capture's peak and a profile of the memory never freed. The peak is the
 * moment the most memory was live. The two measures count different
 * allocations, so each is its own profile.
 *
 * Native frames are skipped, because resolving them means symbolizing
 * instruction pointers against the binaries the traced process ran.
 *
 * @see https://github.com/bloomberg/memray/tree/main/src/memray/_memray
 */
export const parseMemray = (
  input: Uint8Array,
  recordTally: RecordTally,
): CallStackProfile[] => {
  const parser = new MemrayParser(recordTally)
  parser.push(input)
  return parser.end()
}

/**
 * The async analogue of {@link parseMemray}, reading the capture a chunk at a
 * time. Memory is bounded by the live allocations and the distinct stacks,
 * however long the capture.
 */
export const parseMemrayAsync = async (
  stream: ReadableStream<Uint8Array>,
  recordTally: RecordTally,
): Promise<CallStackProfile[]> => {
  const parser = new MemrayParser(recordTally)
  const reader = stream.getReader()
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        break
      }
      parser.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  return parser.end()
}

/**
 * Reads a capture incrementally: each {@link push} reads every record the
 * bytes so far complete, and {@link end} checks the capture stopped at a
 * record boundary and builds its profiles.
 *
 * A record's length is known only by reading it, so a record the buffered
 * bytes cut short is read until they run out, then rewound and read again once
 * more bytes arrive. A record handler therefore reads everything it needs
 * before changing the capture's state.
 */
class MemrayParser {
  readonly #recordTally: RecordTally
  readonly #reader = new ByteReader()
  #capture: Capture | undefined
  /** How the records ended, after which the rest is ignored. */
  #recordsEnd: RecordsEnd | undefined

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public push(bytes: Uint8Array): void {
    if (this.#recordsEnd !== undefined) {
      return
    }

    const reader = this.#reader
    reader.append(bytes)
    while (true) {
      const start = reader.offset
      try {
        if (this.#capture === undefined) {
          this.#capture = new Capture(readHeader(reader), this.#recordTally)
          continue
        }
        this.#recordsEnd = this.#capture.readRecord(reader)
        if (this.#recordsEnd !== undefined) {
          return
        }
      } catch (error) {
        if (error instanceof InputExhaustedError) {
          reader.rewind(start)
          return
        }
        throw error
      }
    }
  }

  /**
   * @throws if the capture ended inside its header or a record. A capture
   *   ending between records or in zero fill without a trailer is read to
   *   where it ended, as one a killed process left behind, and recorded on the
   *   parser's {@link RecordTally}.
   */
  public end(): CallStackProfile[] {
    const capture = this.#capture
    if (
      capture === undefined ||
      (this.#recordsEnd === undefined && this.#reader.remaining > 0)
    ) {
      throw new FormatParseError(`truncated capture`)
    }
    if (this.#recordsEnd !== `trailer`) {
      this.#recordTally.endsBefore(`the trailer`)
    }
    return capture.toProfiles()
  }
}

/**
 * How a capture's records ended: at the trailer, or at the zero fill a capture
 * killed mid-write leaves.
 */
type RecordsEnd = `trailer` | `zero fill`

/** The magic every memray capture begins with: `memray` and a null byte. */
export const MEMRAY_MAGIC = Uint8Array.from([
  0x6d, 0x65, 0x6d, 0x72, 0x61, 0x79, 0x00,
])

/**
 * The capture versions memray writes, bumped whenever the header or record
 * encoding changes. Memray refuses any other version, so this parser rejects a
 * capture written by a version it doesn't know rather than misreading it.
 *
 * Memray 1.19 writes version 12, and 1.20 writes version 13, whose header ends
 * with the traced process's module search paths.
 */
const SUPPORTED_VERSIONS = [12, 13] as const

const SEARCH_PATHS_VERSION = 13

/**
 * Which records a capture holds: every allocation, or the per-stack totals
 * `--aggregate` writes instead.
 */
type FileFormat = `all-allocations` | `aggregated`

const FILE_FORMAT_ALL_ALLOCATIONS = 0
const FILE_FORMAT_AGGREGATED = 1

type MemrayHeader = {
  /** `PY_VERSION_HEX` of the traced interpreter, which sets the line table encoding. */
  pythonVersion: number

  /** Whether allocation records contain a native frame ID. */
  nativeTraces: boolean

  fileFormat: FileFormat

  /** The thread that started tracking. */
  mainThreadId: number

  /**
   * How many frames were already on the main thread's stack when tracking
   * started. They belong to whatever launched the traced program, so they are
   * dropped from the stacks reported for that thread.
   */
  skippedFramesOnMainThread: number
}

const readHeader = (reader: ByteReader): MemrayHeader => {
  for (const byte of MEMRAY_MAGIC) {
    if (reader.byte() !== byte) {
      throw new FormatParseError(`missing magic`)
    }
  }

  const version = reader.int32()
  if (!(SUPPORTED_VERSIONS as readonly number[]).includes(version)) {
    throw new FormatParseError(
      `unsupported version ${version}, expected ${SUPPORTED_VERSIONS.join(` or `)}, written by memray 1.19 and 1.20`,
    )
  }

  const pythonVersion = reader.int32()
  const nativeTraces = reader.byte() !== 0
  const fileFormat = readFileFormat(reader)

  // The tracker's statistics: allocation and frame counts, then the start and
  // end times. The records contain the allocations, and no output shows a time.
  reader.skip(32)

  reader.string() // Command line
  reader.skip(4) // PID
  const mainThreadId = reader.uint64()
  const skippedFramesOnMainThread = reader.uint64()
  reader.skip(1) // Python allocator
  reader.skip(1) // Whether Python allocators were traced
  reader.skip(1) // Whether object lifetimes were tracked

  if (version >= SEARCH_PATHS_VERSION) {
    skipSearchPaths(reader)
  }

  return {
    pythonVersion,
    nativeTraces,
    fileFormat,
    mainThreadId,
    skippedFramesOnMainThread,
  }
}

/**
 * Skips the traced process's module search paths: the install destination,
 * then the site-packages directories and the `sys.path` entries, each list
 * terminated by an empty string. Only memray's reporters read them.
 */
const skipSearchPaths = (reader: ByteReader): void => {
  reader.string() // Install destination
  for (let list = 0; list < 2; list++) {
    while (reader.string() !== ``) {
      // Advance to the empty string terminating the list.
    }
  }
}

const readFileFormat = (reader: ByteReader): FileFormat => {
  const fileFormat = reader.byte()
  switch (fileFormat) {
    case FILE_FORMAT_ALL_ALLOCATIONS:
      return `all-allocations`
    case FILE_FORMAT_AGGREGATED:
      return `aggregated`
    default:
      throw new FormatParseError(`unknown file format, got: ${fileFormat}`)
  }
}

/**
 * Record types in a capture written without `--aggregate`.
 *
 * The types above `CODE_OBJECT` pack flags into the low bits of their
 * discriminator, so they claim a range of values rather than one: a byte
 * belongs to the highest-valued of them whose bit it sets.
 */
const RECORD_TRAILER = 1
const RECORD_MEMORY = 2
const RECORD_NATIVE_TRACE_INDEX = 5
const RECORD_MEMORY_MAP_START = 6
const RECORD_SEGMENT_HEADER = 7
const RECORD_SEGMENT = 8
const RECORD_THREAD = 10
const RECORD_CONTEXT_SWITCH = 12
const RECORD_CODE_OBJECT = 14
const RECORD_FRAME_POP = 16
const RECORD_OBJECT = 32
const RECORD_FRAME_PUSH = 64
const RECORD_ALLOCATION = 128

/** Record types in a capture written with `--aggregate`. */
const AGGREGATED_MEMORY_SNAPSHOT = 1
const AGGREGATED_ALLOCATION = 2
const AGGREGATED_PYTHON_TRACE_INDEX = 3
const AGGREGATED_PYTHON_FRAME_INDEX = 4
const AGGREGATED_SURVIVING_OBJECT = 13
const AGGREGATED_TRAILER = 15

/**
 * The allocators an allocation record names, which determine how it changes
 * the set of live allocations.
 *
 * A simple allocator adds one allocation at an address and a simple
 * deallocator removes whatever is live at that address. A ranged allocator
 * (`mmap`) adds an address range, and a ranged deallocator (`munmap`) frees
 * whatever part of any live range its own range covers, so it can shrink a
 * range or split it in two.
 *
 * Memray numbers its allocators from `ALLOCATOR_PYMALLOC_FREE` to
 * `ALLOCATOR_MUNMAP`.
 */
const ALLOCATOR_PYMALLOC_FREE = 1
const ALLOCATOR_FREE = 5
const ALLOCATOR_MMAP = 14
const ALLOCATOR_MUNMAP = 15

const isSimpleDeallocator = (allocator: number): boolean =>
  allocator === ALLOCATOR_FREE || allocator === ALLOCATOR_PYMALLOC_FREE

/** A deallocation record contains neither a size nor a stack. */
const isDeallocator = (allocator: number): boolean =>
  isSimpleDeallocator(allocator) || allocator === ALLOCATOR_MUNMAP

/** A Python code object, which every frame of its function refers back to. */
type CodeObject = {
  functionName: string
  filename: string

  /** The line the function is defined on. */
  firstLineNumber: number

  /**
   * CPython's encoding of the line each of the function's instructions is on,
   * which turns a frame's instruction offset into the line it was executing.
   */
  lineTable: Uint8Array
}

/** A position within a function: an instruction of one of its code objects. */
type CaptureFrame = {
  codeObjectId: number
  instructionOffset: number
}

/** A stack, and the allocations attributed to it, while a capture is read. */
type StackUsage = {
  peakBytes: number
  peakCount: number
  leakedBytes: number
  leakedCount: number

  /** The peak the usage at the peak was last copied for. */
  copiedPeak: number
}

const emptyUsage = (copiedPeak: number): StackUsage => ({
  peakBytes: 0,
  peakCount: 0,
  leakedBytes: 0,
  leakedCount: 0,
  copiedPeak,
})

/**
 * The state a capture is read into: the code objects and frames its records
 * define, the tree of stacks its frame pushes build, and the allocations
 * attributed to each stack.
 */
class Capture {
  readonly #header: MemrayHeader

  readonly #codeObjects = new Map<number, CodeObject>()

  readonly #stackTree = new StackTree()

  readonly #usageByStack = new Map<number, StackUsage>()

  /**
   * The stacks a capture written with `--aggregate` attributes to the main
   * thread, whose outermost frames are the ones tracking started under. A
   * capture read record by record instead drops those frames as it goes, since
   * it builds the stacks itself.
   */
  readonly #mainThreadStacks = new Set<number>()

  readonly #stacksByThread = new Map<number, number[]>()
  #currentStack: number[]
  #onMainThread = true

  /**
   * The 15 most recently seen allocation addresses, most recent first. An
   * allocation or object record names one of these by index instead of
   * repeating the address.
   */
  readonly #recentAddresses = new Float64Array(15)

  /** How many of the recent addresses an earlier record has filled. */
  #cachedAddressCount = 0

  /** The allocations skipped for naming a cache slot no record filled. */
  #unfilledCacheSlotAllocations = 0

  /** The running values the delta-encoded fields are decoded against. */
  #lastDataPointer = 0
  #lastFirstLineNumber = 0

  readonly #heap = new HeapHistory(this.#usageByStack)

  readonly #recordTally: RecordTally

  public constructor(header: MemrayHeader, recordTally: RecordTally) {
    this.#header = header
    this.#recordTally = recordTally

    // Tracking starts on the main thread, which memray states in the header
    // rather than in a context switch record, so its stack exists before any
    // frame push arrives.
    this.#currentStack = []
    this.#stacksByThread.set(header.mainThreadId, this.#currentStack)
  }

  /**
   * Reads one record and applies its effect on the capture's state. Returns how
   * the records ended when the record is the trailer or zero fill, and
   * `undefined` otherwise.
   *
   * Reads everything the record holds before changing any state, so that a
   * record the input cuts short can be read again whole.
   */
  public readRecord(reader: ByteReader): RecordsEnd | undefined {
    const token = reader.byte()
    return this.#header.fileFormat === `aggregated`
      ? this.#readAggregatedRecord(reader, token)
      : this.#readAllocationsRecord(reader, token)
  }

  public toProfiles(): CallStackProfile[] {
    this.#recordTally.skipped(
      `allocation`,
      `naming an address no earlier record wrote`,
      this.#unfilledCacheSlotAllocations,
    )
    if (this.#header.fileFormat !== `aggregated`) {
      this.#heap.end()
    }

    const stackFrames = this.#stackTree.frames.map(frame =>
      this.#toStackFrame(frame),
    )
    const stacks = this.#resolveStacks(stackFrames)
    const frames = stackFrames.map(frame => frame ?? {})
    return [
      {
        type: `call-stack-profile`,
        frames,
        metrics: [PEAK_MEMORY_METRIC],
        countMetric: ALLOCATIONS,
        observations: observationsOf(stacks, `peak`),
      },
      {
        type: `call-stack-profile`,
        frames,
        metrics: [LEAKED_MEMORY_METRIC],
        countMetric: ALLOCATIONS,
        observations: observationsOf(stacks, `leaked`),
      },
    ]
  }

  /** Reads a record of a capture written without `--aggregate`. */
  #readAllocationsRecord(
    reader: ByteReader,
    token: number,
  ): RecordsEnd | undefined {
    // A record type that packs flags into its discriminator claims every byte
    // that sets its bit, so the byte's type is the highest-valued one whose
    // bit it sets. A zero byte is the padding a capture killed mid-write
    // leaves.
    if (token & RECORD_ALLOCATION) {
      this.#readAllocation(reader, token & 0x7f)
    } else if (token & RECORD_FRAME_PUSH) {
      const codeObjectId = reader.varint()
      const instructionOffset = reader.signedVarint()
      this.#pushFrame(codeObjectId, instructionOffset)
    } else if (token & RECORD_OBJECT) {
      this.#readObject(reader, token & 0x1f)
    } else if (token & RECORD_FRAME_POP) {
      this.#popFrames((token & 0x0f) + 1)
    } else if (token === RECORD_TRAILER || token === 0) {
      return token === RECORD_TRAILER ? `trailer` : `zero fill`
    } else if (token === RECORD_MEMORY) {
      reader.varint() // Resident bytes
      reader.varint() // Milliseconds since tracking started
    } else {
      this.#readSharedRecord(reader, token)
    }
    return undefined
  }

  /**
   * Reads a record of a capture written with `--aggregate`, whose records
   * state each stack's peak and leaked totals rather than the allocations
   * behind them.
   */
  #readAggregatedRecord(
    reader: ByteReader,
    recordType: number,
  ): RecordsEnd | undefined {
    switch (recordType) {
      case AGGREGATED_TRAILER:
        return `trailer`
      case 0:
        return `zero fill`
      case AGGREGATED_MEMORY_SNAPSHOT:
        // A timestamp and the resident and heap sizes at it.
        reader.skip(24)
        break
      case AGGREGATED_ALLOCATION:
        this.#readAggregatedAllocation(reader)
        break
      case AGGREGATED_PYTHON_TRACE_INDEX: {
        const frame = reader.varint()
        const parent = reader.varint()
        this.#stackTree.addStack(parent, frame)
        break
      }
      case AGGREGATED_PYTHON_FRAME_INDEX: {
        reader.varint() // The frame's own index, which is its position here
        const codeObjectId = reader.varint()
        const instructionOffset = reader.signedVarint()
        reader.skip(1) // Whether the frame is an entry frame
        this.#stackTree.addFrame({ codeObjectId, instructionOffset })
        break
      }
      case AGGREGATED_SURVIVING_OBJECT:
        // An object still alive when tracking ended, written only under
        // `--track-object-lifetimes`.
        reader.varint() // Its address
        if (this.#header.nativeTraces) {
          reader.varint() // The native frame it was created in
        }
        break
      default:
        this.#readSharedRecord(reader, recordType)
    }
    return undefined
  }

  /** Reads a record encoded the same way in both capture file formats. */
  #readSharedRecord(reader: ByteReader, recordType: number): void {
    switch (recordType) {
      case RECORD_CODE_OBJECT: {
        const id = reader.varint()
        const functionName = reader.string()
        const filename = reader.string()
        const firstLineNumberDelta = reader.signedVarint()
        // A copy, since the buffer the view is of is released as reading
        // moves on.
        const lineTable = new Uint8Array(reader.bytes(reader.varint()))

        this.#lastFirstLineNumber += firstLineNumberDelta
        this.#codeObjects.set(id, {
          functionName,
          filename,
          firstLineNumber: this.#lastFirstLineNumber,
          lineTable,
        })
        break
      }
      case RECORD_NATIVE_TRACE_INDEX:
        // A native frame's instruction pointer and ID, both deltas against the
        // last one, and both unresolvable without the traced binaries.
        reader.signedVarint()
        reader.signedVarint()
        break
      case RECORD_MEMORY_MAP_START:
        break
      case RECORD_SEGMENT_HEADER: {
        reader.string() // The mapped file's name
        const segmentCount = reader.varint()
        reader.skip(8) // The address the file is mapped at
        for (let index = 0; index < segmentCount; index++) {
          if (reader.byte() !== RECORD_SEGMENT) {
            throw new FormatParseError(`expected a segment record`)
          }
          reader.skip(8) // Virtual address
          reader.varint() // Size in memory
        }
        break
      }
      case RECORD_THREAD:
        reader.string()
        break
      case RECORD_CONTEXT_SWITCH:
        this.#switchToThread(reader.uint64())
        break
      default:
        throw new FormatParseError(`unknown record type, got: ${recordType}`)
    }
  }

  #readAllocation(reader: ByteReader, flags: number): void {
    const cacheIndex = (flags >> 3) & 0x0f
    const address = this.#readAddress(reader, cacheIndex)

    let allocator = flags & 0x07
    if (allocator === 0) {
      allocator = reader.byte()
      // The allocator decides whether a size follows, so the rest of the
      // capture is unreadable past one the parser doesn't know.
      if (allocator < ALLOCATOR_PYMALLOC_FREE || allocator > ALLOCATOR_MUNMAP) {
        throw new FormatParseError(`unknown allocator, got: ${allocator}`)
      }
    }

    const simpleDeallocation = isSimpleDeallocator(allocator)
    if (this.#header.nativeTraces && !simpleDeallocation) {
      reader.signedVarint() // The native frame the allocation came from
    }
    const size = simpleDeallocation ? 0 : reader.varint()

    // Only a record naming its address in full changes the cache and the
    // delta base, so the records after one naming an unfilled slot still
    // decode.
    if (address === undefined) {
      this.#unfilledCacheSlotAllocations++
      return
    }
    this.#cacheAddress(cacheIndex, address)
    this.#heap.apply(
      allocator,
      address,
      size,
      isDeallocator(allocator) ? 0 : this.#currentCallStack(),
    )
  }

  /**
   * Reads an object-lifetime record, written only under
   * `--track-object-lifetimes`. Its address shares the allocation records'
   * cache, so it is read for the cache's sake even though the profile ignores
   * tracked objects.
   */
  #readObject(reader: ByteReader, flags: number): void {
    const cacheIndex = (flags >> 1) & 0x0f
    const address = this.#readAddress(reader, cacheIndex)
    if (this.#header.nativeTraces && (flags & 1) !== 0) {
      reader.signedVarint() // The native frame the object was created in
    }
    if (address !== undefined) {
      this.#cacheAddress(cacheIndex, address)
    }
  }

  /**
   * Resolves an address named by {@link cacheIndex}, reading the address
   * itself when the index marks it as uncached.
   *
   * Addresses are recorded shifted down by three bits, which every allocator's
   * alignment leaves zero.
   *
   * @returns `undefined` if the index names a cache slot no earlier record
   *   filled, which a capture truncated or corrupted before this record leaves
   *   behind.
   */
  #readAddress(reader: ByteReader, cacheIndex: number): number | undefined {
    if (cacheIndex === UNCACHED_ADDRESS) {
      return (this.#lastDataPointer + reader.signedVarint()) * 8
    }

    return cacheIndex < this.#cachedAddressCount
      ? this.#recentAddresses[cacheIndex]
      : undefined
  }

  /** Caches an address a record named as uncached, once the record is read. */
  #cacheAddress(cacheIndex: number, address: number): void {
    if (cacheIndex !== UNCACHED_ADDRESS) {
      return
    }

    this.#lastDataPointer = address / 8
    this.#recentAddresses.copyWithin(1, 0, 14)
    this.#recentAddresses[0] = address
    this.#cachedAddressCount = Math.min(this.#cachedAddressCount + 1, 15)
  }

  #readAggregatedAllocation(reader: ByteReader): void {
    const threadId = reader.uint64()
    reader.skip(8) // The allocator, and the padding aligning what follows
    reader.skip(8) // Native frame ID
    const stack = reader.uint64()
    reader.skip(8) // Native segment generation
    const peakCount = reader.uint64()
    const leakedCount = reader.uint64()
    const peakBytes = reader.uint64()
    const leakedBytes = reader.uint64()

    if (threadId === this.#header.mainThreadId) {
      this.#mainThreadStacks.add(stack)
    }

    let usage = this.#usageByStack.get(stack)
    if (!usage) {
      usage = emptyUsage(0)
      this.#usageByStack.set(stack, usage)
    }
    usage.peakCount += peakCount
    usage.leakedCount += leakedCount
    usage.peakBytes += peakBytes
    usage.leakedBytes += leakedBytes
  }

  #pushFrame(codeObjectId: number, instructionOffset: number): void {
    // The frames the main thread was already in when tracking started belong
    // to whatever launched the traced program. Leaving the stack where it is
    // drops them and roots the thread's stacks at its first traced frame, and
    // a pop past them restores that root.
    if (
      this.#onMainThread &&
      this.#currentStack.length < this.#header.skippedFramesOnMainThread
    ) {
      this.#currentStack.push(this.#currentCallStack())
      return
    }

    this.#currentStack.push(
      this.#stackTree.extend(
        this.#currentCallStack(),
        codeObjectId,
        instructionOffset,
      ),
    )
  }

  /**
   * Leaves the thread's stack where it is once it has no frames left to pop,
   * recording the pops past its bottom.
   */
  #popFrames(count: number): void {
    const popped = Math.min(this.#currentStack.length, count)
    if (popped < count) {
      this.#recordTally.skipped(
        `frame pop`,
        `past the bottom of the thread's stack`,
        count - popped,
      )
    }
    this.#currentStack.length -= popped
  }

  #currentCallStack(): number {
    return this.#currentStack.length === 0 ? 0 : this.#currentStack.at(-1)!
  }

  #switchToThread(threadId: number): void {
    let stack = this.#stacksByThread.get(threadId)
    if (!stack) {
      stack = []
      this.#stacksByThread.set(threadId, stack)
    }
    this.#currentStack = stack
    this.#onMainThread = threadId === this.#header.mainThreadId
  }

  /**
   * The stacks an allocation is on, skipping every one whose frames can't be
   * resolved: a stack or frame no record defines, a cycle of stacks, or a frame
   * whose code object no record defines, which has no name or location.
   */
  #resolveStacks(
    frames: readonly (StackFrame | undefined)[],
  ): AllocatingStack[] {
    const stacks: AllocatingStack[] = []
    const skippedByReason = new Map<string, number>()
    for (const [id, usage] of this.#usageByStack) {
      if (usage.peakCount === 0 && usage.leakedCount === 0) {
        continue
      }
      const resolved = this.#resolveStack(id, frames)
      if (resolved.type === `frames`) {
        stacks.push({ id, usage, frameIndices: resolved.frames })
      } else {
        const { reason } = resolved
        skippedByReason.set(reason, (skippedByReason.get(reason) ?? 0) + 1)
      }
    }
    for (const [reason, count] of skippedByReason) {
      this.#recordTally.skipped(`stack`, reason, count)
    }
    return stacks
  }

  #toStackFrame({
    codeObjectId,
    instructionOffset,
  }: CaptureFrame): StackFrame | undefined {
    const codeObject = this.#codeObjects.get(codeObjectId)
    if (!codeObject) {
      return undefined
    }

    const line = lineNumberOf(codeObject, instructionOffset, this.#header)
    return {
      name: codeObject.functionName,
      definition: {
        type: `file`,
        urlOrPath: codeObject.filename,
        position: { line: codeObject.firstLineNumber },
      },
      ...(line === undefined ? {} : { executing: { line } }),
    }
  }

  /**
   * Resolves {@link stack} without the frames the main thread was already in
   * when tracking started.
   */
  #resolveStack(
    stack: number,
    stackFrames: readonly (StackFrame | undefined)[],
  ): ResolvedStack {
    const resolved = this.#stackTree.resolve(stack)
    if (resolved.type === `unresolvable`) {
      return resolved
    }
    const frames = this.#mainThreadStacks.has(stack)
      ? resolved.frames.slice(
          0,
          Math.max(
            resolved.frames.length - this.#header.skippedFramesOnMainThread,
            0,
          ),
        )
      : resolved.frames
    return frames.some(frame => stackFrames[frame] === undefined)
      ? { type: `unresolvable`, reason: `referencing a missing code object` }
      : { type: `frames`, frames }
  }
}

/** A stack an allocation is on, with its frames leaf first. */
type AllocatingStack = {
  id: number
  usage: StackUsage
  frameIndices: number[]
}

/**
 * The observations of one measure's profile: each stack's bytes, over the
 * allocations that measure counts for it.
 */
function* observationsOf(
  stacks: readonly AllocatingStack[],
  measure: `peak` | `leaked`,
): Iterable<Observation> {
  const bytesKey = measure === `peak` ? `peakBytes` : `leakedBytes`
  const countKey = measure === `peak` ? `peakCount` : `leakedCount`

  for (const { id, usage, frameIndices } of stacks) {
    const bytes = usage[bytesKey]
    const count = usage[countKey]

    // A stack the other measure counts alone. A stack this one counts holds
    // no bytes when every allocation it made was of no size, and the profile
    // still counts those allocations.
    if (bytes === 0 && count === 0) {
      continue
    }

    // The aggregator scales an observation's values by its count, so the
    // bytes go on an observation of one and the stack's remaining
    // allocations follow as an observation of no bytes. Dividing them across
    // the count instead would multiply back to a total off by an ulp, which a
    // diff reports as a change.
    yield { id, values: [bytes], frameIndices, count: 1 }

    if (count > 1) {
      yield {
        id,
        values: [0],
        frameIndices,
        count: count - 1,
      }
    }
  }
}

/** A stack's frames, leaf first, or why they can't be resolved. */
type ResolvedStack =
  | { type: `frames`; frames: number[] }
  | { type: `unresolvable`; reason: string }

/** The cache index marking a record's address as following it in full. */
const UNCACHED_ADDRESS = 0x0f

/**
 * The frames a capture defines and the tree of stacks its frame pushes build.
 *
 * A stack is a node holding a frame and its parent stack, so a caller chain is
 * shared by every stack extending it. Node `0` is the empty stack, which the
 * capture reserves and no frame occupies.
 */
class StackTree {
  /**
   * The distinct frames, in the order the capture defines them. A capture
   * written with `--aggregate` numbers them itself and its allocations
   * reference those numbers, so this order is the capture's, not this
   * parser's.
   */
  readonly #frames: CaptureFrame[] = []
  readonly #frameIndices = new HashInterner<CaptureFrame, CaptureFrame>(
    frame =>
      mixHash(mixHash(HASH_SEED, frame.codeObjectId), frame.instructionOffset),
    (item, frame) =>
      item.codeObjectId === frame.codeObjectId &&
      item.instructionOffset === frame.instructionOffset,
  )

  readonly #stackFrame: number[] = [0]
  readonly #stackParent: number[] = [0]
  readonly #stackIndices = new HashInterner<
    { parent: number; frame: number },
    { parent: number; frame: number }
  >(
    key => mixHash(mixHash(HASH_SEED, key.parent), key.frame),
    (item, key) => item.parent === key.parent && item.frame === key.frame,
  )

  /**
   * Why each stack a walk visited can't be resolved, or `null` if it can.
   */
  readonly #unresolvableReasons: (string | null)[] = []

  public get frames(): readonly CaptureFrame[] {
    return this.#frames
  }

  /** Adds a frame a capture written with `--aggregate` numbers itself. */
  public addFrame(frame: CaptureFrame): void {
    this.#frames.push(frame)
  }

  /** Adds a stack a capture written with `--aggregate` numbers itself. */
  public addStack(parent: number, frame: number): void {
    this.#stackFrame.push(frame)
    this.#stackParent.push(parent)
  }

  public resolve(stack: number): ResolvedStack {
    const reason = this.#unresolvableReason(stack)
    return reason === undefined
      ? { type: `frames`, frames: this.#framesOf(stack) }
      : { type: `unresolvable`, reason }
  }

  /**
   * Why {@link stack}'s frames can't be resolved, or `undefined` if they can:
   * the stack or one of its ancestors is undefined, in an undefined frame, or
   * in a cycle. Memoized, since a stack's parent chain is shared by every stack
   * below it.
   */
  #unresolvableReason(stack: number): string | undefined {
    const chain = new Set<number>()
    let reason: string | null = null
    for (let current = stack; current !== 0;) {
      const known = this.#unresolvableReasons[current]
      if (known !== undefined) {
        reason = known
        break
      }
      if (chain.has(current)) {
        reason = `under a cycle of stacks`
        break
      }
      if (!(current < this.#stackFrame.length)) {
        reason = `that no record defines`
        break
      }
      if (!(this.#stackFrame[current]! < this.#frames.length)) {
        reason = `in a frame no record defines`
        break
      }
      chain.add(current)
      current = this.#stackParent[current]!
    }
    for (const visited of chain) {
      this.#unresolvableReasons[visited] = reason
    }
    return reason ?? undefined
  }

  /** The stack extending {@link parent} with the given frame. */
  public extend(
    parent: number,
    codeObjectId: number,
    instructionOffset: number,
  ): number {
    const frame = { codeObjectId, instructionOffset }
    const frameIndex = this.#frameIndices.intern(frame, () => {
      this.#frames.push(frame)
      return frame
    })

    const key = { parent, frame: frameIndex }
    return (
      this.#stackIndices.intern(key, () => {
        this.addStack(parent, frameIndex)
        return key
      }) + 1
    )
  }

  /** The frames of a stack that has no reason to be unresolvable. */
  #framesOf(stack: number): number[] {
    const frames: number[] = []
    for (
      let current = stack;
      current !== 0;
      current = this.#stackParent[current]!
    ) {
      frames.push(this.#stackFrame[current]!)
    }
    return frames
  }
}

/**
 * The memory each stack has live as a capture's allocation records are applied
 * in order, and what each had live at the peak.
 *
 * Which record left memory at its highest is known only once every record is
 * applied, and copying every stack's usage at each new peak would cost a pass
 * per record. A stack's usage at the last peak is its live usage until its
 * next change instead, so the change copies it first.
 *
 * @see https://github.com/bloomberg/memray/blob/main/src/memray/_memray/snapshot.cpp
 */
class HeapHistory {
  readonly #usageByStack: Map<number, StackUsage>
  readonly #allocations = new LiveAllocations()

  /** The live mappings' disjoint address ranges, by start address. */
  readonly #ranges: LiveRange[] = []

  #bytes = 0
  #peakBytes = 0

  /** How many times memory has reached a new peak. */
  #peaks = 0

  public constructor(usageByStack: Map<number, StackUsage>) {
    this.#usageByStack = usageByStack
  }

  /**
   * Applies an allocation or deallocation to the live memory.
   *
   * Ties for the peak resolve to the last record reaching it, as memray's own
   * reporters do.
   */
  public apply(
    allocator: number,
    address: number,
    size: number,
    stack: number,
  ): void {
    switch (allocator) {
      case ALLOCATOR_FREE:
      case ALLOCATOR_PYMALLOC_FREE:
        this.#free(address)
        break
      case ALLOCATOR_MMAP:
        // A mapping over live ones frees the span it covers before taking it.
        this.#ranges.splice(this.#unmap(address, address + size), 0, {
          start: address,
          end: address + size,
          stack,
        })
        this.#change(stack, size, 1)
        break
      case ALLOCATOR_MUNMAP:
        this.#unmap(address, address + size)
        break
      default:
        // An allocation over a live one replaces it, freeing it.
        this.#free(address)
        this.#allocations.add(address, size, stack)
        this.#change(stack, size, 1)
    }

    if (this.#bytes >= this.#peakBytes) {
      this.#peakBytes = this.#bytes
      this.#peaks++
    }
  }

  /** Copies every stack unchanged since the peak, once all records are applied. */
  public end(): void {
    for (const usage of this.#usageByStack.values()) {
      this.#copyPeak(usage)
    }
  }

  #free(address: number): void {
    const slot = this.#allocations.find(address)
    if (slot !== -1) {
      this.#change(
        this.#allocations.stackAt(slot),
        -this.#allocations.sizeAt(slot),
        -1,
      )
      this.#allocations.remove(slot)
    }
  }

  /**
   * Frees the part of every live mapping in `[start, end)`, leaving the parts
   * outside it as mappings of their own, and returns the position in the
   * ranges a mapping of that span takes.
   */
  #unmap(start: number, end: number): number {
    const ranges = this.#ranges
    let position = firstEndingAfter(ranges, start)
    if (start >= end) {
      return position
    }
    while (position < ranges.length && ranges[position]!.start < end) {
      const range = ranges[position]!
      const { stack } = range
      const kept: LiveRange[] = []
      if (range.start < start) {
        kept.push({ start: range.start, end: start, stack })
      }
      if (range.end > end) {
        kept.push({ start: end, end: range.end, stack })
      }
      ranges.splice(position, 1, ...kept)
      this.#change(
        stack,
        Math.max(range.start, start) - Math.min(range.end, end),
        kept.length - 1,
      )
      if (range.start < start) {
        position++
      }
      if (range.end > end) {
        break
      }
    }
    return position
  }

  #change(stack: number, bytes: number, count: number): void {
    let usage = this.#usageByStack.get(stack)
    if (usage) {
      this.#copyPeak(usage)
    } else {
      usage = emptyUsage(this.#peaks)
      this.#usageByStack.set(stack, usage)
    }
    usage.leakedBytes += bytes
    usage.leakedCount += count
    this.#bytes += bytes
  }

  #copyPeak(usage: StackUsage): void {
    if (usage.copiedPeak !== this.#peaks) {
      usage.copiedPeak = this.#peaks
      usage.peakBytes = usage.leakedBytes
      usage.peakCount = usage.leakedCount
    }
  }
}

/** A live mapping's address range, which a partial `munmap` shrinks or splits. */
type LiveRange = { start: number; end: number; stack: number }

/** The position of the first range ending after {@link address}. */
const firstEndingAfter = (ranges: LiveRange[], address: number): number => {
  let low = 0
  let high = ranges.length
  while (low < high) {
    const middle = (low + high) >>> 1
    if (ranges[middle]!.end <= address) {
      low = middle + 1
    } else {
      high = middle
    }
  }
  return low
}

/**
 * The live allocations' sizes and stacks, by address.
 *
 * An open-addressed table over typed arrays rather than a `Map`, because the
 * parser does a lookup per allocation record over addresses scattered across
 * the traced process's whole address space. A `Map` keyed by those addresses
 * handles that an order of magnitude slower.
 *
 * A slot is valid until the next add or remove.
 */
class LiveAllocations {
  /** One less than the capacity, which is a power of two, to wrap a probe. */
  #mask = INITIAL_TABLE_CAPACITY - 1

  /** Each slot's address, or `0` when the slot is free. */
  #addresses = new Float64Array(INITIAL_TABLE_CAPACITY)

  #sizes = new Float64Array(INITIAL_TABLE_CAPACITY)
  #stacks = new Int32Array(INITIAL_TABLE_CAPACITY)
  #count = 0

  /** The slot of the allocation at {@link address}, or -1 for none. */
  public find(address: number): number {
    const slot = this.#slotOf(address)
    return this.#addresses[slot] === 0 ? -1 : slot
  }

  public sizeAt(slot: number): number {
    return this.#sizes[slot]!
  }

  public stackAt(slot: number): number {
    return this.#stacks[slot]!
  }

  /** Adds an allocation at {@link address}, where none must be live. */
  public add(address: number, size: number, stack: number): void {
    const slot = this.#slotOf(address)
    this.#addresses[slot] = address
    this.#sizes[slot] = size
    this.#stacks[slot] = stack

    // Probes stay short only while the table is under half full.
    if (++this.#count * 2 > this.#mask) {
      this.#grow()
    }
  }

  /**
   * Empties {@link slot}, pulling later entries of its probe chain back over
   * the hole so every remaining entry stays reachable from its own slot.
   */
  public remove(slot: number): void {
    this.#addresses[slot] = 0
    this.#count--

    let hole = slot
    let candidate = slot
    while (true) {
      candidate = (candidate + 1) & this.#mask
      const address = this.#addresses[candidate]!
      if (address === 0) {
        return
      }

      const home = hashAddress(address, this.#mask)
      if (
        ((candidate - home) & this.#mask) >=
        ((candidate - hole) & this.#mask)
      ) {
        this.#addresses[hole] = address
        this.#sizes[hole] = this.#sizes[candidate]!
        this.#stacks[hole] = this.#stacks[candidate]!
        this.#addresses[candidate] = 0
        hole = candidate
      }
    }
  }

  /**
   * The slot {@link address} occupies, or the free slot it would take. No
   * allocation is ever at address `0`, so a zero address marks a free slot.
   */
  #slotOf(address: number): number {
    let slot = hashAddress(address, this.#mask)
    while (true) {
      const occupant = this.#addresses[slot]!
      if (occupant === 0 || occupant === address) {
        return slot
      }
      slot = (slot + 1) & this.#mask
    }
  }

  #grow(): void {
    const addresses = this.#addresses
    const sizes = this.#sizes
    const stacks = this.#stacks

    const capacity = addresses.length * 2
    this.#mask = capacity - 1
    this.#addresses = new Float64Array(capacity)
    this.#sizes = new Float64Array(capacity)
    this.#stacks = new Int32Array(capacity)
    this.#count = 0

    for (let slot = 0; slot < addresses.length; slot++) {
      if (addresses[slot] !== 0) {
        this.add(addresses[slot]!, sizes[slot]!, stacks[slot]!)
      }
    }
  }
}

const INITIAL_TABLE_CAPACITY = 1 << 12

/**
 * Hashes an address's low 32 bits into a slot of at most {@link mask}. The bits
 * above them are the same across a process's allocations, and the three below
 * are zero for an aligned one.
 */
const hashAddress = (address: number, mask: number): number =>
  // The product's high bits depend on more of the address than its low bits.
  Math.imul(address >>> 0, 0x9e_37_79_b1) >>> Math.clz32(mask)

/**
 * Memray hooks the allocator, so a stack's count is the number of allocations
 * recorded for it rather than a number of samples.
 */
const ALLOCATIONS = countMetricOf(`allocation`, { improvement: `decrease` })

/**
 * Returns the 1-based line {@link instructionOffset} is on, from the code
 * object's line table, or `undefined` for a code object without a line table
 * or an offset before the code: nothing then records where the frame was, and
 * inferring the definition line would report a line nothing measured.
 *
 * The table's encoding changed twice, so the traced interpreter's version
 * selects it: 3.11 and later store a variable-length entry per instruction
 * range, 3.10 stores a signed line delta per instruction range, and earlier
 * versions store the same pairs against byte offsets rather than instructions.
 *
 * @see https://github.com/python/cpython/blob/main/InternalDocs/code_objects.md
 */
const lineNumberOf = (
  codeObject: CodeObject,
  instructionOffset: number,
  header: MemrayHeader,
): number | undefined => {
  const { lineTable, firstLineNumber } = codeObject
  if (lineTable.length === 0 || instructionOffset < 0) {
    return undefined
  }

  if (header.pythonVersion >= 0x03_0b_00_00) {
    return lineNumberFromLocationTable(
      lineTable,
      instructionOffset,
      firstLineNumber,
    )
  }
  return header.pythonVersion >= 0x03_0a_00_00
    ? lineNumberFromLineRanges(
        lineTable,
        instructionOffset * 2,
        firstLineNumber,
      )
    : lineNumberFromLineDeltas(lineTable, instructionOffset, firstLineNumber)
}

/**
 * Reads a 3.11-and-later location table, whose entries each cover a run of
 * instructions and contain a line delta in one of several encodings. An
 * offset past the table's last entry has no line, as memray's own reader
 * reports it.
 */
const lineNumberFromLocationTable = (
  lineTable: Uint8Array,
  instructionOffset: number,
  firstLineNumber: number,
): number | undefined => {
  const target = Math.floor(instructionOffset / 2)
  let line = firstLineNumber
  let address = 0
  let offset = 0

  const varint = (): number => {
    let byte = lineTable[offset++] ?? 0
    let value = byte & 0x3f
    let shift = 0
    while (byte & 0x40) {
      byte = lineTable[offset++] ?? 0
      shift += 6
      value |= (byte & 0x3f) << shift
    }
    return value
  }
  const signedVarint = (): number => {
    const value = varint()
    return value & 1 ? -(value >> 1) : value >> 1
  }

  while (offset < lineTable.length && lineTable[offset] !== 0) {
    const firstByte = lineTable[offset++]!
    const code = (firstByte >> 3) & 0x0f
    const endAddress = address + (firstByte & 0x07) + 1

    switch (code) {
      case LOCATION_NONE:
        break
      case LOCATION_LONG:
        line += signedVarint()
        varint() // Lines to the end of the expression
        varint() // Start column
        varint() // End column
        break
      case LOCATION_NO_COLUMNS:
        line += signedVarint()
        break
      case LOCATION_ONE_LINE_0:
      case LOCATION_ONE_LINE_1:
      case LOCATION_ONE_LINE_2:
        line += code - LOCATION_ONE_LINE_0
        offset += 2 // Start and end columns
        break
      default:
        offset += 1 // The rest of the packed columns
    }

    if (address <= target && target < endAddress) {
      return line
    }
    address = endAddress
  }

  return undefined
}

const LOCATION_ONE_LINE_0 = 10
const LOCATION_ONE_LINE_1 = 11
const LOCATION_ONE_LINE_2 = 12
const LOCATION_NO_COLUMNS = 13
const LOCATION_LONG = 14
const LOCATION_NONE = 15

/** The line delta a line table of pairs encodes for an unlined range. */
const NO_LINE_NUMBER = -0x80

/**
 * Reads a 3.10 line table, a series of pairs each stating a range's length and
 * the line delta that applies to that range.
 *
 * @see https://github.com/python/cpython/blob/3.10/Objects/codeobject.c
 */
const lineNumberFromLineRanges = (
  lineTable: Uint8Array,
  byteOffset: number,
  firstLineNumber: number,
): number | undefined => {
  let line = firstLineNumber
  let end = 0
  for (let index = 0; index + 1 < lineTable.length; index += 2) {
    end += lineTable[index]!
    const delta = (lineTable[index + 1]! << 24) >> 24
    if (delta !== NO_LINE_NUMBER) {
      line += delta
    }
    if (byteOffset < end) {
      return delta === NO_LINE_NUMBER ? undefined : line
    }
  }
  return undefined
}

/**
 * Reads a line table from before 3.10, a series of pairs advancing the offset
 * and then the line, up to the pair that starts past {@link byteOffset}.
 */
const lineNumberFromLineDeltas = (
  lineTable: Uint8Array,
  byteOffset: number,
  firstLineNumber: number,
): number => {
  let line = firstLineNumber
  let offset = 0
  for (let index = 0; index + 1 < lineTable.length; index += 2) {
    offset += lineTable[index]!
    const delta = (lineTable[index + 1]! << 24) >> 24
    if (offset > byteOffset) {
      break
    }
    if (delta !== NO_LINE_NUMBER) {
      line += delta
    }
  }
  return line
}

/**
 * A cursor over a capture's bytes, which arrive in chunks.
 *
 * A read past the buffered bytes throws {@link InputExhaustedError}, for the caller
 * to {@link rewind} and retry once more bytes are appended.
 */
class ByteReader {
  #bytes: Uint8Array = new Uint8Array(0)
  #view = new DataView(this.#bytes.buffer)
  readonly #decoder = new TextDecoder()
  #offset = 0

  public get offset(): number {
    return this.#offset
  }

  /** The buffered bytes not yet read. */
  public get remaining(): number {
    return this.#bytes.length - this.#offset
  }

  /**
   * Appends {@link bytes} after the unread ones, dropping the read ones. The
   * offset is then relative to the unread bytes, so rewind only to an offset
   * taken since the last append.
   */
  public append(bytes: Uint8Array): void {
    const unread = this.#bytes.subarray(this.#offset)
    this.#bytes =
      unread.length === 0 ? bytes : concatUint8Arrays([unread, bytes])
    this.#view = new DataView(
      this.#bytes.buffer,
      this.#bytes.byteOffset,
      this.#bytes.byteLength,
    )
    this.#offset = 0
  }

  public rewind(offset: number): void {
    this.#offset = offset
  }

  public byte(): number {
    this.#require(1)
    return this.#bytes[this.#offset++]!
  }

  public int32(): number {
    this.#require(4)
    const value = this.#view.getInt32(this.#offset, true)
    this.#offset += 4
    return value
  }

  /**
   * Reads an unsigned 64-bit integer as two halves, staying exact for every
   * value a capture holds and avoiding a `BigInt` per read.
   */
  public uint64(): number {
    this.#require(8)
    const low = this.#view.getUint32(this.#offset, true)
    const high = this.#view.getUint32(this.#offset + 4, true)
    this.#offset += 8
    return high * 0x1_00_00_00_00 + low
  }

  public varint(): number {
    let value = 0
    let scale = 1
    while (true) {
      const byte = this.byte()
      value += (byte & 0x7f) * scale
      if ((byte & 0x80) === 0) {
        return value
      }
      scale *= 128
    }
  }

  /** Reads a zigzag-encoded varint, which folds a sign into the low bit. */
  public signedVarint(): number {
    const value = this.varint()
    const half = Math.floor(value / 2)
    return value % 2 === 0 ? half : -(half + 1)
  }

  /** Reads a null-terminated string. */
  public string(): string {
    const start = this.#offset
    while (this.byte() !== 0) {
      // Advance to the terminator.
    }
    return this.#decoder.decode(this.#bytes.subarray(start, this.#offset - 1))
  }

  /** Reads {@link count} bytes as a view, valid until the next append. */
  public bytes(count: number): Uint8Array {
    const start = this.#offset
    this.skip(count)
    return this.#bytes.subarray(start, this.#offset)
  }

  public skip(count: number): void {
    this.#require(count)
    this.#offset += count
  }

  #require(count: number): void {
    if (this.#offset + count > this.#bytes.length) {
      throw new InputExhaustedError()
    }
  }
}

/** Thrown by a read past the bytes buffered so far. */
class InputExhaustedError extends Error {
  public constructor() {
    super(`input exhausted`)
    this.name = `InputExhaustedError`
  }
}
