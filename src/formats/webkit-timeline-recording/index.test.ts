import { describe, expect, test } from 'vitest'
import {
  selfTimeTables,
  totalTimeTables,
} from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { expectWarnings, linesTables, summaryLines } from '../../testing.ts'
import { convertJsonToMd } from '../testing.ts'
import { webkitTimelineRecordingFormatSpec } from './index.ts'
import { makeWebKitRecording, makeWebKitStackFrame } from './testing.ts'

describe(`matches`, () => {
  test.each([
    {
      scenario: `the legacy layout`,
      json: {
        version: 1,
        recording: { sampleStackTraces: [], sampleDurations: [] },
      },
    },
    {
      scenario: `the samples layout Web Inspector now writes`,
      json: {
        version: 1,
        recording: { samples: [{ stackTraces: [], durations: [] }] },
      },
    },
    {
      scenario: `an empty samples list`,
      json: { version: 1, recording: { samples: [] } },
    },
    {
      scenario: `a version other than 1`,
      json: {
        version: 2,
        recording: { sampleStackTraces: [], sampleDurations: [] },
      },
    },
  ])(`accepts $scenario`, ({ json }) => {
    expect(webkitTimelineRecordingFormatSpec.matches(json)).toBe(true)
  })

  test.each([
    { scenario: `null`, json: null },
    { scenario: `a non-object`, json: 42 },
    {
      scenario: `a missing version`,
      json: { recording: { sampleStackTraces: [], sampleDurations: [] } },
    },
    { scenario: `a null recording`, json: { version: 1, recording: null } },
    {
      scenario: `missing sampleStackTraces`,
      json: { version: 1, recording: { sampleDurations: [] } },
    },
    {
      scenario: `a samples list of another tool's shape`,
      json: { version: 1, recording: { samples: [{ value: 3 }] } },
    },
  ])(`rejects $scenario`, ({ json }) => {
    expect(webkitTimelineRecordingFormatSpec.matches(json)).toBe(false)
  })
})

describe(`convert`, () => {
  test(`reads a stack trace's frames from the leaf to the root, defined at their positions`, () => {
    const recording = makeWebKitRecording({
      sampleStackTraces: [
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `work`,
              url: `file:///project/src/index.ts`,
              line: 10,
            }),
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `work`,
              url: `file:///project/src/index.ts`,
              line: 10,
            }),
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
      ],
      sampleDurations: [0.01, 0.02, 0.005],
    })

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `85.7%`,
          Time: `30.0ms`,
          Samples: `2`,
          Function: `work`,
          Location: `./src/index.ts:10:1`,
        },
        {
          '%': `14.3%`,
          Time: `5.0ms`,
          Samples: `1`,
          Function: `main`,
          Location: `./src/index.ts:1:1`,
        },
      ],
    ])
    expect(totalTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `35.0ms`,
          Samples: `3`,
          Function: `main`,
          Location: `./src/index.ts:1:1`,
        },
        {
          '%': `85.7%`,
          Time: `30.0ms`,
          Samples: `2`,
          Function: `work`,
          Location: `./src/index.ts:10:1`,
        },
      ],
    ])
  })

  test(`aggregates the samples layout's targets into one profile`, () => {
    const frame = makeWebKitStackFrame({
      name: `work`,
      url: `file:///project/src/index.ts`,
      line: 10,
    })
    const recording = {
      version: 1,
      recording: {
        samples: [
          {
            stackTraces: [{ stackFrames: [frame] }],
            durations: [0.01],
          },
          {
            stackTraces: [{ stackFrames: [frame] }],
            durations: [0.03],
          },
        ],
      },
    }

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `40.0ms`,
          Samples: `2`,
          Function: `work`,
          Location: `./src/index.ts:10:1`,
        },
      ],
    ])
  })

  test.each([
    {
      scenario: `its start to its end`,
      discontinuities: [],
      duration: `6.00s`,
    },
    {
      scenario: `its start to its end without the time it was stopped`,
      discontinuities: [{ startTime: 12, endTime: 13.5 }],
      duration: `4.50s`,
    },
    {
      scenario: `its start to its end when it recorded nothing after resuming`,
      discontinuities: [{ startTime: 16, endTime: 20 }],
      duration: `6.00s`,
    },
  ])(`states the time from $scenario`, ({ discontinuities, duration }) => {
    const { version, recording } = makeWebKitRecording({
      sampleStackTraces: [
        { stackFrames: [makeWebKitStackFrame({ name: `work`, url: `` })] },
      ],
      sampleDurations: [0.01],
    })

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      {
        version,
        recording: {
          ...recording,
          startTime: 10,
          endTime: 16,
          discontinuities,
        },
      },
      normalizeProfileToMdOptions({}),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 10.0ms over 1 sample (10.0ms per sample) in a ${duration} recording.`,
    ])
  })

  test(`counts a sample with no frames`, () => {
    const recording = makeWebKitRecording({
      sampleStackTraces: [
        { stackFrames: [] },
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
      ],
      sampleDurations: [0.1, 0.05],
    })

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 150.0ms over 2 samples (75.0ms per sample).`,
    ])
  })

  test(`skips samples without a duration, with a warning`, () => {
    const frame = makeWebKitStackFrame({
      name: `main`,
      url: `file:///project/src/index.ts`,
    })
    const recording = {
      version: 1,
      recording: {
        samples: [
          {
            stackTraces: [{ stackFrames: [frame] }],
            durations: [0.05],
          },
          {
            stackTraces: [
              { stackFrames: [frame] },
              { stackFrames: [frame] },
              { stackFrames: [frame] },
            ],
            durations: [0.05],
          },
        ],
      },
    }

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 100.0ms over 2 samples (50.0ms per sample).`,
    ])
    expectWarnings([`warn: skipped 2 samples without a duration`])
  })

  test(`skips a target and a sample of another shape, with a warning`, () => {
    const frame = makeWebKitStackFrame({
      name: `main`,
      url: `file:///project/src/index.ts`,
    })
    const recording = {
      version: 1,
      recording: {
        samples: [
          {
            stackTraces: [
              { stackFrames: [frame] },
              { stackFrames: [frame, { name: `work` }] },
              null,
              { stackFrames: [frame] },
            ],
            durations: [0.05, 0.05, 0.05, `0.05`],
          },
          null,
        ],
      },
    }

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({ baseURL: `/project/` }),
    )

    expect(summaryLines(md)).toStrictEqual([
      `Spent 50.0ms over 1 sample (50.0ms per sample).`,
    ])
    expectWarnings([
      `warn: skipped 2 samples of another shape`,
      `warn: skipped 1 sample without a duration`,
      `warn: skipped 1 target of another shape`,
    ])
  })

  test(`a frame with an empty URL has no location`, () => {
    const recording = makeWebKitRecording({
      sampleStackTraces: [
        {
          stackFrames: [
            {
              sourceID: `0`,
              name: `nativeFunc`,
              line: -1,
              column: -1,
              url: ``,
            },
          ],
        },
      ],
      sampleDurations: [0.01],
    })

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({
        showEntry: () => true,
      }),
    )

    expect(selfTimeTables(md)).toStrictEqual([
      [
        {
          '%': `100.0%`,
          Time: `10.0ms`,
          Samples: `1`,
          Function: `nativeFunc`,
          Location: `<unknown>`,
        },
      ],
    ])
  })

  test(`reads a leaf frame's expressionLocation as its executing line`, () => {
    // `main` calls `work`; samples hit different lines within `work`'s body
    const recording = makeWebKitRecording({
      sampleStackTraces: [
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `work`,
              url: `file:///project/src/index.ts`,
              line: 10,
              expressionLocation: { line: 12, column: 1 },
            }),
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
        {
          stackFrames: [
            makeWebKitStackFrame({
              name: `work`,
              url: `file:///project/src/index.ts`,
              line: 10,
              expressionLocation: { line: 15, column: 1 },
            }),
            makeWebKitStackFrame({
              name: `main`,
              url: `file:///project/src/index.ts`,
            }),
          ],
        },
      ],
      sampleDurations: [0.01, 0.02],
    })

    const md = convertJsonToMd(
      webkitTimelineRecordingFormatSpec,
      recording,
      normalizeProfileToMdOptions({
        baseURL: `/project/`,
      }),
    )

    expect(linesTables(md, `work`)).toStrictEqual([
      [
        {
          '%': `66.7%`,
          Time: `20.0ms`,
          Samples: `1`,
          Location: `./src/index.ts:15`,
        },
        {
          '%': `33.3%`,
          Time: `10.0ms`,
          Samples: `1`,
          Location: `./src/index.ts:12`,
        },
      ],
    ])
  })
})
