import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Writes the package's version to the agent plugin's manifest. `npm version`
 * runs this, so the release commit contains both.
 */

const read = (path: string): Record<string, unknown> =>
  JSON.parse(
    readFileSync(join(import.meta.dirname, `..`, path), `utf8`),
  ) as Record<string, unknown>

const PLUGIN_PATH = `.claude-plugin/plugin.json`

const { version } = read(`package.json`)
writeFileSync(
  join(import.meta.dirname, `..`, PLUGIN_PATH),
  `${JSON.stringify({ ...read(PLUGIN_PATH), version }, undefined, 2)}\n`,
)
