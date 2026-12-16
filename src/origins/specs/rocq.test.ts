import { describe, expect, test } from 'vitest'
import { span } from '../../modalities/trace/testing.ts'
import { rocqOriginSpec } from './rocq.ts'

describe(`isMarkerTraceEvent`, () => {
  const { isMarkerTraceEvent } = rocqOriginSpec

  test(`marks the span of the whole run`, () => {
    expect(
      isMarkerTraceEvent(
        span(`process`, { arguments: { fname: `profile.json` } }),
      ),
    ).toBe(true)
  })

  test.each([
    [`a process span with no filename`, span(`process`)],
    [
      `another span with a filename`,
      span(`compile`, { arguments: { fname: `main.c` } }),
    ],
  ])(`does not mark %s`, (_, event) => {
    expect(isMarkerTraceEvent(event)).toBe(false)
  })
})

describe(`categorizeTraceEvent`, () => {
  const { categorizeTraceEvent } = rocqOriginSpec

  test.each([
    [`parse_command`, `parsing`],
    [`process`, `compilation`],
    [`command`, `compilation`],
    [`pretyping`, `compilation`],
    [`kernel`, `compilation`],
    [`vm_compile`, `compilation`],
  ])(`%s is %s`, (name, category) => {
    expect(categorizeTraceEvent(span(name))).toBe(category)
  })
})

describe(`normalizeTraceEvent`, () => {
  const { normalizeTraceEvent } = rocqOriginSpec

  test(`turns the counters into amounts and keeps the other arguments`, () => {
    const normalized = normalizeTraceEvent(
      span(`command`, {
        arguments: {
          line: `2`,
          subtimes: { kernel: `002ms 534us, 15 calls` },
          major_words: `7.13E+04 w`,
          minor_words: `44 w`,
          major_collect: 0,
          minor_collect: 3,
          instr: 1500,
        },
      }),
    )

    expect(normalized).toMatchObject({
      attributes: [
        { key: `major_words`, value: { amount: 71_300 } },
        { key: `minor_words`, value: { amount: 44 } },
        { key: `major_collect`, value: { amount: 0 } },
        { key: `minor_collect`, value: { amount: 3 } },
        { key: `instr`, value: { amount: 1500 } },
      ],
      arguments: {
        line: `2`,
        subtimes: { kernel: `002ms 534us, 15 calls` },
      },
    })
  })

  test.each([
    [`Chars 43 - 49 [Proof.] `, `Proof.`],
    [
      `Chars 0 - 33 [Notation~"[~x~]"~:=~(cons~x~nil).] `,
      `Notation~"[~x~]"~:=~(cons~x~nil).`,
    ],
  ])(`drops a command's character range from its text: %s`, (cmd, value) => {
    const normalized = normalizeTraceEvent(
      span(`command`, { arguments: { cmd, major_words: `0 w` } }),
    )

    expect(normalized).toMatchObject({
      attributes: [
        { key: `cmd`, value },
        { key: `major_words`, value: { amount: 0 } },
      ],
    })
  })

  test(`reads the heap's size at the span's end`, () => {
    const normalized = normalizeTraceEvent(
      span(`command`, {
        start: 100,
        duration: 50,
        thread: 0,
        arguments: { major_words: `0 w`, heap_words: 1_000_000 },
      }),
    )

    expect(normalized).toMatchObject({
      readings: [
        { gauge: `Heap size`, thread: 0, time: 150, value: 1_000_000 },
      ],
    })
  })

  test.each([
    [`no arguments`, undefined],
    [`only the trace's filename`, { fname: `profile.json` }],
    [`another profiler's command`, { cmd: `cc -c main.c`, instr: 3 }],
  ])(`returns a span with %s unchanged`, (_, args) => {
    const event = span(`command`, { arguments: args })

    expect(normalizeTraceEvent(event)).toBe(event)
  })
})
