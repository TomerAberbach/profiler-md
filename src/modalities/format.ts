import type { PhrasingContent, RootContent } from 'mdast'
import { formatConjunction } from '../helpers/format.ts'
import {
  capitalizePhrase,
  conjunctionPhrase,
  inlineCode,
  paragraph,
  phrasing,
} from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { absoluteURLPath } from '../location.ts'
import type { SourceLocation } from '../location.ts'
import type { FormattingProfileToMdOptions } from '../options.ts'
import { phraseOf } from './measure.ts'
import type { Metric } from './metric.ts'

/** The document title for an input with the given metrics. */
export const formatTitle = (metrics: Metric[]): Phrase =>
  capitalizePhrase(
    metrics.length > 0
      ? phrasing`${conjunctionPhrase(
          metrics.map(metric => phraseOf(metric, `titleNoun`)),
        )} profile`
      : `profile`,
  )

/** {@link formatTitle} within a sentence, for text that is not Markdown. */
export const formatProfileName = (metrics: Metric[]): string =>
  metrics.length > 0
    ? `${formatConjunction(metrics.map(metric => metric.phrases.titleNoun))} profile`
    : `profile`

/**
 * A paragraph stating the base URL, so a reader can resolve a path shown
 * relative to it. A diff whose sides have their own base URLs states each.
 *
 * A relative path the profiler wrote is shown as written, and keeps a leading
 * `../`, so the note misstates its base. No committed input contains one.
 */
export const formatBaseURLNote = ({
  baseURL,
  baseSideBaseURL,
}: FormattingProfileToMdOptions): RootContent[] => {
  if (!baseURL) {
    return []
  }

  const baseURLs = baseSideBaseURL
    ? phrasing`${formatBaseURL(baseSideBaseURL)} on the base side and to ${formatBaseURL(baseURL)} on the current side`
    : [formatBaseURL(baseURL)]
  return [
    paragraph(
      phrasing`Paths starting with ${inlineCode(`./`)} or ${inlineCode(`../`)} are relative to ${baseURLs}.`,
    ),
  ]
}

const formatBaseURL = (baseURL: URL): PhrasingContent =>
  inlineCode(absoluteURLPath(baseURL))

/**
 * The note shown in place of a measure's sections when the input recorded no
 * value for it, e.g. a heap profile dumped when nothing was retained.
 * {@link scope} qualifies where nothing was recorded (a call stack profile's
 * ` in any sample`) and may be empty.
 */
export const formatZeroTotalNote = (
  metric: Metric,
  scope: Phrase,
): RootContent =>
  paragraph(
    phrasing`No ${phraseOf(metric, `pastParticipleVerbPhrase`)}${scope}.`,
  )

export type NamedFunction = {
  name: string
  location?: SourceLocation
}
