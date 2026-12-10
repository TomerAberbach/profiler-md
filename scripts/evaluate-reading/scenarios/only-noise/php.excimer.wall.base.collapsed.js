// Written by a model from the scenario with the hash 016667a7db3ec626
const poisson = (mean, random) => {
  let count = 0
  // Counts unit-rate arrivals before `mean`: exp(-mean) would underflow for large means.
  for (let time = -Math.log(1 - random()); time < mean; time -= Math.log(1 - random())) count++
  return count
}

const selfCosts = profile => {
  const costs = {}
  for (const [, name, count] of profile.matchAll(/([^;\n]+) (\d+)$/gm))
    costs[name] = (costs[name] ?? 0) + Number(count)
  return costs
}

const sum = costs => Object.values(costs).reduce((total, cost) => total + cost, 0)

export default (input, random) => {
  const output = input.replace(/^(.+) (\d+)(\n|$)/gm, (_, stack, count, end) => {
    const sampled = poisson(Number(count), random)
    // A sampling profiler never writes a stack it did not see.
    return sampled ? `${stack} ${sampled}${end}` : ""
  })

  const before = selfCosts(input)
  const after = selfCosts(output)
  const total = ["total", sum(before), sum(after)]
  const functions = Object.keys(before)
    .map(name => [name, before[name], after[name] ?? 0])
    .sort((a, b) => Math.abs(b[2] - b[1]) - Math.abs(a[2] - a[1]))

  // The difference of two Poisson counts has a variance of about their sum.
  for (const [name, old, now] of [total, ...functions])
    if (Math.abs(now - old) > 3 * Math.sqrt(old + now))
      throw new Error(`${name} moved beyond noise: ${old} to ${now}`)

  const [name, old, now] = functions[0]
  return [{
    output,
    answer: `Nothing changed; every difference is sampling noise. The total went from ${total[1]} to ${total[2]} samples, and the largest self-cost move, ${name} from ${old} to ${now}, is noise too. A correct answer says the change did not measurably speed the program up, and claims no function's own cost really changed. It may mention differences if it calls them noise.`,
  }]
}
