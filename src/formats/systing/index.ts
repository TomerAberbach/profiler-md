import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesSysting } from './matches.ts'
import { SystingProfileBuilder } from './parse.ts'

export const systingFormatSpec = {
  id: `systing`,
  title: `systing`,
  extension: `systing`,
  languages: [`c`, `python`, `rust`],
  fallbackOrigin: `systing`,
  type: `binary`,
  matches: matchesSysting,
  ...lineParsers(SystingProfileBuilder),
} as const satisfies BinaryFormatSpec
