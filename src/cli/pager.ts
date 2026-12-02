import { spawn } from 'node:child_process'
import type { ChildProcessByStdio } from 'node:child_process'
import type { Writable } from 'node:stream'
import type { NormalizedLogger } from '../logger.ts'
import { isClosedReaderError } from './error.ts'
import type { Output } from './output.ts'

/**
 * Opens the user's pager, or `less`. Returns `null` when an empty `PAGER` opts
 * out of paging or no pager spawns.
 *
 * A pager that fails before it shows anything would lose the output, so the
 * returned output warns and writes to `fallback` when the pager exits with a
 * non-zero status.
 */
export const openPager = async (
  fallback: Output,
  logger: NormalizedLogger,
): Promise<Output | null> => {
  const raw = process.env.PAGER
  // Explicit `PAGER=` opts out of paging entirely (matches git/systemctl).
  if (raw?.trim() === ``) {
    return null
  }

  if (process.platform === `win32`) {
    // Windows looks for a bare command name in the working directory before
    // `PATH` unless this process, rather than the child's environment, sets this
    // variable to any value.
    process.env.NoDefaultCurrentDirectoryInExePath = `1`
  }

  const pager = await spawnPager(raw)
  if (!pager) {
    return null
  }
  const { command, child } = pager

  return {
    write: async text => {
      const exitCode = await page(child, text)
      if (exitCode !== 0 && exitCode !== null) {
        logger.warn?.(
          `pager ${command} exited with a non-zero status, got: ${exitCode}\n  hint: set PAGER to another pager, or pass --no-pager`,
        )
        await fallback.write(text)
      }
    },
  }
}

type PagerProcess = ChildProcessByStdio<Writable, null, null>

/** Spawns the user's pager, or `less` when it's unset or fails to spawn. */
const spawnPager = async (
  raw: string | undefined,
): Promise<{ command: string; child: PagerProcess } | null> => {
  if (raw !== undefined) {
    const child = await spawnUserPager(raw)
    if (child) {
      return { command: raw, child }
    }
  }
  const child = await trySpawn(DEFAULT_PAGER)
  return child && { command: DEFAULT_PAGER, child }
}

/**
 * Spawns the user's pager through a shell, as git and man do. Windows sets no
 * shell that `PAGER` is written for, so it is split on spaces there.
 */
const spawnUserPager = (raw: string): Promise<PagerProcess | null> => {
  if (process.platform !== `win32`) {
    return trySpawn(raw, [], { shell: true })
  }
  const [command, ...args] = raw.trim().split(/\s+/u)
  return trySpawn(command!, args)
}

/**
 * Default `less` flags, overridable via the user's `LESS`:
 * - `F`: Quit if output fits one screen
 * - `I`: Ignore case in searches
 * - `R`: Pass through ANSI colors
 * - `S`: Chop long lines instead of wrapping
 * - `X`: Don't clear the screen on exit
 * - `-#6`: Scroll horizontally 6 columns at a time
 */
export const DEFAULT_LESS = `FIRSX -#6`

export const DEFAULT_PAGER = `less`

const trySpawn = (
  command: string,
  args: string[] = [],
  { shell = false }: { shell?: boolean } = {},
): Promise<PagerProcess | null> => {
  // `spawn` throws synchronously for errors it doesn't emit as `error` (e.g.
  // ETXTBSY), so a pager that fails either way falls back alike.
  let child: PagerProcess
  try {
    child = spawn(command, args, {
      stdio: [`pipe`, `inherit`, `inherit`],
      env: { LESS: DEFAULT_LESS, ...process.env },
      shell,
    })
  } catch {
    return Promise.resolve(null)
  }

  return new Promise(resolve => {
    child.once(`spawn`, () => resolve(child))
    child.once(`error`, () => resolve(null))
  })
}

/**
 * Writes the text to the pager and resolves to its exit status once it quits,
 * or `null` when a signal killed it.
 *
 * A terminal's Ctrl-C signals this process and the pager together. The pager
 * handles its own interrupt and keeps running, so exiting here would orphan
 * it on the terminal. This process ignores SIGINT while the pager runs, as
 * git does, so quitting the pager ends the run instead.
 */
const page = async (
  child: PagerProcess,
  text: string,
): Promise<number | null> => {
  process.on(`SIGINT`, ignoreSignal)
  try {
    // The pager can exit before the write settles, so listen for its exit
    // before writing or the `exit` event is missed.
    const [exitCode] = await Promise.all([
      waitForExit(child),
      writeStdin(child, text),
    ])
    return exitCode
  } finally {
    process.off(`SIGINT`, ignoreSignal)
  }
}

const ignoreSignal = () => {}

const waitForExit = (child: PagerProcess): Promise<number | null> =>
  new Promise((resolve, reject) => {
    child.once(`exit`, code => resolve(code))
    child.once(`error`, reject)
  })

const writeStdin = (child: PagerProcess, text: string): Promise<void> =>
  new Promise((resolve, reject) => {
    const finish = (error?: NodeJS.ErrnoException | null) => {
      // Quitting the pager (e.g. `q` in `less`) before the write finishes
      // fails the write, a normal exit path. The code is `ECANCELED` or
      // `ERR_STREAM_DESTROYED` when Node destroyed the pipe on the pager's exit
      // during the write or the close.
      if (
        !error ||
        isClosedReaderError(error) ||
        error.code === `ECANCELED` ||
        error.code === `ERR_STREAM_DESTROYED`
      ) {
        resolve()
      } else {
        reject(error)
      }
    }
    child.stdin.on(`error`, finish)
    child.stdin.write(text, error =>
      error ? finish(error) : child.stdin.end(finish),
    )
  })
