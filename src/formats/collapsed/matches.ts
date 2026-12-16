import { detectionLines } from '../../helpers/bytes.ts'
import { startsJsonObject } from '../../helpers/json.ts'
import { parseCollapsedLine } from './parse.ts'

export const matchesCollapsed = (bytes: Uint8Array): boolean => {
  // JSON cut short after a space and digits ends like a stack line.
  if (startsJsonObject(bytes)) {
    return false
  }

  // Require a stack line, because empty or comment-only input would otherwise
  // let collapsed match any blank or unknown text during auto-detection. The
  // parser's own line grammar keeps detection and parsing agreeing on what a
  // stack line is.
  for (const line of detectionLines(bytes)) {
    const parsed = parseCollapsedLine(line)
    if (parsed !== undefined) {
      return typeof parsed === `object`
    }
  }
  return false
}
