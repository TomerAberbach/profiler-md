import type { CategoryRule } from '../categorize.ts'
import {
  matchPhpEntry,
  phpFunctionCategory,
  phpProfilerCategory,
  splitPhpFunctionName,
} from '../php.ts'
import type { OriginSpec } from '../spec.ts'

/** The XHProf extension for PHP. */
export const xhprofOriginSpec = {
  id: `xhprof`,
  title: `XHProf`,
  formats: [`xhprof`],
  isMarkerEntry: ({ name }) =>
    name !== undefined &&
    (DISABLE_FUNCTIONS.has(name) || CODE_LOADING.test(name)),
  categorizeFunction: entry =>
    phpProfilerCategory(entry, DISABLE_FUNCTIONS) ??
    codeLoadingCategory(entry) ??
    phpFunctionCategory({ ...entry, name: withoutCallDetail(entry.name) }),
  matchEntry: matchPhpEntry,
  normalizeStackFrame: input =>
    input.name !== undefined && CODE_LOADING.test(input.name)
      ? input
      : splitPhpFunctionName(input),
} as const satisfies OriginSpec

/**
 * The call that ends the profile, which the profile contains. A sampled one
 * contains it only where a sample was due during the call.
 */
const DISABLE_FUNCTIONS: ReadonlySet<string> = new Set([
  `xhprof_disable`,
  `xhprof_sample_disable`,
])

/**
 * What XHProf names the compilation of a file (`load::src/Report.php`) or a
 * string (`eval::/srv/app/Report.php(12) : eval()'d code`), and older versions a
 * file's top-level code (`run_init::src/Report.php`).
 *
 * A file's name ends with a path, and a method's name contains neither a dot nor
 * a slash. A string's can lack both
 * (`eval::Command line code(1) : eval()'d code`), but PHP reserves `eval`, so no
 * class has that name.
 */
const CODE_LOADING = /^(?:eval::|(?:load|run_init)::.*[./])/su

const codeLoadingCategory: CategoryRule = ({ name, location }) => {
  if (location || name === undefined || !CODE_LOADING.test(name)) {
    return undefined
  }
  return name.startsWith(`run_init::`) ? `ours` : `compiler`
}

/**
 * Drops what XHProf's `xhprof.collect_additional_info` setting appends to a
 * function's name, such as a query (`PDO::query#SELECT 1`).
 */
const withoutCallDetail = (name: string | undefined): string | undefined =>
  name?.split(`#`, 1)[0]
