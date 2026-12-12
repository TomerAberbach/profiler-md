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
