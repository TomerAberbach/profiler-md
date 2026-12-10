import { execFile, execFileSync } from 'node:child_process'
import type { ExecFileException } from 'node:child_process'
import { rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { withTemporaryDirectory } from './temporary-directory.ts'

/** What Claude Code answered, and what answering took. */
export type Reply = {
  text: string
  structuredOutput: unknown
  sessionId: string
  turns: number
  cost: number

  /** What the model wrote and the tool calls it made, in order. */
  steps: string[]
}

/**
 * Asks Claude Code, which can only read and search the directory's files, or use
 * no tools when it grades.
 */
export const askClaude = async (
  directory: string,
  prompt: string,
  {
    model,
    timeoutMinutes,
    signal,
    answerSchema,
    resumedSessionId,
    role = `analyst`,
  }: {
    model: string
    timeoutMinutes: number
    signal?: AbortSignal
    answerSchema?: object
    resumedSessionId?: string
    role?: Role
  },
): Promise<Reply> => {
  const stdout = await runClaude(
    [
      `--print`,
      `--model`,
      model,
      ...SHARED_ARGUMENTS,
      ...ROLE_ARGUMENTS[role],
      ...(answerSchema ? [`--json-schema`, JSON.stringify(answerSchema)] : []),
      ...(resumedSessionId ? [`--resume`, resumedSessionId] : []),
    ],
    prompt,
    { cwd: directory, signal, timeout: timeoutMinutes * 60_000 },
  )
  const messages = parseMessages(stdout)
  const result = findResult(messages)
  if (result?.subtype !== `success` || result.result === undefined) {
    throw new Error(`the model gave no answer, got: ${result?.subtype}`)
  }
  return {
    text: result.result,
    structuredOutput: result.structured_output,
    sessionId: result.session_id,
    turns: result.num_turns,
    cost: result.total_cost_usd,
    steps: messages.flatMap(stepsOf),
  }
}

const runClaude = async (
  args: string[],
  prompt: string,
  options: { cwd: string; signal: AbortSignal | undefined; timeout: number },
): Promise<string> => {
  const running = promisify(execFile)(`claude`, args, {
    ...options,
    maxBuffer: 2 ** 30,
  })
  const closed = new Promise(resolve => {
    running.child.once(`close`, resolve)
  })
  // Claude Code can exit before it reads the prompt. Its exit code reports why.
  running.child.stdin!.on(`error`, () => {})
  running.child.stdin!.end(prompt)
  try {
    return (await running).stdout
  } catch (error) {
    // An abort rejects before Claude Code exits, which could still save its
    // session.
    await closed
    throw explainFailure(error as ExecFileException, options)
  }
}

const explainFailure = (
  error: ExecFileException,
  { signal, timeout }: { signal: AbortSignal | undefined; timeout: number },
): Error => {
  if (error.killed && !signal?.aborted) {
    return new Error(`the model took over ${timeout / 60_000} minutes`, {
      cause: error,
    })
  }
  // Claude Code writes why it failed to stdout.
  const result = findResult(parseMessages(error.stdout ?? ``))
  return result?.is_error
    ? new Error(result.result?.split(`\n`)[0] ?? result.subtype, {
        cause: error,
      })
    : error
}

const parseMessages = (stdout: string): Message[] =>
  stdout.split(`\n`).flatMap(line => {
    try {
      return JSON.parse(line) as Message
    } catch {
      // Empty, or cut short when Claude Code was stopped.
      return []
    }
  })

const findResult = (messages: Message[]): ResultMessage | undefined =>
  messages.find(message => message.type === `result`)

/** A line Claude Code writes, with the fields read here. */
type Message =
  | ResultMessage
  | { type: `assistant`; message: { content: ContentBlock[] } }
  | { type: `system` | `user` }

type ResultMessage = {
  type: `result`
  subtype: string
  is_error: boolean

  /** Absent when the model stopped before it answered. */
  result?: string
  structured_output?: unknown
  session_id: string
  num_turns: number
  total_cost_usd: number
}

type ContentBlock =
  | { type: `text`; text: string }
  | { type: `tool_use`; name: string; input: Record<string, unknown> }
  | { type: `thinking` }

const stepsOf = (message: Message): string[] =>
  message.type === `assistant`
    ? message.message.content.flatMap(block => {
        switch (block.type) {
          case `text`:
            return block.text
          case `tool_use`:
            return `${block.name} ${JSON.stringify(block.input)}`
          case `thinking`:
            return []
        }
      })
    : []

const SHARED_ARGUMENTS = [
  // Denies reads outside the directory instead of asking.
  `--permission-mode`,
  `dontAsk`,
  `--setting-sources`,
  `project`,
  `--strict-mcp-config`,
  `--disable-slash-commands`,
  `--output-format`,
  `stream-json`,
  `--verbose`,
]

type Role = `analyst` | `grader`

const ROLE_ARGUMENTS: Record<Role, string[]> = {
  analyst: [
    `--system-prompt`,
    `You analyze performance profiles. Use the tools to inspect files, then answer.`,
    `--tools`,
    `Read,Grep`,
  ],
  grader: [
    `--system-prompt`,
    `You grade answers to questions about performance profiles.`,
    `--tools`,
    ``,
  ],
}

/**
 * Returns what affects every answer of {@link askClaude} in the role besides its
 * arguments, for a cache key.
 */
export const claudeSetup = (role: Role): unknown[] => {
  version ??= execFileSync(`claude`, [`--version`], { encoding: `utf8` }).trim()
  return [version, SHARED_ARGUMENTS, ROLE_ARGUMENTS[role]]
}

let version: string | undefined

/**
 * Runs the function with a temporary directory for {@link askClaude}, then
 * removes the directory and the sessions Claude Code saved for it. The directory
 * is outside the repository, so Claude Code loads none of its instructions.
 */
export const withClaudeDirectory = <Result>(
  run: (directory: string) => Promise<Result>,
): Promise<Result> =>
  withTemporaryDirectory(async directory => {
    try {
      return await run(directory)
    } finally {
      rmSync(sessionsDirectoryOf(directory), { recursive: true, force: true })
    }
  })

/** Claude Code names a directory's sessions after its path. */
const sessionsDirectoryOf = (directory: string): string =>
  join(
    process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), `.claude`),
    `projects`,
    directory.replaceAll(/[^a-zA-Z\d]/gu, `-`),
  )
