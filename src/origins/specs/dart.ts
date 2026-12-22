import type { DeepReadonly } from '../../helpers/types.ts'
import { BYTES_METRIC } from '../../modalities/metrics.ts'
import { nameOrUnnamed } from '../../modalities/name.ts'
import { gcEvents } from '../../modalities/trace/gc.ts'
import type {
  TraceAttribute,
  TraceEvent,
  TraceReading,
  TraceSpan,
} from '../../modalities/trace/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import type { NormalizedTraceEvent, OriginSpec } from '../spec.ts'

/**
 * The Dart VM's timeline, as `--timeline-recorder=file` and the VM service's
 * `getVMTimeline` write it.
 *
 * See https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/timeline.cc.
 */
export const dartOriginSpec = {
  id: `dart`,
  title: `Dart VM`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  // The VM adds the ID of the isolate or isolate group it recorded an event in.
  isMarkerTraceEvent: ({ arguments: args }) =>
    hasIdOf(args?.isolateId, `isolates`) ||
    hasIdOf(args?.isolateGroupId, `isolateGroups`),
  categorizeEntry: categorizeGenericEntry,
  categorizeTraceEvent: event => {
    switch (streamOf(event)) {
      case `Compiler`:
      case `CompilerVerbose`:
        return `compilation`
      case `GC`:
        return PROGRAM_PAUSES.has(event.name)
          ? `garbage-collection-pause`
          : `garbage-collection`
      case `Isolate`:
        // Delivering a message runs the Dart code that receives it. The message
        // that starts an isolate runs its entry point, such as `main`.
        return event.name === `HandleMessage` ? `script` : undefined
      case undefined:
      default:
        return undefined
    }
  },
  normalizeTraceEvent: event => {
    const stream = streamOf(event)
    if (stream === undefined) {
      return event
    }

    // The VM picks an isolate's ID at random.
    const { isolateId, isolateGroupId, ...args } = event.arguments ?? {}
    const normalized = { ...event, arguments: args }
    // The program writes the arguments of the events in its own stream.
    return stream === `Dart` ? normalized : normalizeVmEvent(normalized, stream)
  },
  // https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/heap.cc#L983
  gaugeMetric: gauge => (gauge === `RSS` ? BYTES_METRIC : undefined),
  gaugeOwners: events => {
    const groupToName = isolateGroupNames(events)
    return event => groupToName.get(isolateGroupOf(event))
  },
} as const satisfies OriginSpec

/**
 * The name of each isolate group, by the ID the VM picks for it at random.
 *
 * A group takes the name of its first isolate, because the VM records none for
 * it. An isolate `Isolate.spawnUri` starts is named `main` by default, as the
 * program's first is, so groups sharing a name are numbered in the order they
 * started. A group the trace names no isolate of is unnamed.
 */
const isolateGroupNames = (
  events: Iterable<DeepReadonly<TraceEvent | TraceReading>>,
): ReadonlyMap<unknown, string> => {
  const groups = new Set<unknown>()
  const starts: { group: unknown; name: string; time: number }[] = []
  for (const event of events) {
    if (event.type !== `span`) {
      continue
    }
    const group = isolateGroupOf(event)
    if (group !== undefined) {
      groups.add(group)
    }
    const name = event.arguments?.isolateName
    if (typeof name === `string`) {
      starts.push({ group, name, time: event.start ?? 0 })
    }
  }

  starts.sort((start1, start2) => start1.time - start2.time)
  const groupToName = new Map<unknown, string>()
  const nameToCount = new Map<string, number>()
  const named = starts.map(({ group, name }) => [group, name] as const)
  const unnamed = Array.from(groups, group => [group, undefined] as const)
  for (const [group, isolateName] of [...named, ...unnamed]) {
    if (group === undefined || groupToName.has(group)) {
      continue
    }
    const name = nameOrUnnamed(isolateName)
    const count = (nameToCount.get(name) ?? 0) + 1
    nameToCount.set(name, count)
    groupToName.set(group, count === 1 ? name : `${name} (${count})`)
  }
  return groupToName
}

const isolateGroupOf = ({
  arguments: args,
}: DeepReadonly<Pick<TraceEvent, `arguments`>>): unknown => args?.isolateGroupId

const hasIdOf = (id: unknown, type: string): boolean =>
  typeof id === `string` && id.startsWith(`${type}/`)

/**
 * The stream the VM recorded an event in, which it states as the event's
 * category, or `undefined` for an event the VM did not write. See
 * `TIMELINE_STREAM_LIST` in
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/timeline.h.
 */
const streamOf = ({
  declaredCategories,
}: DeepReadonly<Pick<TraceEvent, `declaredCategories`>>): string | undefined =>
  declaredCategories?.length === 1 && STREAMS.has(declaredCategories[0]!)
    ? declaredCategories[0]
    : undefined

const STREAMS: ReadonlySet<string> = new Set([
  `API`,
  `Compiler`,
  `CompilerVerbose`,
  `Dart`,
  `Debugger`,
  `Embedder`,
  `GC`,
  `Isolate`,
  `Microtask`,
  `VM`,
])

/**
 * The collector's spans that stop a thread of the program, besides
 * {@link COLLECTIONS}. In them, the thread marks for its own
 * allocation, idles, or waits while the VM replaces objects. See
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/marker.cc,
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/heap.cc, and
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/become.cc.
 *
 * A phase of a collection is excluded, because each thread that helps to collect
 * records it, so it would count one pause once per thread. On the collecting
 * thread, the phase is nested in the collection, which counts it.
 *
 * `Sweep` is excluded, because the concurrent sweeper records it too, though a
 * thread of the program can also sweep for its own allocation.
 */
const PROGRAM_PAUSES: ReadonlySet<string> = new Set([
  `Become::ElementsForwardIdentity`,
  `IncrementalMarkWithSizeBudget`,
  `IncrementalMarkWithTimeBudget`,
  `IncrementalMarkWithUnlimitedBudget`,
  `NotifyDestroyed`,
  `NotifyIdle`,
])

const normalizeVmEvent = (
  event: TraceEvent,
  stream: string,
): NormalizedTraceEvent => {
  const { strings, numbers } = readVmArguments(event.arguments ?? {})
  return stream === `GC` && event.type === `span` && COLLECTIONS.has(event.name)
    ? normalizeCollection({ ...event, arguments: strings }, numbers)
    : { ...event, arguments: strings, attributes: byteAmounts(numbers) }
}

/**
 * The collections that stop every thread of their isolate group, with the
 * heap's size before and after. See
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/heap/heap.cc.
 */
const COLLECTIONS: ReadonlySet<string> = new Set([
  `CollectNewGeneration`,
  `CollectOldGeneration`,
  `StartConcurrentMarking`,
])

const normalizeCollection = (
  { arguments: args, ...span }: TraceSpan,
  numbers: ReadonlyMap<string, number>,
): NormalizedTraceEvent => {
  const { Reason: reason, ...rest } = args ?? {}
  const { event, readings } = gcEvents({
    span: { ...span, arguments: rest },
    cause: typeof reason === `string` ? reason : undefined,
    heapUsedBefore: heapBytes(numbers, `Before`, `Used`),
    heapUsedAfter: heapBytes(numbers, `After`, `Used`),
    heapCapacityAfter: heapBytes(numbers, `After`, `Capacity`),
  })
  return {
    event,
    // A heap is an isolate group's, and any of the group's threads can collect
    // it.
    readings: readings.map(({ thread, ...reading }) => reading),
  }
}

/**
 * Sums the two generations, whose sizes the VM states in units of 1,024 bytes.
 *
 * Memory outside the heap that its objects hold is a separate argument.
 */
const heapBytes = (
  numbers: ReadonlyMap<string, number>,
  moment: `Before` | `After`,
  size: `Used` | `Capacity`,
): number | undefined => {
  const newGeneration = numbers.get(`${moment}.New.${size} (kB)`)
  const oldGeneration = numbers.get(`${moment}.Old.${size} (kB)`)
  return newGeneration === undefined || oldGeneration === undefined
    ? undefined
    : (newGeneration + oldGeneration) * 1024
}

/**
 * Splits the arguments the VM writes as numbers from the others, because the VM
 * writes each as a string, whatever it measures.
 */
const readVmArguments = (
  args: DeepReadonly<Record<string, unknown>>,
): {
  strings: Record<string, unknown>
  numbers: ReadonlyMap<string, number>
} => {
  const strings: [string, unknown][] = []
  const numbers = new Map<string, number>()
  for (const [key, value] of Object.entries(args)) {
    if (typeof value !== `string`) {
      strings.push([key, value])
    } else if (isNumericArgument(key) && INTEGER.test(value)) {
      numbers.set(key, Number(value))
    } else {
      strings.push([
        key,
        DART_NAME_ARGUMENTS.has(key)
          ? value.replaceAll(PRIVATE_KEY, ``)
          : value,
      ])
    }
  }
  // Assigning to the key `__proto__` would set an object's prototype.
  return { strings: Object.fromEntries(strings), numbers }
}

const isNumericArgument = (key: string): boolean =>
  key.endsWith(` (kB)`) || BYTE_AMOUNTS.has(key) || OMITTED_NUMBERS.has(key)

/** The attribute an amount of bytes becomes, by its argument's key. */
const BYTE_AMOUNTS: ReadonlyMap<string, string> = new Map([
  [`AllocatedBytes`, `allocated`],
  [`bytes_evacuated`, `evacuated`],
])

/** The other numbers, which no attribute shows: levels, counts, and IDs. */
const OMITTED_NUMBERS: ReadonlySet<string> = new Set([
  `CopiedObjects`,
  `cumulative_live_bytes`,
  `deoptimizationCount`,
  `heapSize`,
  `microtaskId`,
  `num_candidates`,
  `snapshotSize`,
])

const INTEGER = /^-?\d{1,19}$/u

/** The arguments that contain the name of a Dart function or class. */
const DART_NAME_ARGUMENTS: ReadonlySet<string> = new Set([`class`, `function`])

/**
 * What the VM appends to a private name to tell it apart from the same name in
 * another library: the library's number in load order, and 6 digits of a hash of
 * its URL. The number differs between builds, and the VM leaves both out of the
 * names it shows to a user. See `Library::AllocatePrivateKey` and
 * `String::ScrubName` in
 * https://github.com/dart-lang/sdk/blob/3.14.4/runtime/vm/object.cc.
 *
 * Stripping it merges the private members of one name in different libraries
 * (e.g. the top-level `_function` of each library that has one).
 *
 * The number is a 64-bit integer. An unbounded repeat would overflow the regex
 * engine's stack on a long run of digits.
 */
const PRIVATE_KEY = /@\d{7,25}(?!\d)/gu

const byteAmounts = (
  numbers: ReadonlyMap<string, number>,
): TraceAttribute[] => {
  const attributes: TraceAttribute[] = []
  for (const [argument, key] of BYTE_AMOUNTS) {
    const amount = numbers.get(argument)
    if (amount !== undefined) {
      attributes.push({ key, value: { amount, metric: BYTES_METRIC } })
    }
  }
  return attributes
}
