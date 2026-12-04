import { isArray, object } from '../../../helpers/decode.ts'

export const matchesV8HeapSnapshot = object({
  snapshot: object({ meta: object({ node_fields: isArray }) }),
  edges: isArray,
})
