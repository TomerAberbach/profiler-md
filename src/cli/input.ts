import { createReadStream, openAsBlob } from 'node:fs'
import { access, constants, stat } from 'node:fs/promises'
import { blob } from 'node:stream/consumers'
import { toOneLine } from '../helpers/format.ts'
import { CliError, fileError } from './error.ts'

export const openInputAsBlob = async (
  filePath: string | undefined,
): Promise<Blob> => {
  if (!filePath || STDIN_PATHS.has(filePath)) {
    return await readStreamAsBlob(process.stdin, filePath ?? `stdin`)
  }

  // `openAsBlob` reports every failure as `Unable to open file as blob`, so
  // diagnose the common failures upfront for a useful error message.
  let stats
  try {
    stats = await stat(filePath)
    // `openAsBlob` opens the file lazily, so an unreadable file would fail on
    // the first read.
    await access(filePath, constants.R_OK)
  } catch (error) {
    throw fileError(`read`, filePath, error)
  }
  if (stats.isDirectory()) {
    throw new CliError(`cannot read ${toOneLine(filePath)}: is a directory`, 1)
  }
  // `openAsBlob` takes the content length from the file's size. For a pipe,
  // terminal, or socket that size is the bytes currently buffered, not the
  // total the stream produces, so reading one returns a truncated blob or
  // fails.
  if (!stats.isFile()) {
    return await readStreamAsBlob(createReadStream(filePath), filePath)
  }

  try {
    return await openAsBlob(filePath)
  } catch (error) {
    throw fileError(`read`, filePath, error)
  }
}

/** The name reported with a failure the input causes. */
export const inputName = (filePath: string | undefined): string =>
  !filePath || STDIN_PATHS.has(filePath) ? `stdin` : toOneLine(filePath)

/**
 * The paths that name the process's own standard input.
 *
 * Opening one of these paths creates a second descriptor on the same pipe, and
 * reads on it fail with `EAGAIN`, so read `process.stdin` instead.
 */
const STDIN_PATHS = new Set([`-`, `/dev/stdin`, `/dev/fd/0`, `/proc/self/fd/0`])

const readStreamAsBlob = async (
  stream: NodeJS.ReadableStream,
  name: string,
): Promise<Blob> => {
  try {
    return await blob(stream)
  } catch (error) {
    throw fileError(`read`, name, error)
  }
}
