/**
 * A name an input records, or `(unnamed)` for an empty or missing one, so every
 * name the Markdown shows is visible.
 *
 * Label a name where an aggregator reads it, before keying or pairing by it. A
 * function with no name is `(anonymous)` instead.
 */
export const nameOrUnnamed = (name: string | undefined): string =>
  name === undefined || name === `` ? `(unnamed)` : name
