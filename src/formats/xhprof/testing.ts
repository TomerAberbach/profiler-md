type PhpValue =
  string | number | null | readonly (readonly [string | number, PhpValue])[]

const textEncoder = new TextEncoder()

/**
 * Encodes a value as PHP's `serialize()` does, with an array as its entries in
 * order, because a JavaScript object would move its integer keys first.
 */
export const serializePhp = (value: PhpValue): Uint8Array =>
  textEncoder.encode(serializedText(value))

const serializedText = (value: PhpValue): string => {
  if (value === null) {
    return `N;`
  }
  if (typeof value === `string`) {
    return `s:${textEncoder.encode(value).length}:"${value}";`
  }
  if (typeof value === `number`) {
    return Number.isSafeInteger(value)
      ? `i:${value};`
      : `d:${Number.isNaN(value) ? `NAN` : value};`
  }
  const entries = value
    .map(([key, entry]) => `${serializedText(key)}${serializedText(entry)}`)
    .join(``)
  return `a:${value.length}:{${entries}}`
}

/** Builds the array `xhprof_disable()` returns, from each entry's statistics. */
export const makeXhprofProfile = (
  entries: Record<string, Record<string, PhpValue>>,
): Uint8Array =>
  serializePhp(
    Object.entries(entries).map(
      ([key, statistics]) => [key, Object.entries(statistics)] as const,
    ),
  )

/** Builds the array `xhprof_sample_disable()` returns, a sample per 0.1 s. */
export const makeXhprofSamples = (callStacks: string[]): Uint8Array =>
  serializePhp(
    callStacks.map(
      (callStack, index) => [`1700000000.${index}00000`, callStack] as const,
    ),
  )
