import type { BinaryFormatSpec } from '../spec.ts'
import { matchesGcdump } from './matches.ts'
import { parseGcdump } from './parse.ts'

export const gcdumpFormatSpec = {
  id: `gcdump`,
  title: `.NET GC dump`,
  extension: `gcdump`,
  languages: [`csharp`],
  // PerfView defines the format, and `dotnet-gcdump` writes it with a copy of
  // PerfView's code.
  fallbackOrigin: `dotnet-gcdump`,
  type: `binary`,
  matches: matchesGcdump,
  parse: parseGcdump,
} as const satisfies BinaryFormatSpec
