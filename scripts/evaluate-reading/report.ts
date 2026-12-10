import { formatPercent } from '../../src/helpers/format.ts'
import { formatTable } from '../helpers/table.ts'
import { pairTrials, SIDES, trialsOf } from './case-trials.ts'
import type { CaseTrials, PairedTrials, Side } from './case-trials.ts'
import { isSignificantChange, meanOf, pairedRatio } from './statistics.ts'
import type { RatioInterval } from './statistics.ts'
import type { Trial } from './trial.ts'

/** Why each side's failed trials failed. */
export type Failures = Record<Side, string[]>

/** Prints how the model answered the working copy's Markdown alone. */
export const printAnswers = (
  cases: CaseTrials[],
  failures: Failures,
  verbose: boolean,
): void => {
  if (verbose) {
    for (const row of cases) {
      console.log(
        `\n${row.converted.case.name}\nKey: ${row.converted.case.answer}`,
      )
      for (const { type, answer } of trialsOf([row], `current`)) {
        console.log(`\n${type === `correct` ? `Correct` : `Wrong`}: ${answer}`)
      }
    }
  }

  console.log(
    `\n${formatTable(groupByScenario(cases), [
      { header: `cases`, cell: rows => String(rows.length) },
      { header: `correct`, cell: rows => formatCorrect(rows, `current`) },
      {
        header: `turns`,
        cell: rows => formatMeanTurns(rows, `current`),
      },
    ])}`,
  )
  printFailures(failures)
}

export const printComparison = (
  cases: CaseTrials[],
  failures: Failures,
  verbose: boolean,
): void => {
  const paired = cases
    .map(pairTrials)
    .filter(({ repetitions }) => repetitions.length > 0)
  if (verbose) {
    console.log(`\n${formatCases(paired)}`)
  }

  const scenarios = groupByScenario(paired)
  const rows =
    scenarios.length > 1 ? [...scenarios, [`all`, paired] as const] : scenarios
  console.log(
    `\n${formatTable(rows, [
      { header: `cases`, cell: cases => String(cases.length) },
      {
        header: `correct`,
        cell: cases =>
          SIDES.map(side => formatCorrect(cases, side)).join(` → `),
      },
      {
        header: `turns (95% interval)`,
        cell: cases => formatInterval(compare(cases, ({ turns }) => turns)),
      },
      { header: `verdict`, cell: verdictOf },
    ])}`,
  )

  const noise = compareHalves(paired)
  console.log(`\nCost: ${formatInterval(compare(paired, ({ cost }) => cost))}`)
  console.log(`Noise: ${formatInterval(noise)}`)
  printFailures(failures)
  console.log(
    `Verdict: ${unreliabilityOf(cases, failures, noise) ?? verdictOf(paired)}`,
  )
}

const groupByScenario = <Row extends CaseTrials>(
  cases: Row[],
): (readonly [string, Row[]])[] => [
  ...Map.groupBy(cases, ({ converted }) => converted.case.scenario),
]

const printFailures = (failures: Failures): void => {
  for (const side of SIDES) {
    const [reason] = failures[side]
    if (reason !== undefined) {
      console.log(
        `Failed in ${side}: ${failures[side].length} trials, the first because ${reason}`,
      )
    }
  }
}

/** Compares the base's even repetitions with its odd ones. */
const compareHalves = (cases: PairedTrials[]): RatioInterval | undefined =>
  pairedRatio(
    cases
      .filter(({ repetitions }) => repetitions.length > 1)
      .map(({ repetitions }) => {
        const turns = repetitions.map(({ base }) => base.turns)
        return {
          base: meanOf(turns.filter((_, index) => index % 2 === 1)),
          current: meanOf(turns.filter((_, index) => index % 2 === 0)),
        }
      }),
  )

const compare = (
  cases: PairedTrials[],
  measure: (trial: Trial) => number,
): RatioInterval | undefined =>
  pairedRatio(
    cases.length === 1
      ? // One case varies only between its repetitions.
        cases[0]!.repetitions.map(({ base, current }) => ({
          base: measure(base),
          current: measure(current),
        }))
      : cases.map(row => ({
          base: meanOf(trialsOf([row], `base`).map(measure)),
          current: meanOf(trialsOf([row], `current`).map(measure)),
        })),
  )

const correctOf = (cases: CaseTrials[], side: Side): number =>
  trialsOf(cases, side).filter(({ type }) => type === `correct`).length

const unreliabilityOf = (
  cases: CaseTrials[],
  failures: Failures,
  noise: RatioInterval | undefined,
): string | undefined => {
  // A trial can fail because the Markdown is hard to read, so dropping failed
  // trials favors the side that has more of them.
  const failed = failures.base.length + failures.current.length
  const finished = SIDES.flatMap(side => trialsOf(cases, side)).length
  if (failed > MAX_FAILED_SHARE * (finished + failed)) {
    return `unreliable, because over ${formatPercent(MAX_FAILED_SHARE)} of trials failed`
  }
  return noise && excludesOne(noise)
    ? `unreliable, because the base differs from itself`
    : undefined
}

const MAX_FAILED_SHARE = 0.05

const verdictOf = (cases: PairedTrials[]): string => {
  const [base, current] = [
    correctOf(cases, `base`),
    correctOf(cases, `current`),
  ]
  if (isSignificantChange(base, current, trialsOf(cases, `base`).length)) {
    return current > base ? `read more accurately` : `read less accurately`
  }

  const turns = compare(cases, ({ turns }) => turns)
  if (!turns) {
    return `too few trials to compare`
  }
  if (!excludesOne(turns)) {
    return `no clear difference`
  }
  // A model that stops sooner with a wrong answer takes fewer turns.
  if (turns.ratio < 1) {
    return current < base ? `fewer turns, but less accurate` : `easier to read`
  }
  return current > base ? `more turns, but more accurate` : `harder to read`
}

const excludesOne = ({ low, high }: RatioInterval): boolean =>
  low > 1 || high < 1

const formatInterval = (interval: RatioInterval | undefined): string =>
  interval
    ? `${interval.ratio.toFixed(2)}× (${interval.low.toFixed(2)}–${interval.high.toFixed(2)})`
    : `-`

const formatCorrect = (cases: CaseTrials[], side: Side): string =>
  `${correctOf(cases, side)}/${trialsOf(cases, side).length}`

const formatMeanTurns = (cases: CaseTrials[], side: Side): string => {
  const trials = trialsOf(cases, side)
  return trials.length === 0
    ? `-`
    : meanOf(trials.map(({ turns }) => turns)).toFixed(1)
}

const formatCases = (cases: PairedTrials[]): string =>
  formatTable(
    cases.map((row): [string, PairedTrials[]] => [
      row.converted.case.name,
      [row],
    ]),
    SIDES.flatMap(side => [
      {
        header: `${side} turns`,
        cell: (rows: PairedTrials[]) => formatMeanTurns(rows, side),
      },
      {
        header: `${side} correct`,
        cell: (rows: PairedTrials[]) => formatCorrect(rows, side),
      },
    ]),
  )
