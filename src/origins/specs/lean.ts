import type { FunctionCategory } from '../../modalities/category-sets.ts'
import type { CategoryRule } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * Lean's built-in profiler, which times the steps of elaborating, checking, and
 * compiling one file.
 *
 * Markerless: a profile states its writer in `meta.product`, which the Firefox
 * processed profile parser passes on as an origin hint. Its functions are trace
 * classes (`Meta.synthInstance`), some followed by a tag that states what the step
 * was for (`Elab.step: Lean.Parser.Tactic.omega`). It records no locations.
 *
 * @see https://github.com/leanprover/lean4/blob/v4.37.0/src/Lean/Util/Profiler.lean
 */
export const leanOriginSpec = {
  id: `lean`,
  title: `Lean`,
  formats: [`firefox-processed-profile`],
  isMarkerEntry: () => false,
  // Lean records no locations, so a missing one is no sign of native code.
  categorizeEntry: entry =>
    entry.location ? `ours` : (traceClassCategory(entry) ?? `unknown`),
} as const satisfies OriginSpec

const traceClassCategory: CategoryRule = ({ name = `` }) => {
  const { root } = TRACE_CLASS_ROOT.exec(name)?.groups ?? {}
  const category = root && TRACE_CLASS_ROOT_CATEGORIES.get(root)
  if (!category) {
    return undefined
  }
  const { namespace } = TAG_NAMESPACE.exec(name)?.groups ?? {}
  return namespace === undefined || LEAN_NAMESPACES.has(namespace)
    ? category
    : `ours`
}

/**
 * The first component of a trace class, e.g. the `Meta` of `Meta.whnf`, or the
 * whole class where Mathlib also registers classes under the component.
 */
const TRACE_CLASS_ROOT = /^(?<root>Tactic\.(?:norm_cast|librarySearch)\b|\w+)/u

/**
 * The category of each trace class root that Lean times a step under, from the
 * calls to `withTraceNode` in Lean 4.37.0's source. The committed inputs contain
 * no `Tactic`, `grind`, or `pp` class.
 *
 * Lean runs its elaborator, and the tactics and linters it ships, from its own
 * library. Its kernel is C++.
 *
 * Misses the roots a library registers, such as `aesop`.
 */
const TRACE_CLASS_ROOT_CATEGORIES: ReadonlyMap<string, FunctionCategory> =
  new Map([
    [`runFrontend`, `stdlib`],
    [`Elab`, `stdlib`],
    [`Meta`, `stdlib`],
    [`Debug`, `stdlib`],
    [`ReservedNameAction`, `stdlib`],
    [`Tactic.librarySearch`, `stdlib`],
    [`Tactic.norm_cast`, `stdlib`],
    [`addDecl`, `stdlib`],
    [`grind`, `stdlib`],
    [`omega`, `stdlib`],
    [`pp`, `stdlib`],
    [`Compiler`, `compiler`],
    [`Kernel`, `native`],
  ])

/**
 * The outermost namespace of the syntax a step elaborates or the linter it runs.
 *
 * Misses syntax declared outside any namespace, such as the notation
 * `«term_=_»`, which Lean and a library spell alike.
 */
const TAG_NAMESPACE =
  /^Elab\.(?:step|command|lint): (?:_private\.)?(?<namespace>«[^»]+»|[^\s.«»]+)\./u

/**
 * The outermost namespaces in which Lean 4.36.0 and 4.37.0 declare syntax and
 * linters. A step for any other namespace is `ours`, whether the profiled file
 * or one of its dependencies declares it, because a profile states no package.
 *
 * Misses a library's syntax declared in one of these namespaces, which is
 * `stdlib`, and a namespace a later Lean adds, which is `ours`.
 *
 * To regenerate the list, import `Lean`, `Std`, and `Lake` in a Lean file, and
 * take the first component of each name with several components in
 * `(Parser.parserExtension.getState (← getEnv)).kinds`, except `_private`.
 */
const LEAN_NAMESPACES: ReadonlySet<string> = new Set([
  `Array`,
  `BitVec`,
  `Bool`,
  `DerivingHelpers`,
  `Int`,
  `Lake`,
  `Lean`,
  `List`,
  `Rat`,
  `Std`,
  `String`,
  `Vector`,
])
