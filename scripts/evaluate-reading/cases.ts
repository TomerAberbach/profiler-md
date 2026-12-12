import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExampleFilename } from '../../src/formats/examples.ts'
import { EXAMPLE_INPUT_DIRECTORY } from '../helpers/example-inputs.ts'
import { changeInput } from './change.ts'
import { mapConcurrently } from './concurrency.ts'
import type { Convertible } from './markdown.ts'
import type { Scenario } from './scenario.ts'

/** A scenario's question about the Markdown of one input or diff. */
export type Case = {
  name: string
  scenario: string
  question: string
  answer: string
}

/** A case and what its Markdown is converted from. */
export type UnconvertedCase = { case: Case; convertible: Convertible }

/**
 * Generates up to {@link CASES_PER_GROUP} cases per scenario, language, and
 * origin, so a language and origin with many committed configurations doesn't
 * outweigh the others.
 */
export const generateCases = async (
  scenarios: Scenario[],
): Promise<UnconvertedCase[]> => {
  const groups = scenarios.flatMap(scenario =>
    [...Map.groupBy(scenario.inputs, languageAndOriginOf).values()].map(
      filenames => ({ scenario, filenames }),
    ),
  )
  return (await mapConcurrently(groups, generateGroupCases)).flat()
}

const generateGroupCases = async ({
  scenario,
  filenames,
}: {
  scenario: Scenario
  filenames: string[]
}): Promise<UnconvertedCase[]> => {
  const inputCases: UnconvertedCase[][] = []
  for (const filename of filenames) {
    // {@link takeInTurn} takes no case of a later input, and a model may be paid
    // to write it.
    if (inputCases.length === CASES_PER_GROUP) {
      break
    }
    const cases = await generateInputCases(scenario, filename)
    if (cases.length > 0) {
      inputCases.push(cases)
    }
  }
  return takeInTurn(inputCases)
}

const languageAndOriginOf = (filename: string): string => {
  const { language, origin } = parseExampleFilename(filename)
  return `${language}.${origin}`
}

const generateInputCases = async (
  { name: scenario, question, subject }: Scenario,
  filename: string,
): Promise<UnconvertedCase[]> => {
  const name = `${scenario} ${filename}`
  const input = readFileSync(join(EXAMPLE_INPUT_DIRECTORY, filename))
  if (subject.type === `answer`) {
    return [
      {
        case: { name, scenario, question, answer: subject.answer },
        convertible: { filename, input },
      },
    ]
  }

  const changedInputs = await changeInput(subject, question, filename)
  return changedInputs.map(({ output, answer }, index) => ({
    case: { name: `${name} ${index + 1}`, scenario, question, answer },
    convertible: { filename, input, changed: output },
  }))
}

/** Takes a case from each input in turn. */
const takeInTurn = (inputCases: UnconvertedCase[][]): UnconvertedCase[] =>
  Array.from({ length: CASES_PER_GROUP }, (_, index) =>
    inputCases.flatMap(cases => cases[index] ?? []),
  )
    .flat()
    .slice(0, CASES_PER_GROUP)

const CASES_PER_GROUP = 4
