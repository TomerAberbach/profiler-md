import { countMetricOf } from '../../modalities/metric.ts'
import type { Metric } from '../../modalities/metric.ts'
import { RETAINED_HEAP_METRIC } from '../../modalities/metrics.ts'
import {
  dropIncludedFile,
  matchPhpEntry,
  movePhpClosureLine,
  normalizePhpInternalFrame,
  phpFileFunctionCategory,
} from '../php.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The memprof extension, a memory profiler for PHP.
 *
 * Its entries contain no marker, so the parser detects it by the events it
 * records and passes an origin hint.
 */
export const memprofOriginSpec = {
  id: `memprof`,
  title: `memprof`,
  formats: [`callgrind`],
  isMarkerEntry: () => false,
  isOriginHint: hint => hint === `memprof`,
  metric: name => EVENT_METRICS.get(name),
  categorizeEntry: phpFileFunctionCategory,
  matchEntry: matchPhpEntry,
  // Memprof writes 1 for every line, see
  // https://github.com/arnaud-lb/php-memory-profiler/blob/3.1.0/memprof.c#L1423-L1530.
  selfCostLine: `unrecorded`,
  normalizeStackFrame: frame =>
    movePhpClosureLine(dropIncludedFile(normalizePhpInternalFrame(frame))),
} as const satisfies OriginSpec

/**
 * The size and the number of the blocks the program had not freed when memprof
 * wrote the profile, see
 * https://github.com/arnaud-lb/php-memory-profiler/blob/3.1.0/memprof.c#L1423-L1530.
 */
const EVENT_METRICS: ReadonlyMap<string, Metric> = new Map([
  [`Memory_Size_(bytes)`, RETAINED_HEAP_METRIC],
  [`BlocksCount`, countMetricOf(`retained block`, { improvement: `decrease` })],
])
