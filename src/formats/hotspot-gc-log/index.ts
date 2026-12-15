import { lineParsers } from '../lines.ts'
import type { BinaryFormatSpec } from '../spec.ts'
import { matchesHotspotGcLog } from './matches.ts'
import { HotspotGcLogBuilder } from './parse.ts'

export const hotspotGcLogFormatSpec = {
  id: `hotspot-gc-log`,
  title: `HotSpot GC log`,
  extension: `gc.log`,
  // A rotated log's older files end in a number.
  filenamePattern: /^gc(?:[._-].*)?\.log(?:\.\d+)?$/u,
  languages: [`java`],
  fallbackOrigin: `jdk`,
  type: `binary`,
  matches: matchesHotspotGcLog,
  ...lineParsers(HotspotGcLogBuilder),
} as const satisfies BinaryFormatSpec
