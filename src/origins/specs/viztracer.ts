import type { StackFrame } from '../../modalities/stack-frame.ts'
import { categorizeCPythonEntry } from '../cpython.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * VizTracer, which records every function call of a Python program.
 *
 * Markerless: the Trace Event Format parser identifies it by an origin hint,
 * from its `viztracer_metadata` key or the category only it declares for
 * function calls.
 */
export const viztracerOriginSpec = {
  id: `viztracer`,
  title: `VizTracer`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  categorizeEntry: entry =>
    entry.location?.type === `logical`
      ? `native`
      : categorizeCPythonEntry(entry),
  normalizeStackFrame: input => unpackName(input),
} as const satisfies OriginSpec

/**
 * Splits a Python function's file and definition line, or a C function's module
 * or type, out of its name.
 *
 * @see https://github.com/gaogaotiantian/viztracer/blob/1.1.1/src/viztracer/modules/snaptrace.c
 */
const unpackName = (input: StackFrame): StackFrame => {
  const name = input.name ?? ``
  const pythonFunction = PYTHON_FUNCTION.exec(name)?.groups
  if (pythonFunction) {
    return {
      ...input,
      name: pythonFunction.name!,
      definition: {
        type: `file`,
        urlOrPath: pythonFunction.file!,
        position: { line: Number(pythonFunction.line) },
      },
    }
  }
  const ownerEnd = name.lastIndexOf(`.`)
  return ownerEnd > 0 && C_FUNCTION.test(name)
    ? {
        ...input,
        name: name.slice(ownerEnd + 1),
        definition: { type: `logical`, name: name.slice(0, ownerEnd) },
      }
    : input
}

/** E.g. `Node.leaves (/app/tree.py:221)`. */
const PYTHON_FUNCTION = /^(?<name>\S+) \((?<file>.+):(?<line>\d+)\)$/u

/** E.g. `builtins.len` of a module, or `re.Pattern.match` of a type. */
const C_FUNCTION = /^(?!.*\.\.)\w[\w.]*\w$/u
