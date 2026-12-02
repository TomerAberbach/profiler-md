import type { JsonFormatSpec } from '../spec.ts'
import { matchesWebKitTimelineRecording } from './matches.ts'
import { parseWebKitTimelineRecording } from './parse.ts'

export const webkitTimelineRecordingFormatSpec = {
  id: `webkit-timeline-recording`,
  title: `WebKit timeline recording`,
  extension: `webkit-timeline-recording.json`,
  languages: [`javascript`],
  fallbackOrigin: `safari`,
  type: `json`,
  matches: matchesWebKitTimelineRecording,
  parse: parseWebKitTimelineRecording,
} as const satisfies JsonFormatSpec
