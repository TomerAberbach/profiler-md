import { ByteCursor } from '../../helpers/byte-cursor.ts'
import {
  beginObject,
  readFastSerializationHeader,
} from '../fast-serialization.ts'
import { GCDUMP_TYPE } from './parse.ts'

export const matchesGcdump = (bytes: Uint8Array): boolean => {
  const cursor = new ByteCursor(bytes)
  try {
    readFastSerializationHeader(cursor)
    return beginObject(cursor)?.name === GCDUMP_TYPE
  } catch {
    return false
  }
}
