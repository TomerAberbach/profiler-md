import { ByteCursor, ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import type { UnresolvedSourceReference } from '../../location.ts'
import { moduleFileName } from '../../modalities/stack-frame.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { RecordTally } from '../spec.ts'
import { AddressRanges } from './address-ranges.ts'
import type { NettraceEvent } from './stream.ts'

/** A file or a named region mapped into a process. */
type Mapping = {
  source: UnresolvedSourceReference | undefined
  start: number
  fileOffset: number
}

/** The code at an address range, whose names stay in the trace until used. */
type Code = {
  /** Where the fields naming the code begin and end in the trace. */
  names: number
  namesEnd: number

  frameIndex: number | undefined
} & (
  | {
      type: `method`

      /** The ID of the module that contains the method. */
      module: number

      /** Whether the method is a helper the runtime generated. */
      isHelper: boolean
    }
  | {
      type: `symbol`

      /** The mapping that contains the symbol. */
      mapping: Mapping
    }
)

type MethodCode = Extract<Code, { type: `method` }>
type SymbolCode = Extract<Code, { type: `symbol` }>

/**
 * The code of every process in a trace, and the frames of the addresses looked
 * up in it.
 *
 * A trace can record what code was at an address after the call stacks that
 * contain the address, so look addresses up only once the trace ends.
 */
export class TraceCode {
  public readonly frames: StackFrame[] = []

  readonly #cursor: ByteCursor
  readonly #recordTally: RecordTally

  #unmanagedFrame: number | undefined

  readonly #processes = new Map<number, ProcessCode>()
  readonly #mappings = new Map<number, Mapping & { process: ProcessCode }>()

  public constructor(bytes: Uint8Array, recordTally: RecordTally) {
    this.#cursor = new ByteCursor(bytes)
    this.#recordTally = recordTally
  }

  /** Adds what an event records, whose fields {@link cursor} is at. */
  public add(
    type: `method` | `module` | `mapping` | `symbol`,
    cursor: ByteCursor,
    event: NettraceEvent,
  ): void {
    switch (type) {
      case `method`:
        this.#addMethod(cursor, event)
        break
      case `module`:
        this.#addModule(cursor, event)
        break
      case `mapping`:
        this.#addMapping(cursor, event)
        break
      case `symbol`:
        this.#addSymbol(cursor, event)
        break
    }
  }

  /**
   * The index in {@link frames} of the frame that stands for code outside the
   * managed call stack, named as the Speedscope files `dotnet-trace` writes
   * name it.
   */
  public get unmanagedFrame(): number {
    this.#unmanagedFrame ??=
      this.frames.push({ name: `UNMANAGED_CODE_TIME` }) - 1
    return this.#unmanagedFrame
  }

  public process(id: number): ProcessCode {
    let process = this.#processes.get(id)
    if (!process) {
      process = new ProcessCode(this)
      this.#processes.set(id, process)
    }
    return process
  }

  #addMethod(cursor: ByteCursor, event: NettraceEvent): void {
    cursor.skip(8) // Method ID
    const module = cursor.int64()
    const start = cursor.int64()
    const size = cursor.uint32()
    cursor.skip(4) // Metadata token
    const flags = cursor.uint32()
    this.process(event.thread.process).code.add(
      start,
      start + size,
      event.time,
      {
        type: `method`,
        names: cursor.offset,
        namesEnd: event.payloadEnd,
        module,
        isHelper: (flags & METHOD_IS_HELPER) !== 0,
        frameIndex: undefined,
      },
    )
  }

  #addModule(cursor: ByteCursor, event: NettraceEvent): void {
    const id = cursor.int64()
    cursor.skip(8 + 4 + 4) // Assembly ID, flags, and reserved
    const ilPath = cursor.nullTerminatedUtf16()
    this.process(event.thread.process).modules.set(
      id,
      ilPath || cursor.nullTerminatedUtf16(),
    )
  }

  #addMapping(cursor: ByteCursor, event: NettraceEvent): void {
    const id = cursor.varInt64()
    const start = cursor.varInt64()
    const end = cursor.varInt64()
    const fileOffset = cursor.varInt64()
    const name = cursor.utf8(cursor.uint16())
    const process = this.process(event.thread.process)
    const mapping = { source: mappedSource(name), start, fileOffset, process }
    this.#mappings.set(id, mapping)
    process.mappings.add(start, end, event.time, mapping)
  }

  #addSymbol(cursor: ByteCursor, event: NettraceEvent): void {
    cursor.varInt64() // Symbol ID
    const mapping = this.#mappings.get(cursor.varInt64())
    if (!mapping) {
      this.#recordTally.skipped(`symbol`, `referencing a missing mapping`)
      return
    }

    const start = cursor.varInt64()
    const lastAddress = cursor.varInt64()
    mapping.process.code.add(start, lastAddress + 1, event.time, {
      type: `symbol`,
      names: cursor.offset,
      namesEnd: event.payloadEnd,
      mapping,
      frameIndex: undefined,
    })
  }

  /** Returns the index of the frame of some code in {@link frames}. */
  public frameOf(code: Code, modules: ReadonlyMap<number, string>): number {
    code.frameIndex ??=
      this.frames.push(
        code.type === `method`
          ? this.#methodFrame(code, modules)
          : this.#symbolFrame(code),
      ) - 1
    return code.frameIndex
  }

  #methodFrame(
    code: MethodCode,
    modules: ReadonlyMap<number, string>,
  ): StackFrame {
    const cursor = this.#cursor
    cursor.seek(code.names, code.namesEnd)
    let type = ``
    let name = ``
    let signature = ``
    try {
      type = cursor.nullTerminatedUtf16()
      name = cursor.nullTerminatedUtf16()
      signature = cursor.nullTerminatedUtf16()
    } catch (error: unknown) {
      if (!(error instanceof ByteCursorEndError)) {
        throw error
      }
      this.#recordTally.skipped(`method name`, `with missing fields`)
    }
    if (code.isHelper) {
      return { name }
    }

    // The signature begins with the return type.
    const parameters = signature.indexOf(`(`)
    const module = assemblyName(modules.get(code.module))
    const definition = type || module
    return {
      name: parameters === -1 ? name : name + signature.slice(parameters),
      ...(definition && { definition: { type: `logical`, name: definition } }),
      ...(module && { module }),
    }
  }

  #symbolFrame({ names, namesEnd, mapping }: SymbolCode): StackFrame {
    const cursor = this.#cursor
    cursor.seek(names, namesEnd)
    const name = cursor.utf8(Math.min(cursor.uint16(), cursor.remaining))
    return { name, ...(mapping.source && { definition: mapping.source }) }
  }
}

/** The flag of a method that is a helper the runtime generated at startup. */
const METHOD_IS_HELPER = 0x10

/** The code of one process, by address. */
export class ProcessCode {
  public readonly code = new AddressRanges<Code>()
  public readonly mappings = new AddressRanges<Mapping>()

  /** Each module's ID to its path or, for one with no file, its name. */
  public readonly modules = new Map<number, string>()

  readonly #trace: TraceCode

  /**
   * The frames of the addresses no method or symbol contains, by the mapping
   * that contains the address, because a process reuses the addresses of a file
   * it unmapped.
   */
  readonly #unnamedFrames = new Map<Mapping | undefined, Map<number, number>>()

  public constructor(trace: TraceCode) {
    this.#trace = trace
  }

  /** Returns the index of the frame at an address in {@link TraceCode.frames}. */
  public frameAt(address: number, time: number): number {
    const code = this.code.find(address, time)
    if (code) {
      return this.#trace.frameOf(code, this.modules)
    }

    const mapping = this.mappings.find(address, time)
    let frames = this.#unnamedFrames.get(mapping)
    if (!frames) {
      frames = new Map()
      this.#unnamedFrames.set(mapping, frames)
    }
    let index = frames.get(address)
    if (index === undefined) {
      index = this.#trace.frames.push(unnamedFrame(address, mapping)) - 1
      frames.set(address, index)
    }
    return index
  }
}

/**
 * Names code by its address within the file it was mapped from, which differs
 * from its address in the process by a random amount per run.
 */
const unnamedFrame = (
  address: number,
  mapping: Mapping | undefined,
): StackFrame => {
  if (!mapping?.source) {
    return { name: hexAddress(address) }
  }
  const { source, start, fileOffset } = mapping
  return {
    name: hexAddress(address - start + fileOffset),
    definition: source,
  }
}

/** Formats an address, whose upper half is negative. */
const hexAddress = (address: number): string =>
  `0x${BigInt.asUintN(64, BigInt(address)).toString(16)}`

/** A mapping backed by no file states what it is, e.g. `vmlinux` or `[vdso]`. */
const mappedSource = (name: string): UnresolvedSourceReference | undefined => {
  if (!name) {
    return undefined
  }
  return name.startsWith(`/`)
    ? { type: `file`, urlOrPath: name }
    : { type: `logical`, name }
}

/** Returns the name of the assembly at a path, without its extension. */
const assemblyName = (path = ``): string =>
  moduleFileName(path).replace(/\.(?:dll|exe)$/iu, ``)
