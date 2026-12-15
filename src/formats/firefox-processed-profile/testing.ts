/** A frame, whose `func` and `file` identify its function. */
export type FirefoxFrame = {
  func: string
  file?: string
  funcLine?: number
  line?: number
}

/**
 * Makes a thread with its own tables, in the layout of versions 4 to 55.
 * {@link stacks} go from the root frame to the leaf frame, and
 * {@link tables} override or add to the thread's fields.
 */
export const makeFirefoxThread = ({
  stacks,
  ...fields
}: {
  stacks: FirefoxFrame[][]
  [field: string]: unknown
}): Record<string, unknown> => {
  const stringArray: string[] = []
  const stringIndex = (value: string): number => {
    const index = stringArray.indexOf(value)
    return index === -1 ? stringArray.push(value) - 1 : index
  }

  const stackTable = {
    frame: [] as number[],
    prefix: [] as (number | null)[],
  }
  const frameTable = { func: [] as number[], line: [] as (number | null)[] }
  const funcTable = {
    name: [] as number[],
    fileName: [] as (number | null)[],
    lineNumber: [] as (number | null)[],
  }
  const stack = stacks.map(frames => {
    let prefix: number | null = null
    for (const { func, file, funcLine, line } of frames) {
      funcTable.name.push(stringIndex(func))
      funcTable.fileName.push(file === undefined ? null : stringIndex(file))
      funcTable.lineNumber.push(funcLine ?? null)
      frameTable.func.push(funcTable.name.length - 1)
      frameTable.line.push(line ?? null)
      stackTable.frame.push(frameTable.func.length - 1)
      stackTable.prefix.push(prefix)
      prefix = stackTable.frame.length - 1
    }
    return prefix
  })
  return {
    name: `GeckoMain`,
    stringArray,
    stackTable,
    frameTable,
    funcTable,
    samples: { stack },
    ...fields,
  }
}

export const makeFirefoxProfile = ({
  meta = {},
  threads,
  ...fields
}: {
  meta?: Record<string, unknown>
  threads: unknown[]
  [field: string]: unknown
}): Record<string, unknown> => ({
  meta: { preprocessedProfileVersion: 48, ...meta },
  threads,
  ...fields,
})

/**
 * A profile in the layout of version 79, whose threads share their tables. Its
 * stacks are `main` (defined at `src/main.rs:3`) and `inner` under it, each
 * executing in the library `/app/server`.
 */
export const makeSharedTablesProfile = (
  samples: Record<string, unknown>,
): Record<string, unknown> => ({
  meta: { preprocessedProfileVersion: 79 },
  libs: [{ name: `server`, path: `/app/server` }],
  shared: {
    stringArray: [`main`, `src/main.rs`, `inner`],
    sources: { filename: [1] },
    funcTable: {
      name: [0, 2],
      flags: [HAS_SOURCE | HAS_LINE, 0],
      source: [0, 0],
      lineNumber: [3, 0],
      columnNumber: [0, 0],
      resource: [0, 0],
      originalLocation: [0, 0],
    },
    frameTable: {
      func: [0, 1],
      flags: [HAS_ADDRESS | HAS_LINE, HAS_ADDRESS],
      lib: [0, 0],
      line: [5, 0],
      column: [0, 0],
      originalLocation: [0, 0],
    },
    stackTable: { frame: [0, 1], prefixOffset: [0, 1] },
  },
  threads: [{ name: `server`, samples }],
})

type OriginalLocation = { source: string; line: number }

/**
 * A profile in the layout of version 79 of the function `work`, defined at
 * `bundle.js:1` and in the original source at {@link originalDefinition}, with
 * one sample per frame.
 */
export const makeSourceMappedProfile = ({
  originalDefinition,
  frames,
}: {
  originalDefinition?: OriginalLocation
  frames: { line: number; original?: OriginalLocation }[]
}): Record<string, unknown> => {
  const stringArray = [`work`, `bundle.js`]
  const sources = { filename: [1] }
  const sourceLocationTable = {
    source: [] as number[],
    line: [] as number[],
    column: [] as number[],
  }
  const addLocation = (location: OriginalLocation | undefined): number => {
    if (!location) {
      return 0
    }
    sources.filename.push(stringArray.push(location.source) - 1)
    sourceLocationTable.source.push(sources.filename.length - 1)
    sourceLocationTable.column.push(0)
    return sourceLocationTable.line.push(location.line) - 1
  }
  const flagsOf = (location: OriginalLocation | undefined): number =>
    HAS_LINE | (location ? HAS_ORIGINAL_LOCATION : 0)

  return {
    meta: { preprocessedProfileVersion: 79 },
    shared: {
      stringArray,
      sources,
      sourceLocationTable,
      funcTable: {
        name: [0],
        flags: [HAS_SOURCE | flagsOf(originalDefinition)],
        source: [0],
        lineNumber: [1],
        originalLocation: [addLocation(originalDefinition)],
      },
      frameTable: {
        func: frames.map(() => 0),
        flags: frames.map(({ original }) => flagsOf(original)),
        line: frames.map(({ line }) => line),
        originalLocation: frames.map(({ original }) => addLocation(original)),
      },
      stackTable: {
        frame: frames.map((_, frame) => frame),
        prefixOffset: frames.map(() => 0),
      },
    },
    threads: [{ name: `page`, samples: { stack: frames.map((_, i) => i) } }],
  }
}

const HAS_ADDRESS = 1 << 1
const HAS_SOURCE = 1 << 3
const HAS_LINE = 1 << 4
const HAS_ORIGINAL_LOCATION = 1 << 6
