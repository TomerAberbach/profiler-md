import { ProfilerMdError } from '../error.ts'
import { formatConjunction, toOneLine } from '../helpers/format.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { sourceReferenceId } from '../location.ts'
import type { Logger } from '../logger.ts'
import type { InputAggregator } from '../modalities/aggregator.ts'
import { modalitySpecOf } from '../modalities/registry.ts'
import type {
  AggregatedInput,
  Modality,
  ParsedInput,
} from '../modalities/registry.ts'
import type { DiffedInput, DiffInputMatch } from '../modalities/spec.ts'
import type {
  AggregationProfileToMdOptions,
  ProfileToMdContext,
  UncategorizedProfileEntry,
} from '../options.ts'
import { OriginDetector } from '../origins/index.ts'
import type { Origin, OriginEvidence, OriginMarker } from '../origins/index.ts'
import { withFallbackRejection } from './detect.ts'
import type { ParsedAsFormat } from './detect.ts'
import type { AggregatedInputPair } from './format.ts'
import type { ParseResult } from './parse.ts'
import { formatToSpec } from './registry.ts'

/**
 * A raw input's parsed inputs with their aggregators, under the context its
 * origin detection resolved.
 */
export type PreparedInputs = {
  /** What the caller calls the raw input, if anything. */
  name: string | undefined
  inputs: PreparedInput[]
  context: ProfileToMdContext
  recordTally: ParseResult[`recordTally`]
  detectError: ParsedAsFormat[`detectError`]
}

type PreparedInput = {
  input: ParsedInput
  aggregator: InputAggregator<AggregatedInput>
}

/** Creates each parsed input's aggregator and detects the origin across them. */
export const prepareParsedInput = (
  { parsed, recordTally, format, detectError }: ParsedAsFormat,
  options: AggregationProfileToMdOptions,

  /** The origin and the name the caller specified, if any. */
  { origin, name }: { origin?: Origin; name?: string } = {},
): PreparedInputs => {
  const inputs = parsed.map(input => ({
    input,
    aggregator: modalitySpecOf(input).aggregator(input, recordTally),
  }))

  const detector = new OriginDetector(formatToSpec[format], origin)
  for (const { aggregator } of inputs) {
    aggregator.detectOrigin(detector)
  }

  const context: ProfileToMdContext = { format, origin: detector.resolve() }
  // An input with no profiles has no entries to detect an origin from, and no
  // functions for the origin to categorize.
  if (inputs.length > 0) {
    logOrigin(detector, context, options)
  }
  return { name, inputs, context, recordTally, detectError }
}

/**
 * Aggregates the inputs a diff pairs, each merging its functions with no line
 * that the input it pairs with lacks.
 */
export const aggregatePreparedSides = (
  base: PreparedInputs,
  current: PreparedInputs,
  options: AggregationProfileToMdOptions,
): AggregatedInputPair[] => {
  const paired = pairPreparedSides(base, current, options)
  if (paired.type === `unpaired`) {
    // A side's parse failure explains why nothing pairs, so its rejection takes
    // precedence. Aggregating every input reads the records its tally checks.
    aggregatePreparedInputs(base, options)
    aggregatePreparedInputs(current, options)
    throw paired.error
  }

  const { pairs } = paired
  const pairedBase = { ...base, inputs: pairs.map(pair => pair.base) }
  const pairedCurrent = { ...current, inputs: pairs.map(pair => pair.current) }
  const baseInputs = aggregatePreparedInputs(pairedBase, options, pairedCurrent)
  const currentInputs = aggregatePreparedInputs(
    pairedCurrent,
    options,
    pairedBase,
  )
  return pairs.map(({ match }, index) => ({
    base: baseInputs[index]!,
    current: currentInputs[index]!,
    match,
  }))
}

/**
 * Pairs each side's inputs with the other side's that a diff can compare them
 * with, and warns about the inputs left unpaired. An input pairs first with
 * its only match where it is that match's only match too, so a side recording
 * different profiles than the other pairs each by what it measures. The rest
 * pair in order, with the first input they match.
 *
 * Returns an error instead when no input pairs, stating why where each side
 * has one, and naming each side's inputs otherwise. Logs why each unpaired
 * input matched none of the other side's at debug level.
 */
const pairPreparedSides = (
  base: PreparedInputs,
  current: PreparedInputs,
  { logger }: AggregationProfileToMdOptions,
): PairedInputs => {
  const candidates: InputPair[] = []
  const unmatched: (Omit<InputPair, `match`> & { reason: string })[] = []
  for (const baseInput of base.inputs) {
    for (const currentInput of current.inputs) {
      const match = matchDiffedInputs(
        { input: baseInput.input, context: base.context },
        { input: currentInput.input, context: current.context },
      )
      const pair = { base: baseInput, current: currentInput }
      if (match.type === `matched`) {
        candidates.push({ ...pair, match: match.match })
      } else {
        unmatched.push({ ...pair, reason: match.reason })
      }
    }
  }

  const { pairs, paired } = pairCandidates(candidates, base.inputs)

  // With no pairs, a single unmatched pair means each side has one input.
  if (pairs.length === 0 && unmatched.length === 1) {
    return {
      type: `unpaired`,
      error: new ProfilerMdError(unmatched[0]!.reason),
    }
  }

  if (logger.debug) {
    for (const {
      base: baseInput,
      current: currentInput,
      reason,
    } of unmatched) {
      if (!paired.has(baseInput) || !paired.has(currentInput)) {
        logger.debug(
          `the base ${inputName(baseInput, base.context)} and the current ${inputName(currentInput, current.context)} do not pair: ${reason}`,
        )
      }
    }
  }

  if (
    pairs.length === 0 &&
    (base.inputs.length > 0 || current.inputs.length > 0)
  ) {
    return {
      type: `unpaired`,
      error: new ProfilerMdError(
        `cannot diff inputs with no profiles in common, got: ${describeInputs(base)} in the base and ${describeInputs(current)} in the current`,
      ),
    }
  }

  warnUnpairedInputs(`base`, base, paired, logger)
  warnUnpairedInputs(`current`, current, paired, logger)
  return { type: `paired`, pairs }
}

type PairedInputs =
  | { type: `paired`; pairs: InputPair[] }
  | { type: `unpaired`; error: ProfilerMdError }

/** A base input and a current input a diff can compare by {@link match}. */
type InputPair = {
  base: PreparedInput
  current: PreparedInput
  match: unknown
}

const matchDiffedInputs = (
  base: DiffedInput<ParsedInput>,
  current: DiffedInput<ParsedInput>,
): DiffInputMatch<unknown> =>
  base.input.type === current.input.type
    ? modalitySpecOf(base.input).matchDiffed(base, current)
    : {
        type: `unmatched`,
        reason: `cannot diff a ${modalityName(base.input.type)} against a ${modalityName(current.input.type)}`,
      }

const modalityName = (modality: Modality): string =>
  modality.replaceAll(`-`, ` `)

/**
 * Pairs each candidate that is the only one for its base and its current
 * input, then each remaining candidate in order whose inputs are both unpaired.
 * Returns the pairs in base order, with the inputs they pair.
 */
const pairCandidates = (
  candidates: readonly InputPair[],
  baseInputs: readonly PreparedInput[],
): { pairs: InputPair[]; paired: ReadonlySet<PreparedInput> } => {
  const candidateCounts = new Map<PreparedInput, number>()
  for (const { base, current } of candidates) {
    candidateCounts.set(base, (candidateCounts.get(base) ?? 0) + 1)
    candidateCounts.set(current, (candidateCounts.get(current) ?? 0) + 1)
  }

  const paired = new Set<PreparedInput>()
  const baseToPair = new Map<PreparedInput, InputPair>()
  const addPair = (pair: InputPair): void => {
    baseToPair.set(pair.base, pair)
    paired.add(pair.base).add(pair.current)
  }
  for (const candidate of candidates) {
    if (
      candidateCounts.get(candidate.base) === 1 &&
      candidateCounts.get(candidate.current) === 1
    ) {
      addPair(candidate)
    }
  }
  for (const candidate of candidates) {
    if (!paired.has(candidate.base) && !paired.has(candidate.current)) {
      addPair(candidate)
    }
  }
  return {
    pairs: baseInputs.flatMap(input => baseToPair.get(input) ?? []),
    paired,
  }
}

const describeInputs = ({ inputs, context }: PreparedInputs): string =>
  inputs.length > 0
    ? formatConjunction(inputs.map(input => inputName(input, context)))
    : `no profiles`

const warnUnpairedInputs = (
  side: string,
  { inputs, context }: PreparedInputs,
  paired: ReadonlySet<PreparedInput>,
  logger: Logger,
): void => {
  const unpairedNames = inputs
    .filter(input => !paired.has(input))
    .map(input => inputName(input, context))
  if (unpairedNames.length > 0) {
    logger.warn?.(
      `diff omits profiles only the ${side} side records, got: ${formatConjunction(unpairedNames)}`,
    )
  }
}

const inputName = (
  { input }: PreparedInput,
  context: ProfileToMdContext,
): string => toOneLine(modalitySpecOf(input).name({ input, context }))

/**
 * Aggregates each prepared input, then rejects the raw input if the parse left
 * it with no records, or warns about what the parse skipped.
 *
 * On a side of a diff, {@link otherSide} is the other side's prepared inputs,
 * each at the index of the input it pairs with.
 */
export const aggregatePreparedInputs = (
  { name, inputs, context, recordTally, detectError }: PreparedInputs,
  options: AggregationProfileToMdOptions,
  otherSide?: PreparedInputs,
): AggregatedInput[] => {
  try {
    const aggregated = inputs.map(({ aggregator }, index) =>
      aggregator.aggregate(
        options,
        context,
        otherSide?.inputs[index]!.aggregator.linelessFunctionKeys?.(
          otherSide.context,
        ),
      ),
    )
    recordTally.throwOrWarn(options)
    return aggregated
  } catch (error: unknown) {
    throw prefixInputName(withFallbackRejection(detectError, error), name)
  }
}

/**
 * Prefixes an error's message with the name of the input it came from, so a
 * diff states which of its two inputs failed. It returns an error the caller's
 * data threw unchanged, because the caller already knows which data it was
 * reading.
 */
export const prefixInputName = (
  error: unknown,
  name: string | undefined,
): unknown =>
  name === undefined || !(error instanceof ProfilerMdError)
    ? error
    : new ProfilerMdError(`${name}: ${error.message}`, { cause: error })

const logOrigin = (
  detector: OriginDetector,
  { origin }: ProfileToMdContext,
  { logger }: AggregationProfileToMdOptions,
): void => {
  const { info, debug } = logger
  if (!info && !debug) {
    return
  }

  const { evidence, candidates } = detector
  if (evidence.type === `specified`) {
    info?.(`specified origin: ${origin}`)
    return
  }

  debug?.(`origin candidates, in priority order: ${candidates.join(`, `)}`)
  if (evidence.type === `fallback`) {
    info?.(`fallback origin: ${origin}`)
    debug?.(`no entry marked another origin`)
    return
  }

  info?.(`detected origin: ${origin}`)
  debug?.(describeOriginEvidence(origin, evidence))
}

const describeOriginEvidence = (
  origin: Origin,
  evidence: OriginEvidence & { type: `marker` | `hint` },
): string =>
  evidence.type === `marker`
    ? `${origin} is marked by the ${describeMarker(evidence.marker)}`
    : `${origin} is named by the format's metadata`

const describeMarker = (marker: OriginMarker): string => {
  switch (marker.type) {
    case `entry`:
      return `entry ${describeEntry(marker.entry)}`
    case `event`:
      return `event ${toOneLine(marker.event.name)}`
  }
}

const describeEntry = ({
  name = `<anonymous>`,
  location,
}: DeepReadonly<UncategorizedProfileEntry>): string =>
  toOneLine(location ? `${name} in ${sourceReferenceId(location)}` : name)
