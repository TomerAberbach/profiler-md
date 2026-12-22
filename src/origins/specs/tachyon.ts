import type { StackFrame } from '../../modalities/stack-frame.ts'
import { syntheticFrameCategory } from '../categorize.ts'
import { categorizeCPythonEntry } from '../cpython.ts'
import { packedLocationNormalizer, placeholderPathNormalizer } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Tachyon, the sampling profiler CPython 3.15 ships as `profiling.sampling`.
 *
 * Its collapsed stacks pack each frame's location into the name as
 * `file:func:line` (e.g. `script.py:main:10`), unlike py-spy's
 * `func (file:line)`. Both observe CPython, so they share standard-library and
 * installed-package categorization. Its pstats files store each location
 * separately.
 */
export const tachyonOriginSpec = {
  id: `tachyon`,
  formats: [`collapsed`, `firefox-processed-profile`, `pstats`],
  isMarkerEntry: entry => isTachyonStackFrame(entry.name),
  isOriginHint: hint => hint === `Tachyon Sampling Profiler`,
  categorizeFunction: entry =>
    syntheticFrameCategory(entry) ?? categorizeCPythonEntry(entry),
  // Every stretch of non-Python code is one function, so its arcs would join the
  // Python functions before and after any of them into one recursion cycle.
  hasRuntimeInsertedArcs: ({ name }) => name === NATIVE_LABEL,
  normalizeStackFrame: (input, format) => {
    if (format === `firefox-processed-profile`) {
      return normalizeGeckoStackFrame(input)
    }
    if (THREAD_FRAME.test(input.name ?? ``)) {
      return null
    }
    const label = input.name && SPECIAL_FRAME_LABELS.get(input.name)
    return label
      ? { ...input, name: label }
      : dropPlaceholderPath(
          dropUnresolvedLine(normalizePackedStackFrame(input)),
        )
  },
} as const satisfies OriginSpec

/**
 * A plain `file:func:line` frame is no marker, because the shape is generic.
 */
const isTachyonStackFrame = (name: string | undefined): boolean =>
  name !== undefined &&
  (THREAD_FRAME.test(name) ||
    (name.startsWith(`<frozen `) && TACHYON_FRAME.test(name)))

/** The pseudo-frame tachyon roots every stack at, containing the sampled thread's ID. */
const THREAD_FRAME = /^tid:\d+$/u

/**
 * Matches tachyon's folded `file:func:line` frame strings (e.g.
 * `script.py:main:10`), capturing a greedy `func` so C++ `Foo::bar` names stay
 * intact. The trailing `:<digits>` anchor keeps `tid:140234` (single colon) and
 * `func_[k]` suffixes as plain names. The line may be the `-1` tachyon writes
 * for a frame whose line it could not resolve.
 *
 * The regex consumes an optional leading drive-letter prefix (`C:\`, `D:/`)
 * into `file` so a Windows path keeps its drive colon; splitting there would
 * leave `file` as the bare drive letter.
 */
const TACHYON_FRAME =
  /^(?<file>(?:[A-Za-z]:[\\/])?[^:;]+):(?<func>.+):(?<line>-?\d+)$/u

const normalizePackedStackFrame = packedLocationNormalizer(TACHYON_FRAME)

const NATIVE_LABEL = `(native)`

/**
 * The label for each "special" frame tachyon writes without a file or line:
 * the `<GC>` leaf of a sample taken while the interpreter was collecting
 * garbage, and the `<native>` frame marking where it was running non-Python
 * code under `--native`. Each label is parenthesized, the form of a synthetic
 * entry. {@link syntheticFrameCategory} categorizes `(garbage collector)`, and
 * `(native)` is `native` because it lacks a location.
 */
const SPECIAL_FRAME_LABELS: ReadonlyMap<string, string> = new Map([
  [`<GC>`, `(garbage collector)`],
  [`<native>`, NATIVE_LABEL],
])

/**
 * Normalizes a frame `--gecko` writes.
 *
 * The function's line there is the first line tachyon saw the function at, not
 * the one the function is defined at, so it differs between runs. A special
 * frame's file is the placeholder `~`.
 *
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Lib/profiling/sampling/gecko_collector.py#L584
 */
const normalizeGeckoStackFrame = (input: StackFrame): StackFrame => {
  const label = input.name && SPECIAL_FRAME_LABELS.get(input.name)
  if (label) {
    return { name: label }
  }
  const frame = dropPlaceholderPath(input)
  if (!frame.definition) {
    return frame
  }
  const { position: _, ...reference } = frame.definition
  return { ...frame, definition: reference }
}

const dropUnresolvedLine = (input: StackFrame): StackFrame => {
  if (input.executing === undefined || input.executing.line >= 0) {
    return input
  }
  const { executing: _, ...frame } = input
  return frame
}

/**
 * Drops the file name CPython gives the code it runs between a call to a class
 * and the class's `__init__`. The code is the interpreter's own and has no file.
 *
 * @see https://github.com/python/cpython/blob/v3.15.0rc1/Python/specialize.c#L3077-L3087
 */
const dropPlaceholderPath = placeholderPathNormalizer(new Set([`__init__`]))
