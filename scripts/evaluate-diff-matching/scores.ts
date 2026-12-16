import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { formatLineDiff } from '../helpers/line-diff.ts'
import { ratio } from '../helpers/table.ts'
import type { Evaluation, Scores } from './score.ts'

/** A kind of ground truth's evaluations by row, and what they evaluate. */
export type ScoreTable = { rows: Map<string, Evaluation>; entities: string }

export type ScoreTables = Record<TableName, ScoreTable>

export type TableName = GroundTruthName | `${GroundTruthName}, ${GroupsName}`

export type GroundTruthName = `same code` | `version change` | `synthetic edits`

export type GroupsName = `instance groups` | `retained nodes`

export const updateScores = (tables: ScoreTables): void =>
  writeFileSync(SCORES_PATH, formatScores(tables))

/** Returns how the scores differ from those in {@link SCORES_PATH}, if at all. */
export const scoreProblems = (tables: ScoreTables): string[] => {
  const existing = existsSync(SCORES_PATH)
    ? readFileSync(SCORES_PATH, `utf8`)
    : ``
  const updated = formatScores(tables)
  return existing === updated
    ? []
    : [
        `${SCORES_PATH} is out of date\n  hint: if the change to the pairing or the inputs is intended, run \`pnpm update-diff-matching\`\n${formatLineDiff(existing, updated)}`,
      ]
}

const SCORES_PATH = `scripts/evaluate-diff-matching/scores.txt`

/**
 * Formats one table of every entity's scores, one of the scores by position,
 * and one of the executing lines' scores, each where its kind scored any.
 *
 * States exact counts, because a percentage rounds away a few wrong pairs among
 * many. Tabs separate the cells, because padding one to a longer cell changes
 * every row.
 */
export const formatScores = (tables: ScoreTables): string =>
  Object.entries(tables)
    .flatMap(([name, { rows, entities }]) =>
      SCORE_KINDS.flatMap(({ suffix, counted = entities, scoresOf }) => {
        // An example pair whose functions have no positions scores nothing.
        const scored = [...rows]
          .map(([row, evaluation]) => [row, scoresOf(evaluation)] as const)
          .filter(([, { count }]) => count.expected > 0 || count.predicted > 0)
          .sort(([left], [right]) => left.localeCompare(right))
        if (scored.length === 0) {
          return []
        }
        const lines = [
          [
            `row`,
            counted,
            `paired`,
            `correct`,
            `weighted recall`,
            `weighted precision`,
          ],
          ...scored.map(([row, { count, weight }]) => [
            row,
            count.expected,
            count.predicted,
            count.correct,
            ratio(weight.correct, weight.expected),
            ratio(weight.correct, weight.predicted),
          ]),
        ]
        const table = lines.map(line => line.join(`\t`)).join(`\n`)
        return `${name}${suffix}\n\n${table}\n`
      }),
    )
    .join(`\n`)

type ScoreKind = {
  /** What a table's title ends with. */
  suffix: string

  /** What the kind counts, when it is not its evaluation's entities. */
  counted?: string
  scoresOf: (evaluation: Evaluation) => Scores
}

const SCORE_KINDS: ScoreKind[] = [
  { suffix: ``, scoresOf: ({ all }) => all },
  { suffix: `, by position`, scoresOf: ({ byPosition }) => byPosition },
  { suffix: `, lines`, counted: `lines`, scoresOf: ({ lines }) => lines },
]
