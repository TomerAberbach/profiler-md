import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { profileToMd } from '../src/formats/index.ts'
import { EXAMPLE_INPUT_DIRECTORY } from './helpers/example-inputs.ts'

/**
 * Reports the function names {@link pattern} matches across every committed
 * profile, by the category each name has today.
 *
 * A category the rule matches names in is a category it changes. A rule meant
 * for one category that matches names in several is over-broad.
 */
const reportRuleMatches = (pattern: string): void => {
  const categoryToNames = matchNamesByCategory(new RegExp(pattern, `u`))
  const total = [...categoryToNames.values()].reduce(
    (count, names) => count + names.size,
    0,
  )
  console.log(`/${pattern}/ matches ${total} distinct function names\n`)
  for (const [category, names] of [...categoryToNames].sort(
    ([, names1], [, names2]) => names2.size - names1.size,
  )) {
    console.log(`${category} (${names.size})`)
    for (const name of [...names].sort().slice(0, 20)) {
      console.log(`  ${name}`)
    }
    if (names.size > 20) {
      console.log(`  … ${names.size - 20} more`)
    }
  }
}

const matchNamesByCategory = (rule: RegExp): Map<string, Set<string>> => {
  const categoryToNames = new Map<string, Set<string>>()
  for (const filename of readdirSync(EXAMPLE_INPUT_DIRECTORY)) {
    profileToMd(readFileSync(join(EXAMPLE_INPUT_DIRECTORY, filename)), {
      // The categorization option is the only place the pipeline exposes every
      // function.
      categorizeFunction: ({ name, category }) => {
        if (rule.test(name)) {
          const names = categoryToNames.get(category) ?? new Set()
          categoryToNames.set(category, names.add(name))
        }
        return category
      },
    })
  }
  return categoryToNames
}

const pattern = process.argv[2]
if (pattern === undefined) {
  console.error(`usage: pnpm categories <pattern>`)
  process.exit(1)
}
reportRuleMatches(pattern)
