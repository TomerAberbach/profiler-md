import { decodeUtf8Lines, hasLeadingNulByte } from '../../helpers/bytes.ts'

/**
 * Detects a report by its title. Redirecting `sample`'s output and errors to
 * one file puts its progress messages before the title, interleaved with
 * warnings of the frameworks it uses.
 */
export const matchesSample = (bytes: Uint8Array): boolean => {
  if (hasLeadingNulByte(bytes)) {
    return false
  }
  let hasProgressMessages = false
  for (const line of decodeUtf8Lines(bytes)) {
    if (REPORT_TITLE.test(line)) {
      return true
    }
    hasProgressMessages ||= FIRST_PROGRESS_MESSAGE.test(line)
    if (line.trim() !== `` && !hasProgressMessages) {
      return false
    }
  }
  return false
}

const REPORT_TITLE = /^Analysis of sampling .* every [\d.]+ \w+$/u

/** With `-wait`, the first message states the process `sample` waits for. */
const FIRST_PROGRESS_MESSAGE = /^(?:Sampling process \d+ |Waiting for ')/u
