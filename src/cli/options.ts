import { glob, lstat, readFile } from 'node:fs/promises'
import { normalize, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import convertSourceMap from 'convert-source-map'
import { isArray, isRecord, isString } from '../helpers/decode.ts'
import { formatCount, toOneLine } from '../helpers/format.ts'
import type { DeepReadonly } from '../helpers/types.ts'
import {
  defaultCategorizeFunctions,
  defaultMatchEntry,
  defaultShowEntry,
} from '../index.ts'
import type {
  AggregatedProfileEntry,
  ProfileEntry,
  ProfileToMdOptions,
  SourceMap,
} from '../index.ts'
import {
  absoluteFileReference,
  sourceReferenceId,
  sourceReferencePathOrName,
} from '../location.ts'
import { normalizeLogger } from '../logger.ts'
import type { Logger } from '../logger.ts'
import type { EntryCategory } from '../modalities/registry.ts'
import { formatRegexRule } from './cli.ts'
import type { CLIArgs, RegexCategory, RegexReplacement } from './cli.ts'
import { CliError } from './error.ts'

/**
 * Every flag except those the conversion reads elsewhere, so that a flag added
 * to the CLI without being passed here fails to compile.
 */
type BuildOptionsFlags = Omit<
  CLIArgs,
  `help` | `output` | `format` | `origin` | `pager` | `color` | `input`
> & {
  logger: Logger
  /** Whether a CURRENT profile was passed to diff against. */
  diff: boolean
}

type BuiltOptions = {
  options: ProfileToMdOptions
  /**
   * Warns about each regex flag rule that changed nothing in the output, and
   * each match flag the conversion ignored, so call it once the conversion
   * finishes.
   */
  warnUnmatchedRules: () => void
}

export const buildOptions = async ({
  topN,
  minCategoryShare,
  baseURL,
  sourceMaps,
  matchName,
  matchLocation,
  category,
  hide,
  show,
  hideCategory,
  showCategory,
  logger,
  logLevel,
  diff,
}: BuildOptionsFlags): Promise<BuiltOptions> => {
  const normalizedLogger = normalizeLogger(logger, logLevel)
  const matchEntry = buildMatchEntry(
    matchName,
    matchLocation,
    diff,
    normalizedLogger,
  )
  const categorizeFunctions = buildCategorizeFunctions(
    category,
    normalizedLogger,
  )
  const showEntry = buildShowEntry(
    { hide, show, hideCategory, showCategory },
    normalizedLogger,
  )
  return {
    options: {
      topN,
      minCategoryShare,
      // A directory literally named `auto` is still reachable via `./auto`.
      baseURL:
        baseURL === undefined || baseURL === `auto` || URL.canParse(baseURL)
          ? baseURL
          : resolve(baseURL),
      sourceMaps: await loadSourceMaps(sourceMaps, normalizedLogger),
      matchEntry: matchEntry.option,
      categorizeFunctions: categorizeFunctions.option,
      showEntry: showEntry.option,
      logger,
      logLevel,
    },
    warnUnmatchedRules: () => {
      matchEntry.warnUnmatched()
      categorizeFunctions.warnUnmatched()
      showEntry.warnUnmatched()
    },
  }
}

/**
 * An option built from regex flag rules, with `warnUnmatched` to call once the
 * conversion finishes.
 */
type RuleOption<Option> = {
  option: Option
  /** Warns about each rule that changed nothing in the output. */
  warnUnmatched: () => void
}

/**
 * Builds `matchEntry`, whose `warnUnmatched` warns that the match flags were
 * ignored when there is no diff. Builds no option without a diff, so the
 * library doesn't warn about the ignored flags a second time.
 */
const buildMatchEntry = (
  nameRules: readonly RegexReplacement[],
  locationRules: readonly RegexReplacement[],
  diff: boolean,
  logger: Logger,
): RuleOption<ProfileToMdOptions[`matchEntry`]> => {
  const nameFlagRules = trackFlagRules(
    `--match-name`,
    nameRules,
    formatRegexRule,
    logger,
  )
  const locationFlagRules = trackFlagRules(
    `--match-location`,
    locationRules,
    formatRegexRule,
    logger,
  )
  const warnUnmatched = () => {
    for (const flagRules of [nameFlagRules, locationFlagRules]) {
      if (diff) {
        flagRules.warnUnmatched()
      } else {
        warnIgnoredWithoutDiff(flagRules, logger)
      }
    }
  }
  if (!diff || (nameRules.length === 0 && locationRules.length === 0)) {
    return { option: undefined, warnUnmatched }
  }

  return {
    option: (entry, context) => {
      const match = defaultMatchEntry(entry, context)
      const name = applyNameReplacements(
        match?.name ?? entry.name,
        entry.displayName?.slice(entry.name?.length) ?? ``,
        nameFlagRules,
      )
      const location = applyReplacements(
        match?.location ??
          (entry.location ? sourceReferenceId(entry.location) : undefined),
        locationFlagRules,
      )
      return {
        ...(name === undefined ? {} : { name }),
        ...(location === undefined ? {} : { location }),
      }
    },
    warnUnmatched,
  }
}

const buildCategorizeFunctions = (
  rules: readonly RegexCategory[],
  logger: Logger,
): RuleOption<ProfileToMdOptions[`categorizeFunctions`]> => {
  const categoryRules = trackFlagRules(
    `--category`,
    rules,
    formatRegexRule,
    logger,
  )
  const { warnUnmatched } = categoryRules
  if (rules.length === 0) {
    return { option: undefined, warnUnmatched }
  }

  return {
    option: (entries, context) => {
      const categories = defaultCategorizeFunctions(entries, context)
      return entries.map((entry, index) => {
        const rule = rules.find(([regex]) => matchesEntry(regex, entry))
        if (!rule) {
          return categories[index]!
        }
        categoryRules.recordMatch(rule)
        return rule[1]
      })
    },
    warnUnmatched,
  }
}

const buildShowEntry = (
  {
    hide,
    show,
    hideCategory,
    showCategory,
  }: {
    hide: readonly RegExp[]
    show: readonly RegExp[]
    hideCategory: readonly EntryCategory[]
    showCategory: readonly EntryCategory[]
  },
  logger: Logger,
): RuleOption<ProfileToMdOptions[`showEntry`]> => {
  const hideRules = trackFlagRules(`--hide`, hide, formatRegex, logger)
  const showRules = trackFlagRules(`--show`, show, formatRegex, logger)
  const warnUnmatched = () => {
    hideRules.warnUnmatched()
    showRules.warnUnmatched()
  }
  if (
    hide.length === 0 &&
    show.length === 0 &&
    hideCategory.length === 0 &&
    showCategory.length === 0
  ) {
    return { option: undefined, warnUnmatched }
  }

  const hiddenCategories = new Set<string>(hideCategory)
  const shownCategories = new Set<string>(showCategory)
  return {
    option: entry => {
      if (!defaultShowEntry(entry)) {
        return false
      }
      const shown = show.length === 0 || testRules(showRules, entry, false)
      const hidden = testRules(hideRules, entry, !shown)
      return (
        shown &&
        !hidden &&
        (shownCategories.size === 0 || shownCategories.has(entry.category)) &&
        !hiddenCategories.has(entry.category)
      )
    },
    warnUnmatched,
  }
}

type FlagRules<Rule> = {
  flag: string
  rules: readonly Rule[]
  /**
   * Returns whether matching the rule would record anything: false once it
   * matched, and always false when warnings are disabled.
   */
  wouldRecordMatch: (rule: Rule) => boolean
  recordMatch: (rule: Rule) => void
  warnUnmatched: () => void
}

/**
 * Tracks which of the flag's rules match, and warns that each rule that
 * matched no entry changed nothing in the output. Tracks nothing when the
 * logger's `warn` is undefined.
 *
 * The warning claims no effect on the output rather than no match in the input,
 * because a formatter tests only the entries it may show.
 */
const trackFlagRules = <Rule>(
  flag: string,
  rules: readonly Rule[],
  format: (rule: Rule) => string,
  logger: Logger,
): FlagRules<Rule> => {
  const { warn } = logger
  if (!warn) {
    return {
      flag,
      rules,
      wouldRecordMatch: () => false,
      recordMatch: () => {},
      warnUnmatched: () => {},
    }
  }

  const matched = new Set<Rule>()
  return {
    flag,
    rules,
    wouldRecordMatch: rule => !matched.has(rule),
    recordMatch: rule => {
      matched.add(rule)
    },
    warnUnmatched: () => {
      for (const rule of rules) {
        if (!matched.has(rule)) {
          warn(`${flag} changed nothing in the output, got: ${format(rule)}`)
        }
      }
    },
  }
}

const warnIgnoredWithoutDiff = (
  flagRules: FlagRules<RegexReplacement>,
  logger: Logger,
): void => {
  if (flagRules.rules.length > 0) {
    logger.warn?.(
      `${flagRules.flag} ignored because it pairs entries only across a diff\n  hint: pass a CURRENT profile to diff against`,
    )
  }
}

/**
 * Applies each rule to the name, or to the name with the {@link ending} its
 * display name adds where the rule matches only that, so a rule can match the
 * name the Markdown shows.
 */
const applyNameReplacements = (
  name: string | undefined,
  ending: string,
  flagRules: FlagRules<RegexReplacement>,
): string | undefined => {
  if (name === undefined || ending === ``) {
    return applyReplacements(name, flagRules)
  }
  for (const rule of flagRules.rules) {
    const [regex, replacement] = rule
    if (hasMatch(name, regex)) {
      name = name.replace(regex, replacement)
      flagRules.recordMatch(rule)
    } else if (hasMatch(`${name}${ending}`, regex)) {
      name = `${name}${ending}`.replace(regex, replacement)
      ending = ``
      flagRules.recordMatch(rule)
    }
  }
  return name
}

const applyReplacements = (
  value: string | undefined,
  flagRules: FlagRules<RegexReplacement>,
): string | undefined => {
  if (value === undefined) {
    return undefined
  }
  for (const rule of flagRules.rules) {
    const [regex, replacement] = rule
    if (flagRules.wouldRecordMatch(rule) && hasMatch(value, regex)) {
      flagRules.recordMatch(rule)
    }
    value = value.replace(regex, replacement)
  }
  return value
}

const hasMatch = (value: string, regex: RegExp): boolean =>
  // `search` ignores the global regex's `lastIndex`, which `test` advances.
  // eslint-disable-next-line unicorn/prefer-regexp-test
  value.search(regex) !== -1

const formatRegex = (regex: RegExp): string => regex.source

/**
 * Returns whether any rule matches the entry, recording each one that does.
 * Once the result is known, or `resultIgnored` is true, tests only the rules
 * whose match would be recorded. A rule that decides nothing because another
 * rule already did still counts as matched.
 */
const testRules = (
  flagRules: FlagRules<RegExp>,
  entry: DeepReadonly<AggregatedProfileEntry>,
  resultIgnored: boolean,
): boolean => {
  let matched = false
  for (const rule of flagRules.rules) {
    if ((resultIgnored || matched) && !flagRules.wouldRecordMatch(rule)) {
      continue
    }
    if (matchesEntry(rule, entry)) {
      flagRules.recordMatch(rule)
      matched = true
    }
  }
  return matched
}

/**
 * Returns whether the regex matches the entry's name, its display name, its
 * location's URL, path, or logical name, or an absolute URL's pathname alone, so
 * a pattern written for a path matches whether or not the reference carries a
 * protocol and host.
 */
const matchesEntry = (
  regex: RegExp,
  { name, displayName, location }: DeepReadonly<ProfileEntry>,
): boolean =>
  (name !== undefined && regex.test(name)) ||
  (displayName !== undefined &&
    displayName !== name &&
    regex.test(displayName)) ||
  (location !== undefined &&
    (regex.test(sourceReferenceId(location)) ||
      regex.test(sourceReferencePathOrName(location))))

const loadSourceMaps = async (
  patterns: readonly string[],
  logger: Logger,
): Promise<SourceMap[]> => {
  const paths = (
    await Promise.all(
      patterns.map(async pattern => {
        const matched = await sourceMapPathsOf(pattern)
        if (matched.length === 0) {
          logger.warn?.(
            `--source-maps matched no file, got: ${toOneLine(pattern)}`,
          )
        }
        return matched
      }),
    )
  ).flat()

  return Promise.all(
    paths.map(async path => {
      let content
      try {
        content = await readFile(path, `utf8`)
      } catch (error) {
        throw new CliError(`cannot read source map ${toOneLine(path)}`, 1, {
          cause: error,
        })
      }

      try {
        return parseSourceMap(content, path, logger)
      } catch (error) {
        throw new CliError(`cannot parse source map ${toOneLine(path)}`, 1, {
          cause: error,
        })
      }
    }),
  )
}

const sourceMapPathsOf = async (pattern: string): Promise<string[]> => {
  const paths = []
  for await (const path of glob(pattern)) {
    if (await isNamedOrRegularFile(path, pattern)) {
      paths.push(path)
    }
  }
  return paths
}

/**
 * Whether {@link pattern} names {@link path} in full, or {@link path} is a
 * regular file reached through no link below the directories
 * {@link pattern} names.
 *
 * An attacker can put a link to any file the user can read, or a pipe, where a
 * glob matches it. The caller chose what a name in the pattern refers to.
 */
const isNamedOrRegularFile = async (
  path: string,
  pattern: string,
): Promise<boolean> => {
  const segments = normalize(path).split(sep)
  const patternSegments = normalize(pattern).split(sep)
  const unnamedIndex = segments.findIndex(
    (segment, index) =>
      segment !== patternSegments[index] || GLOB_CHARACTER.test(segment),
  )
  if (unnamedIndex === -1) {
    // `directory/**` also matches the directory.
    return segments.length === patternSegments.length
  }

  for (let end = unnamedIndex + 1; end < segments.length; end++) {
    const stats = await lstat(segments.slice(0, end).join(sep))
    if (stats.isSymbolicLink()) {
      return false
    }
  }
  return (await lstat(path)).isFile()
}

/** A link's name can equal the glob that matches it, such as `*.map`. */
const GLOB_CHARACTER = /[*?[{(\\]/u

const parseSourceMap = (
  content: string,
  path: string,
  logger: Logger,
): SourceMap => {
  const inline = convertSourceMap.fromSource(content)
  // Default `file` to the containing file, so the map matches profile locations
  // that reference that file.
  const sourceMap: unknown = inline
    ? withDefaultFile(inline.toObject(), pathToFileURL(resolve(path)).href)
    : JSON.parse(content)
  if (logger.debug && isRecord(sourceMap)) {
    const file = isString(sourceMap.file) ? sourceMap.file : `<none>`
    logger.debug(
      `loaded ${inline ? `inline` : `JSON`} source map from ${toOneLine(`${path} for generated file ${file}`)} with ${describeContents(sourceMap)}`,
    )
  }
  // The library accepts a source map of any shape.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  return resolveSourceMapSources(sourceMap, path) as SourceMap
}

const describeContents = ({
  sections,
  sources,
}: Readonly<Record<string, unknown>>): string =>
  isArray(sections)
    ? formatCount(sections.length, `section`)
    : formatCount(isArray(sources) ? sources.length : 0, `source`)

const withDefaultFile = (sourceMap: unknown, file: string): unknown =>
  isRecord(sourceMap)
    ? { ...sourceMap, file: sourceMap.file ?? file }
    : sourceMap

/**
 * Pre-resolves relative source paths against the map file's path so that
 * `source-map-js` returns absolute URLs.
 */
const resolveSourceMapSources = (sourceMap: unknown, path: string): unknown => {
  if (!isRecord(sourceMap)) {
    return sourceMap
  }
  if (isArray(sourceMap.sections)) {
    return {
      ...sourceMap,
      sections: sourceMap.sections.map(section =>
        isRecord(section)
          ? { ...section, map: resolveSourceMapSources(section.map, path) }
          : section,
      ),
    }
  }
  if (sourceMap.sourceRoot || !isArray(sourceMap.sources)) {
    return sourceMap
  }

  return {
    ...sourceMap,
    sources: sourceMap.sources.map(source =>
      !isString(source) || absoluteFileReference(source)
        ? source
        : new URL(source, pathToFileURL(resolve(path))).href,
    ),
  }
}
