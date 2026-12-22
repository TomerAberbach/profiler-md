import { describe, expect, test } from 'vitest'
import { MEGABYTES_METRIC } from '../../modalities/metrics.ts'
import type { TraceSpan } from '../../modalities/trace/type.ts'
import {
  absoluteEntry,
  determineOrigin,
  logicalEntry,
  relativeEntry,
} from '../testing.ts'
import { bazelOriginSpec } from './bazel.ts'

describe(`detection`, () => {
  test.each([
    relativeEntry(`glob`, `<builtin>`),
    absoluteEntry(
      `cc_proto_aspect`,
      `file:///virtual_builtins_bzl/common/cc/cc_common_bazel.bzl`,
    ),
  ])(`detects Bazel by a function of its own: $name`, entry => {
    expect(determineOrigin({ format: `pprof`, entries: [entry] })).toBe(`bazel`)
  })

  test.each([
    [`a project's Starlark file`, `file:///src/project/rules.bzl`],
    [
      `a C++ file of @bazel_tools`,
      `file:///src/project/external/bazel_tools/tools/cpp/malloc.cc`,
    ],
  ])(`does not detect Bazel by %s`, (_, url) => {
    const entry = absoluteEntry(`f`, url)

    expect(determineOrigin({ format: `pprof`, entries: [entry] })).toBe(
      `unknown`,
    )
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = bazelOriginSpec

  test.each([
    [
      `Bazel's own Starlark file`,
      absoluteEntry(
        `f`,
        `file:///virtual_builtins_bzl/common/cc/cc_common_bazel.bzl`,
      ),
      `stdlib`,
    ],
    [
      `@bazel_tools`,
      absoluteEntry(
        `f`,
        `file:///src/output_base/external/bazel_tools/tools/cpp/BUILD`,
      ),
      `stdlib`,
    ],
    [
      `a repository the build depends on`,
      absoluteEntry(
        `f`,
        `file:///src/output_base/external/rules_cc+/cc/cc_library.bzl`,
      ),
      `third-party`,
    ],
    [
      `a registry's module file`,
      absoluteEntry(
        `f`,
        `https://bcr.bazel.build/modules/rules_cc/0.0.1/MODULE.bazel`,
      ),
      `third-party`,
    ],
    [
      `a local registry's module file`,
      absoluteEntry(
        `f`,
        `file:///src/registry/modules/rules_cc/0.0.1/MODULE.bazel`,
      ),
      `third-party`,
    ],
    [
      `an overridden module's file`,
      logicalEntry(`f`, `@@rules_go+//:MODULE.bazel`),
      `third-party`,
    ],
    [
      `the project's Starlark file`,
      absoluteEntry(`f`, `file:///src/project/rules.bzl`),
      `ours`,
    ],
    [`no file`, relativeEntry(`glob`), `native`],
  ])(`categorizes a function in %s`, (_, entry, category) => {
    expect(categorizeFunction(entry)).toBe(category)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = bazelOriginSpec

  test(`drops the placeholder file of a function implemented in Java`, () => {
    expect(
      normalizeStackFrame({
        name: `glob`,
        definition: { type: `file`, urlOrPath: `<builtin>` },
      }),
    ).toStrictEqual({ name: `glob` })
  })

  test(`drops the line a function was first recorded at`, () => {
    const definition = {
      type: `file`,
      urlOrPath: `/src/project/rules.bzl`,
      position: { line: 3 },
    } as const

    expect(
      normalizeStackFrame({ name: `f`, definition, executing: { line: 9 } }),
    ).toStrictEqual({ name: `f`, definition })
  })

  test.each([
    [`a function`, `f`, `f`],
    [`top-level code`, `@@rules_go+//:MODULE.bazel`, undefined],
  ])(
    `moves the label of %s in an overridden module's file to a logical reference`,
    (_, name, normalizedName) => {
      const label = `@@rules_go+//:MODULE.bazel`
      const position = { line: 1 }

      expect(
        normalizeStackFrame({
          name,
          definition: { type: `file`, urlOrPath: label, position },
        }),
      ).toStrictEqual({
        name: normalizedName,
        definition: { type: `logical`, name: label, position },
      })
    },
  )
})

describe(`categorizeTraceEvent`, () => {
  const { categorizeTraceEvent } = bazelOriginSpec

  test.each([
    [`Starlark Parser`, `/src/rules.bzl`, `parsing`],
    [`Starlark user function call`, `_cc_library_impl`, `script`],
    [`Starlark user function call`, `download`, `script`],
    [`Starlark compiled user function call`, `_cc_library_impl`, `script`],
    [`Starlark builtin function call`, `download_and_extract`, `io`],
    [`Starlark builtin function call`, `extract`, `io`],
    [`Starlark builtin function call`, `glob`, `io`],
    [`Starlark builtin function call`, `symlink`, `script`],
    [`Starlark builtin function call`, `execute`, `other`],
    [`Starlark builtin function call`, `cc_library`, `script`],
    [`package creation`, `src/google/protobuf`, `script`],
    [`Fetching repository`, `@@rules_go+`, `io`],
    [
      `bazel module processing`,
      `download file: https://bcr.bazel.build/`,
      `io`,
    ],
    [`bazel module processing`, `selection`, `compilation`],
    [`general information`, `extracting: repository @@rules_go+`, `io`],
    [`general information`, `sandbox.createFileSystem`, `io`],
    [`general information`, `subprocess.run`, `compilation`],
    [`general information`, `ParallelEvaluator.eval`, `other`],
    [`skyframe evaluator`, `Parallel Evaluator evaluation`, `other`],
    [`Conflict checking`, `Go through actions`, `compilation`],
    [`Conflict checking`, `Awaiting signal from a prior key.`, `other`],
    [`action processing`, `Compiling descriptor.cc`, `compilation`],
    [`remote action execution`, `execute remotely`, `compilation`],
    [`remote output download`, `download outputs`, `io`],
    [`Remote execution upload time`, `upload missing inputs`, `io`],
    [`VFS read`, `/src/descriptor.cc`, `io`],
    [`action resource lock`, `Acquiring resources for: Linking a`, `other`],
    [`Remote execution queuing time`, `queued`, `other`],
    [`manual GC`, `forced GC`, `other`],
    [`Unknown event`, `16x various events`, `other`],
    [`Unknown event`, `4x trashPath.deleteTree`, `io`],
  ])(`categorizes the %s event %s as %s`, (task, name, category) => {
    expect(
      categorizeTraceEvent({ type: `span`, name, declaredCategories: [task] }),
    ).toBe(category)
  })

  test.each([
    [`no declared category`, undefined],
    [`a task of no known Bazel version`, [`some future task`]],
  ])(`leaves an event with %s uncategorized`, (_, declaredCategories) => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name: `download`,
        declaredCategories,
      }),
    ).toBeUndefined()
  })
})

describe(`normalizeTraceEvent`, () => {
  const { normalizeTraceEvent } = bazelOriginSpec

  test(`converts a collection notification into a collection pause`, () => {
    const span: TraceSpan = {
      type: `span`,
      name: `minor GC`,
      declaredCategories: [`gc notification`],
      thread: 0,
      start: 0,
      duration: 6000,
    }

    expect(normalizeTraceEvent(span)).toMatchObject({
      event: { name: `minor GC`, category: `garbage-collection-pause` },
      readings: [],
    })
  })

  test(`converts a critical path component into an async span`, () => {
    const span: TraceSpan = {
      type: `span`,
      name: `action 'Linking protoc'`,
      declaredCategories: [`critical path component`],
      thread: 0,
      start: 0,
      duration: 4_916_700,
    }

    expect(normalizeTraceEvent(span)).toStrictEqual({ ...span, async: true })
  })
})

describe(`gaugeMetric`, () => {
  const { gaugeMetric } = bazelOriginSpec

  test.each([`Memory usage (Bazel)`, `Total worker memory usage`])(
    `%s is in mebibytes`,
    gauge => {
      expect(gaugeMetric(gauge)).toBe(MEGABYTES_METRIC)
    },
  )

  test.each([`CPU usage (total)`, `Memory pressure stall level`])(
    `%s keeps the format's unit`,
    gauge => {
      expect(gaugeMetric(gauge)).toBeUndefined()
    },
  )
})

describe(`matchEntry`, () => {
  const { matchEntry } = bazelOriginSpec

  test.each([
    [
      `a Java object without its identity hash`,
      `com.google.Manager$Listener@29d08700.phaseStarting`,
      `com.google.Manager$Listener.phaseStarting`,
    ],
    [
      `a file without the output base's hash`,
      `/cache/_bazel_user/0123456789abcdef0123456789abcdef/external/rules_cc+/defs.bzl`,
      `/cache/_bazel_user/external/rules_cc+/defs.bzl`,
    ],
  ])(`matches an event named after %s`, (_, name, matchedName) => {
    expect(matchEntry({ name })).toStrictEqual({ name: matchedName })
  })

  test.each([
    [
      `registry's module file without the module's version`,
      `https://bcr.bazel.build/modules/rules_cc/0.2.17/MODULE.bazel`,
      `https://bcr.bazel.build/modules/rules_cc/MODULE.bazel`,
    ],
    [
      `local registry's module file without the module's version`,
      `file:///src/registry/modules/rules_cc/0.2.17/MODULE.bazel`,
      `file:///src/registry/modules/rules_cc/MODULE.bazel`,
    ],
    [
      `file without the output base's hash`,
      `file:///cache/_bazel_user/0123456789abcdef0123456789abcdef/external/rules_cc+/defs.bzl`,
      `file:///cache/_bazel_user/external/rules_cc+/defs.bzl`,
    ],
  ])(`matches a %s`, (_, url, location) => {
    expect(matchEntry(absoluteEntry(`f`, url))).toStrictEqual({ location })
  })

  test(`matches an event naming a module version by its whole name`, () => {
    expect(
      matchEntry({ name: `fetch module file: jq.bzl@0.6.1` }),
    ).toBeUndefined()
  })
})
