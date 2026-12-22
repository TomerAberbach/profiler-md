import type {
  AggregationProfileToMdOptions,
  FunctionEntry,
  ProfileToMdContext,
} from '../../options.ts'
import { STACKLESS_FUNCTION_NAME } from '../../origins/categorize.ts'
import { originSpecOf } from '../../origins/index.ts'
import type { FunctionCategory } from '../category-sets.ts'
import type { FunctionMetrics } from './measure.ts'

/**
 * Sets each function's category to the one the caller's option returns, which
 * receives the function with the origin's category.
 *
 * Every function must be registered, because merging another function into one
 * renames it.
 */
export const categorizeFunctions = (
  functions: readonly FunctionEntry[],
  options: Pick<AggregationProfileToMdOptions, `categorizeFunction`>,
  context: ProfileToMdContext,
): void => {
  const { categorizeFunction } = originSpecOf(context.origin)
  for (const func of functions) {
    func.category =
      // The profiler recorded no frame for an origin to categorize.
      func.name === STACKLESS_FUNCTION_NAME && !func.location
        ? `unknown`
        : categorizeFunction(func)
    func.category = options.categorizeFunction(func, context)
  }
}

/** Returns the functions' self metrics summed by category. */
export const sumByCategory = (
  functions: readonly {
    category: FunctionCategory
    selfValues: Float64Array
    selfCount?: number
  }[],
): Map<FunctionCategory, Required<FunctionMetrics>> => {
  const categoryToMetrics = new Map<
    FunctionCategory,
    Required<FunctionMetrics>
  >()
  for (const { category, selfValues, selfCount = 0 } of functions) {
    // A function with no self metrics would add an empty category. Negative and
    // positive counts can cancel where the values don't.
    if (selfCount === 0 && selfValues.every(value => value === 0)) {
      continue
    }

    let metrics = categoryToMetrics.get(category)
    if (!metrics) {
      metrics = { count: 0, values: new Float64Array(selfValues.length) }
      categoryToMetrics.set(category, metrics)
    }
    metrics.count += selfCount
    for (let i = 0; i < selfValues.length; i++) {
      metrics.values[i]! += selfValues[i]!
    }
  }
  return categoryToMetrics
}
