import type { TraceEvent } from '../modalities/trace/type.ts'

/**
 * Turns the argument {@link key} into a location where it is a path and a line,
 * with an optional column (e.g. `/src/a.c:12:3`). Returns {@link event} itself
 * where it is anything else.
 */
export const locateArgument = (event: TraceEvent, key: string): TraceEvent => {
  const { [key]: value, ...rest } = event.arguments ?? {}
  const match = typeof value === `string` ? LOCATION.exec(value) : null
  if (!match) {
    return event
  }
  const { path, line, column } = match.groups!
  return {
    ...event,
    arguments: rest,
    attributes: [
      ...(event.attributes ?? []),
      {
        key,
        value: {
          source: { type: `file`, urlOrPath: path! },
          position: {
            line: Number(line),
            column: column === undefined ? undefined : Number(column),
          },
        },
      },
    ],
  }
}

const LOCATION = /^(?<path>.+?):(?<line>\d+)(?::(?<column>\d+))?$/u
