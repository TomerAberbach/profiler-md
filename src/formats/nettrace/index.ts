import type { BinaryFormatSpec } from '../spec.ts'
import { matchesNettrace } from './matches.ts'
import { parseNettrace } from './parse.ts'

export const nettraceFormatSpec = {
  id: `nettrace`,
  title: `.NET trace`,
  extension: `nettrace`,
  languages: [`csharp`],
  // The .NET runtime defines the format and writes the stream, which
  // `dotnet-trace` copies to a file without adding anything that identifies it.
  fallbackOrigin: `dotnet-trace`,
  type: `binary`,
  matches: matchesNettrace,
  parse: parseNettrace,
} as const satisfies BinaryFormatSpec
