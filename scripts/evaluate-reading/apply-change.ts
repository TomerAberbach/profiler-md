/**
 * Runs a change script on an input. A separate process, so it can run without
 * the permissions of the evaluation.
 *
 * Usage: `node apply-change.ts <script path> <input filename> <output path>`
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { EXAMPLE_INPUT_DIRECTORY } from '../helpers/example-inputs.ts'
import { drawPoisson, seededRandom } from '../helpers/random.ts'
import type { ChangeScript } from './change.ts'

const [scriptPath, filename, outputPath] = process.argv.slice(2) as [
  string,
  string,
  string,
]
const { default: change } = (await import(pathToFileURL(scriptPath).href)) as {
  default: ChangeScript
}
const random = seededRandom(1, filename)
const changed = change(
  readFileSync(join(EXAMPLE_INPUT_DIRECTORY, filename), `utf8`),
  random,
  mean => drawPoisson(mean, random),
  filename,
)
writeFileSync(outputPath, JSON.stringify(changed))
