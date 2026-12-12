import { describe, expect, test } from 'vitest'
import type { CallStackProfile } from '../modalities/call-stack-profile/index.ts'
import { selfSamplesTables } from '../modalities/call-stack-profile/testing.ts'
import { SAMPLES } from '../modalities/metrics.ts'
import { normalizeProfileToMdOptions } from '../options.ts'
import { expectLogs, ORIGIN_CANDIDATES_LOG, profileTitles } from '../testing.ts'
import { diffProfiles, profileToMd } from './index.ts'
import { makeJfr } from './jfr/testing.ts'
import type { JsonFormatSpec } from './spec.ts'
import { convertJsonToMd } from './testing.ts'
import {
  makeV8Node,
  makeV8Snapshot,
  NODE_TYPE_SYNTHETIC,
} from './v8/heap-snapshot/testing.ts'

describe(`origin detection`, () => {
  test(`resolves one origin for all parsed inputs from any parsed input's marker entry`, () => {
    // Only the first parsed input contains an async-profiler marker entry, a
    // slash-form `java/*` stdlib frame. The second parsed input's frames are in
    // a separate array with no marker entries, but its collapsed name still
    // splits into method and declaring class under the origin detected from the
    // first.
    const markerProfile: CallStackProfile = {
      type: `call-stack-profile`,
      frames: [
        { name: `java/util/HashMap.put` },
        { name: `com/example/Main.main` },
      ],
      metrics: [],
      countMetric: SAMPLES,
      observations: [{ values: [], frameIndices: [0, 1] }],
    }
    const markerlessProfile: CallStackProfile = {
      type: `call-stack-profile`,
      frames: [{ name: `com/example/Widget.render` }],
      metrics: [],
      countMetric: SAMPLES,
      observations: [{ values: [], frameIndices: [0] }],
    }
    const formatSpec: JsonFormatSpec = {
      id: `multi`,
      title: `Multi-profile test format`,
      extension: `multi.json`,
      languages: [],
      fallbackOrigin: `unknown`,
      type: `json`,
      matches: () => true,
      parse: () => [markerProfile, markerlessProfile],
    }
    const options = normalizeProfileToMdOptions({ baseURL: null })

    const md = convertJsonToMd(formatSpec, {}, options, `collapsed`)

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `put`,
          Location: `java.util.HashMap`,
        },
      ],
      [
        {
          '%': `100.0%`,
          Samples: `1`,
          Function: `render`,
          Location: `com.example.Widget`,
        },
      ],
    ])
  })

  test(`logs the format's candidate origins in priority order`, () => {
    profileToMd({ data: `main 1\n`, format: `collapsed` })

    // Other origins can be registered anywhere in the list.
    const tachyonBeforeRbspy = /: (?:.+, )?tachyon, (?:.+, )?rbspy(?:, |$)/u
    expectLogs([
      `info: specified format: collapsed`,
      expect.stringMatching(tachyonBeforeRbspy),
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
    ])
  })

  test(`logs the entry that marks the detected origin`, () => {
    profileToMd({ data: `java/util/HashMap.put 1\n`, format: `collapsed` })

    expectLogs([
      `info: specified format: collapsed`,
      ORIGIN_CANDIDATES_LOG,
      `info: detected origin: async-profiler`,
      `debug: async-profiler is marked by the entry java/util/HashMap.put`,
    ])
  })

  test(`logs the fallback origin when no entry marks another`, () => {
    profileToMd({ data: `main 1\n`, format: `collapsed` })

    expectLogs([
      `info: specified format: collapsed`,
      ORIGIN_CANDIDATES_LOG,
      `info: fallback origin: unknown`,
      `debug: no entry marked another origin`,
    ])
  })

  test(`logs the specified origin`, () => {
    profileToMd({ data: `main 1\n`, format: `collapsed`, origin: `rbspy` })

    expectLogs([
      `info: specified format: collapsed`,
      `info: specified origin: rbspy`,
    ])
  })
})

describe(`pairing a diff's profiles`, () => {
  test(`pairs profiles by what they measure, and warns about and explains the rest`, () => {
    const md = diffProfiles(
      jfrRecording([`cpu`, `lock`]),
      jfrRecording([`cpu`, `alloc`]),
    )

    expect(profileTitles(md)).toStrictEqual([`Sampling profile diff`])
    expectLogs([
      `info: detected format: jfr`,
      ORIGIN_CANDIDATES_LOG,
      `info: detected origin: async-profiler`,
      `debug: async-profiler is named by the format's metadata`,
      `info: detected format: jfr`,
      ORIGIN_CANDIDATES_LOG,
      `info: detected origin: async-profiler`,
      `debug: async-profiler is named by the format's metadata`,
      `debug: the base sampling profile and the current allocated heap profile do not pair: cannot diff profiles with no metrics in common`,
      `debug: the base lock contention profile and the current sampling profile do not pair: cannot diff profiles with no metrics in common`,
      `debug: the base lock contention profile and the current allocated heap profile do not pair: cannot diff profiles with no metrics in common`,
      `warn: diff omits profiles only the base side records, got: lock contention profile`,
      `warn: diff omits profiles only the current side records, got: allocated heap profile`,
    ])
  })

  const callStackProfile = `main 1\n`
  const heapSnapshot = JSON.stringify(
    makeV8Snapshot({
      nodeCount: 1,
      edgeCount: 0,
      nodes: makeV8Node({
        type: NODE_TYPE_SYNTHETIC,
        name: 0,
        id: 1,
        selfSize: 0,
        edgeCount: 0,
      }),
      edges: [],
      strings: [``],
    }),
  )

  test.each([
    {
      base: callStackProfile,
      current: heapSnapshot,
      reason: `cannot diff a call stack profile against a heap snapshot`,
    },
    {
      base: heapSnapshot,
      current: callStackProfile,
      reason: `cannot diff a heap snapshot against a call stack profile`,
    },
  ])(
    `throws why each side's only profile does not pair: $reason`,
    ({ base, current, reason }) => {
      expect(() => diffProfiles(base, current)).toThrow(reason)
    },
  )

  test(`throws that a side has no profiles when the other has some`, () => {
    const empty = JSON.stringify({
      $schema: `https://www.speedscope.app/file-format-schema.json`,
      shared: { frames: [] },
      profiles: [],
    })

    expect(() => diffProfiles(`main 1\n`, empty)).toThrow(
      `cannot diff inputs with no profiles in common, got: sampling profile in the base and no profiles in the current`,
    )
  })

  test(`throws each side's profiles when none of several pair`, () => {
    expect(() =>
      diffProfiles(
        jfrRecording([`cpu`, `lock`]),
        jfrRecording([`alloc`, `live`]),
      ),
    ).toThrow(
      `cannot diff inputs with no profiles in common, got: sampling profile and lock contention profile in the base and allocated heap profile and retained heap profile in the current`,
    )
  })

  test(`states a profile name with a line ending on one line when none of several pair`, () => {
    const profilesIn = (...units: string[]): string =>
      JSON.stringify({
        $schema: `https://www.speedscope.app/file-format-schema.json`,
        profiles: units.map(unit => ({
          type: `sampled`,
          name: `P`,
          unit,
          samples: [[0]],
          weights: [10],
        })),
        shared: { frames: [{ name: `main` }] },
      })

    expect(() =>
      diffProfiles(
        profilesIn(`a\nerror: x`, `u`),
        profilesIn(`c\n  hint: y`, `v`),
      ),
    ).toThrow(
      `cannot diff inputs with no profiles in common, got: a error: x profile and u profile in the base and c hint: y profile and v profile in the current`,
    )
  })
})

/** A JFR recording with one event of each of {@link types}, all in one method. */
const jfrRecording = (types: (`cpu` | `lock` | `alloc` | `live`)[]) =>
  makeJfr({
    methods: [{ name: `work`, className: `com.example.W` }],
    stackTraces: [{ frames: [{ method: 0, line: 4 }] }],
    events: types.map(type => ({ type, stack: 0, value: 5_000_000 })),
  })
