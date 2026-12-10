import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { runTrial } from './trial.ts'

const cache = vi.hoisted(() => new Map<string, unknown>())

vi.mock(import(`./cache.ts`), async importOriginal => ({
  ...(await importOriginal()),
  cached: async <Value>(
    directoryName: string,
    key: unknown[],
    fresh: boolean,
    compute: () => Promise<Value>,
  ) => {
    const path = JSON.stringify([directoryName, key])
    if (fresh || !cache.has(path)) {
      cache.set(path, await compute())
    }
    return cache.get(path) as Value
  },
}))

let directory: string

beforeEach(() => {
  cache.clear()
  directory = mkdtempSync(join(tmpdir(), `profiler-md-trial-test-`))
  mkdirSync(join(directory, `projects`))
  vi.stubEnv(`PATH`, `${directory}${delimiter}${process.env.PATH}`)
  vi.stubEnv(`CLAUDE_CONFIG_DIR`, directory)
})

afterEach(() => {
  vi.unstubAllEnvs()
  rmSync(directory, { recursive: true })
})

const runFakeTrial = ({ key = `encode`, fresh = false } = {}) =>
  runTrial(
    `# Diff`,
    { question: `Which function?`, answer: key },
    {
      model: `fake`,
      repetition: 0,
      fresh,
      signal: new AbortController().signal,
    },
  )

/**
 * Puts a `claude` on the `PATH` that saves a session for its directory and makes
 * a tool call. It grades when given a schema. When resumed, it gives the
 * evidence, or refuses when there is none.
 */
const installFakeClaude = ({
  answer = `It is encode`,
  correct,
  evidence,
}: {
  answer?: string
  correct: boolean
  evidence?: string | undefined
}): void => {
  writeFileSync(
    join(directory, `claude`),
    `#!/usr/bin/env node
const { mkdirSync } = require('node:fs')
const { join } = require('node:path')
const evidence = ${JSON.stringify(evidence)}
const isGrader = process.argv.includes('--json-schema')
const isResumed = process.argv.includes('--resume')
const isRefused = isResumed && evidence === undefined
mkdirSync(
  join(process.env.CLAUDE_CONFIG_DIR, 'projects', process.cwd().replaceAll(/[^a-zA-Z0-9]/g, '-')),
  { recursive: true },
)
const write = message => console.log(JSON.stringify(message))
write({ type: 'system', subtype: 'init' })
write({
  type: 'assistant',
  message: { content: [{ type: 'tool_use', name: 'Read', input: { limit: 80 } }] },
})
write({
  type: 'result',
  subtype: 'success',
  is_error: isRefused,
  result: isRefused ? 'refused' : isResumed ? evidence : ${JSON.stringify(answer)},
  structured_output: isGrader ? { correct: ${correct}, reason: 'the reason' } : undefined,
  session_id: 'session',
  num_turns: 3,
  total_cost_usd: 0.5,
})
process.exitCode = isRefused ? 1 : 0
`,
    { mode: 0o755 },
  )
}

// Windows can't run the fake, a script with no extension.
const isWindows = process.platform === `win32`

const ANSWERED = {
  answer: `It is encode`,
  turns: 3,
  cost: 0.5,
  steps: [`Read {"limit":80}`],
}

test.skipIf(isWindows)(`a correct answer is not interviewed`, async () => {
  installFakeClaude({ correct: true, evidence: `line 22` })

  const trial = await runFakeTrial()

  expect(trial).toStrictEqual({ type: `correct`, ...ANSWERED })
})

test.skipIf(isWindows).each([
  {
    scenario: `with the evidence the model gives`,
    evidence: `line 22`,
    interview: { type: `answered`, evidence: `line 22` },
  },
  {
    scenario: `with the reason the interview failed`,
    evidence: undefined,
    interview: { type: `failed`, reason: `refused` },
  },
])(`a wrong answer counts $scenario`, async ({ evidence, interview }) => {
  installFakeClaude({ correct: false, evidence })

  const trial = await runFakeTrial()

  expect(trial).toStrictEqual({
    type: `wrong`,
    ...ANSWERED,
    reason: `the reason`,
    interview,
  })
})

test.skipIf(isWindows)(
  `a trial removes the sessions Claude Code saved`,
  async () => {
    installFakeClaude({ correct: false, evidence: `line 22` })

    await runFakeTrial()

    expect(readdirSync(join(directory, `projects`))).toStrictEqual([])
  },
)

test.skipIf(isWindows)(
  `a new answer key grades the answer of an earlier run again`,
  async () => {
    installFakeClaude({ correct: true })
    await runFakeTrial({ key: `encode` })
    installFakeClaude({
      answer: `It is decode`,
      correct: false,
      evidence: `line 22`,
    })

    const trial = await runFakeTrial({ key: `decode` })

    expect(trial).toStrictEqual({
      type: `wrong`,
      ...ANSWERED,
      reason: `the reason`,
      interview: {
        type: `failed`,
        reason: expect.stringContaining(`from an earlier run`) as string,
      },
    })
  },
)

test.skipIf(isWindows)(
  `a later run reuses the interview of a wrong answer`,
  async () => {
    installFakeClaude({ correct: false, evidence: `line 22` })
    const first = await runFakeTrial()
    installFakeClaude({ correct: false })

    const second = await runFakeTrial()

    expect(second).toStrictEqual(first)
  },
)

test.skipIf(isWindows)(
  `a fresh trial asks, grades, and interviews again`,
  async () => {
    installFakeClaude({ correct: true })
    await runFakeTrial()
    installFakeClaude({
      answer: `It is decode`,
      correct: false,
      evidence: `line 30`,
    })

    const trial = await runFakeTrial({ fresh: true })

    expect(trial).toStrictEqual({
      type: `wrong`,
      ...ANSWERED,
      answer: `It is decode`,
      reason: `the reason`,
      interview: { type: `answered`, evidence: `line 30` },
    })
  },
)
