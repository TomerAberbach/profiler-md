// Written by a model from the scenario with the hash 3fb14feb181a89b6
// A node is 7 numbers: type, name, id, self size, edge count, trace node, detachedness.
// An edge is 3: type, name or index, target. Edges are sorted by their source node.

const edgesEnd = (nodes, node) => {
  let count = 0
  for (let i = 0; i <= node; i += 7) count += nodes[i + 4]
  return count * 3
}

const heapSize = ({ nodes }) =>
  nodes.reduce((sum, value, i) => (i % 7 == 3 ? sum + value : sum), 0)

// Counts the PackageConfig objects that the root reaches without passing `blocked`.
const reach = ({ nodes, edges, strings }, blocked) => {
  const ends = []
  let end = 0
  for (let node = 0; node < nodes.length; node += 7) ends[node] = end += nodes[node + 4] * 3
  let count = 0
  const seen = new Set([0])
  for (const node of seen) {
    if (node === blocked) continue
    if (strings[nodes[node + 1]] == 'PackageConfig') count++
    for (let i = ends[node] - nodes[node + 4] * 3; i < ends[node]; i += 3) {
      // Type 6 is weak, which keeps nothing alive.
      if (edges[i] != 6) seen.add(edges[i + 2])
    }
  }
  return count
}

export default (input, random) => {
  const profile = JSON.parse(input)
  const { snapshot, nodes, edges, strings } = profile
  const indices = new Map(strings.map((text, i) => [text, i]))
  const string = text => {
    if (!indices.has(text)) indices.set(text, strings.push(text) - 1)
    return indices.get(text)
  }
  const target = (type, text, from) => {
    const name = string(text)
    return edges[
      edges.findIndex((value, i) => i >= from && i % 3 == 1 && value == name && edges[i - 1] == type) + 1
    ]
  }

  // Type 0 is a context variable, type 3 an internal reference.
  const cache = target(0, 'nearestParentPackageJSONCache', 0)
  const table = target(3, 'table', edgesEnd(nodes, cache) - nodes[cache + 4] * 3)
  const tableEnd = edgesEnd(nodes, table)

  // V8 gives heap objects odd ids.
  let id = 1
  for (let i = 2; i < nodes.length; i += 7) id = Math.max(id, nodes[i] | 1)

  const count = 4500 + Math.floor(random() * 3000)
  // A Map's table doubles its capacity, here to 8192 entries, with two entries per bucket.
  // It holds 3 counters, the buckets, then a key, a value, and a chain link per entry.
  const buckets = 4096
  const entries = []
  for (let i = 0; i < count; i++) {
    const path = `/private/tmp/documents/${i}`
    const key = nodes.length
    const slot = 3 + buckets + 3 * i
    nodes.push(2, string(path), (id += 2), 16 + Math.ceil(path.length / 8) * 8, 0, 0, 0)
    nodes.push(3, string('PackageConfig'), (id += 2), 120, 1, 0, 0)
    edges.push(2, string('path'), key)
    entries.push(3, string(`${slot}`), key, 3, string(`${slot + 1}`), key + 7)
  }
  edges.splice(tableEnd, 0, ...entries)
  nodes[table + 3] = 16 + 8 * (3 + buckets + 6 * buckets)
  nodes[table + 4] += 2 * count
  snapshot.node_count += 2 * count
  snapshot.edge_count += 3 * count

  const output = JSON.stringify(profile)
  const before = JSON.parse(input)
  const after = JSON.parse(output)
  const added = reach(after) - reach(before)
  if (reach(before) || added < 4000 || reach(after, cache)) {
    throw new Error('PackageConfig objects are not held by nearestParentPackageJSONCache alone')
  }
  const kilobytes = Math.round((heapSize(after) - heapSize(before)) / 1000)

  return [
    {
      output,
      answer: `${added} PackageConfig objects were added. With their path strings and the Map's table, the heap grew by ${kilobytes} kB. All are reachable only through the Map in the module-level variable nearestParentPackageJSONCache. A correct answer must attribute the growth to PackageConfig objects and name nearestParentPackageJSONCache as what keeps them alive.`,
    },
  ]
}
