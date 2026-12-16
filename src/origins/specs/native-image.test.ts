import { describe, expect, test } from 'vitest'
import { nativeImageOriginSpec } from './native-image.ts'

describe(`isMarkerTraceEvent`, () => {
  const { isMarkerTraceEvent } = nativeImageOriginSpec

  test.each([
    [`Pause Full GC`, true],
    [`Pause Incremental GC`, true],
    [`Pause Full`, false],
    [`Pause Degenerated GC`, false],
    [`Pause Young (Normal)`, false],
    [`Concurrent Mark`, false],
  ])(`a span named %s is a marker: %s`, (name, expected) => {
    expect(isMarkerTraceEvent({ type: `span`, name })).toBe(expected)
  })
})
