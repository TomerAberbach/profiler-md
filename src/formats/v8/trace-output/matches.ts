import { detectionLines } from '../../../helpers/bytes.ts'
import { parseGcLine } from './gc-line.ts'
import { parseTieringLine } from './tiering-line.ts'

/**
 * Matches an output whose first lines include one V8 traces. The program
 * prints to the same stream, so any other line can come before it.
 */
export const matchesV8TraceOutput = (bytes: Uint8Array): boolean => {
  let count = 0
  for (const line of detectionLines(bytes)) {
    if (parseGcLine(line) || parseTieringLine(line)) {
      return true
    }
    if (++count === MAX_LINES) {
      return false
    }
  }
  return false
}

const MAX_LINES = 1000
