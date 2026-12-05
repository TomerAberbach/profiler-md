/**
 * Whether the input could parse as JSON.
 *
 * A JSON value's first non-whitespace character is one of a small set, so
 * anything else (e.g. a binary format's magic bytes) rules JSON out without the
 * parse attempt, which would otherwise decode the entire input to a string
 * before failing on that character.
 *
 * Scans only a bounded prefix; an all-whitespace prefix conservatively reports
 * possible-JSON so the parser makes the call.
 */
export const maybeJson = (data: string | Uint8Array): boolean => {
  const code = firstNonWhitespaceCode(data, MAYBE_JSON_PREFIX_LENGTH)
  switch (code) {
    case undefined:
    case 0x7b: // {
    case 0x5b: // [
    case 0x22: // "
    case 0x2d: // -
    case 0x74: // `t(rue)`
    case 0x66: // `f(alse)`
    case 0x6e: // `n(ull)`
      return true
    default:
      // 0-9
      return code >= 0x30 && code <= 0x39
  }
}

/** {@link maybeJson} for a `Blob`, reading only the scanned prefix. */
export const maybeJsonAsync = async (data: Blob): Promise<boolean> =>
  maybeJson(
    new Uint8Array(await data.slice(0, MAYBE_JSON_PREFIX_LENGTH).arrayBuffer()),
  )

const MAYBE_JSON_PREFIX_LENGTH = 1024

/**
 * Whether the input opens a JSON object or array, the only shapes a profile in
 * JSON takes.
 *
 * {@link maybeJson} also admits a bare JSON value, so text starting with `t`
 * or a digit passes it. This is the stricter check, for deciding whether a
 * failed JSON parse is worth reporting as the reason the input was unusable.
 */
export const startsJsonDocument = (data: string | Uint8Array): boolean => {
  const code = firstNonWhitespaceCode(data, START_JSON_DOCUMENT_PREFIX_LENGTH)
  return code === 0x7b || code === 0x5b // { or [
}

/** {@link startsJsonDocument} for a `Blob`, reading only the scanned prefix. */
export const startsJsonDocumentAsync = async (data: Blob): Promise<boolean> =>
  startsJsonDocument(
    new Uint8Array(
      await data.slice(0, START_JSON_DOCUMENT_PREFIX_LENGTH).arrayBuffer(),
    ),
  )

const START_JSON_DOCUMENT_PREFIX_LENGTH = 16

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
 * within its first {@link prefixLength} characters after any byte order mark,
 * or `undefined` when they are all whitespace.
 */
const firstNonWhitespaceCode = (
  data: string | Uint8Array,
  prefixLength: number,
): number | undefined => {
  const start = byteOrderMarkLength(data)
  const end = Math.min(data.length, start + prefixLength)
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
