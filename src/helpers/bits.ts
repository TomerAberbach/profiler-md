/**
 * Counts up to the 53 bits a number holds exactly, because it divides rather
 * than shifting. A bitwise operator works on 32 bits alone.
 *
 * Returns 0 for a negative mask.
 */
export const bitCount = (mask: number): number => {
  let count = 0
  for (let bits = mask; bits > 0; bits = Math.floor(bits / 2)) {
    count += bits % 2
  }
  return count
}
