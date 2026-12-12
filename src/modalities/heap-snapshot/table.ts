import type { FileReference, SourceLocation } from '../../location.ts'
import type { FormattingProfileToMdOptions } from '../../options.ts'
import { formatCategory } from '../category.ts'
import {
  bytesCell,
  codeCell,
  countCell,
  locationCell,
  shareCell,
  textCell,
} from '../table.ts'
import type { Column, Table } from '../table.ts'
import { formatRetainerName } from './aggregate.ts'
import type { HeapSnapshotNodeCategory } from './type.ts'

/** A category's row on one side. */
export type CategoryRow = SizeRow & {
  category: HeapSnapshotNodeCategory
  nodeCount: number
}

type SizeRow = {
  /** The row's size in bytes. */
  size: number

  /** The total the row's `%` is computed against. */
  total: number
}

const sizeColumns = (sizeLabel: string): Table<SizeRow> => [
  {
    header: { content: `%`, align: `right` },
    changeDeltaBefore: true,
    cellOf: row => shareCell(row.size, row.total),
  },
  {
    header: { content: sizeLabel, align: `right` },
    primary: true,
    cellOf: row => bytesCell(row.size),
  },
]

const instancesColumn: Column<{ instanceCount: number }> = {
  header: { content: `Instances`, align: `right` },
  cellOf: row => countCell(row.instanceCount),
}

const pathsColumn: Column<{ pathCount: number }> = {
  header: { content: `Paths`, align: `right` },
  cellOf: row => countCell(row.pathCount),
}

const examplePathColumn: Column<{ examplePath: string }> = {
  header: `Example path`,
  cellOf: row => codeCell(row.examplePath),
}

/** The columns of the overall largest node categories table. */
export const categoryColumns: Table<CategoryRow> = [
  {
    header: `Category`,
    cellOf: row => textCell(formatCategory(row.category)),
  },
  ...sizeColumns(`Size`),
  {
    header: { content: `Nodes`, align: `right` },
    cellOf: row => countCell(row.nodeCount),
  },
]

/** A constructor's row on one side. */
type ConstructorRow = SizeRow & {
  entity: LabeledEntity
  instanceCount: number
}

/** The columns of the largest constructors table. */
export const constructorColumns = (
  hasLocation: boolean,
  options: FormattingProfileToMdOptions,
): Table<ConstructorRow> => [
  ...sizeColumns(`Size`),
  instancesColumn,
  ...entityColumns(`Constructor`, hasLocation, options),
]

/** An instance group's row, or a jointly retained node group's. */
type ConstructorRetainerGroupRow = SizeRow & {
  nodeCount: number
  retainerPath: string
}

export const constructorRetainerGroupColumns: Table<ConstructorRetainerGroupRow> =
  [
    ...sizeColumns(`Size`),
    {
      header: { content: `Nodes`, align: `right` },
      cellOf: row => countCell(row.nodeCount),
    },
    { header: `Path`, cellOf: row => codeCell(row.retainerPath) },
  ]

/** A function's row on one side. */
export type FunctionRow = SizeRow & {
  entity: LabeledEntity
  selfSize: number
  instanceCount: number
  pathCount: number
  examplePath: string
}

/** The columns of the largest functions table. */
export const functionColumns = (
  hasLocation: boolean,
  options: FormattingProfileToMdOptions,
): Table<FunctionRow> => [
  ...sizeColumns(`Retained`),
  {
    header: { content: `Self`, align: `right` },
    cellOf: row => bytesCell(row.selfSize),
  },
  instancesColumn,
  pathsColumn,
  ...entityColumns(`Name`, hasLocation, options),
  examplePathColumn,
]

/** A retained node's row, located at its function or constructor. */
export type RetainedRow = SizeRow & {
  entity: LabeledEntity
  retainedSize: number
  path: string
}

/**
 * The columns of a function's largest retained nodes table, whose path column
 * is headed {@link pathHeader}.
 */
export const retainedColumns = (
  pathHeader: string,
  hasLocation: boolean,
  options: FormattingProfileToMdOptions,
): Table<RetainedRow> => [
  ...sizeColumns(`Self`),
  {
    header: { content: `Retained`, align: `right` },
    cellOf: row => bytesCell(row.retainedSize),
  },
  ...entityColumns(`Name`, hasLocation, options),
  { header: pathHeader, cellOf: row => codeCell(row.path) },
]

export type StringRow = SizeRow & {
  instanceCount: number
  pathCount: number
  name?: string
  examplePath: string
}

/** The columns of the largest strings table. */
export const stringColumns = (hasValues: boolean): Table<StringRow> => [
  ...sizeColumns(`Size`),
  instancesColumn,
  pathsColumn,
  ...(hasValues
    ? [
        {
          header: `Value`,
          cellOf: (row: StringRow) => codeCell(row.name ?? `(unknown)`),
        },
      ]
    : []),
  examplePathColumn,
]

type LabeledEntity = {
  name?: string
  nameLocation?: FileReference
  location?: SourceLocation
}

const entityColumns = (
  nameLabel: string,
  hasLocation: boolean,
  options: FormattingProfileToMdOptions,
): Table<{ entity: LabeledEntity }> => [
  {
    header: nameLabel,
    cellOf: row => codeCell(formatRetainerName(row.entity, options)),
  },
  ...(hasLocation
    ? [
        {
          header: `Location`,
          cellOf: (row: { entity: LabeledEntity }) =>
            locationCell(row.entity.location, options),
        },
      ]
    : []),
]
