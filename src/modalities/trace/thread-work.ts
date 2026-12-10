import { EXCLUSIVE_TRACE_EVENT_CATEGORIES } from './type.ts'
import type { TraceEventCategory } from './type.ts'

/** A span's time on one thread, in milliseconds. */
export type ThreadInterval = {
  start: number
  end: number
  category: TraceEventCategory

  /** Whether the span is an async span that is its thread's own work. */
  isAsync: boolean
}

/**
 * Calls {@link move} with the time one thread spent in an async span that is its
 * own work, and in no span that started since, for each category that time
 * counts toward otherwise: the innermost thread span's, or `undefined` outside
 * every thread span. A span of an exclusive category keeps its time.
 */
export const forEachAsyncWork = (
  intervals: readonly ThreadInterval[],
  move: (
    from: TraceEventCategory | undefined,
    to: TraceEventCategory,
    time: number,
  ) => void,
): void => {
  const starts = [...intervals].sort(
    (left, right) =>
      left.start - right.start ||
      // Of spans that start together, the longest contains the others, and a
      // thread span contains an async one of its length.
      right.end - left.end ||
      Number(left.isAsync) - Number(right.isAsync),
  )
  const ends = [...intervals].sort((left, right) => left.end - right.end)
  const open = new OpenIntervals()
  let previous = -Infinity
  const advance = (time: number): void => {
    if (time > previous) {
      const work = open.asyncWork()
      if (work) {
        move(work.from, work.to, time - previous)
      }
      previous = time
    }
  }

  let nextEnd = 0
  for (const interval of starts) {
    while (ends[nextEnd]!.end <= interval.start && open.has(ends[nextEnd]!)) {
      advance(ends[nextEnd]!.end)
      open.delete(ends[nextEnd++]!)
    }
    advance(interval.start)
    open.add(interval)
  }
  for (; nextEnd < ends.length; nextEnd++) {
    advance(ends[nextEnd]!.end)
    open.delete(ends[nextEnd]!)
  }
}

/** A thread's intervals that started and have not ended. */
class OpenIntervals {
  readonly #open = new Set<ThreadInterval>()
  #exclusiveCount = 0

  // In the order they started. An interval that ended stays until it is last.
  readonly #started: ThreadInterval[] = []
  readonly #startedThreadSpans: ThreadInterval[] = []

  public has(interval: ThreadInterval): boolean {
    return this.#open.has(interval)
  }

  public add(interval: ThreadInterval): void {
    this.#open.add(interval)
    this.#started.push(interval)
    if (!interval.isAsync) {
      this.#startedThreadSpans.push(interval)
    }
    if (isExclusive(interval)) {
      this.#exclusiveCount++
    }
  }

  public delete(interval: ThreadInterval): void {
    this.#open.delete(interval)
    if (isExclusive(interval)) {
      this.#exclusiveCount--
    }
  }

  public asyncWork():
    { from?: TraceEventCategory; to: TraceEventCategory } | undefined {
    const innermost = this.#innermostOf(this.#started)
    return this.#exclusiveCount === 0 && innermost?.isAsync
      ? {
          from: this.#innermostOf(this.#startedThreadSpans)?.category,
          to: innermost.category,
        }
      : undefined
  }

  #innermostOf(started: ThreadInterval[]): ThreadInterval | undefined {
    while (started.length > 0 && !this.#open.has(started.at(-1)!)) {
      started.pop()
    }
    return started.at(-1)
  }
}

const isExclusive = ({ category }: ThreadInterval): boolean =>
  EXCLUSIVE_TRACE_EVENT_CATEGORIES.has(category)
