import type { SourceLocation } from '../../location.ts'
import type {
  FormattingProfileToMdOptions,
  FunctionCategory,
  ProfileToMdContext,
} from '../../options.ts'
import {
  copyMergedIdentities,
  functionIdIndexes,
  matchDiffedInputEntries,
  matchDiffedMaps,
} from '../diff.ts'
import type { Diff, FunctionIdIndexes } from '../diff.ts'
import { warnUnmatchedMetrics } from '../metric.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import type { FunctionMetrics } from './measure.ts'

type FunctionInput = {
  context: ProfileToMdContext
  metrics: Metric[]
  categoryToMetrics: Map<FunctionCategory, FunctionMetrics>
  functions: {
    id: number
    name: string
    location?: SourceLocation
    merged?: boolean
    category: FunctionCategory
  }[]
}

/**
 * Two inputs' functions and categories, matched across the two.
 *
 * Each side's values are indexed by that side's input's metrics. Read them
 * using {@link DiffMetric.baseIndex} and {@link DiffMetric.currentIndex}.
 */
export type FunctionInputDiff<Input extends FunctionInput> = {
  base: Input
  current: Input
  categoryToMetrics: Map<FunctionCategory, Diff<FunctionMetrics>>

  /** Functions called in either input, matched across the two. */
  functions: FunctionDiff<Input[`functions`][number]>[]

  /** Each side's function IDs mapped to their index in {@link functions}. */
  functionIdIndexes: FunctionIdIndexes
}

/**
 * A function matched across the base and current inputs.
 *
 * The name, location, and category come from the current input when the
 * function is present in it, and from the base input otherwise.
 */
type FunctionDiff<Func extends FunctionInput[`functions`][number]> = Pick<
  Func,
  `name` | `location` | `category`
> &
  Diff<Func>

export const diffFunctionInputs = <
  Input extends FunctionInput,
  Match extends { metrics: DiffMetric[] },
>(
  base: Input,
  current: Input,
  match: Match,
  options: FormattingProfileToMdOptions,
): FunctionInputDiff<Input> & Match => {
  warnUnmatchedMetrics(
    base.metrics,
    current.metrics,
    match.metrics,
    options.logger,
  )

  const matches = matchDiffedInputEntries(
    base,
    current,
    ({ functions }): Input[`functions`][number][] => functions,
    options,
  )
  copyMergedIdentities(matches)
  const functions = matches.map(({ base, current }) =>
    functionDiffOf(base, current),
  )
  return {
    ...match,
    base,
    current,
    categoryToMetrics: matchDiffedMaps(
      base.categoryToMetrics,
      current.categoryToMetrics,
    ),
    functions,
    functionIdIndexes: functionIdIndexes(functions),
  }
}

/**
 * {@link current} as the current side of a diff whose base side is
 * {@link emptyBase}, an input with no functions.
 */
export const currentFunctionInput = <Input extends FunctionInput>(
  emptyBase: Input,
  current: Input,
): FunctionInputDiff<Input> & { metrics: DiffMetric[] } => {
  const functions = current.functions.map((func: Input[`functions`][number]) =>
    functionDiffOf(undefined, func),
  )
  return {
    base: emptyBase,
    current,
    metrics: current.metrics.map((metric, index) => ({
      metric,
      baseIndex: index,
      currentIndex: index,
    })),
    categoryToMetrics: matchDiffedMaps([], current.categoryToMetrics),
    functions,
    functionIdIndexes: functionIdIndexes(functions),
  }
}

const functionDiffOf = <Func extends FunctionInput[`functions`][number]>(
  base: Func | undefined,
  current: Func | undefined,
): FunctionDiff<Func> => {
  const { name, location, category } = (current ?? base)!
  return { name, location, category, base, current }
}
