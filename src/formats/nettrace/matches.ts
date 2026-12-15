import { startsWith } from '../../helpers/bytes.ts'
import { NETTRACE_MAGIC } from './stream.ts'

export const matchesNettrace = (bytes: Uint8Array): boolean =>
  startsWith(bytes, NETTRACE_MAGIC)
