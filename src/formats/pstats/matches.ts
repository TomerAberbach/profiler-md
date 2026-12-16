import { ByteCursorEndError } from '../../helpers/byte-cursor.ts'
import { FormatParseError } from '../error.ts'
import { MarshalReader } from './marshal.ts'
import { isFunctionKey, isFunctionStats, isSampledMarker } from './parse.ts'

/**
 * Marshal data has no magic number, so this checks that the input opens a
 * dictionary whose first entry is a function's, or the one that marks samples.
 * An input can end inside that entry's stats.
 */
export const matchesPstats = (bytes: Uint8Array): boolean => {
  const reader = new MarshalReader(bytes)
  let isFunction = false
  try {
    if (!reader.openDict()) {
      return false
    }
    const key = reader.readDictKey()
    if (key === undefined) {
      return false
    }
    isFunction = isFunctionKey(key)
    return (
      isSampledMarker(key) ||
      (isFunction && isFunctionStats(reader.readValue()))
    )
  } catch (error: unknown) {
    if (error instanceof ByteCursorEndError) {
      return isFunction
    }
    if (error instanceof FormatParseError) {
      return false
    }
    throw error
  }
}
