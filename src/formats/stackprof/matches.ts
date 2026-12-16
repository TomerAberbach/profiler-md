import { startsWith } from '../../helpers/bytes.ts'
import { isArray, isNumber, isRecord, isString } from '../../helpers/decode.ts'

export const matchesStackprof = (dump: unknown): boolean =>
  isRecord(dump) &&
  isNumber(dump.version) &&
  isString(dump.mode) &&
  isNumber(dump.samples) &&
  isRecord(dump.frames) &&
  !isArray(dump.frames)

/**
 * Recognizes a `Marshal.dump` of a hash whose first key is the symbol
 * `:version`, which every StackProf release writes first. Accepts any minor
 * version of the encoding, so the decoder reports one it cannot read.
 */
export const matchesStackprofMarshal = (bytes: Uint8Array): boolean =>
  startsWith(bytes, MARSHAL_SIGNATURE) &&
  (bytes[2] === HASH_TYPE || bytes[2] === HASH_WITH_DEFAULT_TYPE) &&
  startsWith(bytes.subarray(ENTRY_COUNT_END), VERSION_SYMBOL)

/** The encoding's major version. */
export const MARSHAL_SIGNATURE = new Uint8Array([4])

const HASH_TYPE = 0x7b
const HASH_WITH_DEFAULT_TYPE = 0x7d

/**
 * The index after the encoding's version, the hash's type, and its number of
 * entries, which takes one byte.
 */
const ENTRY_COUNT_END = 4

/** The symbol's type `:`, its length 7 offset by 5, and its text. */
const VERSION_SYMBOL = new TextEncoder().encode(`:\u{C}version`)
