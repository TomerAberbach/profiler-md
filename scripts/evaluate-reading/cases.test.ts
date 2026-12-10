import { expect, test } from 'vitest'
import { generateCases } from './cases.ts'

const NODE = `javascript.node.base.cpuprofile`
const PPROF_RS = `rust.pprof-rs.cpu.base.pprof`

test(`generateCases takes four inputs per language and origin`, async () => {
  const cases = await generateCases([
    {
      name: `hottest`,
      inputs: [NODE, NODE, NODE, NODE, NODE, PPROF_RS],
      question: `Which function?`,
      subject: { type: `answer`, answer: `encode` },
    },
  ])

  expect(cases.map(({ convertible }) => convertible.filename)).toStrictEqual([
    NODE,
    NODE,
    NODE,
    NODE,
    PPROF_RS,
  ])
})

test(`generateCases limits the inputs of each scenario separately`, async () => {
  const scenario = {
    inputs: [NODE, NODE, NODE, NODE],
    question: `Which function?`,
    subject: { type: `answer`, answer: `encode` },
  } as const

  const cases = await generateCases([
    { ...scenario, name: `first`, inputs: [...scenario.inputs] },
    { ...scenario, name: `second`, inputs: [...scenario.inputs] },
  ])

  expect(cases).toHaveLength(8)
})
