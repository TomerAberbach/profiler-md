import { isArray, isRecord } from '../../helpers/decode.ts'
import type { DeepReadonly } from '../../helpers/types.ts'
import type { TraceEvent } from '../../modalities/trace/type.ts'
import { nodeJavaScriptCategory } from '../javascript.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The `ProfilingPlugin` of webpack, which traces each plugin's work in a build
 * and records a V8 CPU profile of the process beside it.
 *
 * @see https://github.com/webpack/webpack/blob/v5.113.0/lib/debug/ProfilingPlugin.js
 */
export const webpackOriginSpec = {
  id: `webpack`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  // The plugin imitates a Chrome DevTools trace of a page whose URL is
  // `webpack`.
  isMarkerTraceEvent: event =>
    event.name === `TracingStartedInPage` && pageUrlOf(event) === `webpack`,
  categorizeEntry: nodeJavaScriptCategory,
  // A span is one call of a plugin's tap on a hook, named after the plugin. The
  // trace leaves out the hook, so a plugin that taps both the parser's hooks and
  // others (e.g. `InnerGraphPlugin`) is compilation.
  categorizeTraceEvent: ({ name }) =>
    PARSER_TAP.test(name) ? `parsing` : `compilation`,
  normalizeTraceEvent: event =>
    DEVTOOLS_EVENTS.has(event.name) ? null : event,
  // Strips the random ID that each loaded copy of serialize-javascript, which
  // webpack's minimizers serialize their options with, puts in the pattern it
  // finds its placeholders by. V8 names a regex's code after the pattern. The
  // copies' regexes share a match key. See
  // https://github.com/yahoo/serialize-javascript/blob/v6.0.2/index.js.
  matchEntry: matchEntryFromRules({
    name: [[/(?<=@__\([A-Z|]+\)-)[\da-f]{16,32}(?=-\(\\d\+\)__@)/u, ``]],
  }),
} as const satisfies OriginSpec

const pageUrlOf = ({ arguments: args }: DeepReadonly<TraceEvent>): unknown => {
  const data = args?.data
  const frame =
    isRecord(data) && isArray(data.frames) ? data.frames[0] : undefined
  return isRecord(frame) ? frame.url : undefined
}

/** The parser's own taps, and those of the plugins that only extend it. */
const PARSER_TAP = /Parser(?:Plugin)?$/u

/**
 * The events the plugin writes only so that Chrome DevTools loads the trace.
 * They state constants, except for `EvaluateScript`, which restates when the CPU
 * profile started and how long it took.
 */
const DEVTOOLS_EVENTS: ReadonlySet<string> = new Set([
  `TracingStartedInPage`,
  `TracingStartedInBrowser`,
  `TaskQueueManager::ProcessTaskFromWorkQueue`,
  `EvaluateScript`,
])
