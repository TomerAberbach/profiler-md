import { setTimeout } from 'node:timers/promises'
import { expect, test } from 'vitest'
import { mapConcurrently } from './concurrency.ts'

test(`mapConcurrently returns the results in the order of the tasks`, async () => {
  const results = await mapConcurrently([20, 10, 0], async delay => {
    await setTimeout(delay)
    return delay
  })

  expect(results).toStrictEqual([20, 10, 0])
})

test(`mapConcurrently finishes the started tasks before it throws`, async () => {
  const finished: string[] = []

  const result = mapConcurrently([`fails`, `slow`], async task => {
    if (task === `fails`) {
      throw new Error(`failed`)
    }
    await setTimeout(10)
    finished.push(task)
  })

  await expect(result).rejects.toThrow(`failed`)
  expect(finished).toStrictEqual([`slow`])
})
