import type { BinaryFormatSpec } from '../spec.ts'
import { matchesPstats } from './matches.ts'
import { parsePstats } from './parse.ts'

export const pstatsFormatSpec = {
  id: `pstats`,
  title: `pstats`,
  extension: `pstats`,
  // Yappi's documentation names its files `.pstat`. CProfile's `.prof` is left
  // out, because pprof and GHC profiles have it too.
  filenamePattern: /\.(?:cprof|cprofile|pstat)$/u,
  languages: [`python`],
  // Python's `pstats` documentation defines the file as what its own profilers
  // write, and cProfile is the one it recommends. The parser sets an origin hint
  // where the file's values identify another writer.
  fallbackOrigin: `cprofile`,
  type: `binary`,
  matches: matchesPstats,
  parse: parsePstats,
} as const satisfies BinaryFormatSpec
