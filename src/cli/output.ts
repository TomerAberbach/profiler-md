import { access, constants, stat, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { toOneLine } from '../helpers/format.ts'
import type { NormalizedLogger } from '../logger.ts'
import { isTTY } from './ansis.ts'
import {
  CliError,
  errorCodeOf,
  fileError,
  isClosedReaderError,
} from './error.ts'
import { writeToPager } from './pager.ts'

export type WriteOutputOptions = {
  pager: boolean
  logger: NormalizedLogger
}

export const writeOutput = async (
  text: string,
  outputPath: string,
  { pager, logger }: WriteOutputOptions,
): Promise<void> => {
  if (outputPath !== `-`) {
    try {
      await writeFile(outputPath, text)
    } catch (error) {
      throw fileError(`write`, outputPath, error)
    }
    return
  }
  if (pager && isTTYOutput(outputPath) && (await writeToPager(text, logger))) {
    return
  }
  await writeToStdout(text)
}

export const isTTYOutput = (outputPath: string): boolean =>
  outputPath === `-` && isTTY(process.stdout)

/**
 * Rejects an output path that cannot be written.
 *
 * A path must be a writable file, or absent from a writable directory. The
 * check creates no file.
 */
export const checkOutputPath = async (outputPath: string): Promise<void> => {
  if (outputPath === `-`) {
    return
  }

  let isDirectory
  try {
    isDirectory = (await stat(outputPath)).isDirectory()
    await access(outputPath, constants.W_OK)
  } catch (error) {
    if (errorCodeOf(error) !== `ENOENT`) {
      throw fileError(`write`, outputPath, error)
    }
    try {
      await access(dirname(outputPath), constants.W_OK)
    } catch (directoryError) {
      throw fileError(`write`, outputPath, directoryError)
    }
    return
  }
  if (isDirectory) {
    throw new CliError(
      `cannot write ${toOneLine(outputPath)}: is a directory`,
      1,
    )
  }
}

const writeToStdout = (text: string): Promise<void> =>
  new Promise((resolve, reject) => {
    // A reader such as `head` can close the pipe before the write finishes,
    // failing the write and emitting an `error` event that would otherwise go
    // unhandled. A closed pipe is a normal exit.
    const finish = (error?: NodeJS.ErrnoException | null) => {
      if (!error || isClosedReaderError(error)) {
        resolve()
      } else {
        reject(error)
      }
    }
    process.stdout.on(`error`, finish)
    // eslint-disable-next-line local/no-standard-stream-write -- this writes the Markdown output
    process.stdout.write(text, finish)
  })
