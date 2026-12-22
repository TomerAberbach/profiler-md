import { MILLISECONDS_METRIC } from '../../../modalities/metrics.ts'
import type { StackFrame } from '../../../modalities/stack-frame.ts'
import type { TraceEvent } from '../../../modalities/trace/type.ts'
import { attributesOf, v8Deoptimization } from '../common.ts'

/**
 * A step in V8 compiling, entering, or leaving optimized code, as
 * `--trace-opt`, `--trace-deopt`, or `--trace-osr` prints it.
 */
export type TieringLine = {
  event: TraceEvent

  /** The function the step is about, or `undefined` where the line names none. */
  function: StackFrame | undefined
}

/**
 * Reads a line V8 printed about optimized code, which can follow text the
 * program printed without a line ending.
 *
 * Returns `undefined` for any other line, and for one that repeats another
 * (e.g. the `compiling method` line of a `completed compiling` line).
 *
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/codegen/compiler.cc#L95-L305
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/execution/tiering-manager.cc#L116-L128
 * @see https://github.com/nodejs/node/blob/v22.22.3/deps/v8/src/deoptimizer/deoptimizer.cc#L652-L736
 */
export const parseTieringLine = (line: string): TieringLine | undefined => {
  const opening = OPENING.exec(line)
  if (!opening) {
    return undefined
  }
  const text = line.slice(opening.index + opening[0].length)
  return STEP_TO_PARSER.get(opening.groups!.step!)!(text)
}

type Parser = (text: string) => TieringLine | undefined

const parseMarking: Parser = text => {
  const split = splitFunction(text, ` for optimization to `)
  const groups = split && MARKING.exec(split.rest)?.groups
  return (
    groups && {
      event: instant(`marking for optimization`, {
        tier: tierName(groups.tier!),
        reason: groups.reason,
      }),
      function: split.function,
    }
  )
}

const MARKING =
  /^ for optimization to (?<tier>\w+), \w+::k\w+, reason: (?<reason>.*)\]$/u

const TARGET = ` (target `

const parseCompletion: Parser = text => {
  const split = splitFunction(text, TARGET)
  const groups = split && COMPLETION.exec(split.rest)?.groups
  return (
    groups && {
      event: compilation(compilationName(groups), groups.times!),
      function: split.function,
    }
  )
}

const TIER = String.raw`\(target (?<tier>\w+)\)(?<osr> OSR)?`
const TIMES = String.raw`- took (?<times>\d+\.\d+(?:, \d+\.\d+)*) ms`

const COMPLETION = new RegExp(String.raw`^ ${TIER} ${TIMES}\]$`, `u`)

const parseAbortion: Parser = text => {
  const split = splitFunction(text, TARGET)
  const groups = split && ABORTION.exec(split.rest)?.groups
  if (!groups) {
    return undefined
  }
  const name = `aborted ${compilationName(groups)}`
  const attributes = { reason: groups.reason }
  return {
    event:
      groups.times === undefined
        ? instant(name, attributes)
        : compilation(name, groups.times, attributes),
    function: split.function,
  }
}

const ABORTION = new RegExp(
  String.raw`^ ${TIER} because: (?<reason>.*?)(?: ${TIMES})?\]$`,
  `u`,
)

const parseFoundCode: Parser = text => {
  const split = splitFunction(text, TARGET)
  const groups = split && FOUND_CODE.exec(split.rest)?.groups
  return (
    groups && {
      event: instant(`found optimized code`, { tier: tierName(groups.tier!) }),
      function: split.function,
    }
  )
}

const FOUND_CODE = new RegExp(`^ ${TIER}`, `u`)

const parseDisabling: Parser = text => {
  const split = splitFunction(text, `, reason: `)
  const groups = split && DISABLING.exec(split.rest)?.groups
  return (
    groups && {
      event: instant(`disabled optimization`, { reason: groups.reason }),
      function: split.function,
    }
  )
}

const DISABLING = /^, reason: (?<reason>.*)\]$/u

const parseBailout: Parser = text => {
  const start = BAILOUT.exec(text)
  if (!start) {
    return undefined
  }
  const { kind, reason } = start.groups!
  const rest = text.slice(start[0].length)
  // V8 prints no function for code that has none.
  const split = splitFunction(rest, `, 0x`)
  const code = CODE.exec(split ? split.rest.slice(`, `.length) : rest)?.groups
  return (
    code && {
      event: v8Deoptimization({
        kind: kind!,
        reason: reason!,
        tier: tierName(code.tier!),
      }),
      function: split?.function,
    }
  )
}

const BAILOUT =
  /^\(kind: (?<kind>[\w-]+), reason: (?<reason>.*?)\): begin\. deoptimizing /u
const CODE = /^0x[\da-f]+ <Code (?<tier>\w+)/u

const parseDependencyChange: Parser = text => {
  const code = DEPENDENT_CODE.exec(text)
  if (!code) {
    return undefined
  }
  const split = splitFunction(text.slice(code[0].length), `) (opt id `)
  const groups = split && DEPENDENCY_CHANGE.exec(split.rest)?.groups
  return (
    groups && {
      event: v8Deoptimization({
        // The name V8's log has for it.
        kind: `dependency-change`,
        reason: groups.reason!,
        tier: tierName(code.groups!.tier!),
      }),
      function: split.function,
    }
  )
}

const DEPENDENT_CODE = /^0x[\da-f]+ <Code (?<tier>\w+)(?:\W[^>]*)?> \(/u
const DEPENDENCY_CHANGE =
  /^\) \(opt id \d+\) for deoptimization, reason: (?<reason>.*)\]$/u

const parseOnStackReplacement: Parser = text => {
  const groups = ON_STACK_REPLACEMENT.exec(text)?.groups
  return (
    groups && {
      event: instant(`OSR ${groups.step!}`, {}),
      function: { name: groups.name },
    }
  )
}

const ON_STACK_REPLACEMENT =
  /^(?<step>[^.]+)\. function: (?<name>.*?), (?:osr offset|old urgency): \d+/u

const STEP_TO_PARSER: ReadonlyMap<string, Parser> = new Map([
  // Before `marking`, which this starts with.
  [`marking dependent code`, parseDependencyChange],
  [`marking`, parseMarking],
  [`completed compiling`, parseCompletion],
  [`aborted compiling`, parseAbortion],
  [`aborted optimizing`, parseAbortion],
  [`found optimized code for`, parseFoundCode],
  [`disabled optimization for`, parseDisabling],
  [`bailout`, parseBailout],
  [`OSR -`, parseOnStackReplacement],
])

/**
 * Matches the start of a line about a step. A program can print any line, so
 * each pattern is matched once, from a fixed position, to take time linear in
 * the line's length.
 */
const OPENING = new RegExp(
  String.raw`\[(?<step>${[...STEP_TO_PARSER.keys()].join(`|`)}) `,
  `u`,
)

/**
 * Splits the function at the start of {@link text} from what V8 prints after
 * it, which starts with {@link after}.
 */
const splitFunction = (
  text: string,
  after: string,
): { function: StackFrame; rest: string } | undefined => {
  const end = text.indexOf(`>${after}`)
  const groups =
    end === -1 ? undefined : FUNCTION.exec(text.slice(0, end))?.groups
  if (!groups) {
    return undefined
  }
  const { sharedName, located } = groups
  return {
    function:
      sharedName === undefined
        ? locatedFunction(located!)
        : { name: sharedName.slice(1) },
    rest: text.slice(end + 1),
  }
}

/** A function or the code of one, as V8 prints an object. */
const FUNCTION =
  /^0x[\da-f]+ <(?:JSFunction(?<located>.*) \(sfi = 0x[\da-f]+\)|SharedFunctionInfo(?<sharedName>.*))$/u

/**
 * Reads a name, then the script `--trace-file-names` adds, as in
 * ` run </app.js>`. Either can be absent.
 */
const locatedFunction = (text: string): StackFrame => {
  const scriptStart =
    text.endsWith(`>`) && !INITIALIZER.test(text) ? text.lastIndexOf(` <`) : -1
  return scriptStart === -1
    ? { name: text.slice(1) }
    : {
        name: text.slice(1, scriptStart),
        definition: {
          type: `file`,
          urlOrPath: text.slice(scriptStart + 2, -1),
        },
      }
}

/** Matches the name V8 gives the function that sets a class's fields. */
const INITIALIZER = /^ <\w+_initializer>$/u

const compilationName = ({
  tier,
  osr,
}: Record<string, string | undefined>): string =>
  osr === undefined ? tierName(tier!) : `${tierName(tier!)} OSR`

/** V8 renamed `TURBOFAN` to `TURBOFAN_JS`. */
const tierName = (tier: string): string =>
  tier.toLowerCase().replace(/_js$/u, ``)

const instant = (
  name: string,
  attributes: Readonly<Record<string, string | undefined>>,
): TraceEvent => ({
  type: `instant`,
  name,
  category: `compilation`,
  attributes: attributesOf(attributes),
})

/** A compilation that took the milliseconds {@link times} lists, per step. */
const compilation = (
  name: string,
  times: string,
  attributes: Readonly<Record<string, string | undefined>> = {},
): TraceEvent => {
  const steps = times.split(`, `).map(Number)
  const names = steps.length === STEP_NAMES.length ? STEP_NAMES : [`compile`]
  return {
    type: `span`,
    name,
    category: `compilation`,
    duration: steps.reduce((sum, step) => sum + step, 0),
    attributes: [
      ...attributesOf(attributes),
      ...names.map((key, index) => ({
        key,
        value: { amount: steps[index]!, metric: MILLISECONDS_METRIC },
      })),
    ],
  }
}

/** The methods of V8's optimizing compilation jobs. */
const STEP_NAMES = [`prepare`, `execute`, `finalize`]
