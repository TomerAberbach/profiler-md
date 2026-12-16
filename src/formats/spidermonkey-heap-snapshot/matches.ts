import { ByteCursor } from '../../helpers/byte-cursor.ts'
import { NODE_TAG, readMessageRange } from './node-reader.ts'

/**
 * Matches a metadata message that starts with its timestamp, followed by the
 * node that lists the GC roots.
 */
export const matchesSpiderMonkeyHeapSnapshot = (bytes: Uint8Array): boolean => {
  const cursor = new ByteCursor(bytes)
  try {
    const metadata = readMessageRange(cursor)
    if (bytes[metadata.start] !== TIMESTAMP_TAG) {
      return false
    }
    // The length of the node, which can be past the end of an input cut short.
    cursor.varUint32()
    if (cursor.uint8() !== NODE_TAG.id) {
      return false
    }
    cursor.varInt64()
    return (
      cursor.uint8() === NODE_TAG.typeName &&
      cursor.utf16(cursor.varUint32()) === ROOT_TYPE_NAME
    )
  } catch {
    return false
  }
}

/** The metadata's first field, a varint. */
const TIMESTAMP_TAG = 1 << 3

/** The type name of the first node, which lists the GC roots. */
const ROOT_TYPE_NAME = `JS::ubi::RootList`
