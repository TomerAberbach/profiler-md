import { afterEach, expect, test, vi } from 'vitest'
import { stderrSupportsColor, stdoutSupportsColor } from './ansis.ts'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

test.each([
  { stdout: true, stderr: false },
  { stdout: false, stderr: true },
])(
  `each stream supports color only where it is a TTY, with stdout=$stdout and stderr=$stderr`,
  ({ stdout, stderr }) => {
    stubTerminal({ stdout, stderr })

    expect(stdoutSupportsColor()).toBe(stdout)
    expect(stderrSupportsColor()).toBe(stderr)
  },
)

const stubTerminal = (isTTY: { stdout: boolean; stderr: boolean }): void => {
  for (const name of [`NO_COLOR`, `FORCE_COLOR`, `CI`, `GITHUB_ACTIONS`]) {
    vi.stubEnv(name, undefined)
  }
  vi.stubEnv(`TERM`, `xterm-256color`)
  vi.stubGlobal(`process`, {
    ...process,
    env: process.env,
    stdout: { isTTY: isTTY.stdout },
    stderr: { isTTY: isTTY.stderr },
  })
}
