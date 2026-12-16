import { normalizeProfileToMdOptions } from '../../options.ts'
import { convertBytesToMd, encodeLines } from '../testing.ts'
import { hotspotGcLogFormatSpec } from './index.ts'

export const convertGcLog = (lines: string[]): string =>
  convertBytesToMd(
    hotspotGcLogFormatSpec,
    encodeLines(lines),
    normalizeProfileToMdOptions(),
  )
