import { normalizeProfileToMdOptions } from '../../../options.ts'
import { convertBytesToMd, encodeLines } from '../../testing.ts'
import { v8TraceOutputFormatSpec } from './index.ts'

export const convertV8TraceOutput = (lines: readonly string[]): string =>
  convertBytesToMd(
    v8TraceOutputFormatSpec,
    encodeLines(lines),
    normalizeProfileToMdOptions({}),
  )
