export type RatioInterval = { ratio: number; low: number; high: number }

/**
 * Returns the geometric mean of each pair's current ÷ base ratio, with its 95%
 * confidence interval. Returns `undefined` for fewer than three pairs. Turns are
 * small integers, so two ratios are often equal by chance, which would make an
 * interval of no width.
 */
export const pairedRatio = (
  pairs: { base: number; current: number }[],
): RatioInterval | undefined => {
  const count = pairs.length
  if (count < 3) {
    return undefined
  }

  const logs = pairs.map(({ base, current }) => Math.log(current / base))
  const mean = meanOf(logs)
  const variance =
    logs.reduce((total, log) => total + (log - mean) ** 2, 0) / (count - 1)
  const margin = studentT95(count - 1) * Math.sqrt(variance / count)
  return {
    ratio: Math.exp(mean),
    low: Math.exp(mean - margin),
    high: Math.exp(mean + margin),
  }
}

/**
 * Whether two counts out of the same total differ by more than 2.5 standard
 * errors. Stricter than 95%, because a run tests several scenarios.
 */
export const isSignificantChange = (
  base: number,
  current: number,
  total: number,
): boolean => {
  const share = (base + current) / (2 * total)
  const standardError = Math.sqrt((2 * share * (1 - share)) / total)
  return Math.abs(current - base) / total > 2.5 * standardError
}

export const meanOf = (values: number[]): number =>
  values.reduce((total, value) => total + value, 0) / values.length

/**
 * The two-sided 95% critical value of Student's t-distribution, by its expansion
 * around the normal distribution's (Abramowitz and Stegun, 26.7.5), which is
 * inaccurate for 2 degrees of freedom.
 */
const studentT95 = (degrees: number): number => {
  if (degrees === 2) {
    return 4.303
  }
  const z = 1.96
  return (
    z +
    (z ** 3 + z) / (4 * degrees) +
    (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * degrees ** 2) +
    (3 * z ** 7 + 19 * z ** 5 + 17 * z ** 3 - 15 * z) / (384 * degrees ** 3)
  )
}
