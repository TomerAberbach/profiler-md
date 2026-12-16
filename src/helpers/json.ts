/**
 * Whether the input could be a JSON object or array, the only shapes a profile
 * in JSON takes.
 *
 * Scans only a bounded prefix. An all-whitespace prefix conservatively reports
 * possible JSON, so the parser decides.
 */
export const maybeJson = (data: string | Uint8Array): boolean =>
  firstNonWhitespaceCode(data) === undefined || startsJsonDocument(data)

/** The most of an input {@link maybeJson} and {@link startsJsonDocument} read. */
export const JSON_PREFIX_LENGTH = 1024

/** Whether the input opens a JSON object or array. */
export const startsJsonDocument = (data: string | Uint8Array): boolean => {
  const code = firstNonWhitespaceCode(data)
  return code === 0x7b || code === 0x5b // { or [
}

/**
 * Whether the input opens a JSON object with a key, or an array of them.
 *
 * Stricter than {@link startsJsonDocument}, which a name in brackets passes.
 */
export const startsJsonObject = (bytes: Uint8Array): boolean =>
  JSON_OBJECT_START.test(
    new TextDecoder().decode(
      bytes.subarray(0, START_JSON_OBJECT_PREFIX_LENGTH),
    ),
  )

const JSON_OBJECT_START = /^[\t\n\r ]*(?:\[[\t\n\r ]*)?\{[\t\n\r ]*"/u

const START_JSON_OBJECT_PREFIX_LENGTH = 64

/**
 * The code of {@link data}'s first character that isn't JSON whitespace,
 * within its first {@link JSON_PREFIX_LENGTH} characters after any byte order mark,
 * or `undefined` when they are all whitespace.
 */
const firstNonWhitespaceCode = (
  data: string | Uint8Array,
): number | undefined => {
  const start = byteOrderMarkLength(data)
  const end = Math.min(data.length, start + JSON_PREFIX_LENGTH)
  for (let i = start; i < end; i++) {
    // Code units, not code points: the loop only advances past ASCII
    // whitespace, so it never steps into the middle of a surrogate pair.
    // eslint-disable-next-line unicorn/prefer-code-point
    const code = typeof data === `string` ? data.charCodeAt(i) : data[i]!
    switch (code) {
      // JSON whitespace: tab, line feed, carriage return, space.
      case 0x09:
      case 0x0a:
      case 0x0d:
      case 0x20:
        continue
      default:
        return code
    }
  }
  return undefined
}

// `TextDecoder` strips a UTF-8 byte order mark, so JSON bytes may include one
const byteOrderMarkLength = (data: string | Uint8Array): number =>
  typeof data !== `string` &&
  data[0] === 0xef &&
  data[1] === 0xbb &&
  data[2] === 0xbf
    ? 3
    : 0
