import { hash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const CACHE_DIRECTORY = join(
  `node_modules`,
  `.cache`,
  `evaluate-reading`,
)

/**
 * Returns the JSON value an earlier run computed for the key, or computes it.
 *
 * @param fresh - Whether to compute the value even when it is cached.
 */
export const cached = async <Value>(
  directoryName: string,
  key: unknown[],
  fresh: boolean,
  compute: () => Promise<Value>,
): Promise<Value> => {
  const directory = join(CACHE_DIRECTORY, directoryName)
  const path = join(directory, `${hash(`sha256`, JSON.stringify(key))}.json`)
  if (!fresh && existsSync(path)) {
    return JSON.parse(readFileSync(path, `utf8`)) as Value
  }

  const value = await compute()
  mkdirSync(directory, { recursive: true })
  writeFileSync(path, JSON.stringify(value))
  return value
}
