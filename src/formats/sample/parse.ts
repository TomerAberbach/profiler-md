import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { qualifiedSamples } from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'

/**
 * Builds a profile from the lines of a report, whose call graph lists each
 * thread and, indented under it, the functions on its call stacks, each with
 * the samples that caught it and its callees.
 */
export class SampleReportBuilder {
  readonly #recordTally: RecordTally

  #section: Section = `header`

  /** The length of the prefix before a thread's count. */
  #threadIndent: number | undefined

  /** The thread and the functions the last line is nested in, and its own. */
  readonly #path: CallTreeNode[] = []

  /** Whether the last line is part of a thread's name, which can span lines. */
  #inThreadName = false

  /** Whether the last line had no sample count, as the end of a cut input. */
  #unreadable = false

  readonly #textToFrame = new Map<string, number>()
  readonly #frames: ReportFrame[] = []
  readonly #observations: Observation[] = []
  readonly #images = new BinaryImages()

  public constructor(recordTally: RecordTally) {
    this.#recordTally = recordTally
  }

  public addLine(line: string): void {
    if (this.#section === `call-graph`) {
      if (CALL_GRAPH_END.test(line)) {
        this.#closeNodes(0)
      } else {
        this.#addCallGraphLine(line)
        return
      }
    }

    if (line.startsWith(`Call graph:`)) {
      this.#section = `call-graph`
    } else if (BINARY_IMAGES_START.test(line)) {
      this.#section = `binary-images`
    } else if (this.#section === `call-graph`) {
      this.#section = `summary`
    } else if (this.#section === `binary-images`) {
      this.#images.addLine(line)
    }
  }

  #addCallGraphLine(line: string): void {
    if (this.#unreadable) {
      this.#recordTally.skipped(`line`, `without a sample count`)
      this.#unreadable = false
    }

    const node = CALL_TREE_LINE.exec(line)
    if (!node) {
      this.#unreadable = this.#inThreadName
        ? line.includes(IMAGE_START)
        : !TREE_GLYPHS.test(line)
      return
    }
    const { indent, count, text } = node.groups!

    this.#threadIndent ??= indent!.length
    // Each level indents by a glyph and a space.
    const depth = Math.max(0, (indent!.length - this.#threadIndent) >> 1)
    this.#closeNodes(depth)

    const isThread = depth === 0 && text!.startsWith(`Thread_`)
    this.#inThreadName = isThread
    if (!isThread && this.#path.length === 0) {
      if (this.#observations.length === 0) {
        throw new FormatParseError(
          `the call graph lists no thread before its first function, as in a report inverted by filtercalltree`,
        )
      }
      this.#recordTally.skipped(`line`, `outside a thread`)
      return
    }

    const sampleCount = Number(count)
    const parent = this.#path.at(-1)
    if (parent) {
      parent.selfCount -= sampleCount
    }
    this.#path.push({
      depth,
      frame: isThread ? undefined : this.#frameOf(text!),
      selfCount: sampleCount,
    })
  }

  /**
   * Removes the nodes at {@link depth} or deeper from the path, recording the
   * samples of each that none of its callees account for.
   */
  #closeNodes(depth: number): void {
    while (this.#path.length > 0 && this.#path.at(-1)!.depth >= depth) {
      const { selfCount } = this.#path.at(-1)!
      if (selfCount !== 0) {
        const frameIndices: number[] = []
        for (let index = this.#path.length - 1; index >= 0; index--) {
          const { frame } = this.#path[index]!
          if (frame !== undefined) {
            frameIndices.push(frame)
          }
        }
        this.#observations.push({ values: [], frameIndices, count: selfCount })
      }
      this.#path.pop()
    }
  }

  #frameOf(text: string): number {
    let index = this.#textToFrame.get(text)
    if (index === undefined) {
      index = this.#frames.length
      this.#textToFrame.set(text, index)
      this.#frames.push(parseFrame(text))
    }
    return index
  }

  public build(): CallStackProfile[] {
    if (this.#section === `header`) {
      throw new FormatParseError(`the input contains no call graph`)
    }
    if (this.#section === `call-graph`) {
      // The cut can drop callees of every function still on the path, so the
      // samples left to those functions are not known to be theirs.
      this.#recordTally.endsBefore(`the end of the call graph`)
    } else if (
      this.#section === `summary` &&
      this.#frames.some(({ image }) => image !== undefined)
    ) {
      this.#recordTally.endsBefore(`the binary images`)
    } else if (this.#images.endsInsideImage) {
      this.#recordTally.endsBefore(`the end of the binary images`)
    }

    return [
      {
        type: `call-stack-profile`,
        frames: this.#stackFrames(),
        metrics: [],
        countMetric: WALL_CLOCK_SAMPLES,
        observations: this.#observations,
      },
    ]
  }

  #stackFrames(): StackFrame[] {
    const binaryImages = this.#frames.map(({ image, address }) =>
      image === undefined ? undefined : this.#images.get(image, address),
    )
    const keys = this.#frames.map((frame, index) =>
      functionKey(frame, binaryImages[index]),
    )
    const keyToFile = sourceFiles(this.#frames, keys)
    return this.#frames.map((frame, index) =>
      toStackFrame(
        frame,
        frame.file ?? keyToFile.get(keys[index]!),
        binaryImages[index],
      ),
    )
  }
}

type Section = `header` | `call-graph` | `summary` | `binary-images`

type CallTreeNode = {
  /** The node's level, 0 for a thread. A skipped line leaves a gap. */
  depth: number

  /** The index of the function's frame, or `undefined` for a thread. */
  frame: number | undefined

  /** The node's samples less those of the callees read so far. */
  selfCount: number
}

/**
 * `sample` suspends the process on a wall-clock schedule and records every
 * thread, whether it was running or blocked.
 */
const WALL_CLOCK_SAMPLES = qualifiedSamples(`wall clock`)

const CALL_GRAPH_END =
  /^(?:Total number in stack|Sort by top of stack|Binary Images:|Binary images )/u

/**
 * `sample` writes `Binary images description not available` in place of the list
 * when it could not read the process's images.
 */
const BINARY_IMAGES_START =
  /^(?:Binary Images:|Binary images description not available)/u

/**
 * The man page calls the glyphs that connect a function's callees arbitrary
 * (`+`, `!`, `:`, and `|`).
 */
const CALL_TREE_LINE = /^(?<indent>[ +!:|]*)(?<count>\d{1,15}) (?<text>.*)$/u

const TREE_GLYPHS = /^[ +!:|]*$/u

/** A function on a call tree line. */
type ReportFrame = {
  name?: string | undefined

  /** The file name of the binary image that contains the function. */
  image?: string | undefined

  /** The first of the addresses the line aggregates. */
  address?: number | undefined

  /** The address of the function's first instruction. */
  start?: number | undefined

  file?: string | undefined

  /** The line the first address is at, or the line of its call in a caller. */
  line?: number | undefined
}

/**
 * Parses a call tree line's text after its count. Mac OS X 10.6 and earlier
 * write only a name, or an address where the function has none.
 */
const parseFrame = (text: string): ReportFrame => {
  // A C++ or Swift name can contain `(in `, but not after two spaces.
  const imageStart = text.lastIndexOf(IMAGE_START)
  if (imageStart === -1) {
    return { name: text }
  }
  const imageAndLocation = text.slice(imageStart + IMAGE_START.length)
  const imageEnd = imageAndLocation.search(IMAGE_END)
  const location = FRAME_LOCATION.exec(
    imageAndLocation.slice(imageEnd + 1),
  )?.groups
  if (imageEnd === -1 || !location) {
    return { name: text }
  }

  const { offset, imageOffset, file, line } = location
  const name = text.slice(0, imageStart)
  const image = imageAndLocation.slice(0, imageEnd)
  const frame: ReportFrame = {
    name: name === UNSYMBOLIZED_NAME ? (imageOffset ?? location.address) : name,
  }
  if (image !== UNKNOWN_IMAGE) {
    frame.image = image
  }
  if (location.address !== undefined) {
    frame.address = Number(location.address)
    if (offset !== undefined) {
      frame.start = frame.address - Number(offset)
    }
  }
  if (file !== undefined && !PLACEHOLDER_FILE.test(file)) {
    frame.file = file
    // The compiler records line 0 for code that comes from no one line.
    if (line !== `0`) {
      frame.line = Number(line)
    }
  }
  return frame
}

const IMAGE_START = `  (in `

/**
 * The parenthesis after an image's name, which can contain parentheses itself
 * (`Google Chrome Helper (Renderer)`).
 */
const IMAGE_END = /\)(?= \+ | {2}|$)/u

/**
 * What follows an image: the offset of each address from the function's start
 * or of an unsymbolized address from the image's, then the addresses, then the
 * source position where the image has debug info.
 *
 * Separate from {@link IMAGE_END}, because one pattern for both would rescan
 * the line from each parenthesis.
 */
const FRAME_LOCATION =
  /^(?: \+ (?<offset>\d+)(?:,[\d,.]*)?)?(?: {2}load address 0x[\da-f]+ \+ (?<imageOffset>0x[\da-f]+))?(?: {2}\[(?<address>0x[\da-f]+)(?:,[^\]]*)?\])?(?: {2}(?<file>.+):(?<line>\d+))?$/u

const UNSYMBOLIZED_NAME = `???`

/**
 * The name the linker gives each group of functions it merged because they
 * compile to the same code. An image can contain several such groups.
 */
const DEDUPLICATED_NAME = `<deduplicated_symbol>`

/**
 * What the Swift compiler records as the file of code it generated:
 * `/<compiler-generated>`, or `/<stdin>` for some destructors.
 *
 * The parser drops it instead of the origin, because {@link sourceFiles} reads
 * only the files a function has.
 */
const PLACEHOLDER_FILE = /^\/<[^/]+>$/u

/** The image of an address in memory that no file is mapped to. */
const UNKNOWN_IMAGE = `<unknown binary>`

/**
 * Returns the source file of each function whose frames name one file.
 *
 * A function's frames can name a file at some addresses and a placeholder at
 * others. The file then locates them all, so the function stays one function.
 */
const sourceFiles = (
  frames: readonly ReportFrame[],
  keys: readonly string[],
): ReadonlyMap<string, string | undefined> => {
  const keyToFile = new Map<string, string | undefined>()
  for (const [index, { file }] of frames.entries()) {
    if (file === undefined) {
      continue
    }
    const key = keys[index]!
    keyToFile.set(
      key,
      !keyToFile.has(key) || keyToFile.get(key) === file ? file : undefined,
    )
  }
  return keyToFile
}

/**
 * Identifies the frames that share a source file. The specializations of a
 * Swift generic share a name and a file, though they start at different
 * addresses, so the key contains the start only of a group of merged functions.
 */
const functionKey = (
  { name, image, start }: ReportFrame,
  binaryImage: BinaryImage | undefined,
): string => {
  const key = `${name}\0${binaryImage?.path ?? image}`
  return name === DEDUPLICATED_NAME ? `${key}\0${start}` : key
}

/**
 * Locates a function by its source file, or by the binary image that contains
 * it where the image has no debug info. The report lists no path for Rosetta's
 * own code (`Rosetta Runtime Routines`), so its name is a logical reference.
 */
const toStackFrame = (
  { name, image, start, line }: ReportFrame,
  file: string | undefined,
  binaryImage: BinaryImage | undefined,
): StackFrame => {
  const frame: StackFrame = {}
  if (name !== undefined) {
    frame.name = name
  }
  if (image !== undefined) {
    frame.module = binaryImage?.path ?? image
    frame.definition = binaryImage
      ? { type: `file`, urlOrPath: binaryImage.path }
      : { type: `logical`, name: image }
  }
  if (file !== undefined) {
    frame.definition = { type: `file`, urlOrPath: file }
  }
  if (line !== undefined) {
    frame.executing = { line }
  }
  if (name === DEDUPLICATED_NAME && binaryImage && start !== undefined) {
    const offset = start - binaryImage.start
    frame.distinguisher = ` at 0x${offset.toString(16)}`
  }
  return frame
}

type BinaryImage = { path: string; start: number; end: number }

/** The images loaded in the process, which the report lists after the calls. */
class BinaryImages {
  readonly #nameToImages = new Map<string, BinaryImage[]>()
  #endsInsideImage = false

  /** Whether the last line is the start of an image's line. */
  public get endsInsideImage(): boolean {
    return this.#endsInsideImage
  }

  public addLine(line: string): void {
    const groups = BINARY_IMAGE_LINE.exec(line)?.groups
    if (line.trim() !== ``) {
      this.#endsInsideImage = !groups && BINARY_IMAGE_LINE_START.test(line)
    }
    if (!groups) {
      return
    }
    const path = groups.path!
    const name = path.slice(path.lastIndexOf(`/`) + 1)
    const image = {
      path,
      start: Number(groups.start),
      end: Number(groups.end),
    }
    const images = this.#nameToImages.get(name)
    if (images) {
      images.push(image)
    } else {
      this.#nameToImages.set(name, [image])
    }
  }

  /**
   * Returns the image named {@link name}, the one that contains
   * {@link address} where several share the name (e.g. `Python` the executable
   * and `Python` the framework).
   */
  public get(
    name: string,
    address: number | undefined,
  ): BinaryImage | undefined {
    const images = this.#nameToImages.get(name)
    const image =
      address === undefined
        ? undefined
        : images?.find(({ start, end }) => address >= start && address <= end)
    return image ?? images?.[0]
  }
}

/** The address range, the identifier and version, the UUID, and the path. */
const BINARY_IMAGE_LINE =
  /^\s*(?<start>0x[\da-f]+) -\s+(?<end>0x[\da-f]+) .*? (?<path>\/.*)$/su

const BINARY_IMAGE_LINE_START = /^\s*0/u
