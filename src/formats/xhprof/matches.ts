import {
  arrayStart,
  PhpSerializeError,
  PhpSerializeReader,
} from '../../helpers/php-serialize.ts'
import { isStatisticKey } from './parse.ts'

/**
 * Recognizes a serialized PHP array whose first entry is a function pair's
 * statistics or a sample's call stack.
 */
export const matchesXhprof = (bytes: Uint8Array): boolean => {
  const reader = new PhpSerializeReader(bytes)
  try {
    if (reader.readValue() !== arrayStart) {
      return false
    }
    const key = reader.readKey()
    if (typeof key !== `string`) {
      return false
    }
    const value = reader.readValue()
    return value === arrayStart
      ? isStatisticKey(reader.readKey())
      : typeof value === `string` && SAMPLE_TIME.test(key)
  } catch (error: unknown) {
    if (error instanceof PhpSerializeError) {
      return false
    }
    throw error
  }
}

/** XHProf writes a sample's time as seconds and six digits of microseconds. */
const SAMPLE_TIME = /^\d+\.\d{6}$/u
