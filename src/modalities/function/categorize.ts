import type { FunctionCategory } from '../category-sets.ts'
import type { FunctionMetrics } from './measure.ts'

/**
 * Sets each function's category to the one at its index in {@link categories},
 * and returns the functions' self metrics summed by category.
 */
export const assignCategories = (
  functions: readonly {
    category: FunctionCategory
    selfValues: Float64Array
    selfCount?: number
  }[],
  categories: readonly FunctionCategory[],
): Map<FunctionCategory, Required<FunctionMetrics>> => {
  const categoryToMetrics = new Map<
    FunctionCategory,
    Required<FunctionMetrics>
  >()
  for (const [index, func] of functions.entries()) {
    const category = categories[index]!
    func.category = category

    // A function with no self metrics would add an empty category. Negative and
    // positive counts can cancel where the values don't.
    const { selfValues, selfCount = 0 } = func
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
