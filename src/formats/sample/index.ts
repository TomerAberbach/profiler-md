import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesSample } from './matches.ts'
import { SampleReportBuilder } from './parse.ts'

export const sampleFormatSpec = {
  id: `sample`,
  title: `macOS sample report`,
  extension: `sample.txt`,
  languages: [`c`, `swift`],
  // Only the `sample` tool of macOS writes the format.
  fallbackOrigin: `sample`,
  type: `binary`,
  matches: matchesSample,
  ...lineParsers(SampleReportBuilder),
} as const satisfies BinaryFormatSpec
