import { fc, test } from '@fast-check/vitest'
import { describe, expect } from 'vitest'
import {
  ByteQueue,
  decodeUtf8Lines,
  decodeUtf8LinesAsync,
  startsWith,
  streamOf,
} from './bytes.ts'
import { chunk } from './testing.ts'

// Text built from line separators alongside 1-, 2-, 3-, and 4-byte UTF-8
// characters, so chunk boundaries fall on newlines and inside multi-byte
// sequences. All characters are well-formed, so the bytes roundtrip.
const text = fc.string({
  unit: fc.constantFrom(`\n`, `\r`, `a`, ` `, `é`, `→`, `𝟙`),
})

// The lines a decoder must yield at any chunk size
const splitLines = (text: string): string[] =>
  text.split(`\n`).map(line => (line.endsWith(`\r`) ? line.slice(0, -1) : line))

const encode = (text: string): Uint8Array => new TextEncoder().encode(text)

describe.each([
  {
    name: `decodeUtf8Lines`,
    decode: (bytes: Uint8Array, chunkSize?: number) =>
      Promise.resolve([...decodeUtf8Lines(bytes, chunkSize)]),
  },
  {
    name: `decodeUtf8LinesAsync`,
    decode: (bytes: Uint8Array, chunkSize = Infinity): Promise<string[]> =>
      Array.fromAsync(
        decodeUtf8LinesAsync(streamOf(...chunk(bytes, chunkSize))),
      ),
  },
])(`$name`, ({ decode }) => {
  test.each([
    {
      scenario: `yields newline-delimited lines`,
      text: `a\nbb\nccc`,
      expected: [`a`, `bb`, `ccc`],
    },
    {
      scenario: `strips a trailing carriage return`,
      text: `a\r\nb\r\nc`,
      expected: [`a`, `b`, `c`],
    },
    {
      scenario: `yields a trailing empty line when input ends with a newline`,
      text: `a\nb\n`,
      expected: [`a`, `b`, ``],
    },
    {
      scenario: `yields a single empty line for empty input`,
      text: ``,
      expected: [``],
    },
  ])(`$scenario`, async ({ text, expected }) => {
    await expect(decode(encode(text))).resolves.toStrictEqual(expected)
  })

  test.prop([text, fc.integer({ min: 1 })])(
    `roundtrips text through encode, chunked decode, and concat for any chunk size`,
    async (text, chunkSize) => {
      await expect(decode(encode(text), chunkSize)).resolves.toStrictEqual(
        splitLines(text),
      )
    },
  )

  test(`decodes a multi-byte sequence split across a chunk boundary`, async () => {
    // `→` is 3 bytes, so a chunk size of 2 cuts it apart
    await expect(decode(encode(`a→b\n→`), 2)).resolves.toStrictEqual([
      `a→b`,
      `→`,
    ])
  })

  test(`replaces invalid UTF-8, keeping the surrounding text`, async () => {
    await expect(
      decode(new Uint8Array([0x61, 0xff, 0x62])),
    ).resolves.toStrictEqual([`a\u{FFFD}b`])
  })

  test(`replaces a truncated trailing sequence`, async () => {
    // The first two bytes of `→` with the third missing.
    await expect(decode(new Uint8Array([0xe2, 0x86]))).resolves.toStrictEqual([
      `\u{FFFD}`,
    ])
  })
})

describe(`startsWith`, () => {
  test.prop([fc.uint8Array(), fc.nat()])(
    `accepts a prefix of the bytes themselves`,
    (data, length) => {
      expect(startsWith(data, data.subarray(0, length))).toBe(true)
    },
  )

  test.prop([fc.uint8Array(), fc.uint8Array({ minLength: 1 })])(
    `rejects a prefix longer than the bytes`,
    (data, extra) => {
      expect(startsWith(data, new Uint8Array([...data, ...extra]))).toBe(false)
    },
  )

  test.prop([fc.uint8Array({ minLength: 1 })])(
    `rejects a prefix differing in its last byte`,
    data => {
      const differing = Uint8Array.from(data)
      differing[differing.length - 1] = differing.at(-1)! ^ 1

      expect(startsWith(data, differing)).toBe(false)
    },
  )
})

const queueOf = (...parts: Uint8Array[]): ByteQueue => {
  const queue = new ByteQueue()
  for (const part of parts) {
    queue.push(part)
  }
  return queue
}

/** Takes {@link size} bytes at a time until the queue is empty. */
const drain = (queue: ByteQueue, size: number): number[] => {
  const taken: number[] = []
  while (queue.length > 0) {
    taken.push(...queue.take(Math.min(size, queue.length)))
  }
  return taken
}

const bytes = (...values: number[]): Uint8Array => new Uint8Array(values)

describe(`ByteQueue`, () => {
  test(`length sums the pushed parts`, () => {
    expect(queueOf(bytes(1, 2), bytes(3))).toHaveLength(3)
  })

  test(`push ignores empty parts`, () => {
    expect(queueOf(bytes(), bytes(1), bytes())).toHaveLength(1)
  })

  test(`uint32 reads a big-endian uint32 spanning part boundaries`, () => {
    expect(queueOf(bytes(0x12, 0x34), bytes(0x56, 0x78)).uint32(0)).toBe(
      0x12345678,
    )
  })

  test(`uint32 reads at an offset`, () => {
    expect(queueOf(bytes(0xff), bytes(0x00, 0x00, 0x00, 0x01)).uint32(1)).toBe(
      1,
    )
  })

  test(`uint8 reads the byte at an offset`, () => {
    expect(queueOf(bytes(1), bytes(2)).uint8(1)).toBe(2)
  })

  test(`uint32 reads little-endian when the flag is set`, () => {
    expect(queueOf(bytes(0x78, 0x56), bytes(0x34, 0x12)).uint32(0, true)).toBe(
      0x12345678,
    )
  })

  test(`int64 reads a big-endian signed int64 spanning part boundaries`, () => {
    expect(
      queueOf(
        bytes(0xff, 0xff, 0xff, 0xff),
        bytes(0xff, 0xff, 0xff, 0xff),
      ).int64(0),
    ).toBe(-1)
  })

  test(`take removes and returns the first bytes, splitting a part`, () => {
    const queue = queueOf(bytes(1, 2, 3, 4))

    const taken = queue.take(2)

    expect([...taken]).toStrictEqual([1, 2])
    expect(queue).toHaveLength(2)
  })

  test(`take returns a view of a part that holds the whole chunk`, () => {
    const part = bytes(1, 2, 3)
    const queue = queueOf(part)

    const first = queue.take(2)
    const rest = queue.take(1)

    expect(first.buffer).toBe(part.buffer)
    expect(rest.buffer).toBe(part.buffer)
  })

  test(`take drains across multiple parts`, () => {
    const queue = queueOf(bytes(1), bytes(2, 3), bytes(4))

    const taken = queue.take(4)

    expect([...taken]).toStrictEqual([1, 2, 3, 4])
    expect(queue).toHaveLength(0)
  })

  test.prop([fc.uint8Array({ minLength: 1 }), fc.integer({ min: 1 })])(
    `take reconstructs the pushed bytes for any part and take sizes`,
    (data, partSize) => {
      const queue = queueOf(...chunk(data, partSize))

      const taken = drain(queue, partSize)

      expect(taken).toStrictEqual([...data])
    },
  )

  test.prop([fc.uint8Array({ minLength: 8 }), fc.integer({ min: 1 })])(
    `uint32 and int64 match a DataView regardless of part sizes`,
    (data, partSize) => {
      const view = new DataView(data.buffer, data.byteOffset, data.byteLength)
      const queue = queueOf(...chunk(data, partSize))

      expect(queue.uint32(0)).toBe(view.getUint32(0))
      expect(queue.int64(0)).toBe(Number(view.getBigInt64(0)))
    },
  )
})
