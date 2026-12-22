import type {
  TraceEvent,
  TraceInstant,
  TraceSpan,
} from '../../../modalities/trace/type.ts'
import {
  isV8BackgroundTimer,
  v8TimerCategory,
} from '../../../origins/v8-trace-events.ts'
import type { RecordTally } from '../../spec.ts'
import { attributesOf } from '../common.ts'
import type { LogFunctions } from './functions.ts'
import type { FunctionSource } from './scripts.ts'

/** Collects the events of a log's records. Times are in microseconds. */
export class LogEvents {
  readonly #recordTally: RecordTally

  readonly #timers: SpanNode[] = []
  readonly #parses: ParseNode[] = []
  readonly #inlinedDeoptimizations: InlinedDeoptimization[] = []
  readonly #others: FunctionEvent[] = []

  /**
   * The timers the main thread is in, each nested in the one before, because
   * each is a C++ scope. V8 writes the timers of all threads to one log without
   * stating the thread.
   *
   * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/logging/log.h#L384-L393
   */
  readonly #openTimers: SpanNode[] = []
  readonly #nameToOpenTimerCount = new Map<string, number>()

  readonly #nameToOpenBackgroundTimers = new Map<string, SpanNode[]>()

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public get isEmpty(): boolean {
    return (
      this.#timers.length === 0 &&
      this.#parses.length === 0 &&
      this.#inlinedDeoptimizations.length === 0 &&
      this.#others.length === 0
    )
  }

  public addInstant(instant: TraceInstant): void {
    this.#others.push({ event: instant })
  }

  /**
   * Adds a deoptimization in a function inlined into the one whose code was
   * deoptimized, which is {@link instant}'s frame.
   */
  public addInlinedDeoptimization(
    instant: TraceInstant,
    position: InlinedPosition,
  ): void {
    this.#inlinedDeoptimizations.push({ event: instant, position })
  }

  public startTimer(name: string, time: number): void {
    const node: SpanNode = {
      event: {
        type: `span`,
        name,
        category: v8TimerCategory(name),
        start: time,
      },
    }
    if (isV8BackgroundTimer(name)) {
      const open = this.#nameToOpenBackgroundTimers.get(name)
      if (open) {
        open.push(node)
      } else {
        this.#nameToOpenBackgroundTimers.set(name, [node])
      }
      this.#timers.push(node)
      return
    }

    const parent = this.#openTimers.at(-1)
    if (parent) {
      ;(parent.children ??= []).push(node)
    } else {
      this.#timers.push(node)
    }
    this.#openTimers.push(node)
    this.#countOpenTimer(name, 1)
  }

  public endTimer(name: string, time: number): void {
    const node = isV8BackgroundTimer(name)
      ? this.#nameToOpenBackgroundTimers.get(name)?.pop()
      : this.#closeTimer(name)
    if (!node) {
      this.#recordTally.skipped(`timer end`, `without a start`)
      return
    }
    node.event.duration = time - node.event.start!
  }

  /**
   * Closes the innermost open timer named {@link name}, and the timers opened
   * inside it, whose ends the log leaves out.
   */
  #closeTimer(name: string): SpanNode | undefined {
    if (!this.#nameToOpenTimerCount.get(name)) {
      return undefined
    }
    let node: SpanNode
    do {
      node = this.#openTimers.pop()!
      this.#countOpenTimer(node.event.name, -1)
    } while (node.event.name !== name)
    return node
  }

  #countOpenTimer(name: string, change: 1 | -1): void {
    this.#nameToOpenTimerCount.set(
      name,
      (this.#nameToOpenTimerCount.get(name) ?? 0) + change,
    )
  }

  /**
   * Adds the event of a `function` record, which V8 writes when the activity
   * {@link name} names ends.
   */
  public addFunctionActivity(
    name: string,
    source: FunctionSource,
    duration: number,
    end: number,
  ): void {
    if (name.startsWith(FIRST_EXECUTION)) {
      this.#others.push({
        event: { type: `instant`, name, category: `script`, time: end },
        source,
      })
    } else if (name.includes(PARSE_ACTIVITY)) {
      this.#addParse({
        event: {
          type: `span`,
          name,
          category: `parsing`,
          start: end - duration,
          duration,
        },
        source,
      })
    } else {
      // A compilation's duration sums steps that other activities can separate,
      // and that another thread can run, so its start is unknown.
      this.#others.push({
        event: { type: `span`, name, category: `compilation`, duration },
        source,
      })
    }
  }

  /**
   * Nests in {@link node} the functions parsed while it was. The parser calls
   * itself for a function inside the one it is parsing, and records the inner
   * one first.
   */
  #addParse(node: ParseNode): void {
    const start = node.event.start! - CLOCK_RESOLUTION
    let childCount = 0
    for (;;) {
      const previous = this.#parses.at(-1 - childCount)
      if (
        !previous ||
        previous.event.start! < start ||
        !isWithin(previous.source, node.source)
      ) {
        break
      }
      childCount++
    }
    if (childCount > 0) {
      node.children = this.#parses.splice(-childCount)
    }
    this.#parses.push(node)
  }

  /** Consumes the collected events, so call it once. */
  public *events(functions: LogFunctions): Iterable<TraceEvent> {
    let count = 0
    const stack: { node: SpanNode; parent?: number }[] = []
    for (const roots of [this.#timers, this.#parses]) {
      for (const root of roots) {
        stack.push({ node: root })
        for (let top = stack.pop(); top; top = stack.pop()) {
          const { node, parent } = top
          const position = count++
          node.event.parent = parent
          yield withFrame(node, functions)
          const children = node.children ?? []
          for (let index = children.length - 1; index >= 0; index--) {
            stack.push({ node: children[index]!, parent: position })
          }
        }
      }
    }
    for (const { event, position } of this.#inlinedDeoptimizations) {
      const source = functions.enclosing(position.script, position.offset)
      if (!source) {
        event.attributes = [
          ...(event.attributes ?? []),
          ...attributesOf({ 'inlined position': position.text }),
        ]
      }
      yield withFrame({ event, source }, functions)
    }
    for (const other of this.#others) {
      yield withFrame(other, functions)
    }
  }
}

type InlinedDeoptimization = { event: TraceInstant; position: InlinedPosition }

/** A position in the source of a function that V8 inlined into another. */
export type InlinedPosition = {
  script: string
  offset: number

  /** The position as V8 writes it, `<script>:<line>:<column>`. */
  text: string
}

type FunctionEvent = { event: TraceEvent; source?: FunctionSource }

type SpanNode = {
  event: TraceSpan
  source?: FunctionSource
  children?: SpanNode[]
}

type ParseNode = SpanNode & { source: FunctionSource }

/**
 * V8 writes a whole number of microseconds, and reads the clock once for the
 * duration and again for the time.
 */
const CLOCK_RESOLUTION = 1

const isWithin = (inner: FunctionSource, outer: FunctionSource): boolean =>
  inner.scriptId === outer.scriptId &&
  inner.start >= outer.start &&
  inner.end <= outer.end

const withFrame = (
  { event, source }: FunctionEvent,
  functions: LogFunctions,
): TraceEvent => {
  if (source) {
    event.frame = functions.at(source.scriptId, source.start, source.name)
  }
  return event
}

const FIRST_EXECUTION = `first-execution`

/** Part of `parse-function`, `full-parse`, and `preparse-resolution`. */
const PARSE_ACTIVITY = `parse`
