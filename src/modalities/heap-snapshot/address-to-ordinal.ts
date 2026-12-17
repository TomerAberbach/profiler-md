/**
 * A map from a node's address in the profiled process to its ordinal.
 *
 * Addresses are 64-bit and sparse, so this stores them in two typed arrays with
 * open addressing and linear probing. A `Map` would allocate an entry object per
 * node, and holds at most 2^24 entries.
 *
 * Address `0` is the null reference, which is never a node, so a zero key marks
 * an empty slot.
 */
export class AddressToOrdinal {
  #addresses: Float64Array
  #ordinals: Int32Array
  #mask: number
  #size = 0

  /** Grows once the table passes this share of its capacity. */
  static readonly #MAX_LOAD = 0.7

  public constructor() {
    const capacity = 1 << 12
    this.#addresses = new Float64Array(capacity)
    this.#ordinals = new Int32Array(capacity)
    this.#mask = capacity - 1
  }

  public set(address: number, ordinal: number): void {
    let slot = hashAddress(address) & this.#mask
    while (this.#addresses[slot] !== 0) {
      if (this.#addresses[slot] === address) {
        this.#ordinals[slot] = ordinal
        return
      }
      slot = (slot + 1) & this.#mask
    }

    this.#addresses[slot] = address
    this.#ordinals[slot] = ordinal
    if (++this.#size > (this.#mask + 1) * AddressToOrdinal.#MAX_LOAD) {
      this.#grow()
    }
  }

  /** The ordinal of {@link address}, or -1 for an address no node has. */
  public get(address: number): number {
    let slot = hashAddress(address) & this.#mask
    while (this.#addresses[slot] !== 0) {
      if (this.#addresses[slot] === address) {
        return this.#ordinals[slot]!
      }
      slot = (slot + 1) & this.#mask
    }
    return -1
  }

  #grow(): void {
    const addresses = this.#addresses
    const ordinals = this.#ordinals
    const capacity = addresses.length * 2
    this.#addresses = new Float64Array(capacity)
    this.#ordinals = new Int32Array(capacity)
    this.#mask = capacity - 1
    this.#size = 0
    for (let slot = 0; slot < addresses.length; slot++) {
      const address = addresses[slot]!
      if (address !== 0) {
        this.set(address, ordinals[slot]!)
      }
    }
  }
}

/**
 * Mixes an address's low and high 32 bits into a 32-bit slot hash.
 *
 * Addresses cluster by allocation, so the low bits alone would probe long runs
 * of neighboring slots.
 */
const hashAddress = (address: number): number => {
  const low = address >>> 0
  const high = (address / 0x1_00_00_00_00) >>> 0
  let hash = Math.imul(low, 0x9e_37_79_b1) ^ Math.imul(high, 0x85_eb_ca_77)
  hash = Math.imul(hash ^ (hash >>> 15), 0xc2_b2_ae_3d)
  return hash ^ (hash >>> 16)
}
