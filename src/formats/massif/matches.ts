import { decodeUtf8Lines, hasLeadingNulByte } from '../../helpers/bytes.ts'

export const matchesMassif = (bytes: Uint8Array): boolean => {
  // A NUL byte never appears in Massif's text, so it identifies a binary input
  // that decodes as valid UTF-8.
  if (hasLeadingNulByte(bytes)) {
    return false
  }

  let index = 0
  for (const line of decodeUtf8Lines(bytes)) {
    if (index < FIRST_HEADERS.length) {
      if (!line.startsWith(FIRST_HEADERS[index]!)) {
        return false
      }
    } else if (line.startsWith(`time_unit:`)) {
      return true
    } else if (index >= MAX_DETECTION_LINES) {
      return false
    }
    index++
  }
  return false
}

/** What the first lines begin with, in the order Massif writes them. */
const FIRST_HEADERS = [`desc:`, `cmd:`]

/**
 * The `time_unit:` line follows the command, which has one line unless an
 * argument contains a line ending.
 */
const MAX_DETECTION_LINES = 500
