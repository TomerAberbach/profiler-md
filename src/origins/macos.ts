import type { CategoryRule } from './categorize.ts'
import { pathCategory } from './categorize.ts'

/** Categorizes the frameworks and libraries macOS installs. */
export const systemFrameworkCategory: CategoryRule = entry =>
  pathCategory(entry, `native`, SYSTEM_FRAMEWORK_DIRECTORY)

const SYSTEM_FRAMEWORK_DIRECTORY = /^\/System\/Library\//u
