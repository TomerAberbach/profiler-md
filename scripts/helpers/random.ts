import { HASH_SEED, mixHash } from '../../src/helpers/intern.ts'

/**
 * A pseudorandom generator seeded by {@link seed} and {@link name}, so what is
 * generated for one name is the same whichever names precede it.
 */
export const seededRandom = (seed: number, name: string): (() => number) => {
  let hash = mixHash(HASH_SEED, seed)
  for (const character of name) {
    hash = mixHash(hash, character.codePointAt(0)!)
  }
  return mulberry32(hash)
}

const mulberry32 = (seed: number): (() => number) => {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296
  }
}

export const drawPoisson = (mean: number, random: () => number): number => {
  // The product of uniform draws underflows for a large mean, for which the
  // normal distribution is close.
  if (mean > 50) {
    const normal =
      Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())
    return Math.max(0, Math.round(mean + normal * Math.sqrt(mean)))
  }
  const limit = Math.exp(-mean)
  let count = 0
  for (let product = random(); product > limit; product *= random()) {
    count++
  }
  return count
}
