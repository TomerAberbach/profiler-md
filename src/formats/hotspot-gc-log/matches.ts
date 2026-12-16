import { detectionLines } from '../../helpers/bytes.ts'
import { isGcMessage, isOpeningMessage, parseDecoratedLine } from './line.ts'

/**
 * Matches a log whose first line has HotSpot's layout and whose first lines
 * include one about the collector or a safepoint.
 *
 * The layout alone is not enough, because a log of any other JVM subsystem has
 * it, and so can another program's bracketed log.
 */
export const matchesHotspotGcLog = (bytes: Uint8Array): boolean => {
  let count = 0
  for (const text of detectionLines(bytes)) {
    if (text.trim() === ``) {
      continue
    }
    const line = parseDecoratedLine(text)
    if (count === 0 && !line && !isOpeningMessage(text)) {
      return false
    }
    if (
      line?.tags.some(tag => tag === `gc` || tag === `safepoint`) ||
      isGcMessage(line?.message ?? text)
    ) {
      return true
    }
    if (++count === MAX_LINES) {
      return false
    }
  }
  return false
}

/**
 * A log of every subsystem (`-Xlog:all`) writes its first line about the
 * collector within this many lines.
 */
const MAX_LINES = 1000
