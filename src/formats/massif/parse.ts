import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import {
  BYTES_METRIC,
  MAPPED_PAGES_METRIC,
  RETAINED_HEAP_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import type { Trace, TraceReading } from '../../modalities/trace/index.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import { parseValgrindFrame } from '../valgrind-frame.ts'

/**
 * Builds a Massif file's parsed inputs from its lines: a profile of the memory
 * each call stack held in one snapshot, and a trace of how much memory every
 * snapshot held.
 *
 * Only a detailed snapshot records call stacks. The one Massif marks as the peak
 * converts. Massif marks one only when the program frees memory after it, so a
 * program that only allocates has none, and its largest detailed snapshot
 * converts instead. The profile's metric is the same for both, so a diff pairs
 * an input that has a marked peak with one that lacks it.
 *
 * @see https://valgrind.org/docs/manual/ms-manual.html
 */
export class MassifBuilder {
  readonly #recordTally: RecordTally

  #timeUnit: string | undefined
  #recordsPages = false

  readonly #snapshots: Snapshot[] = []
  readonly #frames = new FrameTable()

  /** The sizes read of the snapshot whose `heap_tree` line is still to come. */
  #pending: Map<string, number> | undefined
  /** The detailed snapshot whose tree the lines belong to. */
  #detailed: DetailedSnapshot | undefined
  #converted: DetailedSnapshot | undefined

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public addLine(line: string): void {
    if (line.length === 0 || line.startsWith(`#`)) {
      return
    }

    const node = NODE.exec(line)
    if (node) {
      const { indent, children, bytes, text } = node.groups!
      this.#detailed?.tree.addNode({
        depth: indent!.length,
        children: Number(children),
        bytes: Number(bytes),
        text: text!,
      })
      return
    }

    const field = FIELD.exec(line)
    if (field) {
      this.#addField(field.groups!.key!, field.groups!.value!)
      return
    }

    // An argument of the profiled command can contain a line ending, so the
    // header can have lines of any text.
    if (this.#snapshots.length > 0 || this.#pending) {
      this.#recordTally.skipped(`line`, `of another shape`)
      return
    }
    this.#addHeader(line)
  }

  #addHeader(line: string): void {
    if (line.startsWith(`desc: ${XTREE_DESCRIPTION}`)) {
      throw new FormatParseError(
        `unsupported execution tree of Valgrind's --xtree-memory, expected the snapshots of --tool=massif\n  hint: pass an --xtree-memory-file without .ms in its name`,
      )
    }
    if (line.startsWith(`desc:`)) {
      this.#recordsPages = PAGES_AS_HEAP.test(line)
    } else if (line.startsWith(`time_unit:`)) {
      this.#timeUnit = line.slice(`time_unit:`.length).trim()
    }
  }

  #addField(key: string, value: string): void {
    if (key === `snapshot`) {
      this.#endSnapshot()
      this.#pending = new Map()
    } else if (key === `heap_tree`) {
      this.#addSnapshot(value)
    } else if (DIGITS.test(value)) {
      this.#pending?.set(key, Number(value))
    }
  }

  #endSnapshot(): void {
    if (this.#detailed) {
      const detailed = this.#detailed
      this.#detailed = undefined
      detailed.tree.end()
      if (
        detailed.tree.hasRoot &&
        (!this.#converted || isSupersededBy(this.#converted, detailed))
      ) {
        this.#converted = detailed
      }
    }
    if (this.#pending) {
      this.#recordTally.skipped(`snapshot`, `missing a field`)
      this.#pending = undefined
    }
  }

  #addSnapshot(treeType: string): void {
    if (!TREE_TYPES.has(treeType)) {
      return
    }

    const time = this.#pending?.get(`time`)
    const heap = this.#pending?.get(`mem_heap_B`)
    const extraHeap = this.#pending?.get(`mem_heap_extra_B`)
    const stacks = this.#pending?.get(`mem_stacks_B`)
    if (
      time === undefined ||
      heap === undefined ||
      extraHeap === undefined ||
      stacks === undefined
    ) {
      return
    }
    this.#pending = undefined
    this.#snapshots.push({ time, heap, extraHeap, stacks })

    if (treeType === `empty`) {
      return
    }
    this.#detailed = {
      isPeak: treeType === `peak`,
      total: heap + extraHeap + stacks,
      tree: new HeapTree(this.#frames, this.#recordTally),
    }
  }

  public build(): (CallStackProfile | Trace)[] {
    if (this.#pending || this.#detailed?.tree.isOpen()) {
      this.#recordTally.endsBefore(`the end of its last snapshot`)
      this.#pending = undefined
    }
    this.#endSnapshot()
    if (this.#snapshots.length === 0) {
      throw new FormatParseError(`no snapshots`)
    }

    const trace: Trace = {
      type: `trace`,
      millisecondsPerTimeUnit: this.#millisecondsPerTimeUnit ?? 1,
      threads: [],
      events: this.#readings(),
    }
    if (!this.#converted) {
      return [trace]
    }
    return [
      {
        type: `call-stack-profile`,
        frames: this.#frames.frames,
        metrics: [
          this.#recordsPages ? MAPPED_PAGES_METRIC : RETAINED_HEAP_METRIC,
        ],
        // Massif sums the blocks of a call stack without counting them.
        countMetric: null,
        observations: this.#converted.tree.observations,
      },
      trace,
    ]
  }

  get #millisecondsPerTimeUnit(): number | undefined {
    return TIME_UNIT_MILLISECONDS.get(this.#timeUnit ?? ``)
  }

  *#readings(): Iterable<TraceReading> {
    const isTimed = this.#millisecondsPerTimeUnit !== undefined
    for (const { gauge, sizeOf } of this.#gauges()) {
      for (const snapshot of this.#snapshots) {
        yield {
          type: `reading`,
          gauge,
          metric: BYTES_METRIC,
          ...(isTimed && { time: snapshot.time }),
          value: sizeOf(snapshot),
        }
      }
    }
  }

  /**
   * The sizes Massif measured. It writes 0 in every snapshot for a size its
   * options leave unmeasured, such as the stacks without `--stacks=yes`.
   */
  #gauges(): Gauge[] {
    const heap: Gauge = {
      gauge: this.#recordsPages ? `mapped pages` : `heap`,
      sizeOf: snapshot => snapshot.heap,
    }
    const measured = [
      heap,
      {
        gauge: `extra heap`,
        sizeOf: (snapshot: Snapshot) => snapshot.extraHeap,
      },
      { gauge: `stacks`, sizeOf: (snapshot: Snapshot) => snapshot.stacks },
    ].filter(({ sizeOf }) =>
      this.#snapshots.some(snapshot => sizeOf(snapshot) > 0),
    )
    return measured.length > 0 ? measured : [heap]
  }
}

/** Whether {@link next} converts instead of {@link converted}. */
const isSupersededBy = (
  converted: DetailedSnapshot,
  next: DetailedSnapshot,
): boolean => {
  if (converted.tree.isMissingNodes !== next.tree.isMissingNodes) {
    return converted.tree.isMissingNodes
  }
  return converted.isPeak === next.isPeak
    ? next.total >= converted.total
    : next.isPeak
}

/** The bytes a snapshot records, and when Massif took it. */
type Snapshot = {
  time: number

  /** The bytes the program asked for, or of the pages it mapped. */
  heap: number

  /** The bytes the allocator adds to each block for its own use. */
  extraHeap: number

  stacks: number
}

type DetailedSnapshot = { isPeak: boolean; total: number; tree: HeapTree }

type Gauge = { gauge: string; sizeOf: (snapshot: Snapshot) => number }

/**
 * A line of a heap tree, e.g. `  n1: 4096 0x109AB3: main (main.c:34)`: the
 * node's depth, how many children follow it, its bytes, and its frame.
 */
const NODE = /^(?<indent> *)n(?<children>\d+): (?<bytes>\d+) (?<text>.*)$/u

const FIELD = /^(?<key>\w+)=(?<value>.*)$/u

const DIGITS = /^\d+$/u

/** What a snapshot records of its heap tree. */
const TREE_TYPES: ReadonlySet<string> = new Set([`empty`, `detailed`, `peak`])

/**
 * What Valgrind describes a file of `--xtree-memory` as. Each snapshot of one
 * is a different measure of the same moment, and its tree counts bytes in one
 * snapshot and blocks in the next.
 */
const XTREE_DESCRIPTION = `xtree.`

const PAGES_AS_HEAP = /\s--pages-as-heap=yes(?:\s|$)/u

/**
 * The time units that measure time. Massif counts instructions (`i`) by
 * default, or the bytes allocated and freed (`B`).
 */
const TIME_UNIT_MILLISECONDS: ReadonlyMap<string, number> = new Map([[`ms`, 1]])

/** The distinct frames of every tree, parsed once per text. */
class FrameTable {
  public readonly frames: StackFrame[] = []
  readonly #textToIndex = new Map<string, number>()

  public indexOf(text: string): number {
    let index = this.#textToIndex.get(text)
    if (index === undefined) {
      index = this.frames.length
      this.#textToIndex.set(text, index)
      this.frames.push(parseValgrindFrame(text))
    }
    return index
  }
}

type HeapTreeLine = {
  depth: number
  children: number
  bytes: number
  text: string
}

/**
 * The call stacks of a snapshot's heap tree, whose root stands for every
 * allocation, and below it each node is the caller of the one above.
 *
 * A node's bytes include its children's, so the bytes its children leave over
 * are of call stacks that end at the node.
 */
class HeapTree {
  public readonly observations: Observation[] = []

  public hasRoot = false

  /** Whether an ended node has fewer children than its line states. */
  public isMissingNodes = false

  readonly #frames: FrameTable
  readonly #recordTally: RecordTally

  /** The nodes from the root to the last line's. */
  readonly #path: {
    /** Absent for the root. */
    frame?: number
    remainingBytes: number
    remainingChildren: number
  }[] = []

  public constructor(frames: FrameTable, recordTally: RecordTally) {
    this.#frames = frames
    this.#recordTally = recordTally
  }

  public addNode({ depth, children, bytes, text }: HeapTreeLine): void {
    if (depth > this.#path.length || (depth === 0 && this.#path.length > 0)) {
      this.#recordTally.skipped(`heap tree node`, `without a parent`)
      return
    }
    while (this.#path.length > depth) {
      this.#endNode()
    }

    const parent = this.#path.at(-1)
    // The line of the node's own parent was unreadable, so the open node is
    // that parent's sibling, whose bytes exclude this node's.
    if (parent?.remainingChildren === 0) {
      this.#recordTally.skipped(`heap tree node`, `without a parent`)
      return
    }
    if (parent) {
      parent.remainingBytes -= bytes
      parent.remainingChildren--
      if (BELOW_THRESHOLD.test(text)) {
        this.#observe(bytes, { truncated: true })
        return
      }
    }
    this.hasRoot = true
    this.#path.push({
      ...(parent && { frame: this.#frames.indexOf(text) }),
      remainingBytes: bytes,
      remainingChildren: children,
    })
  }

  /** Whether the lines read so far state a node still to come. */
  public isOpen(): boolean {
    return (
      this.#path.length === 0 ||
      this.#path.some(({ remainingChildren }) => remainingChildren > 0)
    )
  }

  public end(): void {
    while (this.#path.length > 0) {
      this.#endNode()
    }
  }

  #endNode(): void {
    // A node still missing children is one whose file was cut short or whose
    // child was unreadable, so its other callers are unknown.
    const { remainingBytes, remainingChildren } = this.#path.at(-1)!
    const isMissingChildren = remainingChildren > 0
    this.isMissingNodes ||= isMissingChildren
    this.#observe(remainingBytes, { truncated: isMissingChildren })
    this.#path.pop()
  }

  #observe(bytes: number, { truncated }: { truncated: boolean }): void {
    if (bytes <= 0) {
      return
    }
    this.observations.push({
      values: [bytes],
      frameIndices: this.#path.flatMap(({ frame }) => frame ?? []),
      truncated,
    })
  }
}

/**
 * The line that stands for a node's children whose bytes are each below
 * `--threshold`, e.g. `in 17 places, all below massif's threshold (1.00%)`.
 * Their callers are missing from the file. Matches its start alone, because a
 * file can be cut inside it. A frame's text starts with an address instead.
 */
const BELOW_THRESHOLD = /^in \d/u
