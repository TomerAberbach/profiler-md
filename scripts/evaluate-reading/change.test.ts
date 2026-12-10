import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { changeInput } from './change.ts'
import type { ChangedInput } from './change.ts'

const FILENAME = `javascript.node.base.cpuprofile`

let directory: string

beforeEach(() => {
  directory = realpathSync(
    mkdtempSync(join(tmpdir(), `profiler-md-change-test-`)),
  )
})

afterEach(() => {
  vi.unstubAllEnvs()
  rmSync(directory, { recursive: true })
})

const runScript = (script: string): Promise<ChangedInput[]> => {
  const path = join(directory, `change.js`)
  writeFileSync(path, script)
  return changeInput({ type: `script`, path }, `Which function?`, FILENAME)
}

test(`changeInput returns the copies the script makes`, async () => {
  const changed = await runScript(
    `export default (input, random, poisson, filename) =>
      [{ output: input.slice(0, 1), answer: filename }]`,
  )

  expect(changed).toStrictEqual([{ output: `{`, answer: FILENAME }])
})

test(`changeInput hides the environment variables from the script`, async () => {
  vi.stubEnv(`SECRET`, `secret`)

  const changed = await runScript(
    `export default () =>
      [{ output: '', answer: String(process.env.SECRET) }]`,
  )

  expect(changed).toStrictEqual([{ output: ``, answer: `undefined` }])
})

test(`changeInput denies the script a write outside its output`, async () => {
  const result = runScript(
    `import { writeFileSync } from 'node:fs'
    export default () => {
      writeFileSync(${JSON.stringify(join(directory, `other`))}, '')
      return []
    }`,
  )

  await expect(result).rejects.toThrow(`ERR_ACCESS_DENIED`)
})
