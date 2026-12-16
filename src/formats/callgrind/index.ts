import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesCallgrind } from './matches.ts'
import { CallgrindProfileBuilder } from './parse.ts'

export const callgrindFormatSpec = {
  id: `callgrind`,
  title: `Callgrind`,
  extension: `callgrind`,
  // Valgrind appends the process ID, then a dump's number and thread ID, see
  // https://valgrind.org/docs/manual/cl-manual.html. Xdebug writes
  // `cachegrind.out.<pid>`, see https://xdebug.org/docs/profiler.
  // memprof writes `memprof.callgrind.<timestamp>` at the memory limit, see
  // https://github.com/arnaud-lb/php-memory-profiler/blob/3.1.0/memprof.c#L839-L852.
  filenamePattern: /^(?:(?:cache|call)grind\.out|memprof\.callgrind)(?:\.|$)/u,
  languages: [`c`, `php`, `ruby`],
  // Valgrind's callgrind tool defines the format, and other profilers (e.g.
  // rbspy) export it to match. The parser sets an origin hint from the file's
  // `creator:` header.
  fallbackOrigin: `valgrind`,
  type: `binary`,
  matches: matchesCallgrind,
  ...lineParsers(CallgrindProfileBuilder),
} as const satisfies BinaryFormatSpec
