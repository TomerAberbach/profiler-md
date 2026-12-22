import { describe, expect, test } from 'vitest'
import { absoluteEntry, determineOrigin, logicalEntry } from '../testing.ts'
import { sampleOriginSpec } from './sample.ts'

describe(`detection`, () => {
  test(`markerless: a sample report falls back to sample`, () => {
    expect(
      determineOrigin({
        format: `sample`,
        entries: [absoluteEntry(`main`, `file:///app/program`)],
      }),
    ).toBe(`sample`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = sampleOriginSpec

  const kernelLibrary = `file:///usr/lib/system/libsystem_kernel.dylib`

  test.each([`__psynch_cvwait`, `mach_msg2_trap`, `__workq_kernreturn`])(
    `the system call %s, which blocks its thread, is idle`,
    name => {
      expect(categorizeFunction(absoluteEntry(name, kernelLibrary))).toBe(
        `idle`,
      )
    },
  )

  test(`a program's own function named like a system call is ours`, () => {
    expect(
      categorizeFunction(
        absoluteEntry(`mach_msg2_trap`, `file:///app/program`),
      ),
    ).toBe(`ours`)
  })

  test.each([
    [`write`, kernelLibrary],
    [`_platform_memmove`, `file:///usr/lib/system/libsystem_platform.dylib`],
    [`start`, `file:///usr/lib/dyld`],
    [
      `CFRunLoopRunSpecific`,
      `file:///System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`,
    ],
  ])(`the system library function %s is native`, (name, url) => {
    expect(categorizeFunction(absoluteEntry(name, url))).toBe(`native`)
  })

  test(`a function of the Swift runtime is stdlib`, () => {
    expect(
      categorizeFunction(
        absoluteEntry(
          `swift_retain`,
          `file:///usr/lib/swift/libswiftCore.dylib`,
        ),
      ),
    ).toBe(`stdlib`)
  })

  test(`an address outside every image is unknown`, () => {
    expect(categorizeFunction(logicalEntry(`0x100864004`))).toBe(`unknown`)
  })

  test(`a function of an image the report lists no path for is unknown`, () => {
    expect(
      categorizeFunction(logicalEntry(`nanosleep`, `libsystem_c.dylib`)),
    ).toBe(`unknown`)
  })

  test(`a routine of Rosetta is native`, () => {
    expect(
      categorizeFunction(logicalEntry(`0x9020`, `Rosetta Runtime Routines`)),
    ).toBe(`native`)
  })

  test(`a function of a report that names no images is unknown`, () => {
    expect(categorizeFunction(logicalEntry(`-[NSView draw]`))).toBe(`unknown`)
  })
})
