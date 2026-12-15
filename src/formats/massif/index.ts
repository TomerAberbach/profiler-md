import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesMassif } from './matches.ts'
import { MassifBuilder } from './parse.ts'

export const massifFormatSpec = {
  id: `massif`,
  title: `Massif`,
  extension: `massif`,
  // Valgrind appends the process ID, and then a number when the name exists.
  filenamePattern: /^massif\.out(?:\.|$)/u,
  languages: [`c`],
  fallbackOrigin: `valgrind`,
  type: `binary`,
  matches: matchesMassif,
  ...lineParsers(MassifBuilder),
} as const satisfies BinaryFormatSpec
