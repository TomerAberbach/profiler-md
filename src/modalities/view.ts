import { formatArrow } from '../helpers/format.ts'
import { capitalizePhrase, phrasing } from '../helpers/markdown.ts'
import type { Phrase } from '../helpers/markdown.ts'
import { section } from '../helpers/section.ts'
import type { Block } from '../helpers/section.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import type {
  AggregatedProfileEntry,
  FormattingProfileToMdOptions,
} from '../options.ts'
import type { Diff, DiffSides } from './diff.ts'
import { resolveEntryFilter, showDiffEntity } from './format.ts'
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

type ViewedEntity = Diff<DeepReadonly<AggregatedProfileEntry>>

/** Whether the entry filter shows an entity's entry on either side. */
export const showsEntity = (
  { sides, options }: View,
  entity: ViewedEntity,
): boolean => showDiffEntity(entity, sides, options.showEntry)

/** {@link view} with the entry filter {@link resolveEntryFilter} resolves. */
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
): V => ({
  ...view,
  options: resolveEntryFilter({
    options: view.options,
    formatsAnyEntry: formatsAnyEntity,
    showsAnyEntry: showEntry =>
      entities.some(entity => showDiffEntity(entity, view.sides, showEntry)),
    entities: noun,
  }),
})

export const formatViewTitle = ({ type }: View, title: Phrase): Phrase =>
  type === `single` ? title : phrasing`${title} diff`

/** Both sides' text joined by an arrow, or a single input's own. */
export const formatSides = (
  { type }: View,
  base: string,
  current: string,
): string => (type === `single` ? current : formatArrow(base, current))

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

/** Each measure's contents, in a section of its own when there are several. */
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
