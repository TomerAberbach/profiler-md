/** Fills in the fields StackProf writes whatever the run's options are. */
export const makeStackprofDump = ({
  mode = `cpu`,
  interval = 1000,
  samples,
  frames,
  ...dump
}: {
  mode?: string
  interval?: number | null
  samples: number
  gc_samples?: number
  frames: Record<string, Partial<StackprofFrameInput>>
  raw?: number[]
  raw_lines?: number[]
  raw_timestamp_deltas?: number[]
}): Record<string, unknown> => ({
  version: 1.2,
  mode,
  interval,
  samples,
  gc_samples: 0,
  missed_samples: 0,
  metadata: {},
  frames: Object.fromEntries(
    Object.entries(frames).map(([id, frame]) => [
      id,
      { name: `work`, file: ``, total_samples: 0, samples: 0, ...frame },
    ]),
  ),
  ...dump,
})

type StackprofFrameInput = {
  name: string
  file: string
  line: number | null
  total_samples: number
  samples: number
  edges: Record<string, number>
  lines: Record<string, [total: number, self: number]>
}

/**
 * Encodes JSON data as `Marshal.dump` does a hash with symbol keys. A key of
 * digits becomes an integer.
 */
export const encodeMarshal = (value: unknown): Uint8Array => {
  const bytes = [4, 8]
  const symbols = new Map<string, number>()

  const writeByteSequence = (text: string): void => {
    const encoded = new TextEncoder().encode(text)
    bytes.push(...integerBytes(encoded.length), ...encoded)
  }

  const writeSymbol = (symbol: string): void => {
    const index = symbols.get(symbol)
    if (index === undefined) {
      symbols.set(symbol, symbols.size)
      bytes.push(charCode(`:`))
      writeByteSequence(symbol)
    } else {
      bytes.push(charCode(`;`), ...integerBytes(index))
    }
  }

  const write = (value: unknown): void => {
    if (value === null) {
      bytes.push(charCode(`0`))
    } else if (typeof value === `string`) {
      bytes.push(charCode(`I`), charCode(`"`))
      writeByteSequence(value)
      bytes.push(...integerBytes(1))
      writeSymbol(`E`)
      bytes.push(charCode(`T`))
    } else if (typeof value === `number`) {
      if (Number.isSafeInteger(value)) {
        bytes.push(charCode(`i`), ...integerBytes(value))
      } else {
        bytes.push(charCode(`f`))
        writeByteSequence(String(value))
      }
    } else if (Array.isArray(value)) {
      bytes.push(charCode(`[`), ...integerBytes(value.length))
      for (const element of value) {
        write(element)
      }
    } else {
      const entries = Object.entries(value as object)
      bytes.push(charCode(`{`), ...integerBytes(entries.length))
      for (const [key, value] of entries) {
        if (/^\d+$/u.test(key)) {
          write(Number(key))
        } else {
          writeSymbol(key)
        }
        write(value)
      }
    }
  }

  write(value)
  return new Uint8Array(bytes)
}

const charCode = (char: string): number => char.codePointAt(0)!

const integerBytes = (value: number): number[] => {
  if (value === 0) {
    return [0]
  }
  return value > 0 && value < 123
    ? [value + 5]
    : [4, value & 0xff, (value >> 8) & 0xff, (value >> 16) & 0xff, value >>> 24]
}
