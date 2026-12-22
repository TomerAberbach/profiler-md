import type { StackFrame } from '../../../modalities/stack-frame.ts'
import { gcEvents } from '../../../modalities/trace/gc.ts'
import type {
  Trace,
  TraceEvent,
  TraceReading,
  TraceSpan,
} from '../../../modalities/trace/type.ts'
import { FormatParseError } from '../../error.ts'
import type { RecordTally } from '../../spec.ts'
import { attributesOf, isSummable } from '../common.ts'
import { parseGcLine } from './gc-line.ts'
import type { GcLine } from './gc-line.ts'
import { parseTieringLine } from './tiering-line.ts'
import type { TieringLine } from './tiering-line.ts'

/**
 * Builds a trace from the lines V8 prints for its `--trace-gc`,
 * `--trace-gc-nvp`, `--trace-opt`, `--trace-deopt`, and `--trace-osr` flags.
 *
 * It skips every other line without tallying it, because the program prints to
 * the same stream.
 */
export class V8TraceOutputBuilder {
  readonly #events: (TraceEvent | TraceReading)[] = []
  readonly #isolateToThread = new Map<string, number>()

  readonly #frames: StackFrame[] = []
  readonly #keyToFrame = new Map<string, number>()

  readonly #recordTally: RecordTally

  #hasTracedLine = false
  #end: number | undefined

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public addLine(line: string): void {
    const collection = parseGcLine(line)
    if (collection) {
      this.#hasTracedLine = true
      this.#addCollection(collection)
      return
    }
    const step = parseTieringLine(line)
    if (step) {
      this.#hasTracedLine = true
      this.#addTieringStep(step)
    }
  }

  public build(): Trace[] {
    if (!this.#hasTracedLine) {
      throw new FormatParseError(
        `no line has the layout of one V8 prints for --trace-gc, --trace-gc-nvp, --trace-opt, --trace-deopt, or --trace-osr`,
      )
    }
    return [
      {
        type: `trace`,
        millisecondsPerTimeUnit: 1,
        recordingStart: this.#end === undefined ? undefined : 0,
        recordingEnd: this.#end,
        threads: Array.from(this.#isolateToThread.keys(), (_, index) => ({
          name: `Isolate ${index + 1}`,
        })),
        frames: this.#frames,
        events: this.#events,
      },
    ]
  }

  #addCollection(collection: GcLine): void {
    if (!hasSummableAmounts(collection)) {
      this.#recordTally.skipped(`garbage collection`, TOO_LARGE)
      return
    }
    const { name, end, pause, modes, collectorReason } = collection
    this.#end = Math.max(this.#end ?? 0, end)
    const thread = this.#threadOf(collection.isolate)

    const pausePosition = this.#events.length
    const { event, readings } = gcEvents({
      span: {
        type: `span`,
        name,
        thread,
        // V8 rounds the end to a millisecond.
        start: Math.max(end - pause, 0),
        duration: pause,
        attributes: attributesOf({
          mode: modes.join(`, `),
          'collector reason': collectorReason,
        }),
      },
      cause: collection.reason,
      heapUsedBefore: collection.heapUsedBefore,
      heapUsedAfter: collection.heapUsedAfter,
      heapCapacityAfter: collection.heapCapacityAfter,
    })
    this.#events.push(event)
    this.#addCollectionPhases(collection, thread, pausePosition)
    this.#events.push(...readings)
  }

  #addCollectionPhases(
    { phases, incrementalMarking }: GcLine,
    thread: number,
    pausePosition: number,
  ): void {
    const { children } = phaseTree(phases)
    const incremental = children.get(INCREMENTAL)
    const background = children.get(BACKGROUND)
    children.delete(INCREMENTAL)
    children.delete(BACKGROUND)
    this.#addPhases(children, {
      category: `garbage-collection-pause`,
      thread,
      parent: pausePosition,
    })
    const incrementalPosition = this.#events.length
    if (incrementalMarking !== undefined) {
      this.#events.push({
        type: `span`,
        name: INCREMENTAL_MARKING,
        category: `garbage-collection-pause`,
        thread,
        duration: incrementalMarking,
      })
    }
    this.#addPhases(incremental?.children, {
      category: `garbage-collection-pause`,
      thread,
      ...(incrementalMarking !== undefined && { parent: incrementalPosition }),
    })
    // V8 sums these over its helper threads.
    this.#addPhases(background?.children, { category: `garbage-collection` })
  }

  /** Adds each phase before the phases nested in it. */
  #addPhases(
    nodes: ReadonlyMap<string, PhaseNode> | undefined,
    fields: Pick<TraceSpan, `category` | `parent` | `thread`>,
  ): void {
    const stack = [...(nodes?.values() ?? [])]
      .reverse()
      .map(node => ({ node, parent: fields.parent }))
    for (let top = stack.pop(); top; top = stack.pop()) {
      const { node } = top
      let { parent } = top
      if (node.phase) {
        const { name, duration } = node.phase
        const position = this.#events.length
        this.#events.push({ ...fields, type: `span`, name, duration, parent })
        parent = position
      }
      for (const child of [...node.children.values()].reverse()) {
        stack.push({ node: child, parent })
      }
    }
  }

  #threadOf(isolate: string): number {
    let thread = this.#isolateToThread.get(isolate)
    if (thread === undefined) {
      thread = this.#isolateToThread.size
      this.#isolateToThread.set(isolate, thread)
    }
    return thread
  }

  #addTieringStep({ event, function: func }: TieringLine): void {
    if (event.type === `span` && !isSummable(event.duration ?? 0)) {
      this.#recordTally.skipped(`compilation`, TOO_LARGE)
      return
    }
    this.#events.push(
      func === undefined ? event : { ...event, frame: this.#frameOf(func) },
    )
  }

  #frameOf(frame: StackFrame): number {
    const script =
      frame.definition?.type === `file` ? frame.definition.urlOrPath : ``
    const key = `${frame.name ?? ``}\n${script}`
    let index = this.#keyToFrame.get(key)
    if (index === undefined) {
      index = this.#frames.push(frame) - 1
      this.#keyToFrame.set(key, index)
    }
    return index
  }
}

const INCREMENTAL = `incremental`
const BACKGROUND = `background`

/** The steps of marking that V8 ran between stretches of the program. */
const INCREMENTAL_MARKING = `Incremental marking`

/** Why a record is skipped whose amounts {@link isSummable} rejects. */
const TOO_LARGE = `with an amount too large to add to others`

const hasSummableAmounts = ({
  end,
  pause,
  incrementalMarking = 0,
  heapUsedBefore = 0,
  heapUsedAfter = 0,
  heapCapacityAfter = 0,
  phases,
}: GcLine): boolean =>
  [
    end,
    pause,
    incrementalMarking,
    heapUsedBefore,
    heapUsedAfter,
    heapCapacityAfter,
    ...phases.values(),
  ].every(isSummable)

/** A part of phases' names, with the phase that ends in it, if any. */
type PhaseNode = {
  phase?: { name: string; duration: number }
  children: Map<string, PhaseNode>
}

/**
 * Nests each phase in the one named by the longest part of its name that names
 * a phase, so `mark.roots.stack` is in `mark` where no `mark.roots` is.
 */
const phaseTree = (phases: ReadonlyMap<string, number>): PhaseNode => {
  const root: PhaseNode = { children: new Map() }
  for (const [name, duration] of phases) {
    let node = root
    for (const part of name.split(`.`)) {
      let child = node.children.get(part)
      if (!child) {
        child = { children: new Map() }
        node.children.set(part, child)
      }
      node = child
    }
    node.phase = { name, duration }
  }
  return root
}
