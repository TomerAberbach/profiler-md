import type { PhrasingContent, RootContent } from 'mdast'
import {
  inlineCode,
  paragraph,
  phrasing,
  text,
} from '../../helpers/markdown.ts'
import {
  formatPosition,
  formatSourceLocation,
  isSameSourceReference,
} from '../../location.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { measureColumns } from '../function/index.ts'
import type { MeasureColumns, MeasureRow } from '../function/index.ts'
import { textCell } from '../table.ts'
import type { Table } from '../table.ts'
import type { AggregatedCallStackProfileFunction } from './aggregate.ts'

type CallStackRow = MeasureRow & {
  frames: ShownFrame[]
}

export type ShownFrame = AggregatedCallStackProfileFunction | PlaceholderFrames

/**
 * Frames that are no function, which a call stack or call tree names with
 * notation the profile section explains.
 */
export type PlaceholderFrames = {
  type: `placeholder`

  /** Identifies the frames beside function IDs, which are never negative. */
  key: number

  /** Shown as plain text, so it reads apart from the functions' names. */
  name: string
  notation: keyof ShownFrameNotation
}

/** How a call stack or call tree shows the frames it omits. */
export const OMITTED_FRAMES_NAME = `…`

/** Stands in for frames that `showEntry` hides. */
export const HIDDEN_FRAMES: PlaceholderFrames = {
  type: `placeholder`,
  key: -1,
  name: OMITTED_FRAMES_NAME,
  notation: `omitsFrames`,
}

/**
 * Stands in for the outermost frames the profiler dropped from a truncated
 * call stack, after its root frame.
 */
export const TRUNCATED_FRAMES: PlaceholderFrames = {
  type: `placeholder`,
  key: -2,
  name: `truncated`,
  notation: `showsTruncated`,
}

/**
 * Which of {@link HIDDEN_FRAMES} and {@link TRUNCATED_FRAMES} a
 * profile section shows, so {@link formatFrameNotationNote} explains those
 * alone.
 */
export type ShownFrameNotation = {
  omitsFrames: boolean
  showsTruncated: boolean
}

export const newShownFrameNotation = (): ShownFrameNotation => ({
  omitsFrames: false,
  showsTruncated: false,
})

export const formatFrameNotationNote = ({
  omitsFrames,
  showsTruncated,
}: ShownFrameNotation): RootContent[] => {
  const notes: PhrasingContent[] = [
    ...(omitsFrames
      ? phrasing`${inlineCode(OMITTED_FRAMES_NAME)} stands for omitted frames.`
      : []),
    ...(omitsFrames && showsTruncated ? [text(` `)] : []),
    ...(showsTruncated
      ? phrasing`${inlineCode(TRUNCATED_FRAMES.name)} stands for missing outermost callers.`
      : []),
  ]
  return notes.length === 0 ? [] : [paragraph(notes)]
}

/**
 * Trims {@link commonCallStack} off the frames of each row that is not
 * truncated.
 */
export const callStackColumns = (
  measure: MeasureColumns,
  commonCallStack: ShownFrame[],
  options: FormattingProfileToMdOptions,
): Table<CallStackRow> => [
  ...measureColumns(measure),
  {
    header: `Call stack`,
    cellOf: ({ frames }) =>
      textCell(
        formatCallStack(
          commonCallStack.length > 0 && frames.at(-1) !== TRUNCATED_FRAMES
            ? frames.slice(0, -commonCallStack.length)
            : frames,
          options,
        ),
      ),
  },
]

/** {@link frames} are in callee to caller order. */
export const formatCallStack = (
  frames: ShownFrame[],
  options: FormattingProfileToMdOptions,
): PhrasingContent[] => {
  let previousFunction: AggregatedCallStackProfileFunction | undefined
  return frames.flatMap((frame, index) => {
    const parts: PhrasingContent[] = index === 0 ? [] : [text(` ← `)]
    if (frame.type === `placeholder`) {
      parts.push(text(frame.name))
      return parts
    }

    parts.push(
      inlineCode(frame.displayName),
      ...formatFrameLocation(frame, previousFunction, options),
    )
    previousFunction = frame
    return parts
  })
}

/**
 * An ellipsis prints no location, so a shortened location after one still
 * refers to the last printed source.
 */
const formatFrameLocation = (
  frame: AggregatedCallStackProfileFunction,
  previousFunction: AggregatedCallStackProfileFunction | undefined,
  options: FormattingProfileToMdOptions,
): PhrasingContent[] => {
  const location = frameLocation(frame, previousFunction, options)
  if (location === undefined) {
    return []
  }
  return location.shortened
    ? [text(` (${location.text})`)]
    : [...phrasing` (${inlineCode(location.text)})`]
}

/**
 * {@link func}'s location, or its line and column alone when
 * {@link previousFunction} is in the same source.
 */
export const frameLocation = (
  func: AggregatedCallStackProfileFunction,
  previousFunction: AggregatedCallStackProfileFunction | undefined,
  options: FormattingProfileToMdOptions,
): { text: string; shortened: boolean } | undefined => {
  const { location } = func
  if (!location) {
    return undefined
  }

  const { location: previousLocation } = previousFunction ?? {}
  if (!previousLocation || !isSameSourceReference(location, previousLocation)) {
    return { text: formatSourceLocation(location, options), shortened: false }
  }

  const position = formatPosition(location)
  return position === undefined
    ? undefined
    : { text: position, shortened: true }
}
