import {
  matchPhpEntry,
  phpFunctionCategory,
  phpProfilerCategory,
  splitPhpFunctionName,
} from '../php.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The `tideways_xhprof` extension for PHP, which writes XHProf's format.
 *
 * Detection also uses the parser's origin hint for the `mem.*` statistics, which
 * this extension alone records. A profile with neither, recorded without
 * built-in functions, resolves to XHProf.
 */
export const tidewaysOriginSpec = {
  id: `tideways`,
  title: `Tideways XHProf`,
  formats: [`xhprof`],
  isMarkerEntry: ({ name }) =>
    name !== undefined && DISABLE_FUNCTIONS.has(name),
  categorizeFunction: entry =>
    phpProfilerCategory(entry, DISABLE_FUNCTIONS) ?? phpFunctionCategory(entry),
  matchEntry: matchPhpEntry,
  normalizeStackFrame: splitPhpFunctionName,
} as const satisfies OriginSpec

/** The call that ends the profile, which the profile contains. */
const DISABLE_FUNCTIONS: ReadonlySet<string> = new Set([
  `tideways_xhprof_disable`,
])
