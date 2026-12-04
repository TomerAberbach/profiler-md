import { readdirSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { Worker } from 'node:worker_threads'
import { exampleDiffPairs } from '../../src/formats/examples.ts'
import type { ExampleDiffPair } from '../../src/formats/examples.ts'
import {
  EXAMPLE_INPUT_DIRECTORY,
  totalInputBytes,
} from '../helpers/example-inputs.ts'
import { runOnWorkers } from '../helpers/worker-pool.ts'
import { describeReconversion } from './reconversion.ts'
import type { ExampleResult, ExampleTask } from './worker.ts'

type Example = { name: string; inputs: string[] }

const { values } = parseArgs({
  options: {
    check: { type: `boolean`, default: false },
    /** `<index>/<count>`, 1-based, to convert only that part of the examples. */
    shard: { type: `string`, default: `1/1` },
  },
})
const { check } = values

// Conversion cost tracks input size, so the largest examples start first.
// Started last, one would run alone while the other workers sit idle,
// stretching the run past the point everything else finished.
const listExamplesLargestFirst = (
  inputFilenames: string[],
  examplePairs: ExampleDiffPair[],
): Example[] =>
  [
    ...inputFilenames.map(filename => ({ name: filename, inputs: [filename] })),
    ...examplePairs.map(({ name, ext, base, current }) => ({
      name: `${name}.diff.${ext}`,
      inputs: [base, current],
    })),
  ]
    .map(example => ({ ...example, bytes: totalInputBytes(example.inputs) }))
    .sort((example1, example2) => example2.bytes - example1.bytes)

/** Fails under `--check` instead of deleting, returning whether it failed. */
const deleteOutputsWithoutInput = (examples: Example[]): boolean => {
  const expectedFilenames = new Set(examples.map(({ name }) => `${name}.md`))
  for (const filename of readdirSync(`examples/output`)) {
    if (expectedFilenames.has(filename)) {
      continue
    }

    if (check) {
      process.stderr.write(
        `examples/output/${filename} has no corresponding input. Run \`pnpm update-examples\` to fix.\n`,
      )
      return true
    }

    rmSync(join(`examples/output`, filename))
  }
  return false
}

// Worker threads convert in-process, so the module graph loads once per thread
// instead of once per example.
const convertExamples = async (examples: Example[]): Promise<boolean> => {
  const failure = await convertOnWorkers(examples)
  if (failure?.markdown !== undefined) {
    await reportFreshConversion(failure.task, failure.markdown)
  }
  return failure !== undefined
}

const createWorker = (): Worker =>
  new Worker(new URL(`worker.ts`, import.meta.url), { workerData: { check } })

type Failure = { task: ExampleTask; markdown: string | undefined }

/** Stops at the first failed example, resolving to its failure if one failed. */
const convertOnWorkers = async (
  examples: Example[],
): Promise<Failure | undefined> => {
  let done = 0
  let failure: Failure | undefined
  await runOnWorkers<ExampleTask, ExampleResult>({
    createWorker,
    tasks: examples.map(({ name, inputs }) => ({
      exampleName: name,
      inputPaths: inputs.map(filename =>
        join(EXAMPLE_INPUT_DIRECTORY, filename),
      ),
    })),
    onResult: (result, task) => {
      done++
      reportConverted(result, done, examples.length)
      if (result.failure === undefined) {
        return true
      }

      process.stderr.write(`${result.exampleName} failed:\n${result.failure}\n`)
      failure = { task, markdown: result.markdown }
      return false
    },
  })
  return failure
}

/**
 * Converts a failed example again on a worker that converted nothing before
 * it, so a failure that depends on a worker's history reads differently from
 * one the inputs determine.
 */
const reportFreshConversion = async (
  task: ExampleTask,
  markdown: string,
): Promise<void> => {
  const worker = createWorker()
  const result = await new Promise<ExampleResult>((resolve, reject) => {
    worker.once(`message`, resolve)
    worker.once(`error`, reject)
    worker.postMessage(task)
  })
  await worker.terminate()

  const committed = readFileSync(
    join(`examples/output`, `${task.exampleName}.md`),
    `utf8`,
  )
  const again = describeReconversion({
    again: result.failure === undefined ? committed : result.markdown!,
    first: markdown,
    committed,
  })
  process.stderr.write(`converted again on a fresh worker: ${again}\n`)
}

const reportConverted = (
  { exampleName, elapsed }: ExampleResult,
  done: number,
  total: number,
): void => {
  process.stderr.write(
    `[${done}/${total}] ${exampleName} ${elapsed.toFixed(0)}ms\n`,
  )
}

const selectShard = (examples: Example[], shard: string): Example[] => {
  const [index = Number.NaN, count = Number.NaN] = shard.split(`/`).map(Number)
  if (
    !Number.isSafeInteger(index) ||
    !Number.isSafeInteger(count) ||
    index < 1 ||
    index > count
  ) {
    throw new Error(`invalid --shard, expected <index>/<count>, got: ${shard}`)
  }

  // The examples are sorted by size, so taking every nth balances the shards.
  return examples.filter((_, position) => position % count === index - 1)
}

const inputFilenames = readdirSync(EXAMPLE_INPUT_DIRECTORY)
const examples = listExamplesLargestFirst(
  inputFilenames,
  exampleDiffPairs(inputFilenames),
)
const shardExamples = selectShard(examples, values.shard)
if (
  deleteOutputsWithoutInput(examples) ||
  (await convertExamples(shardExamples))
) {
  process.exitCode = 1
}
