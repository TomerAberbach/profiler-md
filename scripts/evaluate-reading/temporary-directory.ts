import { mkdtempSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/** Runs the function with a temporary directory, then removes the directory. */
export const withTemporaryDirectory = async <Result>(
  run: (directory: string) => Promise<Result>,
): Promise<Result> => {
  const directory = realpathSync(
    mkdtempSync(join(tmpdir(), `profiler-md-reading-`)),
  )
  try {
    return await run(directory)
  } finally {
    rmSync(directory, { recursive: true })
  }
}
