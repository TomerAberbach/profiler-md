import { describe, expect, test, vi } from 'vitest'
import { aggregateInput } from '../formats/index.ts'
import { formatSpecs, formatToSpec } from '../formats/registry.ts'
import { readInput } from '../formats/testing.ts'
import { normalizeProfileToMdOptions } from '../options.ts'
import type { NormalizedProfileToMdOptions } from '../options.ts'
import { OriginDetector, origins, originSpecOf } from './index.ts'
import type { Origin } from './index.ts'
import { relativeEntry } from './testing.ts'

vi.setConfig({ testTimeout: 125_000 })

/**
 * Records the origin `categorizeFunctions` receives into {@link origins}, one
 * entry per profile it is called for.
 */
const recordOriginOptions = (origins: Origin[]): NormalizedProfileToMdOptions =>
  normalizeProfileToMdOptions({
    categorizeFunctions: (entries, { origin }) => {
      origins.push(origin)
      return entries.map(() => `ours`)
    },
  })

describe(`origin threading`, () => {
  const nodeInput = (): Uint8Array =>
    readInput(`javascript.node.base.cpuprofile`)

  test(`a detected origin reaches categorizeFunctions`, () => {
    const origins: Origin[] = []

    aggregateInput(nodeInput(), recordOriginOptions(origins))

    expect(origins).toStrictEqual([`node`])
  })

  test(`a specified origin reaches categorizeFunctions in place of the detected one`, () => {
    const origins: Origin[] = []

    aggregateInput(
      { data: nodeInput(), origin: `deno` },
      recordOriginOptions(origins),
    )

    expect(origins).toStrictEqual([`deno`])
  })
})

describe(`heap snapshot constructor categorization`, () => {
  test.each<Origin>([`node`, `chrome`, `bun`, `safari`])(
    `%s categorizes JavaScript's own classes`,
    origin => {
      expect(
        originSpecOf(origin).categorizeHeapSnapshotConstructor(`Array`),
      ).toBe(`array`)
    },
  )

  test(`an origin observing another language leaves the format's category`, () => {
    // Julia writes V8-format snapshots, whose class names are Julia's.
    expect(
      originSpecOf(`profile-jl`).categorizeHeapSnapshotConstructor(`Array`),
    ).toBeUndefined()
  })

  test.each<Origin>([`safari`, `bun`])(
    `%s categorizes JavaScriptCore's own classes`,
    origin => {
      expect(
        originSpecOf(origin).categorizeHeapSnapshotConstructor(`ModuleLoader`),
      ).toBe(`native`)
    },
  )

  test(`an origin observing another engine leaves the format's category`, () => {
    // Node's ESM loader defines a JavaScript class by the same name as
    // JavaScriptCore's native one, which is the program's own code.
    expect(
      originSpecOf(`node`).categorizeHeapSnapshotConstructor(`ModuleLoader`),
    ).toBeUndefined()
  })
})

// A format spec can't type its fallback origin as `Origin`, because the
// origin registry's types derive from the format registry's.
test.each(formatSpecs)(`$id falls back to a registered origin`, spec => {
  expect(origins).toContain(spec.fallbackOrigin)
})

describe(`origin hints`, () => {
  test(`a hint resolves an origin no entry marks`, () => {
    const detector = new OriginDetector(formatToSpec.pprof)

    detector.hint(`gperftools`)

    expect(detector.resolve()).toBe(`gperftools`)
  })

  test(`a specified origin ignores the hint`, () => {
    const detector = new OriginDetector(formatToSpec.pprof, `go`)

    detector.hint(`gperftools`)

    expect(detector.resolve()).toBe(`go`)
  })

  describe(`beside a marker entry of a higher-priority origin`, () => {
    const rustEntry = relativeEntry(
      `core::ptr::drop_in_place`,
      `/rustc/90b35a6239c3d8bdabc530a6a0816f7ff89a0aaf/library/core/src/ptr/mod.rs`,
    )

    test(`a hint before the marker entry outranks it`, () => {
      const detector = new OriginDetector(formatToSpec.pprof)

      detector.hint(`gperftools`)
      detector.add(rustEntry)

      expect(detector.resolve()).toBe(`gperftools`)
    })

    test(`a hint after the marker entry outranks it`, () => {
      const detector = new OriginDetector(formatToSpec.pprof)

      detector.add(rustEntry)
      detector.hint(`gperftools`)

      expect(detector.resolve()).toBe(`gperftools`)
    })
  })

  test(`an origin that can't emit the format is ignored`, () => {
    const detector = new OriginDetector(formatToSpec.pprof)

    detector.hint(`excimer`)

    expect(detector.resolve()).toBe(`unknown`)
  })
})
