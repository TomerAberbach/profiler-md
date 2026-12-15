import { decodeUtf8Lines, hasLeadingNulByte } from '../../helpers/bytes.ts'
import { startsJsonObject } from '../../helpers/json.ts'
import { parseCollapsedLine } from './parse.ts'

export const matchesCollapsed = (bytes: Uint8Array): boolean => {
  // A NUL byte never appears in real collapsed text and reveals a binary input
  // that decodes as valid UTF-8.
  if (hasLeadingNulByte(bytes)) {
    return false
  }

  // JSON cut short after a space and digits ends like a stack line.
  if (startsJsonObject(bytes)) {
    return false
  }

  // Require a stack line, because empty or comment-only input would otherwise
  // let collapsed match any blank or unknown text during auto-detection. The
  // parser's own line grammar keeps detection and parsing agreeing on what a
  // stack line is.
  for (const line of decodeUtf8Lines(bytes)) {
    // A `spindump` report opens with its date, whose time zone reads as a count:
    // `Date/Time:        2024-02-02 12:32:28.938 -0600`.
    if (line.startsWith(`Date/Time: `)) {
      return false
    }
    const parsed = parseCollapsedLine(line)
    if (parsed !== undefined) {
      return typeof parsed === `object`
    }
  }
  return false
}
