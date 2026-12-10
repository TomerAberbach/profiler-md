import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { PairedTrials } from './case-trials.ts'
import { printComparison } from './report.ts'
import type { Trial } from './trial.ts'

const printed: string[] = []

beforeEach(() => {
  printed.length = 0
  vi.spyOn(console, `log`).mockImplementation((line: string) => {
    printed.push(line)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

/** A trial that answers correctly in the turns, or wrong when negative. */
const trialOf = (turns: number): Trial => {
  const answered = {
    answer: `encode`,
    turns: Math.abs(turns),
    cost: 0.5,
    steps: [],
  }
  return turns > 0
    ? { type: `correct`, ...answered }
    : {
        type: `wrong`,
        ...answered,
        reason: `the reason`,
        interview: { type: `answered`, evidence: `line 22` },
      }
}

const caseOf = (
  repetitions: { base: number; current: number }[],
): PairedTrials => ({
  converted: {
    case: {
      name: `slowdown 1`,
      scenario: `slowdown`,
      question: `Which function?`,
      answer: `encode`,
    },
    markdown: { base: `# Base`, current: `# Current` },
  },
  repetitions: repetitions.map(({ base, current }) => ({
    base: trialOf(base),
    current: trialOf(current),
  })),
})

test.each([
  {
    verdict: `harder to read`,
    scenario: `takes more turns in every repetition`,
    repetitions: [
      { base: 2, current: 4 },
      { base: 2, current: 4 },
      { base: 2, current: 4 },
    ],
  },
  {
    verdict: `easier to read`,
    scenario: `takes fewer turns in every repetition`,
    repetitions: [
      { base: 4, current: 2 },
      { base: 4, current: 2 },
      { base: 4, current: 2 },
    ],
  },
  {
    verdict: `fewer turns, but less accurate`,
    scenario: `takes fewer turns with more wrong answers`,
    repetitions: [
      { base: 6, current: -2 },
      { base: 5, current: -2 },
      { base: 6, current: -3 },
      { base: 5, current: 4 },
    ],
  },
  {
    verdict: `no clear difference`,
    scenario: `takes more turns in one repetition and fewer in another`,
    repetitions: [
      { base: 2, current: 4 },
      { base: 2, current: 2 },
      { base: 2, current: 1 },
    ],
  },
  {
    verdict: `too few trials to compare`,
    scenario: `has two repetitions`,
    repetitions: [
      { base: 2, current: 4 },
      { base: 2, current: 4 },
    ],
  },
  {
    verdict: `read less accurately`,
    scenario: `is answered wrong in fewer turns`,
    repetitions: [
      { base: 4, current: -2 },
      { base: 4, current: -2 },
      { base: 4, current: -2 },
      { base: 4, current: -2 },
    ],
  },
])(
  `printComparison calls Markdown that $scenario "$verdict"`,
  ({ verdict, repetitions }) => {
    printComparison([caseOf(repetitions)], { base: [], current: [] }, false)

    expect(printed.at(-1)).toBe(`Verdict: ${verdict}`)
  },
)

test(`printComparison gives no verdict when many trials failed`, () => {
  const repetitions = [
    { base: 2, current: 4 },
    { base: 2, current: 4 },
  ]

  printComparison(
    [caseOf(repetitions)],
    { base: [], current: [`timed out`] },
    false,
  )

  expect(printed.at(-1)).toBe(
    `Verdict: unreliable, because over 5.0% of trials failed`,
  )
  expect(printed).toContain(
    `Failed in current: 1 trials, the first because timed out`,
  )
})
