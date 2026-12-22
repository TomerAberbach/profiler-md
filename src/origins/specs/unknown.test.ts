import { describe, expect, test } from 'vitest'
import type { Format } from '../../formats/registry.ts'
import type { UncategorizedFunctionEntry } from '../../options.ts'
import { originSpecOf } from '../index.ts'
import { absoluteEntry, determineOrigin, relativeEntry } from '../testing.ts'
import { unknownOriginSpec } from './unknown.ts'

describe(`detection`, () => {
  test.each<[Format, UncategorizedFunctionEntry]>([
    [`pprof`, relativeEntry(`compute`, `compute.c`)],
    [`pprof`, relativeEntry(`compute`, `compute.go`)],
    [`collapsed`, relativeEntry(`frame`)],
    [`collapsed`, relativeEntry(`frame`, `app.rb`)],
    [`speedscope`, relativeEntry(`frame`)],
  ])(`a marker-free %s input falls back to unknown`, (format, entry) => {
    expect(determineOrigin({ format, entries: [entry] })).toBe(`unknown`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = unknownOriginSpec

  test(`applies no runtime-specific knowledge`, () => {
    // V8 regexp labels and node_modules need a known runtime, yet appear in
    // undetected profiles. A marker-free pprof profile from a JavaScript
    // runtime, for example, resolves to unknown. A `RegExp:` frame is `native`
    // only because it has no location, not because the label is recognized.
    expect(categorizeFunction(relativeEntry(`RegExp: /a/`))).toBe(`native`)
    expect(
      categorizeFunction(
        absoluteEntry(`f`, `file:///app/node_modules/x/index.js`),
      ),
    ).toBe(`ours`)
  })
})

describe(`matchEntry`, () => {
  test(`an unmarked entry has no entry match`, () => {
    // The unknown origin carries no profiler's rules (see
    // `unknownOriginSpec`), so no entry gets an entry match.
    expect(
      originSpecOf(`unknown`).matchEntry(
        absoluteEntry(`main`, `file:///project/src/main.rs`),
      ),
    ).toBeUndefined()
  })
})
