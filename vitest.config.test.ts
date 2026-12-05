import { readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { inputPath } from './src/formats/testing.ts'
import { projects } from './vitest.config.ts'

// Partitioning a format's inputs across projects could otherwise drop one
// silently, since no project can tell what the others hold.
test(`the input projects cover every committed input exactly once`, () => {
  const projectInputs = projects.flatMap(project =>
    `provide` in project.test ? project.test.provide.inputs : [],
  )

  expect(projectInputs.sort()).toStrictEqual(readdirSync(inputPath()).sort())
})
