import { literal } from '../helpers/decode.ts'
import { origins } from '../origins/index.ts'
import type { Origin } from '../origins/index.ts'
import { formats, formatToSpec } from './registry.ts'
import type { Format } from './registry.ts'

/**
 * An `examples/output/` or `examples/input/` filename parsed into its canonical
 * parts.
 */
export type Example = {
  /** Language or alias ID (e.g. `cpp`, `kotlin`). */
  language: string
  origin: Origin
  /** Capture configuration (e.g. `cpu`, `wall`); empty when absent. */
  config: string
  variant: ExampleVariant
  format: Format
}

/**
 * Parses a canonical `<lang>.<origin>.<config?>.<base|current|diff>.<ext...>`
 * example or input filename (with or without a trailing `.md`) into its parts.
 */
export const parseExampleFilename = (filename: string): Example => {
  const name = filename.endsWith(`.md`) ? filename.slice(0, -3) : filename
  const tokens = name.split(`.`)

  const variant = tokens.find(isVariant)
  if (variant === undefined) {
    throw new Error(`example ${filename} has no base, current, or diff variant`)
  }
  const variantIndex = tokens.indexOf(variant)

  const extension = tokens.slice(variantIndex + 1).join(`.`)
  const format = extensionFormats.get(extension)
  if (!format) {
    throw new Error(
      `example ${filename} has an unrecognized extension, got: .${extension}`,
    )
  }

  const origin = tokens[1]!
  if (!isOrigin(origin)) {
    throw new Error(`example ${filename} names an unregistered origin`)
  }

  return {
    language: tokens[0]!,
    origin,
    config: tokens.slice(2, variantIndex).join(`.`),
    variant,
    format,
  }
}

export type ExampleVariant = (typeof variants)[number]

export const variants = [`base`, `current`, `diff`] as const

const isVariant = literal(...variants)

const extensionFormats = new Map<string, Format>()
for (const format of formats) {
  const { extension } = formatToSpec[format]
  const existing = extensionFormats.get(extension)
  if (existing) {
    throw new Error(
      `formats ${existing} and ${format} share an extension: .${extension}`,
    )
  }
  extensionFormats.set(extension, format)
}

const isOrigin = (token: string): token is Origin =>
  (origins as string[]).includes(token)

/** A base input and the current input it is diffed against. */
export type ExampleDiffPair = {
  name: string
  ext: string
  base: string
  current: string
}

/**
 * Pairs the inputs named `<name>.base.<ext>` and `<name>.current.<ext>`. A
 * `<name>` with several extensions forms a pair per extension (e.g.
 * `javascript.node` has `.cpuprofile`, `.heapprofile`, and `.heapsnapshot`).
 */
export const exampleDiffPairs = (
  inputFilenames: Iterable<string>,
): ExampleDiffPair[] => {
  const pairs = new Map<
    string,
    { name: string; ext: string; base?: string; current?: string }
  >()
  for (const filename of inputFilenames) {
    const { variant } = parseExampleFilename(filename)
    if (variant === `diff`) {
      continue
    }

    const variantStart = filename.indexOf(`.${variant}.`)
    const name = filename.slice(0, variantStart)
    const ext = filename.slice(variantStart + variant.length + 2)
    const key = `${name}.${ext}`
    let pair = pairs.get(key)
    if (!pair) {
      pair = { name, ext }
      pairs.set(key, pair)
    }
    pair[variant] = filename
  }

  return [...pairs.values()].map(({ name, ext, base, current }) => {
    if (!base || !current) {
      throw new Error(
        `example ${base ?? current} has no ${base ? `current` : `base`} counterpart`,
      )
    }
    return { name, ext, base, current }
  })
}
