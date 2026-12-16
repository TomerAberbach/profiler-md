import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'
import {
  normalizeV8TraceEvent,
  v8TraceEventCategory,
} from '../v8-trace-events.ts'

/**
 * V8's shell, which traces the engine outside any embedder.
 *
 * Its events are V8's own, which Node.js and Chrome write too, so none is a
 * marker. The Trace Event Format parser passes on the origin as a hint where
 * V8's trace writer wrote the events of a process with no name.
 *
 * @see https://v8.dev/docs/trace
 */
export const d8OriginSpec = {
  id: `d8`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  categorizeEntry: categorizeGenericEntry,
  categorizeTraceEvent: v8TraceEventCategory,
  normalizeTraceEvent: normalizeV8TraceEvent,
} as const satisfies OriginSpec
