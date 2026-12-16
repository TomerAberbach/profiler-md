import type { DeepReadonly } from '../helpers/types.ts'
import { gcEvents } from '../modalities/trace/gc.ts'
import type {
  TraceEvent,
  TraceEventCategory,
} from '../modalities/trace/type.ts'
import type { NormalizedTraceEvent } from './spec.ts'

/**
 * The category of a trace event V8 writes, whichever runtime embeds it, or
 * `undefined` for an event V8 does not write.
 *
 * V8 names a collector scope that runs on a helper thread `BACKGROUND`. Every
 * other scope of a collection runs on the thread it stopped.
 */
export const v8TraceEventCategory = ({
  type,
  name,
  declaredCategories,
}: DeepReadonly<Pick<TraceEvent, `type` | `name` | `declaredCategories`>>):
  TraceEventCategory | undefined => {
  if (declaredCategories?.includes(V8_GC_CATEGORY)) {
    return type === `span` &&
      name.startsWith(V8_GC_SCOPE_PREFIX) &&
      !name.includes(`BACKGROUND`)
      ? `garbage-collection-pause`
      : `garbage-collection`
  }
  if (V8_GC_PAUSES.has(name)) {
    return `garbage-collection-pause`
  }
  if (V8_PARSE_NAME.test(name)) {
    return `parsing`
  }
  if (
    name === `V8.DeoptimizeCode` ||
    declaredCategories?.includes(`disabled-by-default-v8.compile`)
  ) {
    return `compilation`
  }
  // V8 records the program's own run under its `v8` category.
  return name === `V8.Execute` || declaredCategories?.includes(`v8.execute`)
    ? `script`
    : undefined
}

/** The category of a timer V8 times itself with, such as `V8.GCScavenger`. */
export const v8TimerCategory = (name: string): TraceEventCategory => {
  if (name.startsWith(V8_GC_TIMER_PREFIX)) {
    return isV8BackgroundTimer(name)
      ? `garbage-collection`
      : `garbage-collection-pause`
  }
  if (V8_COMPILATION_TIMER.test(name)) {
    return `compilation`
  }
  return name.startsWith(`V8.Execute`) ? `script` : `other`
}

const V8_GC_TIMER_PREFIX = `V8.GC`
const V8_COMPILATION_TIMER = /compil|optimiz|CollectSourcePositions/iu

/**
 * Whether a timer times work on another thread than the one that runs
 * JavaScript.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/counters-definitions.h
 */
export const isV8BackgroundTimer = (name: string): boolean =>
  V8_BACKGROUND_TIMER.test(name)

const V8_BACKGROUND_TIMER = /Background|RecompileConcurrent/iu

const V8_GC_CATEGORY = `disabled-by-default-v8.gc`

/**
 * A scope of V8's `GCTracer`. The category's other events report a collector
 * job starting or finishing.
 */
const V8_GC_SCOPE_PREFIX = `V8.GC_`

/** The top-level collector events V8 writes under its `v8` category. */
const V8_GC_PAUSES: ReadonlySet<string> = new Set([
  `V8.GCScavenger`,
  `V8.GCFinalizeMC`,
  `V8.GCIncrementalMarking`,
])

/** V8's parsing events, which it records under its `compile` category. */
const V8_PARSE_NAME = /^V8\.(?:Pre)?Parse/u

/**
 * Turns V8's `MinorGC` and `MajorGC` spans, which state the heap's size before
 * and after the collection, into a collection's events, and removes the
 * arguments that are no attribute.
 */
export const normalizeV8TraceEvent = (
  event: TraceEvent,
): NormalizedTraceEvent => {
  const omittedArgument = OMITTED_ARGUMENTS.get(event.name)
  if (omittedArgument !== undefined) {
    const { [omittedArgument]: _omitted, ...rest } = event.arguments ?? {}
    return { ...event, arguments: rest }
  }
  if (event.type !== `span` || !V8_COLLECTIONS.has(event.name)) {
    return event
  }

  // The collection's `type` argument is its cause.
  const { type, usedHeapSizeBefore, usedHeapSizeAfter, ...rest } =
    event.arguments ?? {}
  return gcEvents({
    span: { ...event, arguments: rest },
    cause: typeof type === `string` ? type : undefined,
    heapUsedBefore:
      typeof usedHeapSizeBefore === `number` ? usedHeapSizeBefore : undefined,
    heapUsedAfter:
      typeof usedHeapSizeAfter === `number` ? usedHeapSizeAfter : undefined,
  })
}

/**
 * The string argument of each event whose value differs between any two events,
 * so no two would share it as an attribute: statistics V8 writes as one JSON
 * document, and the address of the code an event is about.
 */
const OMITTED_ARGUMENTS: ReadonlyMap<string, string> = new Map([
  [`V8.GC_Heap_Stats`, `stats`],
  [`V8.GCTraceGCNVP`, `value`],
  [`FlushInstructionCache`, `start`],
])

const V8_COLLECTIONS: ReadonlySet<string> = new Set([`MinorGC`, `MajorGC`])
