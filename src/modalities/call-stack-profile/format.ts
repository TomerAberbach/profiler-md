import type { RootContent } from 'mdast'
import {
  capitalizeFirst,
  formatBytes,
  formatMicroseconds,
  formatMilliseconds,
  formatPercent,
  indefiniteArticleOf,
} from '../../helpers/format.ts'
import { HASH_SEED, HashInterner, mixHash } from '../../helpers/intern.ts'
import {
  conjunctionPhrase,
  paragraph,
  phraseText,
  phrasing,
} from '../../helpers/markdown.ts'
import type { Phrase } from '../../helpers/markdown.ts'
import { formatBlock, section } from '../../helpers/section.ts'
import type { Block } from '../../helpers/section.ts'
import { isSyntheticEntry } from '../../options.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { mapDiff } from '../diff.ts'
import type { Diff, DiffSides } from '../diff.ts'
import {
  formatBaseURLNote,
  formatTitle,
  formatZeroTotalNote,
} from '../format.ts'
import {
  formatCategoryTable,
  formatHottestFunctions,
  formatMetricTotals,
  functionColumns,
  functionMatchers,
  isZeroTotal,
  selfValueOf,
  totalValueOf,
} from '../function/index.ts'
import type {
  DiffMeasure,
  FunctionRanking,
  Measure,
  Neighbors,
} from '../function/index.ts'
import {
  formatProseCount,
  formatProseSides,
  formatProseValue,
  formatProseValueArrow,
  phraseOf,
  proseUnitOf,
} from '../measure.ts'
import type { Metric, TimeMetric } from '../metric.ts'
import { formatRanking } from '../ranking.ts'
import { EMPTY } from '../table.ts'
import {
  formatMeasures,
  formatRows,
  formatSides,
  formatViewTitle,
  resolveViewFilter,
  showsEntity,
} from '../view.ts'
import type { View } from '../view.ts'
import type {
  AggregatedCallStackProfile,
  AggregatedCallStackProfileCallStack,
  AggregatedCallStackProfileFunction,
} from './aggregate.ts'
import { currentCallStackProfile } from './diff.ts'
import type { AggregatedCallStackProfileDiff } from './diff.ts'
import { measuresOf, NEGLIGIBLE_SHARE, zeroTotalScope } from './measure.ts'
import {
  callStackColumns,
  formatCallStack,
  formatFrameNotationNote,
  HIDDEN_FRAMES,
  newShownFrameNotation,
  TRUNCATED_FRAMES,
} from './table.ts'
import type { ShownFrame, ShownFrameNotation } from './table.ts'
import { formatCallTree, formatDiffCallTree } from './tree/index.ts'

export const formatCallStackProfile = (
  profile: AggregatedCallStackProfile,
  options: FormattingProfileToMdOptions,
): RootContent[] =>
  formatView(
    `single`,
    currentCallStackProfile(profile),
    memoizeShowEntry(profile, options),
  )

export const formatCallStackProfileDiff = (
  diff: AggregatedCallStackProfileDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => formatView(`diff`, diff, options)

const formatView = (
  type: View[`type`],
  diff: AggregatedCallStackProfileDiff,
  options: FormattingProfileToMdOptions,
): RootContent[] => {
  const { functions } = diff
  const measures = measuresOf(diff)
  const measureWithValue = measures.find(measure => !isZeroTotal(measure))
  const view = resolveViewFilter(
    { type, sides: diff, options },
    {
      entities: functions,
      formatsAnyEntity: functions.length > 0 && measureWithValue !== undefined,
      noun: `function`,
    },
  )
  const matchers = functionMatchers(type, diff)
  const shownByIndex = functions.map(func => showsEntity(view, func))
  const callStacks = matchDiffedCallStacks(diff, shownByIndex)
  const notation = newShownFrameNotation()
  return formatBlock(
    section({
      title: formatViewTitle(
        view,
        formatTitle(measures.map(({ metric }) => metric)),
      ),
      children: [
        paragraph(formatSummaryLine(view, diff, measures)),
        formatCategoryTable(view, diff, measures),
        formatBaseURLNote(options),
        formatTruncatedNote(view, diff, measureWithValue),
        () => formatFrameNotationNote(notation),
        formatCallTreeSection(
          view,
          diff,
          shownByIndex,
          measureWithValue,
          notation,
        ),
        formatMeasures(measures, measure =>
          isZeroTotal(measure)
            ? formatZeroTotalNote(measure.metric, zeroTotalScope(measure))
            : [
                formatHottestFunctions(view, {
                  ranking: FUNCTION_RANKING,
                  functions,
                  matchers,
                  measure,
                  neighborColumnsOf: functionColumns,
                }),
                formatHottestCallStacks(
                  view,
                  callStacks,
                  functions,
                  measure,
                  notation,
                ),
              ],
        ),
      ],
    }),
    1,
  )
}

/**
 * {@link options} with `showEntry` memoized by the profile's function IDs.
 *
 * The option's own per-entry cache is a `WeakMap`, whose lookup is too slow to
 * run once per stack frame. Function IDs are unique only within one profile,
 * so the returned options must format only {@link profile}.
 */
export const memoizeShowEntry = (
  profile: AggregatedCallStackProfile,
  options: FormattingProfileToMdOptions,
): FormattingProfileToMdOptions => {
  const { showEntry } = options
  const shownById = new Array<boolean | undefined>(profile.functions.length)
  for (const func of profile.functions) {
    shownById[func.id] = showEntry(func, profile.context)
  }
  return {
    ...options,
    showEntry: (entry, context) =>
      shownById[entry.id] ?? showEntry(entry, context),
  }
}

const formatSummaryLine = (
  view: View,
  diff: AggregatedCallStackProfileDiff,
  measures: DiffMeasure[],
): Phrase => {
  const { base, current, metrics, countMetric } = diff
  const recording = formatRecording(view, diff)
  if (metrics.length === 0) {
    const { metric } = measures[0]!
    return phrasing`${capitalizeFirst(metric.phrases.pastTenseVerb)} ${formatProseSides(
      view.type,
      base.totalCount,
      current.totalCount,
      metric,
    )}${recording}.`
  }

  const totals = formatMetricTotals(view, diff)
  return countMetric
    ? phrasing`${totals} over ${formatCounted(view, diff, countMetric)}${recording}.`
    : phrasing`${totals}${recording}.`
}

/** The counts, with the rate per counted unit where they have one. */
const formatCounted = (
  { type }: View,
  { base, current, metrics }: AggregatedCallStackProfileDiff,
  countMetric: Metric,
): Phrase => {
  const counted =
    type === `single`
      ? formatProseValue(current.totalCount, countMetric)
      : formatProseValueArrow(base.totalCount, current.totalCount, countMetric)
  // Only a count of things has a noun for one of them to state a rate per, and
  // a view that counted none of them has no rate either.
  if (
    countMetric.type !== `count` ||
    (base.totalCount === 0 && current.totalCount === 0)
  ) {
    return counted
  }

  const rates = metrics.map(({ metric, baseIndex, currentIndex }) => {
    const rate = formatSideRate(current, currentIndex, metric)
    return type === `single`
      ? rate
      : formatArrowPhrase(formatSideRate(base, baseIndex, metric), rate)
  })
  return phrasing`${counted} (${conjunctionPhrase(rates)} per ${proseUnitOf(countMetric)})`
}

/**
 * One side's rate, or a dash where that side counted nothing to average over,
 * so the other side's rate still states what it measured.
 */
const formatSideRate = (
  { totalCount, rates }: AggregatedCallStackProfile,
  index: number,
  metric: Metric,
): Phrase => (totalCount === 0 ? `—` : formatRate(rates[index]!, metric))

const formatArrowPhrase = (left: Phrase, right: Phrase): Phrase =>
  phraseText(left) === phraseText(right) ? left : phrasing`${left} → ${right}`

const formatRate = (rate: number, metric: Metric): Phrase => {
  switch (metric.type) {
    case `time`:
      return formatMicroseconds(rate * 1000 * metric.milliseconds)
    case `size`:
      return formatBytes(rate * metric.bytes)
    case `count`:
      return formatProseCount(rate, metric)
  }
}

/**
 * The end of the summary line, stating how long the recording lasted and how
 * many cores CPU time kept busy. Formats as nothing where neither side records
 * a duration.
 */
const formatRecording = (
  view: View,
  { base, current, metrics }: AggregatedCallStackProfileDiff,
): string => {
  if (base.duration === undefined && current.duration === undefined) {
    return ``
  }

  const duration = formatSides(
    view,
    formatSideDuration(base),
    formatSideDuration(current),
  )
  const recording = ` in ${indefiniteArticleOf(duration)} ${duration} recording`

  // The sides of one diffed metric can differ in whether it is CPU time.
  const cpuMetric = metrics.find(
    ({ baseIndex, currentIndex }) =>
      isCpuTime(base.metrics[baseIndex]) ||
      isCpuTime(current.metrics[currentIndex]),
  )
  const baseCores = cpuMetric && busyCoresOf(base, cpuMetric.baseIndex)
  const currentCores = cpuMetric && busyCoresOf(current, cpuMetric.currentIndex)
  if (baseCores === undefined && currentCores === undefined) {
    return recording
  }
  const cores = formatSides(
    view,
    formatCores(baseCores),
    formatCores(currentCores),
  )
  return `${recording} (${cores} cores busy on average)`
}

const formatSideDuration = ({
  duration,
}: AggregatedCallStackProfile): string =>
  duration === undefined ? EMPTY : formatMilliseconds(duration)

/**
 * The time {@link metricIndex} indexes per unit of elapsed time, or `undefined`
 * where it is not CPU time or the profile has no duration. A profile made by
 * subtracting another has negative values, and the difference of two CPU times
 * kept no core busy.
 */
const busyCoresOf = (
  {
    metrics,
    totalValues,
    absoluteTotalValues,
    duration,
  }: AggregatedCallStackProfile,
  metricIndex: number,
): number | undefined => {
  const metric = metrics[metricIndex]
  return !isCpuTime(metric) ||
    duration === undefined ||
    totalValues[metricIndex] !== absoluteTotalValues[metricIndex]
    ? undefined
    : (totalValues[metricIndex]! * metric.milliseconds) / duration
}

const isCpuTime = (metric: Metric | undefined): metric is TimeMetric =>
  metric?.type === `time` && metric.clock === `cpu`

const formatCores = (cores: number | undefined): string => {
  if (cores === undefined) {
    return EMPTY
  }
  // A nonzero number that rounds to `0.00` would read as idle.
  return cores > 0 && cores < 0.005 ? `<0.01` : cores.toFixed(2)
}

const formatTruncatedNote = (
  view: View,
  { base, current }: AggregatedCallStackProfileDiff,
  measure: DiffMeasure | undefined,
): Block => {
  if (measure === undefined) {
    return []
  }
  const baseShare = truncatedShareOf(base, measure.base)
  const currentShare = truncatedShareOf(current, measure.current)
  return baseShare < NEGLIGIBLE_SHARE && currentShare < NEGLIGIBLE_SHARE
    ? []
    : paragraph(
        phrasing`Call stacks missing their outermost callers account for ${formatSides(
          view,
          formatPercent(baseShare),
          formatPercent(currentShare),
        )} of the ${phraseOf(measure.metric, `pastParticipleVerbPhrase`)}.`,
      )
}

const truncatedShareOf = (
  { callStacks }: AggregatedCallStackProfile,
  measure: Measure,
): number => {
  if (measure.total === 0) {
    return 0
  }
  let truncatedValue = 0
  for (const callStack of callStacks) {
    if (callStack.truncated) {
      truncatedValue += Math.abs(selfValueOf(measure, callStack))
    }
  }
  return truncatedValue / measure.total
}

const formatCallTreeSection = (
  { type, options }: View,
  diff: AggregatedCallStackProfileDiff,
  shownByIndex: readonly boolean[],
  measure: DiffMeasure | undefined,
  notation: ShownFrameNotation,
): Block =>
  measure === undefined
    ? []
    : section({
        title: `Call tree`,
        children:
          type === `single`
            ? formatCallTree({
                profile: diff.current,
                measure: measure.current,
                options,
                notation,
              })
            : formatDiffCallTree({
                diff,
                shownByIndex,
                measure,
                options,
                notation,
              }),
      })

const SELF_CALLERS: Neighbors<AggregatedCallStackProfileFunction> = {
  entity: `Caller`,
  caveat: ``,
  rowsOf: (func, measure) =>
    func.callerIdToMetrics.entries().map(([id, metrics]) => [
      id,
      {
        func: metrics.caller,
        value: selfValueOf(measure, metrics),
        count: metrics.selfCount,
        total: selfValueOf(measure, func),
      },
    ]),
}

// One observation counts toward each frame pair its call stack repeats the
// function in.
const TOTAL_CAVEAT = `, and percentages can sum to more than 100% for recursive calls`

const TOTAL_CALLERS: Neighbors<AggregatedCallStackProfileFunction> = {
  entity: `Caller`,
  caveat: TOTAL_CAVEAT,
  rowsOf: (func, measure) =>
    func.callerIdToMetrics.entries().map(([id, { caller }]) => {
      // The caller's callee metrics aggregate the same frame pairs.
      const metrics = caller.calleeIdToMetrics.get(func.id)!
      return [
        id,
        {
          func: caller,
          value: totalValueOf(measure, metrics),
          count: metrics.totalCount,
          total: totalValueOf(measure, func),
        },
      ]
    }),
}

const CALLEES: Neighbors<AggregatedCallStackProfileFunction> = {
  entity: `Callee`,
  caveat: TOTAL_CAVEAT,
  rowsOf: (func, measure) =>
    func.calleeIdToMetrics.entries().map(([id, metrics]) => [
      id,
      {
        func: metrics.callee,
        value: totalValueOf(measure, metrics),
        count: metrics.totalCount,
        total: totalValueOf(measure, func),
      },
    ]),
}

const FUNCTION_RANKING: FunctionRanking<AggregatedCallStackProfileFunction> = {
  selfNeighbors: [SELF_CALLERS],
  totalNeighbors: [TOTAL_CALLERS, CALLEES],
  totalDescriptionOf: metric =>
    phrasing`${phraseOf(metric, `pastParticipleVerbPhrase`)} within the function and its callees`,
}

/**
 * A call stack merged on each side by its shown frames and paired across the
 * sides by its {@link CallStackKey}, whose numbers index the diff's functions.
 */
type DiffedCallStack = Diff<ShownCallStack> & { key: CallStackKey }

/**
 * Merges each side's call stacks by their shown frames, and pairs them across
 * the sides by the functions their frames are, as the diff paired functions.
 *
 * A frame shows on both sides when its function shows on either side
 * ({@link shownByIndex}, indexed like the diff's functions), so a call stack's
 * key is the same on both sides.
 */
const matchDiffedCallStacks = (
  diff: AggregatedCallStackProfileDiff,
  shownByIndex: boolean[],
): DiffedCallStack[] => {
  const keys = newCallStackKeyInterner()
  const mergeSide = (side: keyof Diff<unknown>) => {
    const sideIdToIndex = diff.functionIdIndexes[side]
    const shownById = sideShownById(diff, side, sideIdToIndex, shownByIndex)
    return mergeShownCallStacks(
      diff[side],
      ({ id }) => shownById[id] === 1,
      keys,
      func => sideIdToIndex[func.id]!,
    )
  }
  const baseCallStacks = mergeSide(`base`)
  const currentCallStacks = mergeSide(`current`)
  return keys.items.map((key, index) => ({
    key,
    base: baseCallStacks[index],
    current: currentCallStacks[index],
  }))
}

/**
 * Whether {@link shownByIndex} shows each of {@link side}'s functions, as 1 or
 * 0 by function ID.
 */
const sideShownById = (
  diff: AggregatedCallStackProfileDiff,
  side: keyof Diff<unknown>,
  sideIdToIndex: number[],
  shownByIndex: boolean[],
): Uint8Array => {
  const shownById = new Uint8Array(sideIdToIndex.length)
  for (const { id } of diff[side].functions) {
    const index = sideIdToIndex[id]
    if (index === undefined) {
      throw new Error(
        `diffed a ${side} function that no function diff pairs, got: ${id}`,
      )
    }
    shownById[id] = shownByIndex[index]! ? 1 : 0
  }
  return shownById
}

const formatHottestCallStacks = (
  view: View,
  callStacks: DiffedCallStack[],
  functions: AggregatedCallStackProfileDiff[`functions`],
  measure: DiffMeasure,
  notation: ShownFrameNotation,
): Block => {
  const { metric } = measure
  const verbPhrase = phraseOf(metric, `pastParticipleVerbPhrase`)
  return formatRanking(view, {
    title: `Hottest call stacks`,
    nouns: { singular: `call stack`, plural: `Call stacks` },
    description: phrasing`${verbPhrase} in their leaf frame`,
    singularDescription: phrasing`${verbPhrase} in its leaf frame`,
    improvement: metric.improvement,
    entities: callStacks,
    valueOf: (callStack: ShownCallStack, side) =>
      selfValueOf(measure[side], callStack),
    formatEntities: ranked =>
      formatRankedCallStacks(view, ranked, functions, measure, notation),
  })
}

const formatRankedCallStacks = (
  view: View,
  callStacks: DiffedCallStack[],
  functions: AggregatedCallStackProfileDiff[`functions`],
  measure: DiffMeasure,
  notation: ShownFrameNotation,
): Block => {
  const functionOf =
    (side: keyof DiffSides): FunctionOf =>
    index =>
      functions[index]![side]!
  const commonCallStack = findCommonCallStack(
    callStacks,
    functionOf(callStacks.some(({ current }) => current) ? `current` : `base`),
  )
  recordCallStackNotation(callStacks, notation)
  return [
    commonCallStack.length > 0
      ? paragraph(
          phrasing`Common call stack: ${formatCallStack(commonCallStack, view.options)}`,
        )
      : [],
    formatRows(
      view,
      callStackColumns(measure, commonCallStack, view.options),
      callStacks.map(callStack => {
        // A removed call stack's frames are the base side's functions.
        const frames = shownFramesOf(
          callStack.key,
          functionOf(callStack.current ? `current` : `base`),
        )
        return mapDiff(callStack, (shown: ShownCallStack, side) => ({
          frames,
          value: selfValueOf(measure[side], shown),
          count: shown.selfCount,
          total: measure[side].total,
        }))
      }),
    ),
  ]
}

type ShownCallStack = {
  selfCount: number
  selfValues: Float64Array
}

/**
 * Identifies a call stack by a number per shown frame, its function's, or
 * {@link HIDDEN_FRAME_KEY} for a run of hidden frames, followed by
 * {@link TRUNCATED_FRAME_KEY} for a truncated call stack.
 */
type CallStackKey = readonly number[]

const HIDDEN_FRAME_KEY = -1
const TRUNCATED_FRAME_KEY = -2

const isTruncatedKey = (key: CallStackKey): boolean =>
  key.at(-1) === TRUNCATED_FRAME_KEY

/**
 * Replaces each call stack with the key of its shown frames and merges the
 * call stacks whose keys are equal, summing their self metrics. Returns the
 * merged call stacks indexed by their key's index in {@link keys}, so the array
 * is sparse when {@link keys} holds another profile's keys.
 *
 * Without merging, call stacks distinct only in hidden frames would format as
 * duplicate rows, and each row would show only its own part of the value.
 * The merged row attributes the values of hidden frames, mostly hidden
 * leaves, to the nearest shown frame. It drops call stacks with fewer than two
 * shown frames, counting {@link TRUNCATED_FRAME_KEY} as one, because such a row
 * repeats its function's self value unless the entry filter hides the
 * function's callers.
 */
const mergeShownCallStacks = (
  { callStacks }: AggregatedCallStackProfile,
  isShown: (func: AggregatedCallStackProfileFunction) => boolean,
  keys: HashInterner<CallStackKey, CallStackKey>,
  frameKeyOf: (func: AggregatedCallStackProfileFunction) => number,
): ShownCallStack[] => {
  const merged: ShownCallStack[] = []
  for (const callStack of callStacks) {
    const key = shownCallStackKeyOf(callStack, isShown, frameKeyOf)
    if (key === null) {
      continue
    }

    const index = keys.intern(key, () => key)
    const mergedCallStack = merged[index]
    if (mergedCallStack) {
      addSelfMetrics(mergedCallStack, callStack)
    } else {
      merged[index] = {
        selfCount: callStack.selfCount,
        selfValues: new Float64Array(callStack.selfValues),
      }
    }
  }
  return merged
}

/**
 * Returns the key of {@link frames} with each run of hidden callers of a shown
 * frame replaced by {@link HIDDEN_FRAME_KEY}, or `null` when fewer than two
 * frames are shown. A truncated call stack's key ends in
 * {@link TRUNCATED_FRAME_KEY}, which counts as a shown frame, so it never
 * merges with a complete one.
 *
 * Hidden frames below the innermost shown frame are dropped, because the row
 * attributes their values to that frame.
 */
const shownCallStackKeyOf = (
  { frames, truncated }: AggregatedCallStackProfileCallStack,
  isShown: (func: AggregatedCallStackProfileFunction) => boolean,
  frameKeyOf: (func: AggregatedCallStackProfileFunction) => number,
): number[] | null => {
  const key: number[] = []
  let shownCount = 0
  let hidAnyFrame = false
  let hidAnyFunction = false
  for (const frame of frames) {
    if (!isShown(frame)) {
      hidAnyFrame = true
      hidAnyFunction ||= !isSyntheticEntry(frame)
      continue
    }

    if (hidAnyFrame && shownCount > 0) {
      key.push(HIDDEN_FRAME_KEY)
    }
    key.push(frameKeyOf(frame))
    shownCount++
    hidAnyFrame = false
    hidAnyFunction = false
  }
  // The program's execution starts at the outermost shown frame when only
  // synthetic entries are above it.
  if (hidAnyFunction && shownCount > 0) {
    key.push(HIDDEN_FRAME_KEY)
  }
  if (truncated && shownCount > 0) {
    key.push(TRUNCATED_FRAME_KEY)
    shownCount++
  }
  return shownCount < 2 ? null : key
}

const addSelfMetrics = (
  target: ShownCallStack,
  callStack: AggregatedCallStackProfileCallStack,
): void => {
  target.selfCount += callStack.selfCount
  for (let i = 0; i < target.selfValues.length; i++) {
    target.selfValues[i]! += callStack.selfValues[i]!
  }
}

/**
 * Hashes the keys' numbers directly, because building and hashing a key string
 * per call stack dominated the merge's runtime.
 */
const newCallStackKeyInterner = (): HashInterner<CallStackKey, CallStackKey> =>
  new HashInterner(
    key => {
      let hash = HASH_SEED
      for (const frameKey of key) {
        hash = mixHash(hash, frameKey)
      }
      return hash
    },
    (internedKey, key) =>
      internedKey.length === key.length &&
      internedKey.every((frameKey, i) => frameKey === key[i]),
  )

/** Returns the function a {@link CallStackKey}'s number identifies. */
type FunctionOf = (frameKey: number) => AggregatedCallStackProfileFunction

/**
 * Returns the list of callers of the complete {@link callStacks} that is the
 * longest common suffix of their keys, except it never returns a call stack as
 * long as one of them, or one with no shown frame.
 *
 * That cap makes it safe to remove the suffix from any complete call stack and
 * still have a non-empty call stack to format. A truncated call stack's root
 * is not where the program's execution started, so its callers are compared
 * with no other call stack's, and it keeps them.
 */
const findCommonCallStack = (
  shownCallStacks: { key: CallStackKey }[],
  functionOf: FunctionOf,
): ShownFrame[] => {
  const callStacks = shownCallStacks.filter(({ key }) => !isTruncatedKey(key))
  if (callStacks.length <= 1) {
    return []
  }

  let minLength = Infinity
  for (const { key } of callStacks) {
    minLength = Math.min(minLength, key.length)
  }
  const firstKey = callStacks[0]!.key
  let suffixLength = 0
  for (let length = 1; length < minLength; length++) {
    const frameKey = firstKey[firstKey.length - length]
    if (!callStacks.every(({ key }) => key[key.length - length] === frameKey)) {
      break
    }
    suffixLength = length
  }

  const suffix = firstKey.slice(firstKey.length - suffixLength)
  return suffix.every(frameKey => frameKey === HIDDEN_FRAME_KEY)
    ? []
    : shownFramesOf(suffix, functionOf)
}

const shownFramesOf = (
  key: CallStackKey,
  functionOf: FunctionOf,
): ShownFrame[] =>
  key.map(frameKey =>
    frameKey === HIDDEN_FRAME_KEY
      ? HIDDEN_FRAMES
      : frameKey === TRUNCATED_FRAME_KEY
        ? TRUNCATED_FRAMES
        : functionOf(frameKey),
  )

const recordCallStackNotation = (
  callStacks: { key: CallStackKey }[],
  notation: ShownFrameNotation,
): void => {
  notation.omitsFrames ||= callStacks.some(({ key }) =>
    key.includes(HIDDEN_FRAME_KEY),
  )
  notation.showsTruncated ||= callStacks.some(({ key }) => isTruncatedKey(key))
}
