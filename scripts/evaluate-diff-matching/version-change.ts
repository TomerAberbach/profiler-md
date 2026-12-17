import type { AggregatedHeapSnapshot } from '../../src/modalities/heap-snapshot/aggregate.ts'
import { mapPosition } from './file-diff.ts'
import type { GroundTruth } from './ground-truth.ts'
import { locatedEntitiesOf } from './inputs.ts'
import type { FunctionInput } from './inputs.ts'
import type { PositionMap, SourceReferenceMap } from './position.ts'
import {
  upgradedFileAt,
  upgradedFileKey,
  upgradedFileOf,
} from './upgraded-projects.ts'

/**
 * Maps a base position in an upgraded project's file through the file's diff,
 * and any other position to itself, and maps each source reference the same
 * way. Returns `undefined` when no located base entity is in an upgraded
 * project, so the example pair profiles the same code.
 *
 * {@link groundTruth} must have the diff of every file the base profiles.
 */
export const versionChangeMap = (
  base: FunctionInput | AggregatedHeapSnapshot,
  current: FunctionInput | AggregatedHeapSnapshot,
  groundTruth: GroundTruth,
):
  | { positionMap: PositionMap; sourceReferenceMap: SourceReferenceMap }
  | undefined => {
  const upgraded = locatedEntitiesOf(base).some(
    ({ location }) => upgradedFileAt(location) !== undefined,
  )
  if (!upgraded) {
    return undefined
  }

  const currentPaths = upgradedFileProfiledPaths(current)

  /**
   * The current side's source reference of a base one, and the upgraded
   * project file it is, or `undefined` when its project has no fetchable
   * version.
   */
  const currentFileOf = (sourceReference: string) => {
    const upgradedFile = upgradedFileOf(sourceReference)
    if (!upgradedFile) {
      return { sourceReference, upgradedFile }
    }
    const { project, path } = upgradedFile
    return project.download
      ? {
          sourceReference:
            currentPaths.get(upgradedFileKey(project, path)) ?? sourceReference,
          upgradedFile,
        }
      : undefined
  }

  return {
    sourceReferenceMap: sourceReference =>
      currentFileOf(sourceReference)?.sourceReference,
    positionMap: position => {
      const currentFile = currentFileOf(position.sourceReference)
      if (!currentFile?.upgradedFile) {
        return currentFile && position
      }
      const { project, path } = currentFile.upgradedFile
      const diff = groundTruth[project.name]!.files[path]!
      const mapped = mapPosition(diff, position)
      return (
        mapped && { sourceReference: currentFile.sourceReference, ...mapped }
      )
    },
  }
}

/**
 * The input's profiled path of each upgraded project file, keyed by the
 * project's name and the file's path within the project.
 */
const upgradedFileProfiledPaths = (
  input: FunctionInput | AggregatedHeapSnapshot,
): Map<string, string> => {
  const profiledPaths = new Map<string, string>()
  for (const { location } of locatedEntitiesOf(input)) {
    const upgradedFile = upgradedFileAt(location)
    if (upgradedFile) {
      profiledPaths.set(
        upgradedFileKey(upgradedFile.project, upgradedFile.path),
        upgradedFile.sourceReference,
      )
    }
  }
  return profiledPaths
}
