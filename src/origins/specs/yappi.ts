import type { StackFrame } from '../../modalities/stack-frame.ts'
import { categorizeCPythonEntry, cpythonMatchEntry } from '../cpython.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Yappi, a tracing profiler for multithreaded Python programs.
 *
 * Markerless: a module is the only location of a C function in its files, and a
 * module's name is no evidence of a profiler. The pstats parser identifies it by
 * an origin hint instead.
 */
export const yappiOriginSpec = {
  id: `yappi`,
  formats: [`pstats`],
  isMarkerEntry: () => false,
  matchEntry: cpythonMatchEntry,
  categorizeEntry: entry =>
    entry.location?.type === `logical`
      ? `native`
      : categorizeCPythonEntry(entry),
  normalizeStackFrame: input => locateInModule(input),
} as const satisfies OriginSpec

/**
 * Moves the module yappi writes as the file of a C function into a logical
 * reference. Only a C function has no line.
 *
 * @see https://github.com/sumerc/yappi/blob/v1.7.6/yappi/_yappi.c
 */
const locateInModule = (input: StackFrame): StackFrame => {
  const { definition } = input
  return definition?.type === `file` &&
    definition.position === undefined &&
    MODULE_NAME.test(definition.urlOrPath)
    ? { ...input, definition: { type: `logical`, name: definition.urlOrPath } }
    : input
}

const MODULE_NAME = /^\w+(?:\.\w+)*$/u
