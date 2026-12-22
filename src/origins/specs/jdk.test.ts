import { describe, expect, test } from 'vitest'
import { determineOrigin, logicalEntry } from '../testing.ts'
import { jdkOriginSpec } from './jdk.ts'

describe(`detection`, () => {
  test(`resolves JFR to the jdk origin by fallback`, () => {
    expect(determineOrigin({ format: `jfr`, entries: [] })).toBe(`jdk`)
  })

  test(`resolves a heap dump to the jdk origin by fallback`, () => {
    expect(
      determineOrigin({
        format: `hprof`,
        entries: [logicalEntry(`com.example.Widget`)],
      }),
    ).toBe(`jdk`)
  })

  test(`resolves a pure-Java JFR stack to the jdk origin`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [
          logicalEntry(`put(Object, Object)`, `java.util.HashMap`),
          logicalEntry(`main(String[])`, `Main`),
        ],
      }),
    ).toBe(`jdk`)
  })
})

describe(`categorizeFunction`, () => {
  test(`a method of a standard-library class is stdlib`, () => {
    expect(
      jdkOriginSpec.categorizeFunction(
        logicalEntry(`put`, `java.util.HashMap`),
      ),
    ).toBe(`stdlib`)
  })
})

describe(`categorizeHeapSnapshotConstructor`, () => {
  test(`the platform's string class is string`, () => {
    expect(
      jdkOriginSpec.categorizeHeapSnapshotConstructor(`java.lang.String`),
    ).toBe(`string`)
  })
})

describe(`matchEntry`, () => {
  test(`strips the runtime address of a hidden class`, () => {
    expect(
      jdkOriginSpec.matchEntry(
        logicalEntry(`apply(Object)`, `JavaKMeans$$Lambda.0x000000b801205218`),
      ),
    ).toStrictEqual({ location: `JavaKMeans$$Lambda` })
  })
})
