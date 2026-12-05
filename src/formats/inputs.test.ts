import { expect, test, vi } from 'vitest'
import { expectLogs } from '../testing.ts'
import { parseExampleFilename } from './examples.ts'
import { diffProfiles } from './index.ts'
import {
  detectionLogs,
  injectedInputs,
  inputWarnings,
  readInput,
} from './testing.ts'

vi.setConfig({ testTimeout: 125_000 })

// `current` is a near-identical re-run of `base`, so diffing `base` alone halves
// the conversions.
const baseInputs = injectedInputs().filter(
  filename => parseExampleFilename(filename).variant === `base`,
)

// This regex checks only that the format was detected and conversion ran end to
// end.
const MARKDOWN_DIFF_REGEX = /^# .*diff/iu

test.each(baseInputs)(
  `diffProfiles auto-detects %s and produces zero deltas against itself`,
  filename => {
    const content = readInput(filename)

    const md = diffProfiles(content, content, { baseURL: null })

    expect(md).toMatch(MARKDOWN_DIFF_REGEX)
    // No regressions or improvements when diffing an input against itself.
    expect(md).not.toMatch(/Regressions|Improvements/u)
    expectLogs([
      ...detectionLogs(filename, md),
      ...detectionLogs(filename, md),
      ...inputWarnings(filename),
      ...inputWarnings(filename),
    ])
  },
)
