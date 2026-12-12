import {
  formatArrow,
  formatCount,
  formatCountArrow,
} from '../helpers/format.ts'
import { capitalizePhrase, phrasing } from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { section } from '../helpers/section.ts'
import type { Block } from '../helpers/section.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import { defaultShowEntry } from '../options.ts'
import type {
  AggregatedProfileEntry,
  FormattingProfileToMdOptions,
} from '../options.ts'
import type { Diff, DiffSides } from './diff.ts'
import { phraseOf } from './measure.ts'
import type { Metric } from './metric.ts'
import { formatDiffTable, formatTable } from './table.ts'
import type { DiffTableOptions, Table } from './table.ts'

/**
 * What a profile section shows. A single input is the current side of a diff
 * whose base side has no entities, so its values are its changes and one
 * function formats a section of either type.
 */
export type View = {
  type: `single` | `diff`
  sides: DiffSides
  options: FormattingProfileToMdOptions
}

/**
 * Returns {@link view} with a filter that shows every entity when its own would
 * hide every entity the sections can show, so the body never vanishes.
 *
 * Ignoring the caller's filter logs a warning. Ignoring the default filter logs
 * an info line.
 */
export const resolveViewFilter = <V extends View>(
  view: V,
  {
    entities,
    formatsAnyEntity = entities.length > 0,
    noun,
  }: {
    entities: readonly ViewedEntity[]

    /** Whether the sections would show any entity without a filter. */
    formatsAnyEntity?: boolean
    noun: string
  },
): V => {
  const { sides, options } = view
  const showsAnyEntity = (showEntry: View[`options`][`showEntry`]) =>
    entities.some(entity =>
      showsEntity({ sides, options: { showEntry } }, entity),
    )
  if (!formatsAnyEntity || showsAnyEntity(options.showEntry)) {
    return view
  }

  const message = `entry filter ignored because it hides every ${noun}, so all ${noun}s are shown`
  if (showsAnyEntity(defaultShowEntry)) {
    options.logger.warn?.(message)
  } else {
    options.logger.info?.(`default ${message}`)
  }
  return { ...view, options: { ...options, showEntry: () => true } }
}

type ViewedEntity = Diff<DeepReadonly<AggregatedProfileEntry>>

/** Whether the entry filter shows an entity's entry on either side. */
export const showsEntity = (
  {
    sides,
    options: { showEntry },
  }: Pick<View, `sides`> & { options: Pick<View[`options`], `showEntry`> },
  { base, current }: ViewedEntity,
): boolean =>
  (base !== undefined && showEntry(base, sides.base.context)) ||
  (current !== undefined && showEntry(current, sides.current.context))

export const formatViewTitle = ({ type }: View, title: Phrase): Phrase =>
  type === `single` ? title : phrasing`${title} diff`

export const formatSides = (
  { type }: View,
  base: string,
  current: string,
): string => (type === `single` ? current : formatArrow(base, current))

export const formatCountSides = (
  { type }: View,
  base: number,
  current: number,
  unit: string,
): string =>
  type === `single`
    ? formatCount(current, unit)
    : formatCountArrow(base, current, unit)

export const formatRows = <Row>(
  { type }: View,
  columns: Table<Row>,
  rows: Diff<Row>[],
  options?: DiffTableOptions,
): Block =>
  type === `single`
    ? formatTable(
        columns,
        // A single input's base side has no rows.
        rows.map(({ current }) => current!),
      )
    : formatDiffTable(columns, rows, options)

export const formatMeasures = <M extends { metric: Metric }>(
  measures: readonly M[],
  formatContents: (measure: M) => Block,
): Block =>
  measures.length === 1
    ? formatContents(measures[0]!)
    : measures.map(measure =>
        section({
          title: capitalizePhrase(phraseOf(measure.metric, `titleNoun`)),
          children: formatContents(measure),
        }),
      )
