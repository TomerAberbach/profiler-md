// Written by a model from the scenario with the hash eba3ca3f09aa21eb
const from = 'parse.py:Parser._addtoken'
const to = '__init__.py:get_features_used'

const parse = text =>
  text.trimEnd().split('\n').map(line => {
    const space = line.lastIndexOf(' ')
    const stack = line.slice(0, space)
    // Frames are file:function:line, so this drops the line number.
    const leaf = stack.slice(stack.lastIndexOf(';') + 1, stack.lastIndexOf(':'))
    return { stack, leaf, count: +line.slice(space + 1) }
  })

const sum = (samples, name) =>
  samples.reduce((total, { leaf, count }) => total + (!name || leaf === name ? count : 0), 0)

export default (input, random) => {
  // Knuth's method. Counts here are far below 745, where exp(-mean) underflows.
  const poisson = mean => {
    let count = 0
    for (let p = random(); p > Math.exp(-mean); p *= random()) count++
    return count
  }

  const before = parse(input)
  const scale = { [from]: 0.2, [to]: 1 + (0.8 * sum(before, from)) / sum(before, to) }
  const output = before
    .map(({ stack, leaf, count }) => ({ stack, count: poisson(count * (scale[leaf] ?? 1)) }))
    .filter(({ count }) => count)
    // The profiler writes the stacks with the most samples first.
    .sort((a, b) => b.count - a.count)
    .map(({ stack, count }) => `${stack} ${count}\n`)
    .join('')

  const after = parse(output)
  const [from0, from1, to0, to1, total0, total1] = [from, to, undefined].flatMap(name => [
    sum(before, name),
    sum(after, name),
  ])
  const drop = from0 - from1
  if (
    !(
      from1 < 0.4 * from0 &&
      Math.abs(to1 - to0 - drop) < drop / 2 &&
      // Three standard deviations of the total's Poisson noise.
      Math.abs(total1 - total0) < 3 * Math.sqrt(total0)
    )
  )
    throw new Error('Cost did not move between the functions at a steady total')

  return [
    {
      output,
      answer:
        `No real speedup: own samples of ${from} fell from ${from0} to ${from1}, ` +
        `but those of ${to} rose from ${to0} to ${to1}. ` +
        `The total went from ${total0} to ${total1}, within noise, as are other differences. ` +
        'A correct answer says the program did not get meaningfully faster, ' +
        'and names both functions: _addtoken as cheaper and get_features_used as more expensive.',
    },
  ]
}
