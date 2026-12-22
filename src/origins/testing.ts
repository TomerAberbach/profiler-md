import { formatToSpec } from '../formats/registry.ts'
import type { Format } from '../formats/registry.ts'
import type { UncategorizedFunctionEntry } from '../options.ts'
import type { Origin } from './index.ts'
import { OriginDetector } from './index.ts'

export const determineOrigin = ({
  format,
  entries,
  hint,
}: {
  format: Format
  entries: readonly UncategorizedFunctionEntry[]
  /** A parser origin hint applied before the entries. */
  hint?: string
}): Origin => {
  const detector = new OriginDetector(formatToSpec[format])
  if (hint !== undefined) {
    detector.hint(hint)
  }
  detector.addAll(entries)
  return detector.resolve()
}

export const relativeEntry = (
  name: string,
  path?: string,
): UncategorizedFunctionEntry => ({
  type: `function`,
  name,
  displayName: name,
  ...(path ? { location: { type: `relative`, path } } : {}),
})

export const logicalEntry = (
  name: string,
  logicalName?: string,
): UncategorizedFunctionEntry => ({
  type: `function`,
  name,
  displayName: name,
  ...(logicalName ? { location: { type: `logical`, name: logicalName } } : {}),
})

export const absoluteEntry = (
  name: string,
  url: string,
): UncategorizedFunctionEntry => ({
  type: `function`,
  name,
  displayName: name,
  location: { type: `absolute`, url: new URL(url) },
})
