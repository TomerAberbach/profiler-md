import {
  either,
  isArray,
  isRecord,
  literal,
  object,
} from '../../helpers/decode.ts'

const isSchemaUrl = literal(
  `https://www.speedscope.app/file-format-schema.json`,
)

export const matchesSpeedscope = either(
  object({ $schema: isSchemaUrl, profiles: isArray, shared: isRecord }),
  // PowerShell's `Profiler` module writes the `$schema` key without its `$`, see
  // https://github.com/nohwnd/Profiler/issues/82
  object({ schema: isSchemaUrl, profiles: isArray, shared: isRecord }),
)
