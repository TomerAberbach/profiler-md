import { expect, test } from 'vitest'
import { parseExampleFilename } from '../formats/examples.ts'
import { callTreeViolations } from '../modalities/call-stack-profile/testing.ts'
import { outputFilenames, readOutput } from './outputs.ts'

// A diff's call tree states changes in place of the shares checked here.
const singleOutputFilenames = outputFilenames.filter(
  filename => parseExampleFilename(filename).variant !== `diff`,
)

test.each(singleOutputFilenames)(
  `%s draws well-formed call trees`,
  filename => {
    const markdown = readOutput(filename)

    const violations = callTreeViolations(markdown)

    expect(violations).toStrictEqual([])
  },
)
