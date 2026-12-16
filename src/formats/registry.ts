import { callgrindFormatSpec } from './callgrind/index.ts'
import { collapsedFormatSpec } from './collapsed/index.ts'
import { dhatFormatSpec } from './dhat/index.ts'
import { geckoProfileFormatSpec } from './firefox/gecko-profile/index.ts'
import { firefoxProcessedProfileFormatSpec } from './firefox/processed-profile/index.ts'
import { gcdumpFormatSpec } from './gcdump/index.ts'
import { ghcEventlogFormatSpec } from './ghc/eventlog/index.ts'
import { ghcJsonProfileFormatSpec } from './ghc/json-profile/index.ts'
import { hotspotGcLogFormatSpec } from './hotspot-gc-log/index.ts'
import { hprofFormatSpec } from './hprof/index.ts'
import { jfrFormatSpec } from './jfr/index.ts'
import { jscHeapSnapshotFormatSpec } from './jsc-heap-snapshot/index.ts'
import { massifFormatSpec } from './massif/index.ts'
import { memrayFormatSpec } from './memray/index.ts'
import { nettraceFormatSpec } from './nettrace/index.ts'
import { perfFormatSpec } from './perf/index.ts'
import { pprofFormatSpec } from './pprof/index.ts'
import { pstatsFormatSpec } from './pstats/index.ts'
import { sampleFormatSpec } from './sample/index.ts'
import type { FormatSpec } from './spec.ts'
import { speedscopeFormatSpec } from './speedscope/index.ts'
import { spiderMonkeyHeapSnapshotFormatSpec } from './spidermonkey-heap-snapshot/index.ts'
import { stackprofFormatSpec } from './stackprof/index.ts'
import { systingFormatSpec } from './systing/index.ts'
import { traceEventFormatSpec } from './trace-event/index.ts'
import { v8CpuProfileFormatSpec } from './v8/cpu-profile/index.ts'
import { v8HeapProfileFormatSpec } from './v8/heap-profile/index.ts'
import { v8HeapSnapshotFormatSpec } from './v8/heap-snapshot/index.ts'
import { v8LogFormatSpec } from './v8/log/index.ts'
import { v8TraceOutputFormatSpec } from './v8/trace-output/index.ts'
import { webkitTimelineRecordingFormatSpec } from './webkit-timeline-recording/index.ts'
import { xhprofFormatSpec } from './xhprof/index.ts'

/**
 * Every supported format's spec, in the order detection tries them.
 *
 * Put a format before any other whose `matches` accepts its inputs. Keep the
 * rest sorted by ID.
 */
export const formatSpecs = [
  callgrindFormatSpec,
  // Collapsed accepts any line ending in an integer, such as a HotSpot log's
  // first one, `CardTable entry size: 512`, or the space and number in a V8 log.
  hotspotGcLogFormatSpec,
  v8LogFormatSpec,
  v8TraceOutputFormatSpec,
  collapsedFormatSpec,
  dhatFormatSpec,
  firefoxProcessedProfileFormatSpec,
  gcdumpFormatSpec,
  geckoProfileFormatSpec,
  ghcEventlogFormatSpec,
  ghcJsonProfileFormatSpec,
  hprofFormatSpec,
  jfrFormatSpec,
  jscHeapSnapshotFormatSpec,
  massifFormatSpec,
  memrayFormatSpec,
  nettraceFormatSpec,
  perfFormatSpec,
  pprofFormatSpec,
  pstatsFormatSpec,
  sampleFormatSpec,
  speedscopeFormatSpec,
  spiderMonkeyHeapSnapshotFormatSpec,
  stackprofFormatSpec,
  systingFormatSpec,
  traceEventFormatSpec,
  v8CpuProfileFormatSpec,
  v8HeapProfileFormatSpec,
  v8HeapSnapshotFormatSpec,
  webkitTimelineRecordingFormatSpec,
  xhprofFormatSpec,
] as const satisfies readonly FormatSpec[]

export type RegisteredFormatSpec = (typeof formatSpecs)[number]

export type Format = RegisteredFormatSpec[`id`]

// `Object.fromEntries` loses the relation between an ID and its spec.
// eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
export const formatToSpec = Object.fromEntries(
  formatSpecs.map(formatSpec => [formatSpec.id, formatSpec]),
) as { [C in RegisteredFormatSpec as C[`id`]]: C }

/** Every supported format's ID, sorted for display. */
export const formats = formatSpecs.map(formatSpec => formatSpec.id).sort()
