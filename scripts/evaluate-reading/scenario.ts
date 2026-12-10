import { hash } from 'node:crypto'
import { globSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExampleFilename } from '../../src/formats/examples.ts'
import { EXAMPLE_INPUT_DIRECTORY } from '../helpers/example-inputs.ts'
import { CACHE_DIRECTORY } from './cache.ts'

/** A question about the Markdown of some inputs, and what its answer is. */
export type Scenario = {
  name: string

  /** The filenames of the committed base inputs it applies to. */
  inputs: string[]
  question: string
  subject: Subject
}

/** What settles the correct answer. */
type Subject =
  /** The answer, about the Markdown of an input alone. */
  { type: `answer`; answer: string } | Change

/**
 * What makes changed copies of an input, and the answer about the Markdown diff
 * of the input and each copy.
 */
export type Change =
  | { type: `script`; path: string }

  /** A model writes a script per input to the directory. */
  | { type: `prompt`; prompt: string; directory: string }

export const readScenarios = (filter: string | undefined): Scenario[] => {
  const names = readdirSync(SCENARIOS_DIRECTORY, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(({ name }) => name)
    .filter(name => filter === undefined || name === filter)
  if (names.length === 0) {
    throw new Error(`no scenario has the name, got: ${filter}`)
  }
  return names.map(name =>
    parseScenario(
      name,
      readFileSync(join(SCENARIOS_DIRECTORY, name, `scenario.md`), `utf8`),
    ),
  )
}

const SCENARIOS_DIRECTORY = join(import.meta.dirname, `scenarios`)

/** Parses a scenario file, in the format `index.ts` documents. */
export const parseScenario = (name: string, text: string): Scenario => {
  const { frontmatter, body } =
    /^---\n(?<frontmatter>.*?)\n---\n(?<body>.*)$/su.exec(text)?.groups ?? {}
  if (frontmatter === undefined || body === undefined) {
    throw new Error(`scenario ${name} has no frontmatter`)
  }

  const fields = parseFields(name, frontmatter)
  const sections = parseSections(body)
  return createScenario(name, join(SCENARIOS_DIRECTORY, name), {
    input: fields.get(`input`),
    question: sections.get(`Question`),
    script: fields.get(`change`),
    change: sections.get(`Change`),
    answer: sections.get(`Answer`),
  })
}

const parseFields = (name: string, frontmatter: string): Map<string, string> =>
  new Map(
    frontmatter.split(`\n`).map(line => {
      const { key, value } =
        /^(?<key>\w+): (?<value>.+)$/u.exec(line)?.groups ?? {}
      if (key === undefined || value === undefined) {
        throw new Error(
          `scenario ${name} has an invalid frontmatter line, got: ${line}`,
        )
      }
      return [key, value.replaceAll(/^['"]|['"]$/gu, ``)]
    }),
  )

/** Returns the text under each top-level heading. */
const parseSections = (body: string): Map<string, string> =>
  new Map(
    body
      .split(/^# /mu)
      .slice(1)
      .map(section => {
        const titleEnd = section.indexOf(`\n`)
        return [
          section.slice(0, titleEnd).trim(),
          section.slice(titleEnd).trim(),
        ]
      }),
  )

/** Creates a scenario that isn't saved in a file. */
export const createOneOffScenario = (
  parts: Omit<ScenarioParts, `script`>,
): Scenario =>
  createScenario(
    `one-off`,
    join(CACHE_DIRECTORY, `changes`, hash(`sha256`, parts.change ?? ``)),
    parts,
  )

type ScenarioParts = {
  /** A glob that matches the filenames of the inputs. */
  input?: string | undefined
  question?: string | undefined
  script?: string | undefined
  change?: string | undefined
  answer?: string | undefined
}

const createScenario = (
  name: string,
  directory: string,
  { input, question, script, change, answer }: ScenarioParts,
): Scenario => {
  if (!input || !question) {
    throw new Error(`scenario ${name} needs an input and a question`)
  }

  const inputs = globSync(input, { cwd: EXAMPLE_INPUT_DIRECTORY })
    .filter(filename => parseExampleFilename(filename).variant === `base`)
    .toSorted()
  if (inputs.length === 0) {
    throw new Error(`scenario ${name} matches no base input, got: ${input}`)
  }

  const subjects: Subject[] = []
  if (answer) {
    subjects.push({ type: `answer`, answer })
  }
  if (script) {
    subjects.push({ type: `script`, path: join(directory, script) })
  }
  if (change) {
    subjects.push({ type: `prompt`, prompt: change, directory })
  }
  const [subject, ...others] = subjects
  if (!subject || others.length > 0) {
    throw new Error(
      `scenario ${name} needs a change or an answer, and only one of them`,
    )
  }
  return { name, inputs, question, subject }
}
