import { isArray, isString, isUnknown, object } from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import type { SourcePosition } from '../../location.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { RecordTally } from '../spec.ts'
import { flagsAt, indexAt, isIndex, positionAt } from './columns.ts'

const isFrameTable = object({
  func: isArray,

  /** The {@link FRAME_FLAGS} of each frame, since version 71. */
  flags: isUnknown,

  /** The index of the library containing the frame's code, since version 70. */
  lib: isUnknown,

  /** The position the frame was at when sampled. */
  line: isUnknown,
  column: isUnknown,

  /** The same position in the original source, where a source map has it. */
  originalLocation: isUnknown,
})

const isFuncTable = object({
  name: isArray,

  /** The {@link FUNC_FLAGS} of each function, since version 75. */
  flags: isUnknown,

  resource: isUnknown,

  /** The index of the source's path in the string array before version 58. */
  fileName: isUnknown,

  /** The index of the source in the source table since version 58. */
  source: isUnknown,

  /** The position the function starts at. */
  lineNumber: isUnknown,
  columnNumber: isUnknown,

  /** The same position in the original source, where a source map has it. */
  originalLocation: isUnknown,
})

const isResourceTable = object({
  name: isUnknown,

  /** The index of the resource's library, before version 70. */
  lib: isUnknown,
})

const isSourceTable = object({ filename: isArray })

const isSourceLocationTable = object({
  source: isArray,
  line: isArray,
  column: isArray,
})

const isLib = object({ name: isUnknown, path: isUnknown })

type FrameTables = {
  frameTable: Decoded<typeof isFrameTable>
  funcTable: Decoded<typeof isFuncTable>
  strings: readonly unknown[]
  resourceTable: Decoded<typeof isResourceTable> | undefined
  sources: Decoded<typeof isSourceTable> | undefined
  sourceLocations: Decoded<typeof isSourceLocationTable> | undefined
  libs: readonly unknown[]
}

type OriginalLocation = { source: string; position: SourcePosition }

/** Reads a frame from the tables that describe it. */
export class FrameReader {
  readonly #tables: FrameTables
  readonly #recordTally: RecordTally

  private constructor(tables: FrameTables, recordTally: RecordTally) {
    this.#tables = tables
    this.#recordTally = recordTally
  }

  /** Returns `undefined` where a table lacks a required column. */
  public static create(
    tables: Readonly<Record<keyof FrameTables, unknown>>,
    recordTally: RecordTally,
  ): FrameReader | undefined {
    const { frameTable, funcTable, strings } = tables
    if (
      !isFrameTable(frameTable) ||
      !isFuncTable(funcTable) ||
      !isArray(strings)
    ) {
      return undefined
    }
    const { resourceTable, sources, sourceLocations, libs } = tables
    return new FrameReader(
      {
        frameTable,
        funcTable,
        strings,
        resourceTable: isResourceTable(resourceTable)
          ? resourceTable
          : undefined,
        sources: isSourceTable(sources) ? sources : undefined,
        sourceLocations: isSourceLocationTable(sourceLocations)
          ? sourceLocations
          : undefined,
        libs: isArray(libs) ? libs : [],
      },
      recordTally,
    )
  }

  /** Returns `undefined` where the frame table has no such frame. */
  public read(frame: unknown): StackFrame | undefined {
    const { frameTable, funcTable } = this.#tables
    if (!isIndex(frame, frameTable.func.length)) {
      return undefined
    }
    const func = indexAt(frameTable.func, frame)
    if (func === undefined || func >= funcTable.name.length) {
      this.#recordTally.skipped(`frame`, `referencing a missing function`)
      return {}
    }

    const original = this.#originalDefinition(func)
    const executing = this.#executingPosition(frame, original)
    const module = this.#modulePath(frame, func)
    return {
      name: this.#stringAt(indexAt(funcTable.name, func)),
      ...this.#definition(func, original, module),
      ...(executing && { executing }),
      ...(module && { module }),
    }
  }

  /** Locates a function in its source, or else in what contains its code. */
  #definition(
    func: number,
    original: OriginalLocation | undefined,
    module: string | undefined,
  ): Pick<StackFrame, `definition`> {
    const { funcTable, resourceTable } = this.#tables
    const flags = flagsAt(funcTable.flags, func)
    const source =
      original?.source ??
      (flags & FUNC_FLAGS.hasSource
        ? this.#sourceAt(indexAt(funcTable.source, func))
        : undefined) ??
      this.#stringAt(indexAt(funcTable.fileName, func))
    if (source) {
      const position =
        original?.position ??
        makePosition(
          flags & FUNC_FLAGS.hasLine
            ? positionAt(funcTable.lineNumber, func)
            : undefined,
          flags & FUNC_FLAGS.hasColumn
            ? positionAt(funcTable.columnNumber, func)
            : undefined,
        )
      return {
        definition: {
          type: `file`,
          urlOrPath: source,
          ...(position && { position }),
        },
      }
    }
    if (module) {
      return { definition: { type: `file`, urlOrPath: module } }
    }
    const name = this.#stringAt(
      indexAt(resourceTable?.name, this.#resourceOf(func)),
    )
    return name ? { definition: { type: `logical`, name } } : {}
  }

  #executingPosition(
    frame: number,
    originalDefinition: OriginalLocation | undefined,
  ): SourcePosition | undefined {
    const { frameTable } = this.#tables
    const flags = flagsAt(frameTable.flags, frame)
    if (originalDefinition) {
      const original =
        flags & FRAME_FLAGS.hasOriginalLocation
          ? this.#originalLocationAt(
              indexAt(frameTable.originalLocation, frame),
            )
          : undefined
      // A line of another source is not a line of the function's, as where a
      // bundler inlined code, so it would be shown in the wrong file.
      return original?.source === originalDefinition.source
        ? original.position
        : undefined
    }
    return makePosition(
      flags & FRAME_FLAGS.hasLine
        ? positionAt(frameTable.line, frame)
        : undefined,
      flags & FRAME_FLAGS.hasColumn
        ? positionAt(frameTable.column, frame)
        : undefined,
    )
  }

  /** Returns the path of the library that contains the frame's code. */
  #modulePath(frame: number, func: number): string | undefined {
    const { frameTable, resourceTable, libs } = this.#tables
    const lib =
      (flagsAt(frameTable.flags, frame) & FRAME_FLAGS.hasAddress
        ? indexAt(frameTable.lib, frame)
        : undefined) ?? indexAt(resourceTable?.lib, this.#resourceOf(func))
    return lib === undefined ? undefined : libPath(libs[lib])
  }

  #resourceOf(func: number): number | undefined {
    const { funcTable } = this.#tables
    return flagsAt(funcTable.flags, func) & FUNC_FLAGS.hasResource
      ? indexAt(funcTable.resource, func)
      : undefined
  }

  #originalDefinition(func: number): OriginalLocation | undefined {
    const { funcTable } = this.#tables
    return flagsAt(funcTable.flags, func) & FUNC_FLAGS.hasOriginalLocation
      ? this.#originalLocationAt(indexAt(funcTable.originalLocation, func))
      : undefined
  }

  #originalLocationAt(index: number | undefined): OriginalLocation | undefined {
    const { sourceLocations } = this.#tables
    const source = this.#sourceAt(indexAt(sourceLocations?.source, index))
    const position = makePosition(
      positionAt(sourceLocations?.line, index),
      positionAt(sourceLocations?.column, index),
    )
    return source && position ? { source, position } : undefined
  }

  #sourceAt(source: number | undefined): string | undefined {
    return this.#stringAt(indexAt(this.#tables.sources?.filename, source))
  }

  #stringAt(index: number | undefined): string | undefined {
    const value = index === undefined ? undefined : this.#tables.strings[index]
    return isString(value) ? value : undefined
  }
}

/** The bits stating which of a frame's columns have a value. */
const FRAME_FLAGS = {
  hasAddress: 1 << 1,
  hasLine: 1 << 4,
  hasColumn: 1 << 5,
  hasOriginalLocation: 1 << 6,
}

/** The bits stating which of a function's columns have a value. */
const FUNC_FLAGS = {
  hasResource: 1 << 2,
  hasSource: 1 << 3,
  hasLine: 1 << 4,
  hasColumn: 1 << 5,
  hasOriginalLocation: 1 << 6,
}

const makePosition = (
  line: number | undefined,
  column: number | undefined,
): SourcePosition | undefined =>
  line === undefined
    ? undefined
    : { line, ...(column !== undefined && { column }) }

const libPath = (lib: unknown): string | undefined => {
  if (!isLib(lib)) {
    return undefined
  }
  if (isString(lib.path) && lib.path) {
    return lib.path
  }
  return isString(lib.name) && lib.name ? lib.name : undefined
}
