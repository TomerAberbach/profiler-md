import { describe, expect, test } from 'vitest'
import { profileToMd } from '../../formats/index.ts'
import { encodeLines } from '../../formats/testing.ts'
import { makeV8CallFrame } from '../../formats/v8/cpu-profile/testing.ts'
import type { TraceEvent } from '../../modalities/trace/type.ts'
import { expectLogs, ORIGIN_CANDIDATES_LOG } from '../../testing.ts'
import { absoluteEntry, relativeEntry } from '../testing.ts'
import { webpackOriginSpec } from './webpack.ts'

describe(`detection`, () => {
  test(`detects webpack over the Node.js entries of its CPU profile`, () => {
    const started = {
      ph: `I`,
      name: `TracingStartedInPage`,
      ts: 0,
      args: { data: { frames: [{ frame: `0xfff`, url: `webpack` }] } },
    }
    const cpuProfile = {
      ph: `I`,
      name: `CpuProfile`,
      ts: 1000,
      args: {
        data: {
          cpuProfile: {
            nodes: [
              {
                id: 1,
                hitCount: 1,
                callFrame: makeV8CallFrame(`emit`, `node:events`),
              },
            ],
            startTime: 0,
            endTime: 1000,
          },
        },
      },
    }

    profileToMd(
      encodeLines([
        JSON.stringify([
          started,
          { ph: `X`, name: `TerserPlugin`, ts: 0, dur: 1000 },
          cpuProfile,
        ]),
      ]),
    )

    expectLogs([
      `info: detected format: trace-event`,
      ORIGIN_CANDIDATES_LOG,
      `info: detected origin: webpack`,
      `debug: webpack is marked by the event TracingStartedInPage`,
    ])
  })
})

describe(`isMarkerTraceEvent`, () => {
  const { isMarkerTraceEvent } = webpackOriginSpec

  test.each([
    { url: `webpack`, expected: true },
    { url: `https://example.com/`, expected: false },
  ])(`a page at $url is a marker: $expected`, ({ url, expected }) => {
    expect(
      isMarkerTraceEvent({
        type: `instant`,
        name: `TracingStartedInPage`,
        arguments: { data: { frames: [{ url }] } },
      }),
    ).toBe(expected)
  })
})

describe(`categorizeFunction`, () => {
  test.each([
    {
      scenario: `a Node.js module`,
      entry: absoluteEntry(`emit`, `node:events`),
      expected: `stdlib`,
    },
    {
      scenario: `an installed package`,
      entry: relativeEntry(`parse`, `node_modules/webpack/lib/Parser.js`),
      expected: `third-party`,
    },
    {
      scenario: `the project's configuration`,
      entry: relativeEntry(`configure`, `webpack.config.js`),
      expected: `ours`,
    },
  ])(`$scenario is $expected`, ({ entry, expected }) => {
    expect(webpackOriginSpec.categorizeFunction(entry)).toBe(expected)
  })
})

describe(`categorizeTraceEvent`, () => {
  test.each([
    [`JavascriptParser`, `parsing`],
    [`ESMImportDependencyParserPlugin`, `parsing`],
    [`TerserPlugin`, `compilation`],
    [`ParserlessPlugin`, `compilation`],
  ])(`%s is %s`, (name, expected) => {
    expect(webpackOriginSpec.categorizeTraceEvent({ type: `span`, name })).toBe(
      expected,
    )
  })
})

describe(`normalizeTraceEvent`, () => {
  const { normalizeTraceEvent } = webpackOriginSpec

  const span = (name: string): TraceEvent => ({ type: `span`, name })

  test.each([
    `TracingStartedInPage`,
    `TracingStartedInBrowser`,
    `TaskQueueManager::ProcessTaskFromWorkQueue`,
    `EvaluateScript`,
  ])(`drops %s, which only Chrome DevTools reads`, name => {
    expect(normalizeTraceEvent(span(name))).toBeNull()
  })

  test(`keeps a plugin's span`, () => {
    const event = span(`TerserPlugin`)

    expect(normalizeTraceEvent(event)).toBe(event)
  })
})

describe(`matchEntry`, () => {
  test(`strips serialize-javascript's random ID from a regex's name`, () => {
    expect(
      webpackOriginSpec.matchEntry({
        name: String.raw`RegExp: (\\)?"@__(F|R)-46f1321b7bddba121cbb2870c651a9-(\d+)__@"`,
      }),
    ).toStrictEqual({ name: String.raw`RegExp: (\\)?"@__(F|R)--(\d+)__@"` })
  })

  test(`keeps a hexadecimal run in another regex's name`, () => {
    expect(
      webpackOriginSpec.matchEntry({
        name: `RegExp: -46f1321b7bddba121cbb2870c651a9-`,
      }),
    ).toBeUndefined()
  })
})
