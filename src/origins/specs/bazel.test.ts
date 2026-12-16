import { describe, expect, test } from 'vitest'
import { MEGABYTES_METRIC } from '../../modalities/metrics.ts'
import type { TraceSpan } from '../../modalities/trace/type.ts'
import { bazelOriginSpec } from './bazel.ts'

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

  test(`matches an event naming a module version by its whole name`, () => {
    expect(
      matchEntry({ name: `fetch module file: jq.bzl@0.6.1` }),
    ).toBeUndefined()
  })
})
