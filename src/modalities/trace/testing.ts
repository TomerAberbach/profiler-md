import type { Heading, Nodes, Root } from 'mdast'
import { mdastToMarkdown, nodeText } from '../../helpers/markdown.ts'
import {
  nodesUnderHeadingIn,
  parseMd,
  rowsFromTable,
} from '../../helpers/testing.ts'
import type { Table } from '../../helpers/testing.ts'
import { resolveProfileToMdOptions } from '../../options.ts'
import type {
  FormattingProfileToMdOptions,
  ProfileToMdContext,
} from '../../options.ts'
import type { Metric } from '../metric.ts'
import { BYTES_METRIC } from '../metrics.ts'
import type { StackFrame } from '../stack-frame.ts'
import { TraceAggregator } from './aggregate.ts'
import type { AggregatedTrace } from './aggregate.ts'
import { currentTrace, diffAggregatedTraces } from './diff.ts'
import { formatTrace } from './format.ts'
import type {
  TraceAttribute,
  TraceEvent,
  TraceInstant,
  TraceLocation,
  TraceReading,
  TraceSpan,
} from './type.ts'

/**
 * An event's attributes by key: a string value, a location, or a number of bytes
 * for an amount.
 */
type Attributes = Record<string, string | TraceLocation | number>

export const span = (
  name: string,
  {
    attributes,
    ...fields
  }: Omit<TraceSpan, `type` | `name` | `attributes`> & {
    attributes?: Attributes
  } = {},
): TraceSpan => ({
  type: `span`,
  name,
  ...fields,
  attributes: makeAttributes(attributes),
})

export const instant = (
  name: string,
  {
    attributes,
    ...fields
  }: Omit<TraceInstant, `type` | `name` | `attributes`> & {
    attributes?: Attributes
  } = {},
): TraceInstant => ({
  type: `instant`,
  name,
  ...fields,
  attributes: makeAttributes(attributes),
})

export const reading = (
  gauge: string,
  value: number,
  {
    time,
    metric = BYTES_METRIC,
    thread,
  }: { time?: number; metric?: Metric; thread?: number } = {},
): TraceReading => ({ type: `reading`, gauge, thread, metric, time, value })

const makeAttributes = (
  attributes: Attributes | undefined,
): TraceAttribute[] | undefined =>
  attributes &&
  Object.entries(attributes).map(([key, value]) => ({
    key,
    value:
      typeof value === `number`
        ? { amount: value, metric: BYTES_METRIC }
        : value,
  }))

/**
 * Aggregates {@link events}, whose times are in milliseconds unless
 * {@link millisecondsPerTimeUnit} states otherwise. A span's `parent` is the
 * index in {@link events} of the span it is nested in, an event's `thread` is
 * an index in {@link threads}, and its `frame` is an index in
 * {@link frames}.
 */
export const makeAggregatedTrace = (
  events: (TraceEvent | TraceReading)[],
  { context = DEFAULT_CONTEXT, ...options }: TraceOptions = {},
): AggregatedTrace =>
  traceAggregator(events, options).aggregate(
    resolveProfileToMdOptions(),
    context,
  )

/**
 * Aggregates a diff's sides, each given the other to merge functions against.
 *
 * @see {@link makeAggregatedTrace}
 */
export const makeAggregatedTraceSides = (
  base: { events: TraceEvent[]; frames: StackFrame[] },
  current: { events: TraceEvent[]; frames: StackFrame[] },
  context: ProfileToMdContext,
): [base: AggregatedTrace, current: AggregatedTrace] => {
  const options = resolveProfileToMdOptions()
  const baseAggregator = traceAggregator(base.events, base)
  const currentAggregator = traceAggregator(current.events, current)
  return [
    baseAggregator.aggregate(
      options,
      context,
      currentAggregator.linelessFunctionKeys(context),
    ),
    currentAggregator.aggregate(
      options,
      context,
      baseAggregator.linelessFunctionKeys(context),
    ),
  ]
}

type TraceOptions = {
  threads?: string[]
  frames?: StackFrame[]
  context?: ProfileToMdContext
  recordingStart?: number
  recordingEnd?: number
  millisecondsPerTimeUnit?: number
}

const DEFAULT_CONTEXT: ProfileToMdContext = {
  format: `trace-event`,
  origin: `unknown`,
}

const traceAggregator = (
  events: (TraceEvent | TraceReading)[],
  {
    threads = [],
    frames,
    recordingStart,
    recordingEnd,
    millisecondsPerTimeUnit = 1,
  }: Omit<TraceOptions, `context`>,
): TraceAggregator =>
  new TraceAggregator({
    type: `trace`,
    millisecondsPerTimeUnit,
    recordingStart,
    recordingEnd,
    threads: threads.map(name => ({ name })),
    frames,
    events,
  })

export const traceMd = (
  trace: AggregatedTrace,
  options: FormattingProfileToMdOptions = resolveProfileToMdOptions(),
): string => mdastToMarkdown(formatTrace(currentTrace(trace, options), options))

export const traceDiffMd = (
  base: AggregatedTrace,
  current: AggregatedTrace,
  options: FormattingProfileToMdOptions = resolveProfileToMdOptions(),
): string =>
  mdastToMarkdown(
    formatTrace(diffAggregatedTraces(base, current, options), options),
  )

/** The headings down to {@link maxDepth}, each prefixed with its `#`s. */
export const headings = (md: string, maxDepth: number): string[] =>
  parseMd(md)
    .children.filter(
      (node): node is Heading =>
        node.type === `heading` && node.depth <= maxDepth,
    )
    .map(heading => `${`#`.repeat(heading.depth)} ${nodeText(heading)}`)

/** The tables between the title and the first section below it. */
export const summaryTables = (md: string): Table[] => {
  const { children } = parseMd(md)
  const end = children.findIndex(
    node => node.type === `heading` && node.depth > 1,
  )
  return tablesIn(children.slice(0, end === -1 ? children.length : end))
}

/**
 * Every table in the section {@link path} leads to, a heading per level,
 * including those in its subsections.
 */
export const tablesAt = (md: string, path: string[]): Table[] =>
  tablesIn(nodesAt(parseMd(md), path))

/**
 * The tables under each heading directly below the section {@link path} leads
 * to, keyed by that heading, so an assertion checks which entities the section
 * breaks down as well as their rows.
 */
export const tablesBySubheading = (
  md: string,
  path: string[],
): Record<string, Table[]> => {
  const tables: Record<string, Table[]> = {}
  let current: Table[] | undefined
  for (const node of nodesAt(parseMd(md), path)) {
    if (node.type === `heading`) {
      current = []
      tables[nodeText(node)] = current
    } else if (node.type === `table`) {
      current?.push(rowsFromTable(node))
    }
  }
  return tables
}

const nodesAt = (root: Root, path: string[]): Nodes[] =>
  path.reduce<Nodes[]>(
    (nodes, heading) => nodesUnderHeadingIn(nodes, heading),
    root.children,
  )

const tablesIn = (nodes: readonly Nodes[]): Table[] =>
  nodes.filter(node => node.type === `table`).map(table => rowsFromTable(table))
