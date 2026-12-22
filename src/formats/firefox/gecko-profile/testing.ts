/** A frame, whose `location` has the form of what wrote it. */
type GeckoFrame = { location: string; line?: number; column?: number }

const FRAME_SCHEMA = { location: 0, relevantForJS: 1, line: 2, column: 3 }

/**
 * Makes a thread with a sample of each of {@link stacks}, which go from the
 * root frame to the leaf frame.
 */
export const makeGeckoThread = ({
  stacks,
  frameSchema = FRAME_SCHEMA,
  ...fields
}: {
  stacks: GeckoFrame[][]
  frameSchema?: Record<keyof typeof FRAME_SCHEMA, number>
  [field: string]: unknown
}): Record<string, unknown> => {
  const stringTable: string[] = []
  const frameRows: unknown[][] = []
  const stackRows: unknown[][] = []
  const sampleRows = stacks.map((frames, sample) => {
    let prefix: number | null = null
    for (const { location, line, column } of frames) {
      const row: unknown[] = []
      row[frameSchema.location] = stringTable.push(location) - 1
      row[frameSchema.relevantForJS] = false
      row[frameSchema.line] = line ?? null
      row[frameSchema.column] = column ?? null
      stackRows.push([prefix, frameRows.push(row) - 1])
      prefix = stackRows.length - 1
    }
    return [prefix, sample]
  })
  return {
    name: `GeckoMain`,
    samples: { schema: { stack: 0, time: 1 }, data: sampleRows },
    stackTable: { schema: { prefix: 0, frame: 1 }, data: stackRows },
    frameTable: { schema: frameSchema, data: frameRows },
    stringTable,
    ...fields,
  }
}

export const makeGeckoProfile = ({
  meta = {},
  ...fields
}: {
  meta?: Record<string, unknown>
  threads: unknown[]
  [field: string]: unknown
}): Record<string, unknown> => ({
  meta: { version: 38, ...meta },
  libs: [],
  processes: [],
  ...fields,
})
