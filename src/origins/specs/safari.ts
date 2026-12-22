import type { DeepReadonly } from '../../helpers/types.ts'
import { sourceReferencePathOrName } from '../../location.ts'
import type { EntryIdentity } from '../categorize.ts'
import {
  javaScriptCategory,
  javaScriptConstructorCategory,
  javaScriptMatchHeapSnapshotEdgeName,
} from '../javascript.ts'
import { jscConstructorCategory } from '../jsc.ts'
import type { OriginSpec } from '../spec.ts'

const isInjectedScript = ({
  name,
  location,
}: DeepReadonly<EntryIdentity>): boolean =>
  name?.startsWith(INJECTED_SCRIPT_MARKER) === true ||
  (location !== undefined &&
    sourceReferencePathOrName(location).includes(INJECTED_SCRIPT_MARKER))

/** The marker WebKit gives the scripts it injects (e.g. devtools internals). */
const INJECTED_SCRIPT_MARKER = `__InjectedScript_`

export const safariOriginSpec = {
  id: `safari`,
  title: `Safari`,
  formats: [`jsc-heap-snapshot`, `webkit-timeline-recording`],
  isMarkerEntry: isInjectedScript,
  categorizeFunction: entry =>
    javaScriptCategory(entry) ??
    (isInjectedScript(entry) || isBundledAccessoryScript(entry)
      ? `stdlib`
      : undefined) ??
    `ours`,
  categorizeHeapSnapshotConstructor: name =>
    jscConstructorCategory(name) ?? javaScriptConstructorCategory(name),
  matchHeapSnapshotEdgeName: javaScriptMatchHeapSnapshotEdgeName,
} as const satisfies OriginSpec

/**
 * Whether the entry comes from a script Safari bundles and runs in the page
 * (e.g. `FormMetadata.js`, its autofill/password metadata classifier). Those
 * scripts appear as a bare filename with no directory or scheme, while page
 * code always carries a full URL, so a bare `*.js` name marks browser work
 * that shouldn't be attributed to the page.
 */
const isBundledAccessoryScript = ({
  location,
}: DeepReadonly<EntryIdentity>): boolean => {
  if (location?.type !== `relative`) {
    return false
  }
  const { path } = location
  return path.endsWith(`.js`) && !path.includes(`/`)
}
