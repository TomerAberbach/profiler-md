import type { StackFrame } from '../modalities/stack-frame.ts'

/**
 * Parses a frame as Valgrind's `VG_(describe_IP)` writes it for every tool that
 * writes call stacks of its own, and as dhat-rs writes it for DHAT's viewer:
 *
 * - `0x109AB3: main (/src/profile.cpp:34)`, which dhat-rs ends with a column
 * - `0x48850C8: malloc (in /usr/lib/libc.so.6)`, for code without debug info
 * - `0x495E757: ???`, for code in no known object
 *
 * A name can itself end in parentheses (`(below main)`, `foo(int)`), so a
 * location is the last balanced pair that follows a space.
 *
 * The position is the one the frame was executing, because it comes from the
 * line table's entry for the frame's address.
 */
export const parseValgrindFrame = (text: string): StackFrame => {
  const description = text.replace(ADDRESS, ``)
  const open = locationStart(description)
  const location = open === -1 ? undefined : description.slice(open + 2, -1)

  const object = location?.startsWith(OBJECT_PREFIX)
    ? location.slice(OBJECT_PREFIX.length)
    : undefined
  if (object !== undefined) {
    return {
      ...nameOf(description.slice(0, open)),
      ...(object !== UNKNOWN && {
        definition: { type: `file`, urlOrPath: object },
        module: object,
      }),
    }
  }

  const source = location === undefined ? null : SOURCE.exec(location)
  if (!source) {
    return nameOf(description)
  }
  const { path, line, column } = source.groups!
  return {
    ...nameOf(description.slice(0, open)),
    ...(path !== UNKNOWN && {
      definition: { type: `file`, urlOrPath: path! },
    }),
    ...executingOf(Number(line), Number(column)),
  }
}

const ADDRESS = /^0x[\da-f]+: /iu

/** The index of the space before the location, or -1 for a frame without one. */
const locationStart = (description: string): number => {
  if (!description.endsWith(`)`)) {
    return -1
  }
  let depth = 0
  for (let i = description.length - 1; i > 0; i--) {
    const character = description[i]
    if (character === `)`) {
      depth++
    } else if (character === `(` && --depth === 0) {
      return description[i - 1] === ` ` ? i - 1 : -1
    }
  }
  return -1
}

const OBJECT_PREFIX = `in `

const SOURCE = /^(?<path>.+?):(?<line>\d+)(?::(?<column>\d+))?$/su

const nameOf = (name: string): StackFrame => (name === UNKNOWN ? {} : { name })

/** The position, whose line or column dhat-rs writes as 0 when it is unknown. */
const executingOf = (line: number, column: number): StackFrame =>
  line > 0 ? { executing: { line, ...(column > 0 && { column }) } } : {}

/** What both profilers write for a name, a source file, or an object they can't resolve. */
const UNKNOWN = `???`
