import {
  isArray,
  isNumber,
  isString,
  isUnknown,
  object,
  optional,
} from '../../helpers/decode.ts'
import type { Decoded } from '../../helpers/decode.ts'
import { totalObservations } from '../../modalities/call-stack-profile/index.ts'
import type {
  CallStackProfile,
  Observation,
} from '../../modalities/call-stack-profile/index.ts'
import { countMetricOf } from '../../modalities/metric.ts'
import type { CountMetric, Metric } from '../../modalities/metric.ts'
import {
  ALLOCATED_HEAP_METRIC,
  COPIED_MEMORY_METRIC,
  LEAKED_MEMORY_METRIC,
  parseMetric,
  PEAK_MEMORY_METRIC,
} from '../../modalities/metrics.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { FormatParseError } from '../error.ts'
import type { RecordTally } from '../spec.ts'
import { parseValgrindFrame } from '../valgrind-frame.ts'

/**
 * @see https://sourceware.org/git/?p=valgrind.git;a=blob;f=dhat/dh_main.c;hb=refs/tags/VALGRIND_3_24_0
 */
const isDhatProfile = object({
  dhatFileVersion: isNumber,

  /** The mode the profiler ran in, e.g. `heap`, `copy`, or `rust-ad-hoc`. */
  mode: isString,

  /** What the program did to the blocks, e.g. `Allocated` or `Copied`. */
  verb: isString,

  /** Whether the program points record block lifetimes, and so live blocks. */
  bklt: isUnknown,

  /** The name of one unit and of several, `byte` and `bytes` where absent. */
  bu: optional(isString),
  bsu: optional(isString),

  /** The name of several blocks, `blocks` where absent. */
  bksu: optional(isString),

  /** The unit of {@link te}, e.g. `instrs` or `µs`. */
  tu: isString,

  /** The time the program ended at, counted from its start. */
  te: isNumber,

  /** The program points, which {@link isProgramPoint} decodes. */
  pps: isArray,

  /** The text of each frame. The first stands for the tree's root. */
  ftbl: isArray,
})

type DhatProfile = Decoded<typeof isDhatProfile>

/** A call stack, with the totals of the blocks it allocated. */
const isProgramPoint = object({
  /** The units and blocks allocated over the whole run. */
  tb: isNumber,
  tbk: isNumber,

  /**
   * The units and blocks live when the most units were live. Present, like
   * {@link eb}, in a profile that records block lifetimes.
   */
  gb: optional(isNumber),
  gbk: optional(isNumber),

  /** The units and blocks live when the program ended. */
  eb: optional(isNumber),
  ebk: optional(isNumber),

  /** Indices into the frame table, callee first. */
  fs: isArray,
})

type ProgramPoint = Decoded<typeof isProgramPoint>

/**
 * Parses a DHAT profile into a profile of everything the program allocated and,
 * where it records block lifetimes, a profile of the blocks live at the peak and
 * one of the blocks live at the end. The measures count different blocks, so
 * each is its own profile.
 *
 * @see https://valgrind.org/docs/manual/dh-manual.html
 */
export const parseDhat = (
  profile: unknown,
  recordTally: RecordTally,
): CallStackProfile[] => {
  if (!isDhatProfile(profile)) {
    throw new FormatParseError(
      `a header field, the program points, or the frame table is missing`,
    )
  }
  if (profile.dhatFileVersion !== SUPPORTED_VERSION) {
    throw new FormatParseError(
      `unsupported version ${profile.dhatFileVersion}, expected ${SUPPORTED_VERSION}`,
    )
  }

  const frames = profile.ftbl.map(text =>
    isString(text) ? parseValgrindFrame(text) : undefined,
  )
  const stacks = readStacks(profile, frames, recordTally)

  const measures: Measure[] = [
    { metric: unitMetricOf(profile), units: `tb`, blocks: `tbk` },
  ]
  if (profile.bklt === true) {
    measures.push(
      { metric: PEAK_MEMORY_METRIC, units: `gb`, blocks: `gbk` },
      { metric: LEAKED_MEMORY_METRIC, units: `eb`, blocks: `ebk` },
    )
  }
  const shared = {
    type: `call-stack-profile`,
    originHint: originHintOf(profile),
    frames: frames.map(frame => frame ?? {}),
    countMetric: blockMetricOf(profile),
    duration: durationOf(profile),
  } as const
  return measures.map(measure => ({
    ...shared,
    metrics: [measure.metric],
    observations: observationsOf(stacks, measure),
  }))
}

/** The only version that Valgrind and dhat-rs write and that DHAT's viewer opens. */
const SUPPORTED_VERSION = 2

type Stack = { id: number; frameIndices: number[]; programPoint: ProgramPoint }

const readStacks = (
  profile: DhatProfile,
  frames: readonly (StackFrame | undefined)[],
  recordTally: RecordTally,
): Stack[] => {
  const recordsLifetimes = profile.bklt === true
  const stacks: Stack[] = []
  for (const [id, programPoint] of profile.pps.entries()) {
    if (
      !isProgramPoint(programPoint) ||
      (recordsLifetimes && !hasLiveBlocks(programPoint))
    ) {
      recordTally.skipped(`program point`, `of another shape`)
      continue
    }
    const frameIndices = programPoint.fs.filter(
      (index): index is number =>
        isNumber(index) && frames[index] !== undefined,
    )
    if (frameIndices.length < programPoint.fs.length) {
      recordTally.skipped(`program point`, `referencing a missing frame`)
      continue
    }
    stacks.push({ id, frameIndices, programPoint })
  }
  return stacks
}

const hasLiveBlocks = ({ gb, gbk, eb, ebk }: ProgramPoint): boolean =>
  isNumber(gb) && isNumber(gbk) && isNumber(eb) && isNumber(ebk)

/** A metric, and the program point fields with its value and its count. */
type Measure = {
  metric: Metric
  units: `tb` | `gb` | `eb`
  blocks: `tbk` | `gbk` | `ebk`
}

function* observationsOf(
  stacks: readonly Stack[],
  measure: Measure,
): Iterable<Observation> {
  for (const { id, frameIndices, programPoint } of stacks) {
    const units = programPoint[measure.units] ?? 0
    const blocks = programPoint[measure.blocks] ?? 0
    // A call stack whose blocks were all freed when the measure was taken. A
    // live block can have a size of 0.
    if (units === 0 && blocks === 0) {
      continue
    }
    yield* totalObservations({
      id,
      values: [units],
      frameIndices,
      count: blocks,
    })
  }
}

/**
 * The origin that writes the profile's mode. Dhat-rs prefixes every mode with
 * `rust-`.
 */
const originHintOf = ({ mode }: DhatProfile): string | undefined =>
  mode.startsWith(`rust-`)
    ? `dhat-rs`
    : VALGRIND_MODES.has(mode)
      ? `valgrind`
      : undefined

const VALGRIND_MODES: ReadonlySet<string> = new Set([`heap`, `copy`, `ad-hoc`])

/**
 * What the profile's units measure: bytes, unless the profile names another
 * unit, as an ad hoc profile does because the program selects what it counts.
 * No direction of change improves a count of what only the program knows.
 */
const unitMetricOf = ({ bu, bsu, verb }: DhatProfile): Metric => {
  if (isString(bu) && bu !== `byte`) {
    return countMetricOf(bu, {
      improvement: `unknown`,
      plural: bsu ?? undefined,
    })
  }
  // Dhat-rs writes `Allocated` in its ad hoc mode too, so `bu` takes precedence
  // over the verb.
  return verb === `Copied` ? COPIED_MEMORY_METRIC : ALLOCATED_HEAP_METRIC
}

const blockMetricOf = ({ bksu, verb }: DhatProfile): CountMetric => {
  if (isString(bksu) && bksu !== `blocks`) {
    return countMetricOf(singularOf(bksu), {
      improvement: `unknown`,
      plural: bksu,
    })
  }
  return verb === `Copied` ? COPIES : BLOCKS
}

/**
 * The singular of a name the file states only in the plural. Misses a plural
 * that does not end in `s`, which it returns unchanged.
 */
const singularOf = (plural: string): string =>
  plural.replace(/ies$/u, `y`).replace(/(?<=ss|x|sh|tch)es$|(?<!s)s$/u, ``)

const BLOCKS = countMetricOf(`block`, { improvement: `decrease` })

const COPIES = countMetricOf(`copy`, { improvement: `decrease` })

/** How long the program ran, where the profiler measured it in time. */
const durationOf = ({ te, tu }: DhatProfile): number | undefined => {
  const metric = parseMetric({ name: tu, unit: tu })
  return metric.type === `time` ? te * metric.milliseconds : undefined
}
