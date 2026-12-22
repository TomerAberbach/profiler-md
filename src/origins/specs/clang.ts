import type { TraceEvent } from '../../modalities/trace/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'
import { locateArgument } from '../trace-locations.ts'

/**
 * Clang's `-ftime-trace`, which traces the compiler compiling one translation
 * unit.
 *
 * Its events have no marker. A trace states its writer in the `process_name`
 * metadata event, which the Trace Event Format parser passes on lowercased as
 * an origin hint.
 */
export const clangOriginSpec = {
  id: `clang`,
  title: `Clang`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  isOriginHint: hint => CLANG_EXECUTABLE.test(hint),
  categorizeEntry: categorizeGenericEntry,
  // Every event is the compiler at work. `Source` is the lexing and parsing of
  // one file, and the `Parse*` events are the parsing of one declaration.
  categorizeTraceEvent: ({ name }) =>
    PARSING_EVENT.test(name) ? `parsing` : `compilation`,
  // Clang compiles on one thread. It marks a `Source` event async because a file
  // and a declaration can each start in the other and end outside it:
  // https://github.com/llvm/llvm-project/commit/e61922d327c39805a7303586f4b0accf3398c774
  isThreadWork: ({ name }) => name === `Source`,
  // Clang ends a trace with one `Total <name>` event per event name, each on a
  // thread of its own, stating the summed duration of that name's events. Its
  // `count` and `avg ms` arguments are the only arguments Clang writes as
  // numbers.
  //
  // The `detail` of an event is a location where the event has no name of its own
  // to state, such as a declaration being parsed, and a name otherwise.
  normalizeTraceEvent: event =>
    event.name.startsWith(`Total `) &&
    typeof event.arguments?.count === `number` &&
    typeof event.arguments[`avg ms`] === `number`
      ? null
      : locateArgument(
          locateArgument(splitSpelling(event), `detail`),
          `spelling`,
        ),
} as const satisfies OriginSpec

/**
 * Splits where the source spells a token a macro expands to from where the macro
 * is used, which Clang writes as `/a.c:100:1 <Spelling=/b.h:97:22>`.
 */
const splitSpelling = (event: TraceEvent): TraceEvent => {
  const detail = event.arguments?.detail
  const spelling = typeof detail === `string` ? SPELLING.exec(detail) : null
  return spelling
    ? {
        ...event,
        arguments: {
          ...event.arguments,
          detail: spelling.groups!.detail,
          spelling: spelling.groups!.spelling,
        },
      }
    : event
}

// https://github.com/llvm/llvm-project/blob/llvmorg-19.1.7/clang/lib/Basic/SourceLocation.cpp
const SPELLING = /^(?<detail>[^<]+) <Spelling=(?<spelling>[^<>]+)>$/u

// Clang states the filename of its executable with symlinks resolved
// (`llvm/lib/Support/TimeProfiler.cpp`), so the name depends on the install
// layout. LLVM's own install names the executable `clang-<major>` and links
// `clang` and `clang++` to it, Debian's names it `clang`, and the Windows
// installer copies it to `clang++.exe` and `clang-cl.exe`.
const CLANG_EXECUTABLE = /^(?:clang(?:-\d+)?|clang\+\+|clang-cl)(?:\.exe)?$/u

const PARSING_EVENT = /^(?:Source$|Parse)/u
