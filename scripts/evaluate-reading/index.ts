/**
 * Asks a model questions about the Markdown of scenarios, to measure a change to
 * the Markdown instead of judging it from examples. Every trial runs Claude Code
 * on your account, so no check runs this.
 *
 * A scenario is a directory in `scenarios/` with a `scenario.md`:
 *
 * ```md
 * ---
 * input: python.tachyon.*.collapsed
 * ---
 *
 * # Change
 *
 * Someone made a hot function much faster.
 *
 * # Question
 *
 * profile.md compares profiles from before and after a change. What improved?
 * ```
 *
 * - `input` is a glob of committed base inputs. Each is a case of its own, up to
 *   4 per language and origin
 * - `# Change` describes a change to make to a copy of each input. The model
 *   reads the Markdown diff of the two. Another model writes a script per input
 *   that makes the copy and states the correct answer, on the first run after
 *   the change, the question, or the input is edited. The scripts are
 *   committed, so every run asks about the same copies. Writing one takes a
 *   few minutes and about a dollar, and needs Node.js 25 or later, as does
 *   running it. The input must be text
 * - `change: ./change.ts` in the frontmatter instead names a script that makes
 *   the copies of every input
 * - `# Answer` instead states the correct answer about the inputs as they are
 * - `# Question` must have one correct answer, which the change or `# Answer`
 *   settles
 *
 * A model that answers wrong is asked for the evidence for its answer. A larger
 * model grades the answers, checks that evidence against the Markdown, and
 * prints why the answers were wrong.
 *
 * The default is to compare two revisions and skip the cases whose Markdown is
 * the same. A model answers most cases correctly from any reasonable Markdown,
 * so the effort it takes shows a change sooner than its accuracy does. Each
 * ratio is current ÷ base, averaged over the cases:
 * - Turns: about one per read or search. This ratio decides the verdict, unless
 *   the accuracy changed. It takes at least three cases, or three repetitions
 *   of one, to measure
 * - Cost: the price of the model's tokens
 * - Noise: the turns of the base's even repetitions over those of its odd ones.
 *   An interval that excludes 1 means the run is unreliable. It takes at least
 *   three cases to measure
 *
 * The interval of a scenario with one case covers only how much the model's
 * effort varies, so it says nothing about other inputs.
 *
 * Usage:
 * - `pnpm evaluate-reading` compares the working copy with `@-`
 * - `--base <revision>` compares the working copy with another revision
 * - `--damage` instead compares the working copy's Markdown with the same
 *   Markdown without the sections that state what calls, contains, or retains
 *   what, to check that the evaluation detects a harmful change
 * - `--current-only` compares nothing, and asks about the working copy's Markdown
 * - `--scenario <name>` takes only one scenario
 * - `--input <glob> --question <text>` with `--change <text>` or
 *   `--answer <text>` asks about a scenario that has no file. It implies
 *   `--current-only` and `--verbose`
 * - `--repetitions <count>` sets the trials per case and side, which is
 *   otherwise higher for a scenario with few cases
 * - `--model <model>` sets the model that answers
 * - `--timeout-minutes <minutes>` sets when to stop and report the trials so far
 * - `--fresh` runs every trial again instead of reusing those of earlier runs. A
 *   change to the interview's prompt needs it, because an answer is interviewed
 *   only in the run that asked for it
 * - `--verbose` prints a row per case, and with `--current-only` the answers
 */

import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { findMisreads, pairTrials, SIDES } from './case-trials.ts'
import type { CaseTrials, ConvertedCase, Misread, Side } from './case-trials.ts'
import { generateCases } from './cases.ts'
import { mapConcurrently } from './concurrency.ts'
import {
  convertToMarkdown,
  damageMarkdown,
  extractRevision,
} from './markdown.ts'
import { summarizeMisreads } from './misreads.ts'
import { printAnswers, printComparison } from './report.ts'
import type { Failures } from './report.ts'
import { createOneOffScenario, readScenarios } from './scenario.ts'
import { withTemporaryDirectory } from './temporary-directory.ts'
import { runTrial } from './trial.ts'

type Options = ReturnType<typeof parseOptions>

const main = async (): Promise<void> => {
  const options = parseOptions()
  const cases = await convertCases(options)
  if (options.comparison.type === `none`) {
    const { trials, failures } = await runTrials(cases, options)
    printAnswers(trials, failures, options.verbose)
    await printCauses(trials.flatMap(findMisreads), options.fresh)
    return
  }

  const changed = cases.filter(
    ({ markdown: { base, current } }) => base !== current,
  )
  console.log(
    `${changed.length} of ${cases.length} cases have different Markdown`,
  )
  if (changed.length > 0) {
    const { trials, failures } = await runTrials(changed, options)
    printComparison(trials, failures, options.verbose)
    await printCauses(
      trials.map(pairTrials).flatMap(findMisreads),
      options.fresh,
    )
  }
}

const printCauses = async (
  misreads: Misread[],
  fresh: boolean,
): Promise<void> => {
  if (misreads.length === 0) {
    return
  }

  console.log(`\nCauses of the wrong answers (${misreads.length}):\n`)
  const failedInterviews = misreads.flatMap(({ trial: { interview } }) =>
    interview.type === `failed` ? interview.reason : [],
  )
  if (failedInterviews.length > 0) {
    console.log(
      `Failed interviews: ${failedInterviews.length}, the first because ${failedInterviews[0]}\n`,
    )
  }
  try {
    console.log(await summarizeMisreads(misreads, fresh))
  } catch (error) {
    console.log(`Failed to summarize because ${(error as Error).message}`)
  }
}

const parseOptions = () => {
  const { values } = parseArgs({
    options: {
      base: { type: `string` },
      damage: { type: `boolean`, default: false },
      'current-only': { type: `boolean`, default: false },
      scenario: { type: `string` },
      input: { type: `string` },
      question: { type: `string` },
      change: { type: `string` },
      answer: { type: `string` },
      repetitions: { type: `string` },
      model: { type: `string`, default: `claude-sonnet-5-5` },
      'timeout-minutes': { type: `string`, default: `10` },
      fresh: { type: `boolean`, default: false },
      verbose: { type: `boolean`, default: false },
    },
  })
  const { input, question, change, answer, scenario } = values
  const isOneOff = [input, question, change, answer].some(
    value => value !== undefined,
  )
  if (isOneOff && scenario !== undefined) {
    throw new Error(`a scenario that has no file has no --scenario`)
  }
  return {
    model: values.model,
    fresh: values.fresh,
    scenarios: isOneOff
      ? [createOneOffScenario({ input, question, change, answer })]
      : readScenarios(scenario),
    comparison: parseComparison(
      values.base,
      values.damage,
      values[`current-only`] || isOneOff,
    ),
    verbose: values.verbose || isOneOff,
    repetitions:
      values.repetitions === undefined
        ? undefined
        : parsePositive(`--repetitions`, values.repetitions),
    timeoutMinutes: parsePositive(
      `--timeout-minutes`,
      values[`timeout-minutes`],
    ),
  }
}

type Comparison =
  { type: `revision`; revision: string } | { type: `damage` } | { type: `none` }

const parseComparison = (
  base: string | undefined,
  damage: boolean,
  currentOnly: boolean,
): Comparison => {
  if ([base !== undefined, damage, currentOnly].filter(Boolean).length > 1) {
    throw new Error(
      `--base, --damage, and --current-only or a question exclude each other`,
    )
  }
  if (damage) {
    return { type: `damage` }
  }
  return currentOnly
    ? { type: `none` }
    : { type: `revision`, revision: base ?? `@-` }
}

const parsePositive = (flag: string, value: string): number => {
  const number = Number(value)
  if (!Number.isSafeInteger(number) || number <= 0) {
    throw new Error(
      `invalid ${flag}, expected a positive integer, got: ${value}`,
    )
  }
  return number
}

const convertCases = ({
  scenarios,
  comparison,
}: Options): Promise<ConvertedCase[]> =>
  withTemporaryDirectory(async baseDirectory => {
    // Before the cases, because a model may be paid to write them.
    if (comparison.type === `revision`) {
      extractRevision(comparison.revision, baseDirectory)
    }
    const cases = await generateCases(scenarios)
    return mapConcurrently(cases, async ({ case: case_, convertible }) => {
      const markdown = await convertToMarkdown(resolve(`.`), convertible)
      return {
        case: case_,
        markdown: {
          base:
            comparison.type === `revision`
              ? await convertToMarkdown(baseDirectory, convertible)
              : markdown,
          current:
            comparison.type === `damage` ? damageMarkdown(markdown) : markdown,
        },
      }
    })
  })

const runTrials = async (
  cases: ConvertedCase[],
  { repetitions, model, fresh, timeoutMinutes, comparison }: Options,
): Promise<{ trials: CaseTrials[]; failures: Failures }> => {
  const trials = planTrials(cases, repetitions)
  const tasks = listTasks(
    trials,
    comparison.type === `none` ? [`current`] : SIDES,
  )
  const failures: Failures = { base: [], current: [] }
  const signal = AbortSignal.timeout(timeoutMinutes * 60_000)
  await mapConcurrently(
    tasks,
    async ({ converted, sides, side, repetition }) => {
      try {
        signal.throwIfAborted()
        sides[side] = await runTrial(converted.markdown[side], converted.case, {
          model,
          repetition,
          fresh,
          signal,
        })
      } catch (error) {
        if (!signal.aborted) {
          failures[side].push((error as Error).message)
        }
      }
    },
  )
  if (signal.aborted) {
    console.log(`Stopped after ${timeoutMinutes} minutes`)
  }
  return { trials, failures }
}

const planTrials = (
  cases: ConvertedCase[],
  repetitions: number | undefined,
): CaseTrials[] =>
  [...Map.groupBy(cases, row => row.case.scenario).values()].flatMap(
    scenarioCases =>
      scenarioCases.map(converted => ({
        converted,
        repetitions: Array.from(
          { length: repetitions ?? defaultRepetitions(scenarioCases.length) },
          () => ({}),
        ),
      })),
  )

/** Even, so the noise compares as many repetitions with as many. */
const defaultRepetitions = (caseCount: number): number =>
  caseCount > 10 ? 2 : 4

/** A trial to run, and where to store it. */
type Task = {
  converted: ConvertedCase
  sides: CaseTrials[`repetitions`][number]
  side: Side
  repetition: number
}

/**
 * Lists one repetition of every case at a time, so stopping early leaves the
 * cases with about as many trials each. A case's sides are adjacent, so a change
 * in the model's load affects both.
 */
const listTasks = (trials: CaseTrials[], sides: readonly Side[]): Task[] =>
  trials
    .flatMap(({ converted, repetitions }) =>
      repetitions.flatMap((repetitionSides, repetition) =>
        sides.map(side => ({
          converted,
          sides: repetitionSides,
          side,
          repetition,
        })),
      ),
    )
    .toSorted((left, right) => left.repetition - right.repetition)

await main()
