import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { perfOriginSpec } from './perf.ts'

describe(`detection`, () => {
  test(`markerless: a perf.data input falls back to perf`, () => {
    expect(
      determineOrigin({
        format: `perf`,
        entries: [relativeEntry(`0x1234`, `/src/workload`)],
      }),
    ).toBe(`perf`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = perfOriginSpec

  test(`an address in the kernel's own mapping is kernel`, () => {
    expect(
      categorizeFunction(
        logicalEntry(`0xffff800081000000`, `[kernel.kallsyms]`),
      ),
    ).toBe(`kernel`)
  })
})
