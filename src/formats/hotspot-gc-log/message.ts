import type { TraceAttribute } from '../../modalities/trace/type.ts'

/**
 * What a message records, for the messages the trace shows. Every duration is an
 * integer of nanoseconds, so a span's parts subtract from it exactly.
 */
export type GcMessage =
  | (SpanMessage & { type: `span-start` | `span-end` })
  | {
      /** A phase of a pause that states how long it took, but not when. */
      type: `summary-phase`
      id: number
      name: string
      duration: number
    }
  | {
      type: `cpu-time`
      id: number

      /** Nanoseconds. */
      user: number
      system: number
    }
  | { type: `metaspace`; used: number }
  | { type: `instant`; id: number; name: string }
  | { type: `stall`; name: string; thread: string; duration: number }
  | { type: `safepoint-operation`; operation: string }
  | (SafepointMessage & { type: `safepoint` })

/** A line that starts or ends a collection, a pause, or a phase. */
export type SpanMessage = {
  /** The collection's GC ID, absent for work outside of one. */
  id: number | undefined
  name: string
  cause: string | undefined
  attributes: readonly TraceAttribute[]

  /** Absent for a start and for an end that states none. */
  duration: number | undefined
  heapUsedBefore?: number
  heapUsedAfter?: number
  heapCapacityAfter?: number
}

export type SafepointMessage = {
  /** Absent before JDK 13, which states it when the safepoint starts. */
  operation: string | undefined
  total: number

  /** The safepoint's steps in order. */
  parts: { name: string; duration: number }[]
}

/**
 * Parses a message, or returns `undefined` for one the trace shows nothing of.
 *
 * The patterns bound each number's digits by what a 64-bit integer can have, so
 * no text reads as an infinite time or size.
 */
export const parseMessage = (
  message: string,
  tags: readonly string[],
): GcMessage | undefined => {
  const id = GC_ID.exec(message)
  return id
    ? parseCollectionMessage(
        message.slice(id[0].length),
        Number(id.groups!.id),
        tags,
      )
    : (parseStall(message) ??
        parseSafepoint(message) ??
        parseSpan(message, undefined, tags))
}

const GC_ID = /^GC\((?<id>\d+)\) /u

const parseCollectionMessage = (
  message: string,
  id: number,
  tags: readonly string[],
): GcMessage | undefined => {
  const summary = SUMMARY_PHASE.exec(message)
  if (summary) {
    const { name, duration } = summary.groups!
    // The pause's time its other phases leave, which is its self time.
    return name === `Other`
      ? undefined
      : {
          type: `summary-phase`,
          id,
          name: name!,
          duration: nanoseconds(duration!, `ms`),
        }
  }

  const cpu = CPU_TIME.exec(message)
  if (cpu) {
    const { user, system } = cpu.groups!
    return {
      type: `cpu-time`,
      id,
      user: nanoseconds(user!, `s`),
      system: nanoseconds(system!, `s`),
    }
  }

  const metaspace = METASPACE.exec(message)
  if (metaspace) {
    const { after, used } = metaspace.groups!
    return { type: `metaspace`, used: parseSize((after ?? used)!) }
  }

  return INSTANTS.has(message)
    ? { type: `instant`, id, name: message }
    : parseSpan(message, id, tags)
}

/**
 * A phase G1 sums up after a young pause, indented by one level. A debug line's
 * share of one is indented further.
 */
const SUMMARY_PHASE =
  /^ {2}(?<name>[^ :][^:]*): (?<duration>\d{1,18}[.,]\d{1,18})ms$/u

const CPU_TIME =
  /^User=(?<user>\d{1,18}[.,]\d\d)s Sys=(?<system>\d{1,18}[.,]\d\d)s Real=\d+[.,]\d\ds$/u

/** The total of the metaspace, before ZGC's form. */
const METASPACE =
  /^(?:[OYy]: )?Metaspace: (?:\d+[BKMGT](?:\(\d+[BKMGT]\))?->(?<after>\d{1,18}[BKMGT])|(?<used>\d{1,18}[BKMGT]) used,)/u

/** G1 writes this in place of the end of `Concurrent Mark`. */
export const MARK_ABORT = `Concurrent Mark Abort`

const INSTANTS: ReadonlySet<string> = new Set([
  `To-space exhausted`,
  MARK_ABORT,
])

const parseSpan = (
  message: string,
  id: number | undefined,
  tags: readonly string[],
): GcMessage | undefined => {
  const { name, cause, attributes, duration, heap, isAborted } =
    splitTitle(message)

  const isTitle =
    TITLE.test(name) && !NOT_TITLE.test(name) && !WORKER.test(name)
  const isTagged = tags.includes(`start`)
  // Without the collector's ID, only the title tells its work from another
  // subsystem's.
  if (id === undefined ? !isTitle : WORKER.test(name)) {
    return undefined
  }

  const isEnd =
    !isTagged &&
    (duration?.unit === `ms`
      ? !name.endsWith(`:`)
      : // ZGC states a collection's duration in seconds, or none.
        isTitle && (heap !== undefined || isAborted))
  if (!isEnd && !isTagged && (!isTitle || duration)) {
    return undefined
  }

  const { before, after, capacity } = heap ?? {}
  return {
    type: isEnd ? `span-end` : `span-start`,
    id,
    name,
    cause,
    attributes,
    duration:
      isEnd && duration
        ? nanoseconds(duration.value!, duration.unit === `s` ? `s` : `ms`)
        : undefined,
    // Returning memory to the operating system states the heap's sizes in the
    // same form and collects nothing.
    ...(id !== undefined && {
      heapUsedBefore: optionalSize(before),
      heapUsedAfter: optionalSize(after),
      heapCapacityAfter: optionalSize(capacity),
    }),
  }
}

/** Splits a message into a span's name and the parts written around it. */
const splitTitle = (
  message: string,
): {
  name: string
  cause: string | undefined
  attributes: TraceAttribute[]
  duration: RegExpExecArray[`groups`]
  heap: RegExpExecArray[`groups`]
  isAborted: boolean
} => {
  const attributes: TraceAttribute[] = []
  let name = message
  const generation = GENERATION.exec(name)
  if (generation) {
    attributes.push({
      key: `generation`,
      value: generation[0].startsWith(`O`) ? `old` : `young`,
    })
    name = name.slice(generation[0].length)
  }

  // Read the parts a title can end with from the last one back.
  const duration = DURATION.exec(name)
  if (duration) {
    name = name.slice(0, duration.index)
  }
  const heap = HEAP.exec(name)
  if (heap) {
    name = name.slice(0, heap.index)
  }
  const isAborted = name.endsWith(ABORTED)
  if (isAborted) {
    name = name.slice(0, -ABORTED.length)
    attributes.push({ key: `outcome`, value: `aborted` })
  }
  name = name.replace(MARK_TIMES, ``).replace(UNCOMMITTED_SIZE, ``)
  const failure = EVACUATION_FAILURE.exec(name)
  if (failure) {
    attributes.push({
      key: `evacuation failure`,
      value: failure.groups!.reason ?? `(no reason stated)`,
    })
    name = name.slice(0, failure.index)
  }
  const causeStart = name.lastIndexOf(` (`)
  // GraalVM for JDK 21 to 23 ends a cause with a space:
  // https://github.com/oracle/graal/blob/jdk-23.0.2/substratevm/src/com.oracle.svm.core/src/com/oracle/svm/core/heap/GCCause.java
  let cause: string | undefined = name.slice(causeStart + 2, -1).trimEnd()
  if (causeStart !== -1 && name.endsWith(`)`) && CAUSES.has(cause)) {
    name = name.slice(0, causeStart)
  } else {
    cause = undefined
  }

  return {
    name: UNPREFIXED_PAUSE.test(name) ? `Pause ${name}` : name,
    cause,
    attributes,
    duration: duration?.groups,
    heap: heap?.groups,
    isAborted,
  }
}

/**
 * The generation a line of generational ZGC is about. A young collection within
 * a major one is `Y`.
 */
const GENERATION = /^[OYy]: /u

const DURATION = / (?<value>\d{1,18}[.,]\d{3})(?<unit>ms|s)$/u

/** The heap in use before and after, and its capacity or ZGC's percentages. */
const HEAP =
  / (?<before>\d{1,18}(?:\.\d{1,3})?[BKMGT])(?:\(\d+%\))?->(?<after>\d{1,18}(?:\.\d{1,3})?[BKMGT])(?:\((?:\d+%|(?<capacity>\d{1,18}(?:\.\d{1,3})?[BKMGT]))\))?$/u

const ABORTED = ` Aborted`

/** When G1's marking started and ended, which JDK 9 to 11 append to its title. */
const MARK_TIMES = / \(\d+[.,]\d{3}s(?:, \d+[.,]\d{3}s)?\)$/u

/** The memory Shenandoah returned, and the heap's capacity. */
const UNCOMMITTED_SIZE = /(?<=^Concurrent uncommit) \d+[BKMGT] \(\d+[BKMGT]\)$/u

/** JDK 21 and earlier state no reason. */
const EVACUATION_FAILURE = / \(Evacuation Failure(?:: (?<reason>[^)]*))?\)$/u

/** A title whose start has no `start` tag in some version. */
const TITLE =
  /^(?:Pause |Concurrent |(?:Garbage|Major|Minor) Collection|(?:Old|Young) Generation|Heap Dump \()/u

/**
 * A message that starts like a title. Shenandoah's statistics align their
 * values in a column after a phase's title.
 */
const NOT_TITLE =
  /:(?: |$)| {2}|^Concurrent Mark (?:Abort|Restart|reset)|Generation Statistics| Using \d+ of \d+ Workers$/u

/** A worker's share of a phase, which overlaps the other workers'. */
const WORKER = /#\d+\)$| task \(\d+\)$/u

/**
 * The titles GraalVM for JDK 21 writes for what later versions title
 * `Pause Full GC` and `Pause Incremental GC`. See
 * https://github.com/oracle/graal/blob/jdk-21.0.2/substratevm/src/com.oracle.svm.core.genscavenge/src/com/oracle/svm/core/genscavenge/GCImpl.java.
 */
const UNPREFIXED_PAUSE = /^(?:Full|Incremental) GC$/u

/**
 * Every cause a collection can have, from JDK 9 to 27 and in GraalVM Native
 * Image. See
 * https://github.com/openjdk/jdk/blob/jdk-27%2B35/src/hotspot/share/gc/shared/gcCause.cpp,
 * https://github.com/oracle/graal/blob/jdk-25.0.2/substratevm/src/com.oracle.svm.core/src/com/oracle/svm/core/heap/GCCause.java,
 * and
 * https://github.com/oracle/graal/blob/jdk-25.0.2/substratevm/src/com.oracle.svm.core.genscavenge/src/com/oracle/svm/core/genscavenge/GenScavengeGCCause.java.
 */
const CAUSES: ReadonlySet<string> = new Set([
  `Allocation Failure`,
  `Allocation Failure During Evacuation`,
  `Allocation Profiler`,
  `Allocation Rate`,
  `Allocation Stall`,
  `CMS Concurrent Mark`,
  `CMS Final Remark`,
  `CMS Generation Full`,
  `CMS Initial Mark`,
  `CodeCache GC Aggressive`,
  `CodeCache GC Threshold`,
  `Collect on allocation`,
  `Concurrent GC`,
  `Diagnostic Command`,
  `Ergonomics`,
  `Forced GC in unit test`,
  `Full GC for -Xshare:dump`,
  `FullGCAlot`,
  `G1 Compaction Pause`,
  `G1 Evacuation Pause`,
  `G1 Humongous Allocation`,
  `G1 Periodic Collection`,
  `G1 Preventive Collection`,
  `GCLocker Initiated GC`,
  `Heap Dump Initiated GC`,
  `Heap Inspection Initiated GC`,
  `High Usage`,
  `Hinted GC`,
  `Humongous Allocation Failure`,
  `JvmtiEnv ForceGarbageCollection`,
  `Metadata GC Clear Soft References`,
  `Metadata GC Threshold`,
  `No GC`,
  `Old Generation Expanded On Last Scavenge`,
  `Old Generation Too Full To Scavenge`,
  `Proactive`,
  `ScavengeAlot`,
  `Stopping VM`,
  `System.gc()`,
  `Tenured Generation Full`,
  `Test GC in deoptimizer`,
  `Timer`,
  `Update Allocation Context Stats`,
  `Upgrade To Full GC`,
  `Warmup`,
  `WhiteBox Initiated Concurrent Mark`,
  `WhiteBox Initiated Full GC`,
  `WhiteBox Initiated Run to Breakpoint`,
  `WhiteBox Initiated Young GC`,
  `java.lang.System.gc()`,
  `unknown GCCause`,
])

const parseStall = (message: string): GcMessage | undefined => {
  const match = STALL.exec(message)
  if (!match) {
    return undefined
  }
  const { name, thread, duration } = match.groups!
  return {
    type: `stall`,
    name: name!,
    thread: thread!,
    duration: nanoseconds(duration!, `ms`),
  }
}

/** A program's thread that waited for ZGC, see `ZStatCriticalPhase`. */
const STALL =
  /^(?<name>Allocation Stall|GC Locker Stall|JNI Critical Stall|Relocation Stall) \((?<thread>.*)\) (?<duration>\d{1,18}[.,]\d{3})ms$/u

const parseSafepoint = (message: string): GcMessage | undefined => {
  if (message.startsWith(SAFEPOINT_REGION)) {
    return {
      type: `safepoint-operation`,
      operation: message.slice(SAFEPOINT_REGION.length),
    }
  }

  const stopped = STOPPED.exec(message)
  if (stopped) {
    const { total, reaching } = stopped.groups!
    return {
      type: `safepoint`,
      operation: undefined,
      total: nanoseconds(total!, `s`),
      parts: [
        { name: `Reaching safepoint`, duration: nanoseconds(reaching!, `s`) },
      ],
    }
  }

  const safepoint = SAFEPOINT.exec(message)
  if (!safepoint) {
    return undefined
  }
  const { operation, times } = safepoint.groups!
  let total: number | undefined
  const parts: SafepointMessage[`parts`] = []
  for (const { groups } of times!.matchAll(SAFEPOINT_TIME)) {
    const { name, time } = groups!
    const duration = Number(time)
    if (name === `Total`) {
      total = duration
    } else if (name !== `Time since last`) {
      parts.push({
        name: name === `Cleanup` ? `Safepoint cleanup` : name!,
        duration,
      })
    }
  }
  return total === undefined
    ? undefined
    : { type: `safepoint`, operation, total, parts }
}

const SAFEPOINT_REGION = `Entering safepoint region: `

/** The line JDK 9 to 12 write when a safepoint ends. */
const STOPPED =
  /^Total time for which application threads were stopped: (?<total>\d{1,18}[.,]\d{1,18}) seconds, Stopping threads took: (?<reaching>\d{1,18}[.,]\d{1,18}) seconds$/u

/** The line JDK 13 and later write when a safepoint ends. */
const SAFEPOINT = /^Safepoint "(?<operation>[^"]*)", (?<times>.*)$/u

const SAFEPOINT_TIME = /(?<name>[A-Z][a-z ]*): +(?<time>\d{1,18}) ns/gu

const optionalSize = (size: string | undefined): number | undefined =>
  size === undefined ? undefined : parseSize(size)

const parseSize = (size: string): number =>
  Number(size.slice(0, -1)) * 1024 ** `BKMGT`.indexOf(size.at(-1)!)

/**
 * Reads a decimal, whose separator is the locale's. A number represents few
 * decimals exactly, and rounding restores the integer the text states.
 */
const nanoseconds = (value: string, unit: `ms` | `s`): number =>
  Math.round(Number(value.replace(`,`, `.`)) * (unit === `s` ? 1e9 : 1e6))
