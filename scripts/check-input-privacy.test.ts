import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, test } from 'vitest'

let directory: string

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), `check-input-privacy-`))
})

afterEach(() => {
  rmSync(directory, { recursive: true })
})

const checkInput = (bytes: Uint8Array) => {
  const path = join(directory, `input`)
  writeFileSync(path, bytes)
  return spawnSync(process.execPath, [`scripts/check-input-privacy.ts`, path], {
    encoding: `utf8`,
  })
}

test.each([`utf8`, `utf16le`] as const)(
  `rejects a private path stored in %s among binary data`,
  encoding => {
    const binaryData = Buffer.alloc(8192, Uint8Array.of(1, 2, 3, 200))

    const { status, stderr } = checkInput(
      Buffer.concat([
        binaryData,
        Buffer.from(`/Users/alice/.ssh/id_rsa`, encoding),
        binaryData,
      ]),
    )

    expect(stderr).toContain(
      `private path: a path inside a home directory's credentials or personal state\n    /Users/alice/.ssh/id_rsa\n`,
    )
    expect(status).toBe(1)
  },
)

test(`accepts an input with no sensitive data`, () => {
  const { status } = checkInput(Buffer.from(`main;parse 10\n`))

  expect(status).toBe(0)
})
