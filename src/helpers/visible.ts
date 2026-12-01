/**
 * Replaces each character that shows a person different text than the string
 * contains. Keeps tabs and line endings.
 *
 * A raw control character makes text tools treat the text as binary, and can
 * start an escape sequence in a terminal. A line separator breaks a line
 * without being a Markdown line ending. A bidirectional control, a word joiner,
 * an invisible operator, a byte order mark, a tag character, or a supplementary
 * variation selector shows a person different text than an LLM reads.
 */
export const toVisible = (value: string): string =>
  value.replaceAll(UNSAFE_CHARACTER, char => {
    const codePoint = char.codePointAt(0)!
    if (codePoint < 0x20) {
      return String.fromCodePoint(0x24_00 + codePoint)
    }
    return codePoint === 0x7f
      ? `\u{2421}`
      : `<U+${codePoint.toString(16).toUpperCase().padStart(4, `0`)}>`
  })

const UNSAFE_CHARACTER =
  /[\u{E0100}-\u{E01EF}\u{0}-\u{8}\v\f\u{E}-\u{1F}\u{7F}-\u{9F}\u{61C}\u{200E}\u{200F}\u{2028}-\u{202E}\u{2060}-\u{2064}\u{2066}-\u{2069}\u{FEFF}\u{E0000}-\u{E007F}]/gu
