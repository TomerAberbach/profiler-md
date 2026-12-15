import type { BinaryFormatSpec } from '../spec.ts'
import { matchesXhprof } from './matches.ts'
import { parseXhprof } from './parse.ts'

export const xhprofFormatSpec = {
  id: `xhprof`,
  title: `XHProf`,
  // `XHProfRuns_Default` names a file `<run ID>.<namespace>.xhprof`, see
  // https://github.com/longxinH/xhprof/blob/157fb0928e6189233291e3deb1fa4c36711912ab/xhprof_lib/utils/xhprof_runs.php.
  extension: `xhprof`,
  languages: [`php`],
  // XHProf defines the format, and Tideways' extension writes it to match. The
  // parser sets an origin hint for the statistics Tideways alone writes.
  fallbackOrigin: `xhprof`,
  type: `binary`,
  matches: matchesXhprof,
  parse: parseXhprof,
} as const satisfies BinaryFormatSpec
