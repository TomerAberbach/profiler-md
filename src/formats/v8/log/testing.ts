import { normalizeProfileToMdOptions } from '../../../options.ts'
import type { ProfileToMdOptions } from '../../../options.ts'
import { convertBytesToMd, encodeLines } from '../../testing.ts'
import { v8LogFormatSpec } from './index.ts'

/** Converts a log of {@link records} that Node wrote. */
export const convertV8Log = (
  records: string[],
  options: ProfileToMdOptions = {},
): string =>
  convertBytesToMd(
    v8LogFormatSpec,
    encodeLines([NODE_HEADER, ...records]),
    normalizeProfileToMdOptions(options),
  )

export const NODE_HEADER = `v8-version,12,4,254,21,-node.56,0`
