import { decodeUtf8Lines, decodeUtf8LinesAsync } from '../helpers/bytes.ts'
import type { ParsedInput } from '../modalities/registry.ts'
import type { RecordTally } from './spec.ts'

/** Builds a line-based format's parsed inputs from its lines, in order. */
type LineBuilder<Input> = {
  addLine: (line: string) => void
  build: () => Input[]
}

/** The parse functions of a format whose input is UTF-8 lines. */
export const lineParsers = <Input extends ParsedInput>(
  Builder: new (recordTally: RecordTally) => LineBuilder<Input>,
): {
  parse: (bytes: Uint8Array, recordTally: RecordTally) => Input[]
  parseAsync: (
    stream: ReadableStream<Uint8Array>,
    recordTally: RecordTally,
  ) => Promise<Input[]>
} => ({
  parse: (bytes, recordTally) => {
    const builder = new Builder(recordTally)
    for (const line of decodeUtf8Lines(bytes)) {
      builder.addLine(line)
    }
    return builder.build()
  },
  parseAsync: async (stream, recordTally) => {
    const builder = new Builder(recordTally)
    for await (const line of decodeUtf8LinesAsync(stream)) {
      builder.addLine(line)
    }
    return builder.build()
  },
})
