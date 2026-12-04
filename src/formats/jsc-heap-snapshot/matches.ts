import { isArray, isNumber, literal, object } from '../../helpers/decode.ts'

// Accepts the `GCDebugging` variant, so the parser states why it rejects it.
export const matchesJSCHeapSnapshot = object({
  version: isNumber,
  type: literal(`Inspector`, `GCDebugging`),
  nodes: isArray,
})
