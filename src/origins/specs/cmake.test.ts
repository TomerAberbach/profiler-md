import { describe, expect, test } from 'vitest'
import { cmakeOriginSpec } from './cmake.ts'

describe(`detection`, () => {
  const { isMarkerTraceEvent } = cmakeOriginSpec

  test(`marks a script call with its arguments and location`, () => {
    expect(
      isMarkerTraceEvent({
        type: `span`,
        name: `set`,
        declaredCategories: [`script`],
        arguments: { functionArgs: `A 1`, location: `/src/CMakeLists.txt:2` },
      }),
    ).toBe(true)
  })

  test.each([
    [`a location alone`, `script`, { location: `/src/main.js:2` }],
    [
      `another category`,
      `devtools.timeline`,
      { functionArgs: `A 1`, location: `/src/main.js:2` },
    ],
  ])(`leaves an event with %s unmarked`, (_, category, args) => {
    expect(
      isMarkerTraceEvent({
        type: `span`,
        name: `run`,
        declaredCategories: [category],
        arguments: args,
      }),
    ).toBe(false)
  })
})

describe(`categorizeTraceEvent`, () => {
  const { categorizeTraceEvent } = cmakeOriginSpec

  test.each([
    [`script`, `set`, `script`],
    [`script`, `include`, `script`],
    [`script`, `find_package`, `script`],
    [`script`, `check_symbol_exists`, `script`],
    [`script`, `curl_internal_test`, `script`],
    [`script`, `try_compile`, `compilation`],
    [`script`, `try_run`, `compilation`],
    [`script`, `file`, `io`],
    [`script`, `make_directory`, `io`],
    [`script`, `write_file`, `io`],
    [`script`, `find_library`, `io`],
    [`script`, `execute_process`, `other`],
    [`script`, `exec_program`, `other`],
    [`project`, `configure`, `compilation`],
    [`project`, `generate`, `compilation`],
    [`genex_compile`, `$<TARGET_FILE:curl>`, `compilation`],
    [`genex_compile_eval`, `$<TARGET_FILE:curl>`, `compilation`],
    [`genex_eval`, `$<TARGET_FILE:curl>`, `compilation`],
    [`genex_exec`, `TARGET_FILE`, `compilation`],
  ])(`a %s event named %s is %s`, (declaredCategory, name, expected) => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name,
        declaredCategories: [declaredCategory],
      }),
    ).toBe(expected)
  })

  test(`an expression named like a command keeps its own category`, () => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name: `file`,
        declaredCategories: [`genex_compile`],
      }),
    ).toBe(`compilation`)
  })

  test(`an event in no category of CMake's is uncategorized`, () => {
    expect(categorizeTraceEvent({ type: `span`, name: `set` })).toBeUndefined()
  })
})
