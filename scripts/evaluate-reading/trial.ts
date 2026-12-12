import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cached } from './cache.ts'
import { askClaude, claudeSetup, withClaudeDirectory } from './claude.ts'
import type { Reply } from './claude.ts'

/** What a model answered, and what answering took. */
export type Trial = CorrectTrial | WrongTrial

type CorrectTrial = Answered & { type: `correct` }

export type WrongTrial = Answered & {
  type: `wrong`

  /** Why the grader rejected the answer. */
  reason: string
  interview: Interview
}

type Answered = { answer: string } & Pick<Reply, `turns` | `cost` | `steps`>

/** What a model that answered wrong gave as the evidence for its answer. */
type Interview =
  { type: `answered`; evidence: string } | { type: `failed`; reason: string }

type TrialOptions = {
  model: string

  /** Tells apart the trials of the same Markdown. */
  repetition: number

  /** Whether to ignore the trials of earlier runs. */
  fresh: boolean
  signal: AbortSignal
}

/**
 * Asks a model the question, with the Markdown in a file that it can read and
 * search, and grades its answer against the key. Interviews the model when it
 * answers wrong. Throws when the model gives no answer, or the grader no grade.
 */
export const runTrial = (
  markdown: string,
  { question, answer: key }: { question: string; answer: string },
  { model, repetition, fresh, signal }: TrialOptions,
): Promise<Trial> =>
  withClaudeDirectory(async directory => {
    // Undefined for an answer of an earlier run, whose session was removed with
    // its directory.
    let sessionId: string | undefined
    const answerCacheKey = [
      model,
      claudeSetup(`analyst`),
      ANSWER_PROMPT,
      markdown,
      question,
      repetition,
    ]
    const answered = await cached<Answered>(
      `answers`,
      answerCacheKey,
      fresh,
      async () => {
        writeFileSync(join(directory, `profile.md`), markdown)
        const reply = await askClaude(
          directory,
          `${question}\n\n${ANSWER_PROMPT}`,
          { model, timeoutMinutes: 4, signal },
        )
        ;({ sessionId } = reply)
        const { text, turns, cost, steps } = reply
        return { answer: text, turns, cost, steps }
      },
    )

    const { correct, reason } = await grade(
      question,
      key,
      answered.answer,
      fresh,
    )
    if (correct) {
      return { type: `correct`, ...answered }
    }

    return {
      type: `wrong`,
      ...answered,
      reason,
      // The key omits the interview's prompt, because a later run can't
      // interview the model again without --fresh.
      interview: await cached<Interview>(
        `interviews`,
        [...answerCacheKey, answered.answer],
        fresh,
        () => interview(directory, model, sessionId),
      ),
    }
  })

type Grade = { correct: boolean; reason: string }

/** Grades without knowing which side the answer came from. */
const grade = (
  question: string,
  key: string,
  answer: string,
  fresh: boolean,
): Promise<Grade> =>
  cached(
    `grades`,
    [
      GRADER_MODEL,
      claudeSetup(`grader`),
      GRADE_PROMPT,
      GRADE_SCHEMA,
      question,
      key,
      answer,
    ],
    fresh,
    () =>
      // Without the run's signal, like the interview, so a trial that answered
      // before the deadline counts.
      withClaudeDirectory(async directory => {
        const { structuredOutput } = await askClaude(
          directory,
          `${GRADE_PROMPT}\n\n# Question\n\n${question}\n\n# Key\n\n${key}\n\n# Answer\n\n${answer}`,
          {
            model: GRADER_MODEL,
            role: `grader`,
            timeoutMinutes: 2,
            answerSchema: GRADE_SCHEMA,
          },
        )
        if (!structuredOutput) {
          throw new Error(`the grader gave no grade`)
        }
        return structuredOutput as Grade
      }),
  )

/**
 * Asks the model for the evidence for its answer without saying that it is
 * wrong, because a model told the correct answer blames itself instead of the
 * Markdown. Returns a failure instead of throwing, which would drop the wrong
 * answer from the accuracy.
 */
const interview = async (
  directory: string,
  model: string,
  sessionId: string | undefined,
): Promise<Interview> => {
  if (sessionId === undefined) {
    return {
      type: `failed`,
      reason: `the answer is from an earlier run, which only --fresh asks again`,
    }
  }
  try {
    const { text } = await askClaude(directory, INTERVIEW_PROMPT, {
      model,
      timeoutMinutes: 1,
      resumedSessionId: sessionId,
    })
    return { type: `answered`, evidence: text }
  } catch (error) {
    return { type: `failed`, reason: (error as Error).message }
  }
}

const ANSWER_PROMPT = `profile.md is in the current directory. Read as little of it as you need. Answer in at most 100 words.`

const GRADER_MODEL = `claude-opus-5-5`

const GRADE_PROMPT = `Grade an answer to a question about a profile against the key. The answer is correct when its conclusion matches the key's and it contains what the key says an answer must contain. Accept a name written with more or less of its qualifiers, parameters, or location. Ignore small differences in amounts, caveats, advice, and details that the key doesn't mention. Give the reason in at most 40 words.`

const GRADE_SCHEMA = {
  type: `object`,
  properties: { correct: { type: `boolean` }, reason: { type: `string` } },
  required: [`correct`, `reason`],
}

/**
 * Asks only for evidence. The API refuses a request for the model's reasoning,
 * see https://code.claude.com/docs/en/errors#safeguards-flagged-a-request-for-claudes-reasoning.
 */
const INTERVIEW_PROMPT = `Briefly explain your answer. Which lines of profile.md are the evidence for it? Quote each with its line number, and say what it shows. Use what you already read.`
