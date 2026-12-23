import { brotliCompressSync, gzipSync } from 'node:zlib'
import { describe, expect, test } from 'vitest'
import { ProfilerMdError } from '../error.ts'
import { concatUint8Arrays, streamOf } from '../helpers/bytes.ts'
import { asLz4Frame, bytesOf, chunk } from '../helpers/testing.ts'
import type { ProfileData } from '../options.ts'
import * as node from './compression.node.ts'
import type { CompressionRuntime } from './compression.ts'
import {
  bufferDecompressed,
  bufferDecompressedAsync,
  withDecompressed,
  withDecompressedAsync,
} from './compression.ts'
import * as web from './compression.web.ts'
import { dataToBytes } from './parse.ts'

const text = new TextEncoder().encode(`{"profile": "${`x`.repeat(1000)}"}`)
const gzipped = new Uint8Array(gzipSync(text))
const brotlied = new Uint8Array(brotliCompressSync(text))
const lz4ed = asLz4Frame(text)

/** Text a caller compressed twice, of which one codec is stripped. */
const gzippedBrotlied = new Uint8Array(gzipSync(brotlied))

/** Bytes a brotli decoder rejects, or accepts after decoding only their start. */
const notBrotli = [
  { scenario: `bytes that are not brotli`, bytes: text },
  {
    // An uncompressed pprof profile can begin with these bytes.
    scenario: `bytes that begin with an empty brotli stream`,
    bytes: Uint8Array.from([0x0a, 0x05, 0x01, 0x02]),
  },
  {
    scenario: `bytes that begin with a brotli stream longer than them`,
    bytes: concatUint8Arrays([
      brotlied,
      new TextEncoder().encode(`main;work 5\n`),
    ]),
  },
]

function* oneShot(bytes: Uint8Array): Iterable<Uint8Array> {
  yield* chunk(bytes, 3)
}

// Vitest runs on Node, so `#compression` resolves to the Node runtime here.
describe(`withDecompressed`, () => {
  test(`passes a string through`, () => {
    expect(withDecompressed(`{"a": 1}`, data => data)).toBe(`{"a": 1}`)
  })

  test(`buffers an array of chunks`, () => {
    expect(withDecompressed(chunk(gzipped, 5), dataToBytes)).toStrictEqual(text)
  })

  test(`streams an uncompressed one-shot iterable into the attempt`, () => {
    let pulled = 0
    const chunks = chunk(text, 3)
    const source = (function* (): Iterable<Uint8Array> {
      for (const value of chunks) {
        pulled++
        yield value
      }
    })()
    let pulledBeforeAttempt
    const attempt = (data: ProfileData) => {
      pulledBeforeAttempt = pulled
      return dataToBytes(data)
    }

    expect(withDecompressed(source, attempt)).toStrictEqual(text)
    expect(pulledBeforeAttempt).toBeLessThan(chunks.length)
  })

  test(`buffers an iterable that returns a fresh iterator, stripping brotli`, () => {
    expect(
      withDecompressed(new Set(chunk(brotlied, 5)), dataToBytes),
    ).toStrictEqual(text)
  })

  test(`closes a one-shot iterable the attempt left unread`, () => {
    let closed = false
    const source = (function* (): Iterable<Uint8Array> {
      try {
        yield* chunk(text, 3)
      } finally {
        closed = true
      }
    })()

    expect(() =>
      withDecompressed(source, () => {
        throw new Error(`rejected`)
      }),
    ).toThrow(`rejected`)
    expect(closed).toBe(true)
  })

  test.each([
    [`gzip`, gzipped],
    [`an LZ4 frame`, lz4ed],
  ])(`strips %s from a one-shot iterable`, (_, compressed) => {
    expect(withDecompressed(oneShot(compressed), dataToBytes)).toStrictEqual(
      text,
    )
  })

  // Identifying brotli takes a second read, which a one-shot iterable lacks.
  test(`passes a one-shot iterable of brotli through`, () => {
    expect(withDecompressed(oneShot(brotlied), dataToBytes)).toStrictEqual(
      brotlied,
    )
  })

  test.each([
    [`gzip`, gzipped],
    [`an LZ4 frame`, lz4ed],
    [`brotli`, brotlied],
  ])(`strips %s`, (_, compressed) => {
    expect(withDecompressed(compressed, dataToBytes)).toStrictEqual(text)
  })

  test.each(notBrotli)(`passes $scenario through`, ({ bytes }) => {
    expect(withDecompressed(bytes, data => data)).toBe(bytes)
  })

  test(`strips one codec from data compressed twice`, () => {
    expect(withDecompressed(gzippedBrotlied, data => data)).toStrictEqual(
      brotlied,
    )
  })

  test(`reports a corrupt gzip input as the caller's`, () => {
    const corrupt = gzipped.slice(0, 20)

    expect(() => withDecompressed(corrupt, dataToBytes)).toThrow(
      ProfilerMdError,
    )
    expect(() => withDecompressed(corrupt, dataToBytes)).toThrow(
      `cannot decompress the gzip input`,
    )
  })

  test(`reports a corrupt LZ4 input as the caller's`, () => {
    const corrupt = lz4ed.slice(0, 12)

    expect(() => withDecompressed(corrupt, dataToBytes)).toThrow(
      ProfilerMdError,
    )
    expect(() => withDecompressed(corrupt, dataToBytes)).toThrow(
      `cannot decompress the LZ4 input`,
    )
  })
})

describe(`bufferDecompressed`, () => {
  test(`drops a string's leading byte order mark alone`, () => {
    expect(bufferDecompressed(`\u{FEFF}\u{FEFF}a\u{FEFF}`)).toBe(
      `\u{FEFF}a\u{FEFF}`,
    )
  })

  test(`strips brotli from a one-shot iterable`, () => {
    expect(bufferDecompressed(oneShot(brotlied))).toStrictEqual(text)
  })
})

describe(`withDecompressedAsync`, () => {
  test(`passes an uncompressed stream through, with the peeked bytes`, async () => {
    await expect(
      withDecompressedAsync(streamOf(...chunk(text, 3)), bytesOf),
    ).resolves.toStrictEqual(text)
  })

  test.each([
    [`gzip`, gzipped],
    [`an LZ4 frame`, lz4ed],
  ])(`strips %s from a blob and a stream`, async (_, compressed) => {
    await expect(
      withDecompressedAsync(new Blob([compressed]), bytesOf),
    ).resolves.toStrictEqual(text)
    await expect(
      withDecompressedAsync(streamOf(...chunk(compressed, 5)), bytesOf),
    ).resolves.toStrictEqual(text)
  })

  // Identifying brotli takes a second read, which a stream lacks.
  test(`strips brotli from a blob, not a stream`, async () => {
    await expect(
      withDecompressedAsync(new Blob([brotlied]), bytesOf),
    ).resolves.toStrictEqual(text)
    await expect(
      withDecompressedAsync(streamOf(...chunk(brotlied, 5)), bytesOf),
    ).resolves.toStrictEqual(brotlied)
  })

  test.each(notBrotli)(
    `passes a blob of $scenario through`,
    async ({ bytes }) => {
      const blob = new Blob([bytes])

      await expect(
        withDecompressedAsync(blob, data => Promise.resolve(data)),
      ).resolves.toBe(blob)
    },
  )

  test(`reports a corrupt gzip input as the caller's`, async () => {
    const corrupt = gzipped.slice(0, 20)

    await expect(
      withDecompressedAsync(new Blob([corrupt]), bytesOf),
    ).rejects.toThrow(`cannot decompress the gzip input`)
    await expect(
      withDecompressedAsync(streamOf(corrupt), bytesOf),
    ).rejects.toThrow(ProfilerMdError)
  })

  test(`reports a corrupt LZ4 input as the caller's`, async () => {
    const corrupt = lz4ed.slice(0, 12)

    await expect(
      withDecompressedAsync(new Blob([corrupt]), bytesOf),
    ).rejects.toThrow(`cannot decompress the LZ4 input`)
    await expect(
      withDecompressedAsync(streamOf(corrupt), bytesOf),
    ).rejects.toThrow(ProfilerMdError)
  })

  test(`streams a gzip blob instead of decoding it whole`, async () => {
    const decompressed = await withDecompressedAsync(
      new Blob([gzipped]),
      data => Promise.resolve(data),
    )

    expect(decompressed).toBeInstanceOf(ReadableStream)
    await expect(bytesOf(decompressed)).resolves.toStrictEqual(text)
  })

  test(`strips one codec from data compressed twice`, async () => {
    const decompressed = await withDecompressedAsync(
      new Blob([gzippedBrotlied]),
      data => Promise.resolve(data),
    )

    await expect(bytesOf(decompressed)).resolves.toStrictEqual(brotlied)
  })
})

describe(`bufferDecompressedAsync`, () => {
  test.each([
    [`gzip`, gzipped],
    [`an LZ4 frame`, lz4ed],
    [`brotli`, brotlied],
  ])(`strips %s from a stream`, async (_, compressed) => {
    const decompressed = await bufferDecompressedAsync(
      streamOf(...chunk(compressed, 5)),
    )

    await expect(new Response(decompressed).bytes()).resolves.toStrictEqual(
      text,
    )
  })

  test.each(notBrotli)(
    `passes a stream of $scenario through`,
    async ({ bytes }) => {
      await expect(
        bufferDecompressedAsync(streamOf(bytes)),
      ).resolves.toStrictEqual(bytes)
    },
  )

  test(`strips one codec from data compressed twice`, async () => {
    await expect(
      bufferDecompressedAsync(streamOf(gzippedBrotlied)),
    ).resolves.toStrictEqual(brotlied)
  })
})

describe(`maxSize`, () => {
  const codecs: [string, Uint8Array][] = [
    [`gzip`, gzipped],
    [`an LZ4 frame`, lz4ed],
    [`brotli`, brotlied],
  ]
  const error = `the decompressed input must be at most maxDecompressedSize bytes, got: more than ${text.length - 1} bytes`

  test.each(codecs)(`allows %s that decompresses to it`, (_, compressed) => {
    expect(
      withDecompressed(compressed, dataToBytes, text.length),
    ).toStrictEqual(text)
  })

  test.each(codecs)(`rejects %s that decompresses past it`, (_, compressed) => {
    expect(() =>
      withDecompressed(compressed, dataToBytes, text.length - 1),
    ).toThrow(new ProfilerMdError(error))
  })

  test.each(codecs)(
    `allows a blob of %s that decompresses to it`,
    async (_, compressed) => {
      await expect(
        withDecompressedAsync(new Blob([compressed]), bytesOf, text.length),
      ).resolves.toStrictEqual(text)
    },
  )

  test.each(codecs)(
    `rejects a blob of %s that decompresses past it`,
    async (_, compressed) => {
      await expect(
        withDecompressedAsync(new Blob([compressed]), bytesOf, text.length - 1),
      ).rejects.toThrow(new ProfilerMdError(error))
    },
  )

  test.each(codecs)(
    `rejects a stream of %s that decompresses past it when buffering`,
    async (_, compressed) => {
      await expect(
        bufferDecompressedAsync(
          streamOf(...chunk(compressed, 5)),
          text.length - 1,
        ),
      ).rejects.toThrow(new ProfilerMdError(error))
    },
  )

  test(`allows uncompressed data past it`, () => {
    expect(withDecompressed(text, dataToBytes, 1)).toStrictEqual(text)
  })

  test(`allows a size past the largest buffer`, () => {
    expect(
      withDecompressed(gzipped, dataToBytes, Number.MAX_SAFE_INTEGER),
    ).toStrictEqual(text)
  })
})

/**
 * Whether the runtime decodes brotli streams on this host. The web runtime
 * needs a `DecompressionStream` that accepts brotli, which older Node 22
 * releases lack. Node always runs the node runtime, which decodes brotli with
 * zlib.
 */
const decodesBrotliStreams = (runtime: CompressionRuntime): boolean => {
  try {
    runtime.decompressBrotliStream(streamOf(), 0)
    return true
  } catch {
    return false
  }
}

describe.each<[string, CompressionRuntime]>([
  [`node`, node],
  [`web`, web],
])(`%s runtime`, (name, runtime) => {
  test(`decompresses a gzip stream`, async () => {
    await expect(
      bytesOf(runtime.decompressGzipStream(streamOf(...chunk(gzipped, 7)))),
    ).resolves.toStrictEqual(text)
  })

  test(`fails a corrupt gzip stream`, async () => {
    await expect(
      bytesOf(runtime.decompressGzipStream(streamOf(gzipped.slice(0, 20)))),
    ).rejects.toMatchObject({ code: `Z_BUF_ERROR` })
  })

  test.runIf(decodesBrotliStreams(runtime))(
    `decodes brotli as a stream where supported`,
    async () => {
      await expect(
        bytesOf(
          runtime.decompressBrotliStream(
            streamOf(...chunk(brotlied, 7)),
            brotlied.length,
          ),
        ),
      ).resolves.toStrictEqual(text)
      await expect(
        bytesOf(runtime.decompressBrotliStream(streamOf(text), text.length)),
      ).rejects.toHaveProperty(
        `code`,
        expect.stringMatching(/^ERR__ERROR_FORMAT_/u),
      )
    },
  )

  test.runIf(name === `node`)(`decodes synchronously`, () => {
    expect(
      runtime.decompressGzip(gzipped, Number.POSITIVE_INFINITY),
    ).toStrictEqual(text)
    expect(
      runtime.tryDecompressBrotli(brotlied, Number.POSITIVE_INFINITY),
    ).toStrictEqual(text)
    expect(
      runtime.tryDecompressBrotli(text, Number.POSITIVE_INFINITY),
    ).toBeUndefined()
  })

  test.skipIf(name === `node`)(`cannot decode synchronously`, () => {
    expect(() =>
      runtime.decompressGzip(gzipped, Number.POSITIVE_INFINITY),
    ).toThrow(
      /^cannot decompress a gzip input synchronously in this runtime\n {2}hint: /u,
    )
    expect(
      runtime.tryDecompressBrotli(brotlied, Number.POSITIVE_INFINITY),
    ).toBeUndefined()
  })
})
