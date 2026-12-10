import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cached } from './cache.ts'
import type { Misread } from './case-trials.ts'
import { askClaude, claudeSetup, withClaudeDirectory } from './claude.ts'

/**
 * Asks a model to check each misread's interview against the Markdown and to
 * group the misreads by cause.
 */
export const summarizeMisreads = (
  misreads: Misread[],
  fresh: boolean,
): Promise<string> => {
  // Trials of one Markdown share a directory, so the model reads it once.
  const markdownToMisreads = Map.groupBy(
    misreads,
    ({ converted, side }) => converted.markdown[side],
  )
  const groups = [...markdownToMisreads].map(([markdown, group]) => ({
    markdown,
    misreads: group.map(formatMisread),
  }))
  return cached(
    `summaries`,
    [SUMMARY_MODEL, claudeSetup(`analyst`), SUMMARY_PROMPT, groups],
    fresh,
    () =>
      withClaudeDirectory(async directory => {
        for (const [index, group] of groups.entries()) {
          writeGroup(join(directory, `markdown-${index + 1}`), group)
        }
        const { text } = await askClaude(directory, SUMMARY_PROMPT, {
          model: SUMMARY_MODEL,
          timeoutMinutes: 8,
        })
        return text
      }),
  )
}

const writeGroup = (
  directory: string,
  { markdown, misreads }: { markdown: string; misreads: string[] },
): void => {
  mkdirSync(directory)
  writeFileSync(join(directory, `profile.md`), markdown)
  for (const [index, misread] of misreads.entries()) {
    writeFileSync(join(directory, `misread-${index + 1}.md`), misread)
  }
}

const formatMisread = ({
  converted: {
    case: { scenario, question, answer: key },
  },
  side,
  trial: { answer, reason, steps, interview },
}: Misread): string => `Side: ${side}
Scenario: ${scenario}

# The question

${question}

# The key

${key}

# The model's answer

${answer}

# Why the grader rejected it

${reason}

# What the model did

${steps.join(`\n\n`)}

# The evidence the model gave for its answer

${interview.type === `answered` ? interview.evidence : `(none)`}
`

const SUMMARY_MODEL = `claude-opus-5-5`

const SUMMARY_PROMPT = `A model answered questions about performance profiles converted to Markdown, and got some wrong. Each markdown-<number> directory in the current directory holds the Markdown the model read, profile.md, and one misread-<number>.md per wrong answer, which contains the question, the key, the model's answer, why a grader rejected it, the model's tool calls, and the evidence it gave for its answer. Use Grep with the pattern "^Side:" to list them. The side is the version of the Markdown: base or current.

Find out why the model misread, so the authors of the Markdown know what to change. The evidence a model gives can be wrong. Check every claim against profile.md and the tool calls: which lines the model read, whether they mean what it took them to mean, and whether it read the lines that state the correct answer. The key or the grade can be wrong too. When profile.md supports the model's answer, make that a cause of its own.

Group the misreads by cause, the most frequent first. For each cause, write:
- A one-line title, then the number of misreads on each side and their scenarios
- The line of the Markdown that misled the model, quoted and shortened, and what the model took it to mean
- Where the Markdown states the correct answer, and whether the model read it
- The smallest change to the Markdown that would make the misread less likely, or that no change would, because the model understood the lines it read and judged them badly. A note that explains a notation elsewhere in the file doesn't rule out a change, because the model misread the line anyway

Say which causes rest on a single misread. Write plain text for a terminal, without Markdown tables or headings, in at most 60 words per cause. Output only the causes.`
