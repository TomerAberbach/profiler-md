import { isArray, isRecord, object } from '../../../helpers/decode.ts'

export const matchesV8HeapProfile = object({ head: isRecord, samples: isArray })
