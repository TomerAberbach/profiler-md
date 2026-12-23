import type { TraceEventCategory } from '../../../modalities/trace/type.ts'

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
