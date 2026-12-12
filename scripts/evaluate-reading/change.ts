import { execFile } from 'node:child_process'
import { hash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { EXAMPLE_INPUT_DIRECTORY } from '../helpers/example-inputs.ts'
import { askClaude, withClaudeDirectory } from './claude.ts'
import type { Reply } from './claude.ts'
import { convertToMarkdown } from './markdown.ts'
import type { Change } from './scenario.ts'
import { withTemporaryDirectory } from './temporary-directory.ts'

/**
 * A changed copy of an input, and the answer to the scenario's question about
 * the diff of the two.
 */
export type ChangedInput = { output: string; answer: string }

/**
 * What a change script exports by default. The random numbers, and the draws from
 * a Poisson distribution with a mean, are the same in every run.
 */
export type ChangeScript = (
  input: string,
  random: () => number,
  poisson: (mean: number) => number,
  filename: string,
) => ChangedInput[]

/**
 * Returns the changed copies of the input. Where a model writes the change's
 * script, writes one if the input has none for its current content, the change,
 * and the question.
 */
export const changeInput = async (
  change: Change,
  question: string,
  filename: string,
): Promise<ChangedInput[]> => {
  if (change.type === `script`) {
    return runChangeScript(change.path, filename)
  }

  // Earlier versions leave the network open to the script.
  if (!process.allowedNodeEnvironmentFlags.has(`--allow-net`)) {
    throw new Error(
      `a change that a model writes needs Node.js 25 or later, got: ${process.version}`,
    )
  }

  const path = join(change.directory, `${filename}.js`)
  const input = readFileSync(join(EXAMPLE_INPUT_DIRECTORY, filename))
  const prompt = `# Change\n\n${change.prompt}\n\n# Question\n\n${question}`
  const header = `// Written by a model from the scenario with the hash ${hash(`sha256`, prompt + hash(`sha256`, input)).slice(0, 16)}\n`
  if (!existsSync(path) || !readFileSync(path, `utf8`).startsWith(header)) {
    await writeChangeScript(prompt, filename, input, path, header)
  }
  return runChangeScript(path, filename)
}

const writeChangeScript = async (
  scenario: string,
  filename: string,
  input: Buffer,
  path: string,
  header: string,
): Promise<void> => {
  console.log(`Writing the change of ${filename}`)
  if (input.includes(0)) {
    throw new Error(`a change needs a text input, got: ${filename}`)
  }

  await withClaudeDirectory(async directory => {
    writeFileSync(join(directory, filename), input)
    let prompt = `${filename} in the current directory is a profile. Write a JavaScript module that makes a copy of it with the change below. A reader then gets the question about the diff of the two.\n\n${scenario}\n\n# Module\n\n${WRITE_PROMPT}`
    let resumedSessionId: string | undefined
    let cost = 0
    for (let attempt = 1; ; attempt++) {
      const reply = await askClaude(directory, prompt, {
        model: WRITER_MODEL,
        timeoutMinutes: 10,
        answerSchema: SCRIPT_SCHEMA,
        resumedSessionId,
      })
      cost += reply.cost
      resumedSessionId = reply.sessionId
      try {
        const script = readScript(reply)
        const { answer } = await checkScript(script, directory, filename, input)
        mkdirSync(dirname(path), { recursive: true })
        writeFileSync(path, `${header}${script.trimEnd()}\n`)
        console.log(
          `Wrote ${path} for $${cost.toFixed(2)}, with the answer:\n${answer}\n`,
        )
        return
      } catch (error) {
        if (attempt === MAX_ATTEMPTS) {
          throw error
        }
        prompt = `Running the module failed. Return the fixed module.\n\n${(error as Error).message}`
      }
    }
  })
}

const readScript = ({ structuredOutput }: Reply): string => {
  if (!structuredOutput) {
    throw new Error(`the model returned no module`)
  }
  return (structuredOutput as { script: string }).script
}

/**
 * Returns the changed copy the script makes. Throws when it makes none or
 * several, or when the copy is invalid in its format.
 */
const checkScript = async (
  script: string,
  directory: string,
  filename: string,
  input: Buffer,
): Promise<ChangedInput> => {
  const path = join(directory, `change.js`)
  writeFileSync(path, script)
  const [changed, ...others] = await runChangeScript(path, filename)
  if (!changed || others.length > 0) {
    throw new Error(`the module must return one changed copy`)
  }
  await convertToMarkdown(resolve(`.`), {
    filename,
    input,
    changed: changed.output,
  })
  return changed
}

const MAX_ATTEMPTS = 3

const WRITER_MODEL = `claude-opus-5-5`

const SCRIPT_SCHEMA = {
  type: `object`,
  properties: { script: { type: `string` } },
  required: [`script`],
}

const WRITE_PROMPT = `The module's default export is (input: string, random: () => number, poisson: (mean: number) => number) => [{ output: string, answer: string }]. It imports nothing, and is as short as it can be. Its only comments explain what the code doesn't show.

random is seeded and uniform in [0, 1). output is the changed profile, valid in the same format. Where the format holds sample counts, pass every count after the change to poisson, which draws a count with that mean, so the copy looks like a second run of the program. Make the change much larger than that noise, except where the change is noise alone. Use functions, types, and variables with names that fit the program, and never a name that gives the change away (e.g. leak or slow).

answer is the key that the reader's answer is graded against. In at most 80 words, it states what changed, with the names as the profile has them and amounts the code computes from input and output, and then what an answer must contain to be correct. Require only what the question asks for, and never an amount.

Throw when output lacks the property the change describes.`

/**
 * Runs a script in a process that can read only the repository and the script's
 * directory, write only its output, and not read the environment variables. It
 * can still signal other processes, which Node.js has no permission for.
 */
const runChangeScript = (
  path: string,
  filename: string,
): Promise<ChangedInput[]> =>
  withTemporaryDirectory(async directory => {
    const outputPath = join(directory, `changed.json`)
    await promisify(execFile)(
      process.execPath,
      [
        `--permission`,
        `--allow-fs-read=${resolve(`.`)}`,
        `--allow-fs-read=${dirname(resolve(path))}`,
        `--allow-fs-write=${directory}`,
        join(import.meta.dirname, `apply-change.ts`),
        resolve(path),
        filename,
        outputPath,
      ],
      { env: {}, timeout: 120_000 },
    )
    return JSON.parse(readFileSync(outputPath, `utf8`)) as ChangedInput[]
  })
