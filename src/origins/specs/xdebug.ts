import { metricWithPhrases } from '../../modalities/metric.ts'
import type { Metric } from '../../modalities/metric.ts'
import {
  MEMORY_GROWTH_METRIC,
  WALL_TIME_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { hasProtocol } from '../categorize.ts'
import {
  dropIncludedFile,
  isPhpInternalFrame,
  matchPhpEntry,
  normalizePhpInternalFrame,
  phpFileFunctionCategory,
  unlocatedClosureName,
} from '../php.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Xdebug's profiler for PHP.
 *
 * It names itself in the `creator:` header, which the parser passes as an origin
 * hint. An input without one is detected by a built-in function.
 */
export const xdebugOriginSpec = {
  id: `xdebug`,
  title: `Xdebug`,
  formats: [`callgrind`],
  isMarkerEntry: ({ name, location }) =>
    (name?.startsWith(INTERNAL_FUNCTION_PREFIX) ?? false) &&
    hasProtocol(location, [`php:`]),
  isOriginHint: hint => hint.startsWith(`xdebug `),
  metric: name => EVENT_METRICS.get(name),
  categorizeFunction: phpFileFunctionCategory,
  matchEntry: matchPhpEntry,
  // Xdebug writes the line a PHP function is defined at. A built-in function's is
  // the line it was called from, which normalization drops with the function's file, see
  // https://github.com/xdebug/xdebug/blob/3.5.3/src/profiler/profiler.c#L324-L387.
  selfCostLine: `definition`,
  normalizeStackFrame: frame => {
    const { name } = frame
    if (name === undefined) {
      return frame
    }
    if (isPhpInternalFrame(frame)) {
      return normalizePhpInternalFrame({
        ...frame,
        name: name.slice(INTERNAL_FUNCTION_PREFIX.length),
      })
    }
    return dropNameLocations(dropIncludedFile(frame))
  },
} as const satisfies OriginSpec

/**
 * The memory growth Xdebug records. The summed growth exceeds how much the
 * program raised memory use by, because since 3.0 Xdebug writes 0 for a call
 * that freed more than it allocated, see
 * https://github.com/xdebug/xdebug/blob/3.5.3/src/profiler/profiler.c#L404-L535.
 */
const RECORDED_MEMORY_GROWTH_METRIC = metricWithPhrases(MEMORY_GROWTH_METRIC, {
  pastTenseVerb: `recorded memory growth of`,
})

/**
 * Version 3.0 added the units to the events' names, and changed the unit of time
 * from microseconds, see
 * https://github.com/xdebug/xdebug/blob/2.9.8/src/profiler/profiler.c#L425.
 */
const EVENT_METRICS: ReadonlyMap<string, Metric> = new Map([
  [`Time_(10ns)`, { ...WALL_TIME_METRIC, milliseconds: 1e-5 }],
  [`Memory_(bytes)`, RECORDED_MEMORY_GROWTH_METRIC],
  [`Time`, WALL_TIME_METRIC],
  [`Memory`, RECORDED_MEMORY_GROWTH_METRIC],
])

const INTERNAL_FUNCTION_PREFIX = `php::`

/**
 * Drops the files and lines of an anonymous class and of a closure from a name
 * that contains them
 * (`{anonymous-class:/srv/app/a.php:12-20}->{closure:/srv/app/a.php:14-16}`), so
 * that moving the code leaves the name the same.
 *
 * The dropped text becomes the distinguisher, because two closures can start on
 * one line.
 */
const dropNameLocations = (frame: StackFrame): StackFrame => {
  const name = frame.name!
  const locations = nameLocations(name)
  if (locations.length === 0) {
    return frame
  }
  const unlocated = locations.reduce(
    (name, location) => name.replace(`:${location}`, ``),
    name,
  )
  return {
    ...frame,
    name: unlocatedClosureName(unlocated),
    distinguisher: ` (${locations.join(`, `)})`,
  }
}

const nameLocations = (name: string): string[] => {
  const closureStart = name.indexOf(CLOSURE_START)
  return [
    ANONYMOUS_CLASS.exec(name),
    closureStart === -1 ? null : CLOSURE.exec(name.slice(closureStart)),
  ].flatMap(match => match?.groups!.location ?? [])
}

const ANONYMOUS_CLASS = /^\{anonymous-class:(?<location>.+?:\d+-\d+)\}->/su

/** Xdebug names a closure by its own file and lines alone, so none nests. */
const CLOSURE = /^\{closure:(?<location>.+:\d+-\d+)\}$/su
const CLOSURE_START = `{closure:`
