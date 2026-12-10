import { parseCollapsedLine } from '../../../../src/formats/collapsed/parse.ts'
import { parseExampleFilename } from '../../../../src/formats/examples.ts'
import { aggregateInput } from '../../../../src/formats/index.ts'
import { formatSourceLocation } from '../../../../src/location.ts'
import { resolveProfileToMdOptions } from '../../../../src/options.ts'
import type { Origin } from '../../../../src/origins/index.ts'
import type { ChangeScript } from '../../change.ts'

/**
 * Makes copies of a collapsed input, each with one function slower under one of
 * its callers.
 */
const change: ChangeScript = (input, random, poisson, filename) => {
  const { origin } = parseExampleFilename(filename)
  const lines = parseLines(input, origin)
  return pickSlowdowns(findSlowdowns(lines), random).map(slowdown => ({
    output: formatLines(applySlowdown(lines, slowdown, poisson)),
    answer: `${slowdown.function} got slower, only where its direct caller is ${slowdown.caller}. Every other difference is noise. A correct answer names this function and this direct caller, and no other. It can leave out their locations, unless profile.md has several functions of that name.`,
  }))
}

export default change

/** A function and the caller its cost rose under. */
type Slowdown = { function: string; caller: string }

/**
 * A collapsed line, with the names of its leaf function and that function's
 * caller. A name is `undefined` when the frame has none.
 */
type Line = {
  stack: string
  count: number
  function: string | undefined
  caller: string | undefined
}

const parseLines = (text: string, origin: Origin): Line[] => {
  const nameOf = createNameOf(origin)
  return text.split(`\n`).flatMap(line => {
    const parsed = parseCollapsedLine(line)
    if (typeof parsed !== `object`) {
      return []
    }
    const { stack, count } = parsed
    const [caller, func] = [``, ...stack.split(`;`)].slice(-2)
    return { stack, count, function: nameOf(func!), caller: nameOf(caller!) }
  })
}

/**
 * Returns a function that names a frame's function as the Markdown does, with
 * its location, because functions such as closures share a name.
 */
const createNameOf = (
  origin: Origin,
): ((frame: string) => string | undefined) => {
  const frameToName = new Map<string, string | undefined>([[``, undefined]])
  return frame => {
    if (!frameToName.has(frame)) {
      const [parsed] = aggregateInput(
        { data: `${frame} 1\n`, format: `collapsed`, origin },
        OPTIONS,
      )
      const func =
        parsed?.type === `call-stack-profile` ? parsed.functions[0] : undefined
      frameToName.set(
        frame,
        func?.location
          ? `${func.name} (${formatSourceLocation(func.location, OPTIONS)})`
          : func?.name,
      )
    }
    return frameToName.get(frame)
  }
}

const OPTIONS = resolveProfileToMdOptions({ baseURL: null, logLevel: `error` })

const formatLines = (lines: Line[]): string =>
  lines.map(({ stack, count }) => `${stack} ${count}\n`).join(``)

/**
 * Returns every slowdown of a function too small to be found by its rank alone,
 * under a caller that is one of several.
 */
const findSlowdowns = (lines: Line[]): Slowdown[] => {
  const total = sum(lines)
  if (total < MIN_TOTAL) {
    return []
  }

  const functionToLines = Map.groupBy(lines, line => line.function)
  return [...functionToLines].flatMap(([func, functionLines]) => {
    const self = sum(functionLines)
    const share = self / total
    if (func === undefined || share < MIN_SHARE || share > MAX_SHARE) {
      return []
    }
    return [...Map.groupBy(functionLines, line => line.caller)].flatMap(
      ([caller, callerLines]) => {
        const count = sum(callerLines)
        return caller !== undefined &&
          caller !== func &&
          count >= MIN_CALLER_COUNT &&
          count / self <= MAX_CALLER_SHARE
          ? { function: func, caller }
          : []
      },
    )
  })
}

/** Below this, the sampling noise of a hot function reaches the added cost. */
const MIN_TOTAL = 600

const MIN_SHARE = 0.003
const MAX_SHARE = 0.03
const MIN_CALLER_COUNT = 2
const MAX_CALLER_SHARE = 0.5

/**
 * Picks slowdowns of different functions, because two of one function would
 * produce much the same Markdown.
 */
const pickSlowdowns = (
  slowdowns: Slowdown[],
  random: () => number,
): Slowdown[] => {
  const picked: Slowdown[] = []
  let remaining = slowdowns
  while (remaining.length > 0 && picked.length < MAX_SLOWDOWNS) {
    const slowdown = remaining[Math.floor(random() * remaining.length)]!
    picked.push(slowdown)
    remaining = remaining.filter(other => other.function !== slowdown.function)
  }
  return picked
}

const MAX_SLOWDOWNS = 4

/**
 * Raises the cost of the slowdown's function under its caller by
 * {@link ADDED_SHARE} of the profile, and draws every count again from a
 * Poisson distribution, as a second run of a sampling profiler would.
 */
const applySlowdown = (
  lines: Line[],
  slowdown: Slowdown,
  poisson: (mean: number) => number,
): Line[] => {
  const isSlowed = (line: Line): boolean =>
    line.function === slowdown.function && line.caller === slowdown.caller
  const factor =
    1 + (ADDED_SHARE * sum(lines)) / sum(lines.filter(line => isSlowed(line)))
  return lines
    .map(line => ({
      ...line,
      count: poisson(line.count * (isSlowed(line) ? factor : 1)),
    }))
    .filter(({ count }) => count > 0)
}

const ADDED_SHARE = 0.05

const sum = (lines: Line[]): number =>
  lines.reduce((total, { count }) => total + count, 0)
