import { expect, test } from 'vitest'
import { pairTrials } from './case-trials.ts'
import type { CaseTrials } from './case-trials.ts'
import type { Trial } from './trial.ts'

const trial: Trial = {
  type: `correct`,
  answer: `encode`,
  turns: 3,
  cost: 0.5,
  steps: [],
}

test(`pairTrials drops a repetition that only one side has`, () => {
  const converted: CaseTrials[`converted`] = {
    case: {
      name: `slowdown 1`,
      scenario: `slowdown`,
      question: `Which function?`,
      answer: `encode`,
    },
    markdown: { base: `# Base`, current: `# Current` },
  }

  const paired = pairTrials({
    converted,
    repetitions: [
      { base: trial, current: trial },
      { base: trial },
      { current: trial },
      {},
    ],
  })

  expect(paired).toStrictEqual({
    converted,
    repetitions: [{ base: trial, current: trial }],
  })
})
