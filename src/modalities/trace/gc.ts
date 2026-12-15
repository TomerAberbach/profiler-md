import { BYTES_METRIC } from '../metrics.ts'
import type {
  TraceAttribute,
  TraceEventWithReadings,
  TraceReading,
  TraceSpan,
} from './type.ts'

/**
 * Builds the events of one garbage collection from {@link span}, so every
 * parser and origin that recognizes a collection gives it the same category,
 * attribute keys, and gauge names.
 */
export const gcEvents = ({
  span,
  cause,
  heapUsedBefore,
  heapUsedAfter,
  heapCapacityAfter,
  concurrent = false,
}: {
  span: TraceSpan

  /** Why the collection ran, as the profiler states it. */
  cause?: string

  /** The bytes in use when the collection started. */
  heapUsedBefore?: number

  /** The bytes in use when the collection ended. */
  heapUsedAfter?: number

  /** The bytes the heap could hold without growing when the collection ended. */
  heapCapacityAfter?: number

  /** Whether the collection ran beside the program instead of pausing it. */
  concurrent?: boolean
}): TraceEventWithReadings => {
  const attributes: TraceAttribute[] = [...(span.attributes ?? [])]
  if (cause !== undefined) {
    attributes.push({ key: `cause`, value: cause })
  }
  if (heapUsedBefore !== undefined && heapUsedAfter !== undefined) {
    attributes.push({
      key: `reclaimed`,
      value: {
        // A collection the heap grew during reclaimed nothing on balance.
        amount: Math.max(heapUsedBefore - heapUsedAfter, 0),
        metric: BYTES_METRIC,
      },
    })
  }

  const end =
    span.start === undefined || span.duration === undefined
      ? undefined
      : span.start + span.duration
  const readings: TraceReading[] = []
  if (heapUsedBefore !== undefined) {
    readings.push({
      type: `reading`,
      gauge: `Heap used before collection`,
      thread: span.thread,
      metric: BYTES_METRIC,
      time: span.start,
      value: heapUsedBefore,
    })
  }
  if (heapUsedAfter !== undefined) {
    readings.push({
      type: `reading`,
      gauge: `Heap used after collection`,
      thread: span.thread,
      metric: BYTES_METRIC,
      time: end,
      value: heapUsedAfter,
    })
  }
  if (heapCapacityAfter !== undefined) {
    readings.push({
      type: `reading`,
      gauge: `Heap capacity after collection`,
      thread: span.thread,
      metric: BYTES_METRIC,
      time: end,
      value: heapCapacityAfter,
    })
  }

  return {
    event: {
      ...span,
      category: concurrent ? `garbage-collection` : `garbage-collection-pause`,
      attributes,
    },
    readings,
  }
}
