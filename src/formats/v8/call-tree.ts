/** A tree of calls, in which following parents from any node reaches a root. */
export class CallTree {
  readonly #indexToParentIndex: Int32Array

  /**
   * Cached per node, because samples reference far fewer distinct nodes than
   * there are samples, and a node always denotes the same call stack.
   */
  readonly #indexToCallStack: number[][] = []

  /**
   * How many nodes are roots because they would otherwise be their own
   * ancestors.
   */
  public readonly cycleCount: number

  /**
   * Builds the tree from each node's parent, where a parent that is no node's
   * index, such as `-1`, makes the node a root.
   */
  public constructor(indexToParentIndex: ArrayLike<number>) {
    const nodeCount = indexToParentIndex.length
    this.#indexToParentIndex = new Int32Array(nodeCount)
    for (let index = 0; index < nodeCount; index++) {
      const parentIndex = indexToParentIndex[index]!
      this.#indexToParentIndex[index] =
        parentIndex >= 0 && parentIndex < nodeCount ? parentIndex : ROOT
    }
    this.cycleCount = this.#breakCycles()
  }

  #breakCycles(): number {
    const indexToParentIndex = this.#indexToParentIndex
    let cycleCount = 0
    // The walk that visited each node, from 1.
    const indexToWalk = new Int32Array(indexToParentIndex.length)
    for (let start = 0; start < indexToParentIndex.length; start++) {
      const walk = start + 1
      let index = start
      while (index !== ROOT && indexToWalk[index] === 0) {
        indexToWalk[index] = walk
        index = indexToParentIndex[index]!
      }
      if (index !== ROOT && indexToWalk[index] === walk) {
        indexToParentIndex[index] = ROOT
        cycleCount++
      }
    }
    return cycleCount
  }

  /** The nodes from the one at {@link leafIndex} to its root. */
  public callStackOf(leafIndex: number): number[] {
    let callStack = this.#indexToCallStack[leafIndex]
    if (!callStack) {
      callStack = []
      let index = leafIndex
      while (index !== ROOT) {
        callStack.push(index)
        index = this.#indexToParentIndex[index] ?? ROOT
      }
      this.#indexToCallStack[leafIndex] = callStack
    }
    return callStack
  }
}

const ROOT = -1
