import { expect, test } from 'vitest'
import { parseScenario } from './scenario.ts'

const INPUT = `javascript.node.base.cpuprofile`

const scenarioText = (...parts: string[]): string =>
  [`---`, `input: ${INPUT}`, ...parts].join(`\n`)

test(`parseScenario reads a change a model makes`, () => {
  const text = scenarioText(
    `---`,
    `# Change`,
    `A function`,
    `gets slower.`,
    `# Question`,
    `Which one?`,
  )

  const scenario = parseScenario(`slow`, text)

  expect(scenario).toStrictEqual({
    name: `slow`,
    inputs: [INPUT],
    question: `Which one?`,
    subject: {
      type: `prompt`,
      prompt: `A function\ngets slower.`,
      directory: expect.stringMatching(/scenarios.slow$/u) as string,
    },
  })
})

test(`parseScenario reads a change a script makes`, () => {
  const text = scenarioText(
    `change: ./change.ts`,
    `---`,
    `# Question`,
    `Which one?`,
  )

  const scenario = parseScenario(`slow`, text)

  expect(scenario.subject).toStrictEqual({
    type: `script`,
    path: expect.stringMatching(/slow.change\.ts$/u) as string,
  })
})

test(`parseScenario reads an answer about an input as it is`, () => {
  const text = scenarioText(
    `---`,
    `# Question`,
    `Which one?`,
    `# Answer`,
    `This one.`,
  )

  const scenario = parseScenario(`slow`, text)

  expect(scenario.subject).toStrictEqual({
    type: `answer`,
    answer: `This one.`,
  })
})

test.each([
  {
    problem: `neither a change nor an answer`,
    sections: [`# Question`, `Which?`],
    error: `needs a change or an answer`,
  },
  {
    problem: `a change and an answer`,
    sections: [
      `# Question`,
      `Which?`,
      `# Change`,
      `Slower.`,
      `# Answer`,
      `It.`,
    ],
    error: `needs a change or an answer`,
  },
  {
    problem: `no question`,
    sections: [`# Change`, `Slower.`],
    error: `needs an input and a question`,
  },
])(`parseScenario rejects $problem`, ({ sections, error }) => {
  const text = scenarioText(`---`, ...sections)

  expect(() => parseScenario(`slow`, text)).toThrow(error)
})
