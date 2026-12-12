import { originSpecOf } from '../../origins/index.ts'
import type { Origin } from '../../origins/index.ts'
import type { HeapSnapshot, HeapSnapshotNodeCategory } from './type.ts'

/**
 * Returns the function that categorizes a node under {@link origin}: the
 * category the origin assigns to the class its constructor defines, falling
 * back to the node's own category.
 */
export const nodeCategorizer = (
  origin: Origin,
  constructors: readonly { name: string }[],
  nodeOrdinalToConstructorIndex: Int32Array,
  unresolvedCategoryOf: HeapSnapshot[`unresolvedCategoryOf`],
): ((nodeOrdinal: number) => HeapSnapshotNodeCategory) => {
  const {
    categorizeHeapSnapshotConstructor,
    categorizeHeapSnapshotDeclaredType,
  } = originSpecOf(origin)
  // Resolved per constructor, so a node reads its class's category by index.
  const constructorIndexToCategory = constructors.map(({ name }) =>
    categorizeHeapSnapshotConstructor(name),
  )
  // A snapshot declaring its own type names can hold thousands of them.
  const declaredTypeToCategory = new Map<string, HeapSnapshotNodeCategory>()
  const ofDeclaredType = (declaredType: string): HeapSnapshotNodeCategory => {
    let category = declaredTypeToCategory.get(declaredType)
    if (category === undefined) {
      category = categorizeHeapSnapshotDeclaredType(declaredType) ?? `unknown`
      declaredTypeToCategory.set(declaredType, category)
    }
    return category
  }
  return nodeOrdinal => {
    const constructorIndex = nodeOrdinalToConstructorIndex[nodeOrdinal]!
    const constructorCategory =
      constructorIndex === -1
        ? undefined
        : constructorIndexToCategory[constructorIndex]
    if (constructorCategory !== undefined) {
      return constructorCategory
    }
    const { category, declaredType } = unresolvedCategoryOf(nodeOrdinal)
    return (
      category ??
      (declaredType === undefined ? `unknown` : ofDeclaredType(declaredType))
    )
  }
}
