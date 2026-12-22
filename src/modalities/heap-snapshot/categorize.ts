import { compareStrings } from '../../helpers/compare.ts'
import { selectTopN } from '../../helpers/heap.ts'
import { originSpecOf } from '../../origins/index.ts'
import type { Origin } from '../../origins/index.ts'
import type {
  HeapSnapshot,
  HeapSnapshotDeclaredType,
  HeapSnapshotNodeCategory,
} from './type.ts'

/**
 * Returns the function that categorizes a node under {@link origin}: the
 * category the origin assigns to the class its constructor defines, falling
 * back to the node's own category.
 */
export const nodeCategorizer = (
  origin: Origin,
  entityConstructorNames: readonly (string | undefined)[],
  nodeOrdinalToEntityIndex: Int32Array,
  unresolvedCategoryOf: HeapSnapshot[`unresolvedCategoryOf`],
  declaredTypeOf: DeclaredTypeResolver,
): ((nodeOrdinal: number) => HeapSnapshotNodeCategory) => {
  const { categorizeHeapSnapshotConstructor } = originSpecOf(origin)
  // Resolved per constructor, so a node reads its class's category by index.
  const entityIndexToCategory = entityConstructorNames.map(name =>
    name === undefined ? undefined : categorizeHeapSnapshotConstructor(name),
  )
  return nodeOrdinal => {
    const entityIndex = nodeOrdinalToEntityIndex[nodeOrdinal]!
    // V8 reads an array's index -1 slowly.
    const constructorCategory =
      entityIndex === -1 ? undefined : entityIndexToCategory[entityIndex]
    if (constructorCategory !== undefined) {
      return constructorCategory
    }
    const { category, declaredType } = unresolvedCategoryOf(nodeOrdinal)
    return (
      category ??
      (declaredType === undefined
        ? undefined
        : declaredTypeOf(declaredType)?.category) ??
      `unknown`
    )
  }
}

export type DeclaredTypeResolver = (
  declaredType: string,
) => HeapSnapshotDeclaredType | undefined

/** Returns what {@link origin} states about each declared type. */
export const declaredTypeResolver = (origin: Origin): DeclaredTypeResolver => {
  const { heapSnapshotDeclaredType } = originSpecOf(origin)
  // A snapshot can have thousands of declared types, each with many nodes.
  const cache = new Map<string, HeapSnapshotDeclaredType | undefined>()
  return declaredType => {
    let resolved = cache.get(declaredType)
    if (!resolved && !cache.has(declaredType)) {
      resolved = heapSnapshotDeclaredType(declaredType)
      cache.set(declaredType, resolved)
    }
    return resolved
  }
}

/**
 * The category holding the most of the items' size. A tie goes to the first by
 * name.
 */
export const largestCategoryOf = <Item>(
  items: readonly Item[],
  categoryOf: (item: Item) => HeapSnapshotNodeCategory,
  sizeOf: (item: Item) => number,
): HeapSnapshotNodeCategory => {
  if (items.length === 1) {
    return categoryOf(items[0]!)
  }
  const categoryToSize = new Map<HeapSnapshotNodeCategory, number>()
  for (const item of items) {
    const category = categoryOf(item)
    categoryToSize.set(
      category,
      (categoryToSize.get(category) ?? 0) + sizeOf(item),
    )
  }
  return selectTopN(
    [...categoryToSize],
    1,
    ([, size]) => size,
    ([left], [right]) => compareStrings(left, right),
  )[0]![0]
}
