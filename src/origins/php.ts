import type { StackFrame } from '../modalities/stack-frame.ts'
import { pathCategory } from './categorize.ts'
import type { CategoryRule } from './categorize.ts'

/**
 * Moves the declaring class of a method, or the namespace of a function outside
 * any class, out of a frame's name and into its definition.
 *
 * Use it only for a frame with no other source reference.
 */
export const splitPhpQualifier = (frame: StackFrame): StackFrame => {
  const name = frame.name ?? ``
  const match = METHOD.exec(name) ?? NAMESPACED_FUNCTION.exec(name)
  if (!match) {
    return frame
  }
  const { qualifier, func } = match.groups!
  return {
    ...frame,
    name: func!,
    definition: { type: `logical`, name: qualifier! },
  }
}

/**
 * A class or namespace name contains neither a colon nor a brace, so the
 * qualifier ends before a closure's name, which can contain the method that
 * defines the closure.
 */
const METHOD = /^(?<qualifier>[^:{]+)::(?<func>.+)$/su
const NAMESPACED_FUNCTION = /^(?<qualifier>[^:{]+)\\(?<func>[^\\]+)$/u

/**
 * A frame located by its declaring class or namespace instead of a file never
 * matches, because neither contains an install directory.
 */
export const vendorCategory: CategoryRule = entry =>
  pathCategory(entry, `third-party`, VENDOR_DIRECTORY)

/** Composer's install directory, at the root of a project or of a package. */
const VENDOR_DIRECTORY = /(?:^|\/)vendor\//u
