import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { UncategorizedFunctionEntry } from '../../options.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { nodePprofOriginSpec } from './node-pprof.ts'

describe(`detection`, () => {
  test.each<[string, UncategorizedFunctionEntry]>([
    [`its Node.js label`, relativeEntry(`Node.js`)],
    [`its Garbage Collection label`, relativeEntry(`Garbage Collection`)],
    [
      `a node_modules/ path`,
      absoluteEntry(`f`, `file:///app/node_modules/x.js`),
    ],
  ])(`detects node-pprof by %s`, (_description, entry) => {
    expect(determineOrigin({ format: `pprof`, entries: [entry] })).toBe(
      `node-pprof`,
    )
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = nodePprofOriginSpec

  test(`moves a packed anonymous frame's line into the location when it packs no column`, () => {
    expect(
      normalizeStackFrame({
        name: `(anonymous:L#21101)`,
        definition: { type: `file`, urlOrPath: `file:///app/src/index.js` },
      }),
    ).toStrictEqual({
      name: `(anonymous)`,
      definition: {
        type: `file`,
        urlOrPath: `file:///app/src/index.js`,
        position: { line: 21_101, column: undefined },
      },
    })
  })

  test(`moves a dd-trace packed anonymous frame's position into the location`, () => {
    expect(
      normalizeStackFrame({
        name: `(anonymous:L#122135:C#9)`,
        definition: { type: `file`, urlOrPath: `file:///app/src/index.js` },
      }),
    ).toStrictEqual({
      name: `(anonymous)`,
      definition: {
        type: `file`,
        urlOrPath: `file:///app/src/index.js`,
        position: { line: 122_135, column: 9 },
      },
    })
  })

  test(`keeps a recorded definition line and fills its column from the packed name`, () => {
    expect(
      normalizeStackFrame({
        name: `(anonymous:L#12:C#9)`,
        definition: {
          type: `file`,
          urlOrPath: `file:///app/src/index.js`,
          position: { line: 12 },
        },
      }),
    ).toStrictEqual({
      name: `(anonymous)`,
      definition: {
        type: `file`,
        urlOrPath: `file:///app/src/index.js`,
        position: { line: 12, column: 9 },
      },
    })
  })

  test(`leaves an unpacked frame unchanged`, () => {
    const input: StackFrame = {
      name: `parse`,
      definition: { type: `file`, urlOrPath: `file:///app/src/index.js` },
    }

    expect(normalizeStackFrame(input)).toBe(input)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = nodePprofOriginSpec

  test(`the package's Garbage Collection frame is the garbage collector`, () => {
    expect(categorizeFunction(relativeEntry(`Garbage Collection`))).toBe(
      `garbage-collector`,
    )
  })

  test(`node: builtins are stdlib`, () => {
    expect(categorizeFunction(absoluteEntry(`f`, `node:fs`))).toBe(`stdlib`)
  })
})
