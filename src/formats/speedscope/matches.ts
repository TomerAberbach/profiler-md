import { isArray, isRecord, literal, object } from '../../helpers/decode.ts'

export const matchesSpeedscope = object({
  $schema: literal(`https://www.speedscope.app/file-format-schema.json`),
  profiles: isArray,
  shared: isRecord,
})
