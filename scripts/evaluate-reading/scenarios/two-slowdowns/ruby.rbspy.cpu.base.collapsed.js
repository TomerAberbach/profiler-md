// Written by a model from the scenario with the hash 43442d89a60e9940
// Share of the whole profile that each function adds to its own cost.
// One runs while sanitizing HTML, the other while building URLs.
const added = {
  "Loofah::HTML5::Scrub.scrub_uri_attribute": 0.08,
  "ActionDispatch::Routing::RouteSet::NamedRouteCollection::UrlHelper::OptimizedUrlHelper#parameterize_args": 0.03,
}

const parse = text =>
  Array.from(text.matchAll(/^(.+) (\d+)$/gm), ([, stack, count]) => ({
    stack,
    // Frames read "name - file:line".
    name: stack.slice(stack.lastIndexOf(";") + 1).split(" - ")[0],
    count: Number(count),
  }))

const selfCounts = samples => {
  const counts = new Map()
  for (const { name, count } of samples) {
    counts.set(name, (counts.get(name) ?? 0) + count)
  }
  return counts
}

// Counts the arrivals of a unit-rate Poisson process before time `mean`.
const poisson = (mean, random) => {
  let count = -1
  for (let time = 0; time < mean; count++) time -= Math.log(1 - random())
  return Math.max(count, 0)
}

export default (input, random) => {
  const samples = parse(input)
  const before = selfCounts(samples)
  const total = samples.reduce((sum, { count }) => sum + count, 0)

  const output = samples
    .map(({ stack, name, count }) => {
      const scale = 1 + ((added[name] ?? 0) * total) / before.get(name)
      return { stack, count: poisson(count * scale, random) }
    })
    // A stack that was never sampled has no line.
    .filter(({ count }) => count > 0)
    .map(({ stack, count }) => `${stack} ${count}\n`)
    .join("")

  const after = selfCounts(parse(output))
  const names = Object.keys(added)
  // The difference of two Poisson counts has a variance of about their sum.
  const risen = [...after.keys()].filter(name => {
    const old = before.get(name)
    return after.get(name) - old > 4 * Math.sqrt(after.get(name) + old)
  })
  if (risen.length !== names.length || !names.every(name => risen.includes(name))) {
    throw new Error(`Own cost rose beyond noise in: ${risen.join(", ")}`)
  }

  const changes = names.map(name => {
    const [old, now] = [before.get(name), after.get(name)]
    const share = ((100 * (now - old)) / total).toFixed(1)
    return `${name} from ${old} to ${now} samples (+${share}% of the old total)`
  })
  return [
    {
      output,
      answer: `Own cost rose in two unrelated functions: ${changes.join(", and ")}. All other differences in own cost are noise. A correct answer names both functions (shortened names are fine) and claims no other function's own cost rose beyond noise. Mentioning callers whose total cost rose is fine.`,
    },
  ]
}
