/**
 * Assigns each node its strongly connected component index via iterative
 * Tarjan.
 *
 * A node is an index into {@link nodeToEdges}, which contains its outgoing
 * edges, and {@link select} maps an edge to the node it points to.
 */
export const stronglyConnectedComponents = <Edge>(
  nodeToEdges: readonly (readonly Edge[])[],
  select: (edge: Edge) => number,
): number[] => {
  const count = nodeToEdges.length
  const components = new Array<number>(count).fill(-1)
  // Per node, its discovery index, or `-1` before it is reached.
  const indices = new Array<number>(count).fill(-1)
  // Per node, the lowest discovery index reachable from it.
  const lowLinks = new Array<number>(count).fill(-1)
  // Per node, the position in its edges the traversal resumes at.
  const nextEdges = new Array<number>(count).fill(0)
  // The reached nodes whose component is still open.
  const open: number[] = []
  // The nodes from the traversal's start to the node it is at.
  const path: number[] = []
  let nextIndex = 0
  let nextComponent = 0

  const discover = (node: number): void => {
    indices[node] = nextIndex
    lowLinks[node] = nextIndex
    nextIndex++
    open.push(node)
    path.push(node)
  }
  const lowerLink = (node: number, lowLink: number): void => {
    lowLinks[node] = Math.min(lowLinks[node]!, lowLink)
  }

  for (let start = 0; start < count; start++) {
    if (indices[start] === -1) {
      discover(start)
    }
    while (path.length > 0) {
      const node = path.at(-1)!
      const edges = nodeToEdges[node]!
      if (nextEdges[node]! < edges.length) {
        const target = select(edges[nextEdges[node]!++]!)
        if (indices[target] === -1) {
          discover(target)
        } else if (components[target] === -1) {
          lowerLink(node, indices[target]!)
        }
        continue
      }

      path.pop()
      if (path.length > 0) {
        lowerLink(path.at(-1)!, lowLinks[node]!)
      }
      if (lowLinks[node] === indices[node]) {
        let member
        do {
          member = open.pop()!
          components[member] = nextComponent
        } while (member !== node)
        nextComponent++
      }
    }
  }
  return components
}
