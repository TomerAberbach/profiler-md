import { normalizeProfileToMdOptions } from '../../options.ts'
import { convertBytesToMd } from '../testing.ts'
import { hotspotGcLogFormatSpec } from './index.ts'

export const makeGcLog = (lines: string[]): Uint8Array =>
  new TextEncoder().encode(lines.map(line => `${line}\n`).join(``))

export const convertGcLog = (lines: string[]): string =>
  convertBytesToMd(
    hotspotGcLogFormatSpec,
    makeGcLog(lines),
    normalizeProfileToMdOptions(),
  )
