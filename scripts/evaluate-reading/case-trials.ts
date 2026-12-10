import type { Case } from './cases.ts'
import type { Trial, WrongTrial } from './trial.ts'

export const SIDES = [`base`, `current`] as const

export type Side = (typeof SIDES)[number]

/** A case and its Markdown on each side. */
export type ConvertedCase = { case: Case; markdown: Record<Side, string> }

/** A case's trials by repetition, without those that are missing. */
export type CaseTrials = {
  converted: ConvertedCase
  repetitions: Partial<Record<Side, Trial>>[]
}

/** A case's trials by repetition, without those only one side has. */
export type PairedTrials = {
  converted: ConvertedCase
  repetitions: Record<Side, Trial>[]
}

export const pairTrials = ({
  converted,
  repetitions,
}: CaseTrials): PairedTrials => ({
  converted,
  // A repetition only one side has would weigh that side more.
  repetitions: repetitions.flatMap(({ base, current }) =>
    base && current ? { base, current } : [],
  ),
})

export const trialsOf = (cases: CaseTrials[], side: Side): Trial[] =>
  cases.flatMap(({ repetitions }) =>
    repetitions.flatMap(trials => trials[side] ?? []),
  )

/** A trial that gave a wrong answer. */
export type Misread = {
  converted: ConvertedCase
  side: Side
  trial: WrongTrial
}

export const findMisreads = ({
  converted,
  repetitions,
}: CaseTrials): Misread[] =>
  repetitions.flatMap(trials =>
    SIDES.flatMap(side => {
      const trial = trials[side]
      return trial?.type === `wrong` ? { converted, side, trial } : []
    }),
  )
