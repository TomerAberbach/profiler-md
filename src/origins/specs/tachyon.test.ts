import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { tachyonOriginSpec } from './tachyon.ts'

describe(`detection`, () => {
  test.each([`tid:15522692`, `<frozen runpy>:_run_module_as_main:201`])(
    `detects tachyon by its %s frame`,
    name => {
      expect(
        determineOrigin({
          format: `collapsed`,
          entries: [relativeEntry(name)],
        }),
      ).toBe(`tachyon`)
    },
  )

  test(`a marker-free folded "file:func:line" stack stays unknown`, () => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [relativeEntry(`app.py:work:20`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = tachyonOriginSpec

  test(`splits a file:func:line frame, keeping the line as the executing line`, () => {
    // The line stays out of the location so a function sampled at several
    // lines aggregates as one, with the lines feeding the per-line breakdown.
    expect(
      normalizeStackFrame({ name: `script.py:fib:4` }, `collapsed`),
    ).toStrictEqual({
      name: `fib`,
      definition: { type: `file`, urlOrPath: `script.py` },
      executing: { line: 4 },
    })
  })

  test.each([String.raw`C:\proj\app.py`, `D:/proj/app.py`])(
    `keeps the Windows drive-letter path %s whole instead of splitting on the drive colon`,
    path => {
      expect(
        normalizeStackFrame({ name: `${path}:run:10` }, `collapsed`),
      ).toStrictEqual({
        name: `run`,
        definition: { type: `file`, urlOrPath: path },
        executing: { line: 10 },
      })
    },
  )

  test(`keeps a C++ namespaced function name intact`, () => {
    expect(
      normalizeStackFrame({ name: `file.cpp:Foo::bar:42` }, `collapsed`),
    ).toStrictEqual({
      name: `Foo::bar`,
      definition: { type: `file`, urlOrPath: `file.cpp` },
      executing: { line: 42 },
    })
  })

  test(`drops the placeholder file of the interpreter's __init__ frame`, () => {
    expect(
      normalizeStackFrame({ name: `__init__:__init__:-1` }, `collapsed`),
    ).toStrictEqual({ name: `__init__` })
  })

  test(`drops the thread frame every stack is rooted at`, () => {
    expect(
      normalizeStackFrame({ name: `tid:15522692` }, `collapsed`),
    ).toBeNull()
  })

  test(`renames the bare <GC> leaf to the garbage collector label`, () => {
    expect(normalizeStackFrame({ name: `<GC>` }, `collapsed`)).toStrictEqual({
      name: `(garbage collector)`,
    })
  })

  test(`renames the bare <native> frame to the native label`, () => {
    expect(
      normalizeStackFrame({ name: `<native>` }, `collapsed`),
    ).toStrictEqual({
      name: `(native)`,
    })
  })

  test(`drops the -1 line of a frame whose line tachyon could not resolve`, () => {
    expect(
      normalizeStackFrame({ name: `app.py:main:-1` }, `collapsed`),
    ).toStrictEqual({
      name: `main`,
      definition: { type: `file`, urlOrPath: `app.py` },
    })
  })
})

describe(`normalizeStackFrame of a --gecko profile`, () => {
  const normalizeStackFrame = (frame: StackFrame) =>
    tachyonOriginSpec.normalizeStackFrame(frame, `firefox-processed-profile`)

  test(`drops the line a function was first seen at`, () => {
    expect(
      normalizeStackFrame({
        name: `parse`,
        definition: {
          type: `file`,
          urlOrPath: `ast.py`,
          position: { line: 12 },
        },
        executing: { line: 14 },
      }),
    ).toStrictEqual({
      name: `parse`,
      definition: { type: `file`, urlOrPath: `ast.py` },
      executing: { line: 14 },
    })
  })

  test(`drops the placeholder file of the interpreter's own __init__ frame`, () => {
    expect(
      normalizeStackFrame({
        name: `__init__`,
        definition: { type: `file`, urlOrPath: `__init__` },
      }),
    ).toStrictEqual({ name: `__init__` })
  })

  test(`drops the placeholder file of a special frame`, () => {
    expect(
      normalizeStackFrame({
        name: `<GC>`,
        definition: { type: `file`, urlOrPath: `~` },
      }),
    ).toStrictEqual({ name: `(garbage collector)` })
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = tachyonOriginSpec

  test(`an installed package is third-party`, () => {
    expect(
      categorizeFunction(
        relativeEntry(
          `f`,
          `/app/.venv/lib/python3.12/site-packages/flask/app.py`,
        ),
      ),
    ).toBe(`third-party`)
  })

  test(`the renamed garbage collector frame is garbage-collector`, () => {
    expect(categorizeFunction(relativeEntry(`(garbage collector)`))).toBe(
      `garbage-collector`,
    )
  })

  test(`the renamed native frame is native`, () => {
    expect(categorizeFunction(relativeEntry(`(native)`))).toBe(`native`)
  })
})

describe(`hasRuntimeInsertedArcs`, () => {
  const { hasRuntimeInsertedArcs } = tachyonOriginSpec

  test.each([
    { name: `(native)`, expected: true },
    { name: `main`, expected: false },
  ])(`is $expected for $name`, ({ name, expected }) => {
    expect(hasRuntimeInsertedArcs(relativeEntry(name))).toBe(expected)
  })
})
