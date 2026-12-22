import { detectionLines } from '../../../helpers/bytes.ts'

/**
 * Matches a log that starts with the record V8 opens every log with.
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/log-file.cc#L63-L76
 */
export const matchesV8Log = (bytes: Uint8Array): boolean => {
  const [firstLine] = detectionLines(bytes)
  return firstLine !== undefined && VERSION_RECORD.test(firstLine)
}

const VERSION_RECORD = /^v8-version,\d+,\d+,/u
