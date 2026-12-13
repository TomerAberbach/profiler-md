import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesCollapsed } from './matches.ts'
import { CollapsedProfileBuilder } from './parse.ts'

export const collapsedFormatSpec = {
  id: `collapsed`,
  title: `Collapsed stacks`,
  extension: `collapsed`,
  // FlameGraph's readme writes `out.folded` and `out.kern_folded`, see
  // https://github.com/brendangregg/FlameGraph#readme.
  filenamePattern: /[._]folded$/u,
  languages: [`elixir`, `java`, `nix`, `php`, `python`, `ruby`],
  // FlameGraph's stack-collapsing scripts define the format and profile nothing
  // themselves, so no emitting origin is canonical.
  fallbackOrigin: `unknown`,
  type: `binary`,
  matches: matchesCollapsed,
  ...lineParsers(CollapsedProfileBuilder),
} as const satisfies BinaryFormatSpec
