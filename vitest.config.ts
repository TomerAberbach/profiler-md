import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'
import { BaseSequencer } from 'vitest/node'
import type { TestSpecification } from 'vitest/node'
import { parseExampleFilename } from './src/formats/examples.ts'
import { formats } from './src/formats/registry.ts'
import type { Format } from './src/formats/registry.ts'

// For tests that run over all inputs, each project takes a partition of them so
// the conversions spread across workers instead of running one at a time.
const inputProcessingFiles = [
  `src/formats/inputs.test.ts`,
  `src/origins/inputs.test.ts`,
]

// Spawns the CLI in nearly every test, so it takes as long as the rest of the unit
// tests together.
const cliFiles = [`src/cli/index.test.ts`]

// Tests that read every committed input's name or every committed output.
const exampleFiles = [
  `src/categories.test.ts`,
  `src/example-outputs/*.test.ts`,
  `vitest.config.test.ts`,
]

/**
 * The input bytes one project should process. A format holding more splits
 * across several projects, so its inputs never run one at a time in a single
 * worker however large they grow.
 *
 * Every project transforms and imports the module graph again. This budget
 * yields roughly one partition per core, and more partitions would pay that
 * fixed cost again without running more tests at once.
 */
const PROJECT_INPUT_BYTES = 512 * 1024 * 1024

const inputDirectory = path.join(import.meta.dirname, `examples/input`)

type InputFile = { filename: string; bytes: number }

/** The inputs of one example across its variants. */
type VariantGroup = { files: InputFile[]; bytes: number }

const readVariantGroupsByFormat = (): Map<Format, VariantGroup[]> => {
  const groupsByFormat = new Map<Format, Map<string, VariantGroup>>()
  for (const filename of readdirSync(inputDirectory)) {
    const { format, language, origin, config } = parseExampleFilename(filename)
    const groups = groupsByFormat.get(format) ?? new Map<string, VariantGroup>()
    const key = [language, origin, config].join(`.`)
    const group = groups.get(key) ?? { files: [], bytes: 0 }
    const bytes = statSync(path.join(inputDirectory, filename)).size
    group.files.push({ filename, bytes })
    group.bytes += bytes
    groups.set(key, group)
    groupsByFormat.set(format, groups)
  }

  return new Map(
    [...groupsByFormat].map(([format, groups]) => [
      format,
      [...groups.values()],
    ]),
  )
}

const variantGroupsByFormat = readVariantGroupsByFormat()

/**
 * Splits variant groups into byte-balanced partitions. Conversion cost tracks
 * input size closely enough within a format to balance on bytes.
 *
 * A group stays in one partition while it fits the project budget, so the
 * `base`-only suites run beside the per-input ones. A larger group splits per
 * variant, because its suites would otherwise run one at a time in a single
 * worker. A format therefore yields at most one partition per input file.
 */
const partitionVariantGroups = (
  variantGroups: VariantGroup[],
): { inputs: string[]; bytes: number }[] => {
  const groups = variantGroups.flatMap(group =>
    group.bytes > PROJECT_INPUT_BYTES && group.files.length > 1
      ? group.files.map(file => ({ files: [file], bytes: file.bytes }))
      : [group],
  )

  const totalBytes = groups.reduce((sum, { bytes }) => sum + bytes, 0)
  const partitionCount = Math.min(
    Math.max(Math.ceil(totalBytes / PROJECT_INPUT_BYTES), 1),
    Math.max(groups.length, 1),
  )

  const partitions = Array.from({ length: partitionCount }, () => ({
    bytes: 0,
    filenames: [] as string[],
  }))
  // Largest first, so a late huge group can't unbalance the totals.
  for (const { files, bytes } of [...groups].sort(
    (group1, group2) => group2.bytes - group1.bytes,
  )) {
    const smallest = partitions.reduce((smallest, partition) =>
      partition.bytes < smallest.bytes ? partition : smallest,
    )
    smallest.bytes += bytes
    smallest.filenames.push(...files.map(({ filename }) => filename))
  }

  return partitions
    .map(({ filenames, bytes }) => ({ inputs: filenames, bytes }))
    .filter(({ inputs }) => inputs.length > 0)
}

const formatProjects = (format: Format) => {
  const partitions = partitionVariantGroups(
    variantGroupsByFormat.get(format) ?? [],
  )
  return partitions.map(({ inputs, bytes }, index) => ({
    bytes,
    project: {
      extends: true as const,
      test: {
        name: partitions.length > 1 ? `${format}-${index + 1}` : format,
        include: inputProcessingFiles,
        provide: { format, inputs },
        // A partition holding only `current` variants registers no tests in
        // `src/formats/inputs.test.ts`, whose tests take each example's `base`.
        passWithNoTests: true,
      },
    },
  }))
}

export const projects = [
  {
    extends: true as const,
    test: {
      name: `unit`,
      exclude: [
        ...configDefaults.exclude,
        ...inputProcessingFiles,
        ...cliFiles,
        ...exampleFiles,
      ],
    },
  },
  {
    extends: true as const,
    test: {
      name: `cli`,
      include: cliFiles,
      globalSetup: [`src/cli/build-test-cli.ts`],
    },
  },
  { extends: true as const, test: { name: `examples`, include: exampleFiles } },
  ...formats
    .flatMap(format => formatProjects(format))
    // Largest first, so the longest-running partitions start while workers are
    // free.
    .sort((project1, project2) => project2.bytes - project1.bytes)
    .map(({ project }) => project),
]

/**
 * Orders files by project before sharding them. Vitest shards by a file's path
 * alone, so the input projects' shared files would tie, and two runners could
 * break the tie differently and both skip a file.
 */
class ProjectSequencer extends BaseSequencer {
  public override async shard(
    files: TestSpecification[],
  ): Promise<TestSpecification[]> {
    return super.shard(
      files.toSorted((file1, file2) =>
        file1.project.name.localeCompare(file2.project.name),
      ),
    )
  }
}

export default defineConfig({
  test: {
    environment: `node`,
    // Threads over the default forks pool, without per-file isolation. A test
    // mutates only the log buffer, which the setup file resets per test, so a
    // fresh worker and module graph per test file would only slow the run.
    pool: `threads`,
    isolate: false,
    setupFiles: [`src/test-setup.ts`],
    sequence: { sequencer: ProjectSequencer },
    projects,
    coverage: {
      include: [`src`],
      exclude: [`**/testing.ts`, `src/test-setup.ts`],
    },
  },
})
