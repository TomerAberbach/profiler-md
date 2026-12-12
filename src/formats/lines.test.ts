import { expect, test } from 'vitest'
import { streamOf } from '../helpers/testing.ts'
import type { CallStackProfile } from '../modalities/call-stack-profile/index.ts'
import { SAMPLES } from '../modalities/metrics.ts'
import { lineParsers } from './lines.ts'
import { noopRecordTally } from './testing.ts'

/** Builds a profile with a frame named after each line. */
class FramePerLineBuilder {
  readonly #lines: string[] = []

  public addLine(line: string): void {
    this.#lines.push(line)
  }

  public build(): CallStackProfile[] {
    return [
      {
        type: `call-stack-profile`,
        frames: this.#lines.map(name => ({ name })),
        metrics: [],
        countMetric: SAMPLES,
        observations: [],
      },
    ]
  }
}

const { parse, parseAsync } = lineParsers(FramePerLineBuilder)

const encode = (text: string): Uint8Array => new TextEncoder().encode(text)

const profiles = [
  {
    type: `call-stack-profile`,
    frames: [{ name: `first` }, { name: `second` }],
    metrics: [],
    countMetric: SAMPLES,
    observations: [],
  },
]

test(`parse builds the inputs from the lines in order`, () => {
  expect(parse(encode(`first\nsecond`), noopRecordTally)).toStrictEqual(
    profiles,
  )
})

test(`parseAsync builds the same inputs from a stream split within a line`, async () => {
  const stream = streamOf(encode(`fir`), encode(`st\nsecond`))

  await expect(parseAsync(stream, noopRecordTally)).resolves.toStrictEqual(
    profiles,
  )
})
