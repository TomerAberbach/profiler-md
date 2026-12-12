import { execFile, execFileSync } from 'node:child_process'
import { symlinkSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { parseExampleFilename } from '../../src/formats/examples.ts'
import { formatToSpec } from '../../src/formats/registry.ts'
import { withTemporaryDirectory } from './temporary-directory.ts'

/** An input, and the changed copy it is diffed with, if any. */
export type Convertible = {
  /** The filename of the input, or of the base input of the diff. */
  filename: string
  input: Buffer
  changed?: string
}

/** Extracts the revision's source code, with the installed dependencies. */
export const extractRevision = (revision: string, directory: string): void => {
  const archive = execFileSync(
    `git`,
    [`archive`, commitOf(revision), `src`, `package.json`],
    { maxBuffer: 2 ** 30 },
  )
  execFileSync(`tar`, [`-x`, `-C`, directory], { input: archive })
  symlinkSync(resolve(`node_modules`), join(directory, `node_modules`))
}

const commitOf = (revision: string): string => {
  const commits = execFileSync(
    `jj`,
    [
      `log`,
      `--no-graph`,
      `--revisions`,
      revision,
      `--template`,
      `commit_id ++ "\\n"`,
    ],
    { encoding: `utf8` },
  )
    .trim()
    .split(`\n`)
  if (commits.length !== 1 || !commits[0]) {
    throw new Error(`the base must be one revision, got: ${revision}`)
  }
  return commits[0]
}

export const convertToMarkdown = (
  sourceDirectory: string,
  { filename, input, changed }: Convertible,
): Promise<string> =>
  withTemporaryDirectory(async directory => {
    const { origin, format } = parseExampleFilename(filename)
    const contents = changed === undefined ? [input] : [input, changed]
    const paths = contents.map((content, index) => {
      const path = `${index + 1}.${formatToSpec[format].extension}`
      writeFileSync(join(directory, path), content)
      return path
    })
    const { stdout } = await promisify(execFile)(
      process.execPath,
      [
        join(sourceDirectory, `src/cli/index.ts`),
        `--format`,
        format,
        `--origin`,
        origin,
        // The default is the working directory, which differs per conversion.
        `--base-url`,
        `/project`,
        ...paths,
      ],
      {
        cwd: directory,
        env: { ...process.env, FORCE_COLOR: `0` },
        maxBuffer: 2 ** 30,
      },
    )
    return stdout
  })

/**
 * Removes the sections that state what calls, contains, or retains an entity,
 * except the call stacks, so a model can still find the answer with more effort.
 */
export const damageMarkdown = (markdown: string): string => {
  const kept: string[] = []
  let removedLevel = Infinity
  for (const line of markdown.split(`\n`)) {
    const heading = /^(?<marks>#+) (?<title>.*)$/u.exec(line)?.groups
    if (heading) {
      const level = heading.marks!.length
      if (level <= removedLevel) {
        removedLevel = REMOVED_SECTIONS.has(heading.title!) ? level : Infinity
      }
    }
    if (removedLevel === Infinity) {
      kept.push(line)
    }
  }
  return kept.join(`\n`)
}

const REMOVED_SECTIONS = new Set([
  `Call tree`,
  `Callers`,
  `Callees`,
  `Parents`,
  `Children`,
  `Retainer paths`,
])
