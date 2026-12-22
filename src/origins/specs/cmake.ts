import type { TraceEventCategory } from '../../modalities/trace/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'
import { locateArgument } from '../trace-locations.ts'

/**
 * CMake's `--profiling-format=google-trace`, which traces CMake configuring a
 * project and generating its build files.
 *
 * CMake names itself nowhere in a trace, so a call's arguments mark it.
 */
export const cmakeOriginSpec = {
  id: `cmake`,
  title: `CMake`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  // https://github.com/Kitware/CMake/blob/7eba59971ec8f2efb2f619869a5bcaed9135c2be/Source/cmMakefile.cxx#L532-L550
  isMarkerTraceEvent: ({ declaredCategories, arguments: args }) =>
    declaredCategories?.includes(`script`) === true &&
    typeof args?.functionArgs === `string` &&
    typeof args.location === `string`,
  categorizeEntry: categorizeGenericEntry,
  normalizeTraceEvent: event => locateArgument(event, `location`),
  categorizeTraceEvent: ({ name, declaredCategories }) => {
    if (declaredCategories?.includes(`script`)) {
      return COMMAND_CATEGORIES.get(name) ?? `script`
    }
    return declaredCategories?.some(category =>
      COMPILATION_CATEGORIES.has(category),
    )
      ? `compilation`
      : undefined
  },
} as const satisfies OriginSpec

/**
 * CMake's own steps, and its generator expressions. Parsing an expression and
 * evaluating it are events of one name, the expression, so they take one
 * category.
 */
const COMPILATION_CATEGORIES: ReadonlySet<string> = new Set([
  `project`,
  `genex_compile`,
  `genex_compile_eval`,
  `genex_eval`,
  `genex_exec`,
])

/**
 * The commands that do work of their own. Every other call runs the project's
 * scripts: a command that sets state, or a function or macro, whose own calls
 * are child spans. CMake records where a call is and not where the function it
 * calls is defined, so a project's functions and CMake's modules are alike.
 *
 * `find_package` is absent because it runs the script of the package it finds.
 */
const COMMAND_CATEGORIES: ReadonlyMap<string, TraceEventCategory> = new Map([
  [`try_compile`, `compilation`],
  [`try_run`, `compilation`],
  [`configure_file`, `io`],
  [`file`, `io`],
  [`make_directory`, `io`],
  [`write_file`, `io`],
  [`find_file`, `io`],
  [`find_library`, `io`],
  [`find_path`, `io`],
  [`find_program`, `io`],
  // These wait for a program whose activity the trace does not record.
  [`execute_process`, `other`],
  [`exec_program`, `other`],
])
