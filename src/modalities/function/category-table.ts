import type { Block } from '../../helpers/section.ts'
import type { FunctionCategory } from '../category-sets.ts'
import { sortDiffCategories } from '../category.ts'
import { mapDiff } from '../diff.ts'
import type { Diff } from '../diff.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import { formatRows } from '../view.ts'
import type { View } from '../view.ts'
import type { DiffMeasure, FunctionMetrics } from './measure.ts'
import { categoryColumns } from './table.ts'

/** The categories, ranked by the first measure. */
export const formatCategoryTable = (
  view: View,
  {
    metrics,
    countMetric = null,
    categoryToMetrics,
  }: {
    metrics: DiffMetric[]
    countMetric?: Metric | null
    categoryToMetrics: Map<FunctionCategory, Diff<FunctionMetrics>>
  },
  [primaryMeasure]: DiffMeasure[],
): Block => {
  if (categoryToMetrics.size === 0) {
    return []
  }
  const { base, current } = primaryMeasure!
  const indices = {
    base: metrics.map(({ baseIndex }) => baseIndex),
    current: metrics.map(({ currentIndex }) => currentIndex),
  }
  const categories = sortDiffCategories(categoryToMetrics, [
    {
      valueOf: ({ values, count = 0 }, side) =>
        primaryMeasure![side].valueOf(values, count),
      baseTotal: base.total,
      currentTotal: current.total,
    },
  ])
  return formatRows(
    view,
    categoryColumns(
      metrics.map(({ metric }) => metric),
      countMetric,
    ),
    categories.map(([category, stats]) =>
      mapDiff(stats, (stats, side) => ({
        category,
        stats,
        indices: indices[side],
        total: primaryMeasure![side].total,
      })),
    ),
  )
}
