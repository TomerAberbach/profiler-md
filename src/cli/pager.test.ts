import { execFile } from 'node:child_process'
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { afterAll, afterEach, beforeAll, expect, test, vi } from 'vitest'
import { normalizeLogger } from '../logger.ts'
import { expectLogs } from '../testing.ts'
import type { Output } from './output.ts'
import { openPager } from './pager.ts'

const execFileAsync = promisify(execFile)

let dir: string

beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), `profiler-md-pager-`))
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

afterAll(() => rm(dir, { recursive: true }))

const page = async (text: string): Promise<string[]> => {
  const fallback = recordingOutput()

  const output = await openPager(fallback, normalizeLogger({}, `none`))
  expect(output).not.toBeNull()
  await output!.write(text)

  return fallback.texts
}

// Runs the script through `sh` instead of executing it, because Linux refuses
// to execute a file that a child forked by a concurrent test's spawn still
// holds open for writing (ETXTBSY).
const pagerScript = async (name: string, body: string): Promise<string> => {
  const path = join(dir, name)
  await writeFile(path, `${body}\n`)
  return `sh ${path}`
}

/** Windows does not run a pager that is a shell command. */
const isWindows = process.platform === `win32`

const recordingOutput = (): Output & { texts: string[] } => {
  const texts: string[] = []
  return {
    texts,
    write: text => {
      texts.push(text)
      return Promise.resolve()
    },
  }
}

test.skipIf(isWindows)(
  `passes the output to the pager and writes nothing else`,
  async () => {
    const received = join(dir, `received.txt`)
    vi.stubEnv(`PAGER`, await pagerScript(`cat-pager`, `cat > "${received}"`))

    const fallback = await page(`# Hello\n`)

    await expect(readFile(received, `utf8`)).resolves.toBe(`# Hello\n`)
    expect(fallback).toStrictEqual([])
    expectLogs([])
  },
)

test.skipIf(isWindows).each([
  {
    scenario: `defaults LESS to case-insensitive search`,
    less: undefined,
    expected: `FIRSX -#6`,
  },
  { scenario: `keeps the user's LESS`, less: `R`, expected: `R` },
])(`$scenario`, async ({ less, expected }) => {
  const received = join(dir, `less.txt`)
  vi.stubEnv(
    `PAGER`,
    await pagerScript(
      `less-pager`,
      `printf '%s' "$LESS" > "${received}"; cat > /dev/null`,
    ),
  )
  vi.stubEnv(`LESS`, less)

  await page(``)

  await expect(readFile(received, `utf8`)).resolves.toBe(expected)
})

test.skipIf(isWindows)(
  `falls back to the output and warns when the pager exits non-zero`,
  async () => {
    vi.stubEnv(`PAGER`, `false`)

    const fallback = await page(`# Hello\n`)

    expect(fallback).toStrictEqual([`# Hello\n`])
    expectLogs([
      `warn: pager false exited with a non-zero status, got: 1\n  hint: set PAGER to another pager, or pass --no-pager`,
    ])
  },
)

test.skipIf(isWindows)(`runs PAGER through a shell`, async () => {
  const received = join(dir, `piped.txt`)
  vi.stubEnv(`RECEIVED`, received)
  vi.stubEnv(`PAGER`, `tr 'a-z' "A-Z" | cat > "$RECEIVED"`)

  const fallback = await page(`# Hello\n`)

  await expect(readFile(received, `utf8`)).resolves.toBe(`# HELLO\n`)
  expect(fallback).toStrictEqual([])
  expectLogs([])
})

test.skipIf(isWindows).each([
  { failure: `is not found`, pager: `no-such-pager 2>/dev/null`, status: 127 },
  { failure: `is not executable`, pager: `/dev/null 2>/dev/null`, status: 126 },
])(
  `falls back to the output and warns when PAGER $failure`,
  async ({ pager, status }) => {
    vi.stubEnv(`PAGER`, pager)

    const fallback = await page(`# Hello\n`)

    expect(fallback).toStrictEqual([`# Hello\n`])
    expectLogs([
      `warn: pager ${pager} exited with a non-zero status, got: ${status}\n  hint: set PAGER to another pager, or pass --no-pager`,
    ])
  },
)

test.skipIf(isWindows)(
  `keeps the output in the pager when the user quits it early`,
  async () => {
    // Quitting `less` closes its stdin before the write finishes, and exits 0.
    vi.stubEnv(`PAGER`, await pagerScript(`quit-pager`, `exit 0`))

    const fallback = await page(`# Hello\n`.repeat(100_000))

    expect(fallback).toStrictEqual([])
    expectLogs([])
  },
)

test.skipIf(isWindows)(
  `ignores SIGINT while the pager runs and restores it after`,
  async () => {
    const listenersBefore = process.listenerCount(`SIGINT`)
    const gate = join(dir, `gate`)
    vi.stubEnv(
      `PAGER`,
      await pagerScript(
        `waiting-pager`,
        `cat > /dev/null; while [ ! -e "${gate}" ]; do sleep 0.05; done`,
      ),
    )
    const output = await openPager(
      recordingOutput(),
      normalizeLogger({}, `none`),
    )

    const writePromise = output!.write(`# Hello\n`)
    await vi.waitFor(() =>
      expect(process.listenerCount(`SIGINT`)).toBe(listenersBefore + 1),
    )
    await writeFile(gate, ``)
    await writePromise

    expect(process.listenerCount(`SIGINT`)).toBe(listenersBefore)
  },
)

/** Whether the default pager opens in {@link cwd} with no pager in `PATH`. */
const opensDefaultPager = async (cwd: string): Promise<boolean> => {
  const pagerUrl = pathToFileURL(join(import.meta.dirname, `pager.ts`)).href
  const script = `
    import { openPager } from ${JSON.stringify(pagerUrl)}
    const output = await openPager({ write: async () => {} }, {})
    console.log(output !== null)
    process.exit()
  `
  const { stdout } = await execFileAsync(
    process.execPath,
    [`--input-type=module`, `--eval`, script],
    {
      cwd,
      env: {
        ...process.env,
        PATH: join(dir, `nonexistent`),
        Path: undefined,
        PAGER: undefined,
        NoDefaultCurrentDirectoryInExePath: undefined,
      },
    },
  )
  return stdout.trim() === `true`
}

// Only Windows looks for a bare command name in the working directory.
test.runIf(isWindows)(
  `does not run a pager found in the working directory`,
  async () => {
    const cwd = await mkdtemp(join(dir, `working-`))
    await copyFile(process.execPath, join(cwd, `less.exe`))

    await expect(opensDefaultPager(cwd)).resolves.toBe(false)
  },
)
