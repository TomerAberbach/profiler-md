import { locationlessCategory, syntheticFrameCategory } from '../categorize.ts'
import type { CategoryRule } from '../categorize.ts'
import { matchRubyEntry, rubyLibraryCategory } from '../ruby.ts'
import { placeholderPathNormalizer } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * `stackprof`, the sampling profiler for Ruby that runs in the profiled
 * process.
 *
 * Ruby reports the path `<cfunc>` for a method compiled from C. That is all it
 * records, so the method may belong to core Ruby or to a gem's extension.
 */
export const stackprofOriginSpec = {
  id: `stackprof`,
  title: `StackProf`,
  formats: [`stackprof`],
  isMarkerEntry: () => false,
  matchEntry: matchRubyEntry,
  categorizeEntry: entry =>
    garbageCollectionPhaseCategory(entry) ??
    syntheticFrameCategory(entry) ??
    rubyLibraryCategory(entry) ??
    locationlessCategory(entry) ??
    `ours`,
  normalizeStackFrame: placeholderPathNormalizer(new Set([`<cfunc>`])),
} as const satisfies OriginSpec

/**
 * The phases StackProf records below its `(garbage collection)` frame. The
 * missing location excludes a method of the program, because Ruby reports a
 * path for each.
 */
const garbageCollectionPhaseCategory: CategoryRule = ({ name, location }) =>
  !location && (name === `(marking)` || name === `(sweeping)`)
    ? `garbage-collector`
    : undefined
