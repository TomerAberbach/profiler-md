import type { RootContent } from 'mdast'
import type { FunctionCategory } from '../category-sets.ts'
import { sortDiffCategories } from '../category.ts'
import type { Diff } from '../diff.ts'
import type { DiffMetric, Metric } from '../metric.ts'
import { formatDiffTable, formatTable } from '../table.ts'
import type { DiffMeasure, FunctionMetrics, Measure } from './measure.ts'
import { categoryColumns } from './table.ts'

/** The categories, ranked by the first measure. */
export const formatCategoryTable = (
  {
    metrics,
    countMetric = null,
    categoryToMetrics,
  }: {
    metrics: Metric[]
    countMetric?: Metric | null
    categoryToMetrics: Map<FunctionCategory, FunctionMetrics>
  },
  [primaryMeasure]: Measure[],
): RootContent[] => {
  if (categoryToMetrics.size === 0) {
    return []
  }
  const { total } = primaryMeasure!
  const sizeOf = ({ values, count = 0 }: FunctionMetrics) =>
    Math.abs(primaryMeasure!.valueOf(values, count))
  const indices = metrics.map((_, index) => index)
  return [
    formatTable(
      categoryColumns(metrics, countMetric),
      [...categoryToMetrics]
        .sort(([, stats1], [, stats2]) => sizeOf(stats2) - sizeOf(stats1))
        .map(([category, stats]) => ({ category, stats, indices, total })),
    ),
  ]
}

/** The diffing counterpart to {@link formatCategoryTable}. */
export const formatDiffCategoryTable = (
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
): RootContent[] => {
  if (categoryToMetrics.size === 0) {
    return []
  }
  const { base, current } = primaryMeasure!
  const baseIndices = metrics.map(({ baseIndex }) => baseIndex)
  const currentIndices = metrics.map(({ currentIndex }) => currentIndex)
  const categories = sortDiffCategories(categoryToMetrics, [
    {
      valueOf: ({ values, count = 0 }, side) =>
        primaryMeasure![side].valueOf(values, count),
      baseTotal: base.total,
      currentTotal: current.total,
    },
  ])
  return [
    formatDiffTable(
      categoryColumns(
        metrics.map(({ metric }) => metric),
        countMetric,
      ),
      categories.map(([category, stats]) => ({
        base: stats.base && {
          category,
          stats: stats.base,
          indices: baseIndices,
          total: base.total,
        },
        current: stats.current && {
          category,
          stats: stats.current,
          indices: currentIndices,
          total: current.total,
        },
      })),
    ),
  ]
}
