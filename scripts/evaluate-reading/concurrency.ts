const CONCURRENCY = 10

/**
 * Starts the tasks in order. After one fails, waits for those that started, so
 * their work is saved, and starts no more.
 */
export const mapConcurrently = async <Task, Result>(
  tasks: Task[],
  run: (task: Task) => Promise<Result>,
): Promise<Result[]> => {
  const results = new Array<Result>(tasks.length)
  const errors: unknown[] = []
  const remaining = tasks.entries()
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (const [index, task] of remaining) {
        try {
          results[index] = await run(task)
        } catch (error) {
          errors.push(error)
        }
        if (errors.length > 0) {
          return
        }
      }
    }),
  )
  if (errors.length > 0) {
    throw errors[0]
  }
  return results
}
