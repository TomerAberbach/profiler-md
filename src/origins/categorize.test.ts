import { describe, expect, test } from 'vitest'
import { categorizeGenericEntry } from './categorize.ts'
import { origins, originSpecOf } from './index.ts'
import type { Origin } from './index.ts'
import { absoluteEntry, relativeEntry } from './testing.ts'

describe(`categorizeGenericEntry`, () => {
  test.each([
    [`(garbage collector)`, `garbage-collector`],
    [`(compiler)`, `compiler`],
    [`(idle)`, `idle`],
    [`(unknown)`, `unknown`],
  ])(`the synthetic frame %s is %s`, (name, category) => {
    expect(categorizeGenericEntry(relativeEntry(name))).toBe(category)
  })

  // A Julia closure's name is itself parenthesized.
  test(`a parenthesized closure name is not a synthetic frame label`, () => {
    expect(
      categorizeGenericEntry(
        relativeEntry(
          `(::JSON3.var"#defaultminimum##2#defaultminimum##3")(::Pair{Symbol, Any})`,
        ),
      ),
    ).toBe(`native`)
  })

  test(`a source in a system include directory is stdlib`, () => {
    expect(
      categorizeGenericEntry(
        relativeEntry(`std::string::size`, `/usr/include/c++/12/string`),
      ),
    ).toBe(`stdlib`)
  })

  test(`a source in a system library directory is native`, () => {
    expect(
      categorizeGenericEntry(
        relativeEntry(`malloc`, `/usr/lib/system/libsystem_malloc.dylib`),
      ),
    ).toBe(`native`)
  })

  test.each([
    [`/usr/lib/aarch64-linux-gnu/libc.so.6`, `native`],
    [`/src/zstd/lib/libzstd.so.1`, `ours`],
    [`/usr/lib/postgresql/16/bin/postgres`, `ours`],
  ])(`a source relative to where %s was built is %s`, (module, category) => {
    expect(
      categorizeGenericEntry({
        ...relativeEntry(`strcmp`, `./string/../sysdeps/aarch64/strcmp.S`),
        module: { name: module },
      }),
    ).toBe(category)
  })

  test(`an absolute source of a library installed in a system directory is ours`, () => {
    expect(
      categorizeGenericEntry({
        ...absoluteEntry(`parse`, `file:///home/u/parser/src/parse.c`),
        module: { name: `/usr/local/lib/libparser.so` },
      }),
    ).toBe(`ours`)
  })

  test(`a system header inlined into a system library is stdlib`, () => {
    expect(
      categorizeGenericEntry({
        ...relativeEntry(`std::string::size`, `/usr/include/c++/12/string`),
        module: { name: `/usr/lib/aarch64-linux-gnu/libstdc++.so.6` },
      }),
    ).toBe(`stdlib`)
  })

  test(`a project directory named like a system one is ours`, () => {
    expect(
      categorizeGenericEntry(
        absoluteEntry(`f`, `file:///home/u/app/usr/include/x.h`),
      ),
    ).toBe(`ours`)
  })

  test.each([`crtstuff.c`, `swift/stdlib/Bridging.o`])(
    `a function the symbolizer attributed to %s is native`,
    path => {
      expect(categorizeGenericEntry(relativeEntry(`frame_dummy`, path))).toBe(
        `native`,
      )
    },
  )
})

describe(`every origin`, () => {
  // A profiler may record only that it could not attribute the frame.
  test.each(origins)(
    `%s categorizes a named frame with no location as native or unknown`,
    origin => {
      expect(
        originSpecOf(origin).categorizeFunction(relativeEntry(`native`)),
      ).toBeOneOf([`native`, `unknown`])
    },
  )

  test.each(origins)(
    `%s categorizes a frame with neither a name nor a location as unknown`,
    origin => {
      expect(
        originSpecOf(origin).categorizeFunction(relativeEntry(`(anonymous)`)),
      ).toBe(`unknown`)
    },
  )

  test.each(origins)(`%s categorizes a project source as ours`, origin => {
    const { categorizeFunction } = originSpecOf(origin)

    expect(
      categorizeFunction(absoluteEntry(`f`, `file:///app/src/index.ts`)),
    ).toBe(`ours`)
    expect(categorizeFunction(relativeEntry(`f`, `src/index.ts`))).toBe(`ours`)
  })
})

describe(`every origin observing a JavaScript engine`, () => {
  const javaScriptOrigins: Origin[] = [
    `node`,
    `node-pprof`,
    `deno`,
    `bun`,
    `chrome`,
    `safari`,
  ]

  test.each(javaScriptOrigins)(
    `%s categorizes a synthetic frame by its label`,
    origin => {
      expect(
        originSpecOf(origin).categorizeFunction(relativeEntry(`(idle)`)),
      ).toBe(`idle`)
    },
  )

  test.each(javaScriptOrigins)(
    `%s categorizes a node_modules source as third-party`,
    origin => {
      expect(
        originSpecOf(origin).categorizeFunction(
          absoluteEntry(`f`, `file:///app/node_modules/x/index.js`),
        ),
      ).toBe(`third-party`)
    },
  )
})
