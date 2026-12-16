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
import type { View } from '../view.ts'
import type { FunctionMetrics } from './measure.ts'

type DiffedFunction = {
  id: number
  name: string
  displayName: string
  location?: SourceLocation
  merged?: boolean
  category: FunctionCategory
}

type FunctionInput = {
  context: ProfileToMdContext
  metrics: Metric[]
  categoryToMetrics: Map<FunctionCategory, FunctionMetrics>
  functions: DiffedFunction[]
}

/**
 * Each side's values are indexed by that side's input's metrics. Read them
 * using {@link DiffMetric.baseIndex} and {@link DiffMetric.currentIndex}.
 */
export type FunctionInputDiff<Input extends FunctionInput> = {
  type: View[`type`]
  base: Input
  current: Input
  categoryToMetrics: Map<FunctionCategory, Diff<FunctionMetrics>>

  functions: FunctionDiff<Input[`functions`][number]>[]

  /** Each side's function IDs mapped to their index in {@link functions}. */
  functionIdIndexes: FunctionIdIndexes
}

/**
 * The names, location, and category come from the current input when the
 * function is present in it, and from the base input otherwise.
 */
export type FunctionDiff<Func extends DiffedFunction> = Pick<
  Func,
  `name` | `displayName` | `location` | `category`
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

  return {
    ...match,
    type: `diff`,
    base,
    current,
    categoryToMetrics: matchDiffedMaps(
      base.categoryToMetrics,
      current.categoryToMetrics,
    ),
    ...diffFunctions<Input[`functions`][number]>(base, current, options),
  }
}

type FunctionSide<Func> = { context: ProfileToMdContext; functions: Func[] }

/** Pairs the functions of two inputs by their match keys. */
export const diffFunctions = <Func extends DiffedFunction>(
  base: FunctionSide<Func>,
  current: FunctionSide<Func>,
  options: FormattingProfileToMdOptions,
): {
  functions: FunctionDiff<Func>[]
  functionIdIndexes: FunctionIdIndexes
} => {
  const matches = matchDiffedInputEntries(
    base,
    current,
    ({ functions }) => functions,
    options,
  )
  copyMergedIdentities(matches)
  const functions = matches.map(({ base, current }) =>
    functionDiffOf(base, current),
  )
  return { functions, functionIdIndexes: functionIdIndexes(functions) }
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
    type: `single`,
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

const functionDiffOf = <Func extends DiffedFunction>(
  base: Func | undefined,
  current: Func | undefined,
): FunctionDiff<Func> => {
  const { name, displayName, location, category } = (current ?? base)!
  return { name, displayName, location, category, base, current }
}
