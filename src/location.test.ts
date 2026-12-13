import { describe, expect, test } from 'vitest'
import {
  commonAncestorDirectoryURL,
  compareSourceLocations,
  formatSourceLocation,
  formatSourceLocationDiff,
  makeFileReference,
  makeSourceLocation,
  withSourceReferenceId,
} from './location.ts'
import type { SourceLocation } from './location.ts'
import { resolveProfileToMdOptions } from './options.ts'

const format = ({
  url,
  line,
  column,
  baseURL,
}: {
  url: string
  line?: number
  column?: number
  baseURL?: string | null
}) =>
  formatSourceLocation(
    { type: `absolute`, url: new URL(url), line, column },
    resolveProfileToMdOptions({ baseURL }),
  )

test.each<
  [scenario: string, url: string, baseURL: string | null, expected: string]
>([
  [`in its directory`, `file:///project/file.ts`, `/project`, `./file.ts`],
  [
    `in a subdirectory`,
    `file:///project/src/file.ts`,
    `/project`,
    `./src/file.ts`,
  ],
  [
    `in its parent directory`,
    `file:///project/file.ts`,
    `/project/src`,
    `../file.ts`,
  ],
  [
    `in a sibling directory`,
    `file:///project/dist/file.ts`,
    `/project/src`,
    `../dist/file.ts`,
  ],
  [`two levels up`, `file:///a/b/file.ts`, `/a/b/c/d`, `../../file.ts`],
  [
    `on the same Windows drive`,
    `file:///C:/project/lib/file.ts`,
    `file:///C:/project/src/`,
    `../lib/file.ts`,
  ],
  [
    `at percent-escapes`,
    `file:///project/my src/a b.ts`,
    `/project`,
    `./my src/a b.ts`,
  ],
  [
    `at the same HTTP origin`,
    `https://example.com/src/file.ts`,
    `https://example.com/project`,
    `../src/file.ts`,
  ],
  [
    `at an HTTP URL with a query`,
    `https://example.com/w/load.php?modules=startup`,
    `https://example.com/w/`,
    `./load.php?modules=startup`,
  ],
  [
    `at an HTTP URL sharing only the root`,
    `http://localhost/x/y.js`,
    `http://localhost/a/`,
    `../x/y.js`,
  ],
  [
    `in the same webpack bundle`,
    `webpack://my-app/src/file.ts`,
    `webpack://my-app/src/`,
    `./file.ts`,
  ],
])(
  `a URL formats relative to a baseURL when it is %s: %s`,
  (_, url, baseURL, expected) => {
    expect(format({ url, baseURL })).toBe(expected)
  },
)

test.each<
  [scenario: string, url: string, baseURL: string | null, expected: string]
>([
  [
    `a file URL sharing only the root with baseURL`,
    `file:///other/file.ts`,
    `/project`,
    `/other/file.ts`,
  ],
  [
    `a file URL under the root baseURL`,
    `file:///project/file.ts`,
    `/`,
    `/project/file.ts`,
  ],
  [
    `a file URL more than two levels up from baseURL`,
    `file:///a/file.ts`,
    `/a/b/c/d`,
    `/a/file.ts`,
  ],
  [
    `a file URL with a query`,
    `file:///srv/load.php?modules=a`,
    `/project`,
    `/srv/load.php?modules=a`,
  ],
  [
    `a Windows file URL sharing only the drive with baseURL`,
    `file:///C:/Windows/System32/ntdll.dll`,
    `file:///C:/project/`,
    `C:/Windows/System32/ntdll.dll`,
  ],
  [
    `a Windows file URL on another drive than baseURL`,
    `file:///D:/file.ts`,
    `file:///C:/project/`,
    `D:/file.ts`,
  ],
  [
    `a UNC file URL sharing only the share with baseURL`,
    `file://server/share/b/file.ts`,
    `file://server/share/a/`,
    `//server/share/b/file.ts`,
  ],
  [
    `a file URL without a baseURL`,
    `file:///project/src/file.ts`,
    null,
    `/project/src/file.ts`,
  ],
  [
    `a file URL with percent-escapes`,
    `file:///project/<compiler-generated>`,
    null,
    `/project/<compiler-generated>`,
  ],
  [
    `a file URL with an invalid percent-escape`,
    `file:///project/a%zz.ts`,
    null,
    `/project/a%zz.ts`,
  ],
  [
    `an HTTP URL without a baseURL`,
    `https://example.com/src/file.ts`,
    null,
    `https://example.com/src/file.ts`,
  ],
  [
    `an HTTP URL more than two levels up from baseURL`,
    `http://localhost/x.js`,
    `http://localhost/a/b/c/`,
    `http://localhost/x.js`,
  ],
  [
    `an HTTP URL at another origin than baseURL`,
    `https://other.com/src/file.ts`,
    `https://example.com/project`,
    `https://other.com/src/file.ts`,
  ],
  [
    `a webpack URL in another bundle than baseURL`,
    `webpack://other-app/src/file.ts`,
    `webpack://my-app/src/`,
    `webpack://other-app/src/file.ts`,
  ],
  [`a node: URL`, `node:fs/promises`, `/project`, `node:fs/promises`],
  [`a wasm: URL`, `wasm://wasm/009f676a`, `/project`, `wasm://wasm/009f676a`],
])(`%s formats as absolute: %s`, (_, url, baseURL, expected) => {
  expect(format({ url, baseURL })).toBe(expected)
})

test.each<
  [
    scenario: string,
    position: { line?: number; column?: number },
    expected: string,
  ]
>([
  [`line and column`, { line: 10, column: 5 }, `./file.ts:10:5`],
  [`line without a column`, { line: 10 }, `./file.ts:10`],
])(`a URL's location appends its %s`, (_, position, expected) => {
  expect(
    format({
      url: `file:///project/file.ts`,
      baseURL: `/project`,
      ...position,
    }),
  ).toBe(expected)
})

const formatPath = ({
  path,
  baseURL,
}: {
  path: string
  baseURL: string | null
}) =>
  formatSourceLocation(
    makeSourceLocation({ type: `file`, urlOrPath: path }),
    resolveProfileToMdOptions({ baseURL }),
  )

test.each([
  [`/project/src/a#b.ts`],
  [`/project/src/a?.ts`],
  [`/project/src/%41.ts`],
  [`/project/src/100%.ts`],
  [String.raw`/project/src/a\b.ts`],
  [`/project/src/a\tb.ts`],
])(`file path %j with URL syntax formats verbatim`, path => {
  expect(formatPath({ path, baseURL: null })).toBe(path)
})

test(`file path under a baseURL containing URL syntax formats relative to it`, () => {
  expect(
    formatPath({
      path: `/home/C#/project?/src/a.ts`,
      baseURL: `/home/C#/project?`,
    }),
  ).toBe(`./src/a.ts`)
})

test.each([
  [String.raw`C:\project\src\a.cs`, String.raw`C:\project`, `./src/a.cs`],
  [`C:/project/src/a.cs`, `C:\\project\\`, `./src/a.cs`],
  [
    String.raw`C:\Windows\System32\ntdll.dll`,
    null,
    `C:/Windows/System32/ntdll.dll`,
  ],
  [
    String.raw`\\server\share\project\a.cs`,
    String.raw`\\server\share\project`,
    `./a.cs`,
  ],
  [String.raw`\\server\share\a.cs`, null, `//server/share/a.cs`],
])(
  `Windows path %s with baseURL %s formats as %s`,
  (path, baseURL, expected) => {
    expect(formatPath({ path, baseURL })).toBe(expected)
  },
)

test.each([
  [`/private/tmp/project/a.ts`, `/tmp/project`, `./a.ts`],
  [`/tmp/project/a.ts`, `/private/tmp/project`, `./a.ts`],
  [`/private/var/project/a.ts`, `/var/project`, `./a.ts`],
  [`/private/project/a.ts`, `/project`, `/private/project/a.ts`],
])(
  `macOS path %s under baseURL %s formats as %s`,
  (path, baseURL, expected) => {
    expect(formatPath({ path, baseURL })).toBe(expected)
  },
)

test(`file path with empty segments under baseURL formats relative to it`, () => {
  expect(
    formatPath({
      path: `/src/zstd/lib//common/bitstream.h`,
      baseURL: `/src/zstd/lib`,
    }),
  ).toBe(`./common/bitstream.h`)
})

test(`undefined location returns <unknown>`, () => {
  expect(
    formatSourceLocation(
      undefined,
      resolveProfileToMdOptions({ baseURL: `/project` }),
    ),
  ).toBe(`<unknown>`)
})

test.each<[location: SourceLocation, expected: string]>([
  [{ type: `relative`, path: `src/index.js` }, `src/index.js`],
  [
    { type: `relative`, path: `src/index.js`, line: 10, column: 5 },
    `src/index.js:10:5`,
  ],
  [{ type: `logical`, name: `java.util.HashMap` }, `java.util.HashMap`],
  [{ type: `logical`, name: `Enum`, line: 10, column: 5 }, `Enum:10:5`],
])(`%o formats as it is, whatever the baseURL: %s`, (location, expected) => {
  expect(
    formatSourceLocation(
      location,
      resolveProfileToMdOptions({ baseURL: `/project` }),
    ),
  ).toBe(expected)
})

test(`compareSourceLocations sorts by source, then line, then column, with missing parts first`, () => {
  const fileA = { type: `relative`, path: `a.js` } as const
  const fileB = { type: `relative`, path: `b.js` } as const
  const sorted = [
    undefined,
    fileA,
    { ...fileA, line: 2, column: 5 },
    { ...fileA, line: 2, column: 10 },
    { ...fileA, line: 10 },
    fileB,
    { type: `logical`, name: `b.js` } as const,
  ]

  expect(
    sorted
      .toReversed()
      .map(location => ({ location }))
      .toSorted((left, right) =>
        compareSourceLocations(left.location, right.location),
      ),
  ).toStrictEqual(sorted.map(location => ({ location })))
})

describe(`makeFileReference`, () => {
  test(`absolute path becomes an absolute file URL reference`, () => {
    expect(makeFileReference(`/project/file.ts`)).toStrictEqual({
      type: `absolute`,
      url: new URL(`file:///project/file.ts`),
    })
  })

  test(`file URL becomes an absolute reference`, () => {
    expect(makeFileReference(`file:///project/file.ts`)).toStrictEqual({
      type: `absolute`,
      url: new URL(`file:///project/file.ts`),
    })
  })

  test(`bare path becomes a relative reference`, () => {
    expect(makeFileReference(`src/file.ts`)).toStrictEqual({
      type: `relative`,
      path: `src/file.ts`,
    })
  })

  test.each([
    [`/project/src/./file.ts`, `file:///project/src/file.ts`],
    [`/project/src/../file.ts`, `file:///project/file.ts`],
    // Node.js 22's URL parser keeps a dot segment that follows a segment
    // starting with a dot, so this case passes only because
    // `makeFileReference` resolves dot segments itself.
    [`/project/.cache/./file.ts`, `file:///project/.cache/file.ts`],
    [`/../file.ts`, `file:///file.ts`],
    [`/project/src/.`, `file:///project/src/`],
    [`https://example.com/a/./file.ts`, `https://example.com/a/file.ts`],
  ])(`resolves the dot segments of %s`, (urlOrPath, expected) => {
    expect(makeFileReference(urlOrPath)).toStrictEqual({
      type: `absolute`,
      url: new URL(expected),
    })
  })

  test.each([
    [`/project//src//file.ts`, `file:///project/src/file.ts`],
    [`/project//src//`, `file:///project/src/`],
    [`file:///project//src/file.ts`, `file:///project/src/file.ts`],
    [`https://example.com/a//file.ts`, `https://example.com/a//file.ts`],
  ])(
    `collapses the empty segments of %s only in a file URL`,
    (urlOrPath, expected) => {
      expect(makeFileReference(urlOrPath)).toStrictEqual({
        type: `absolute`,
        url: new URL(expected),
      })
    },
  )

  test.each([
    [`./string/../sysdeps/memcpy.S`, `sysdeps/memcpy.S`],
    [`./elf/./elf/dl-lookup.c`, `elf/elf/dl-lookup.c`],
    [`lib//compress/hist.c`, `lib/compress/hist.c`],
    [`../lib/a.c`, `../lib/a.c`],
  ])(
    `resolves the dot and empty segments of relative path %s`,
    (path, expected) => {
      expect(makeFileReference(path)).toStrictEqual({
        type: `relative`,
        path: expected,
      })
    },
  )

  test(`a name with a colon that is no URL becomes a relative reference`, () => {
    expect(makeFileReference(`<built-in>:1`)).toStrictEqual({
      type: `relative`,
      path: `<built-in>:1`,
    })
  })

  test(`returns undefined for an empty string`, () => {
    expect(makeFileReference(``)).toBeUndefined()
  })

  test.each([[`unknown`], [`nothing`], [`???`]])(
    `keeps the placeholder %s an origin did not drop`,
    urlOrPath => {
      expect(makeFileReference(urlOrPath)).toStrictEqual({
        type: `relative`,
        path: urlOrPath,
      })
    },
  )
})

describe(`makeSourceLocation`, () => {
  test(`builds a source location from a reference with line and column`, () => {
    expect(
      makeSourceLocation(
        { type: `file`, urlOrPath: `/project/file.ts` },
        { line: 10, column: 5 },
      ),
    ).toStrictEqual({
      type: `absolute`,
      url: new URL(`file:///project/file.ts`),
      line: 10,
      column: 5,
    })
  })

  test(`builds a logical source location from a logical name`, () => {
    expect(
      makeSourceLocation(
        { type: `logical`, name: `java.util.HashMap` },
        { line: 3 },
      ),
    ).toStrictEqual({
      type: `logical`,
      name: `java.util.HashMap`,
      line: 3,
      column: undefined,
    })
  })

  test(`returns undefined for undefined input`, () => {
    expect(makeSourceLocation(undefined)).toBeUndefined()
  })

  test(`returns undefined when the file reference is empty`, () => {
    expect(makeSourceLocation({ type: `file`, urlOrPath: `` })).toBeUndefined()
  })

  test(`returns undefined when the logical reference is empty`, () => {
    expect(makeSourceLocation({ type: `logical`, name: `` })).toBeUndefined()
  })

  test.each([[`unknown`], [`Unknown`], [`nothing`]])(
    `keeps %j as a logical name`,
    logicalName => {
      // A class or module can have these names (a default-package class, an
      // Erlang module).
      expect(
        makeSourceLocation({ type: `logical`, name: logicalName }),
      ).toStrictEqual({
        type: `logical`,
        name: logicalName,
        line: undefined,
        column: undefined,
      })
    },
  )
})

describe(`withSourceReferenceId`, () => {
  test.each<[location: SourceLocation, id: string, expected: SourceLocation]>([
    [
      { type: `absolute`, url: new URL(`file:///app/a.1.js`), line: 3 },
      `/app/a.js`,
      {
        type: `absolute`,
        url: new URL(`file:///app/a.js`),
        line: 3,
        column: undefined,
      },
    ],
    [
      { type: `relative`, path: `app/a.1.js`, line: 3, column: 5 },
      `app/a.js`,
      { type: `relative`, path: `app/a.js`, line: 3, column: 5 },
    ],
    [
      { type: `logical`, name: `Main$$Lambda.0x1`, line: 3, column: 5 },
      `Main$$Lambda`,
      { type: `logical`, name: `Main$$Lambda`, line: 3, column: 5 },
    ],
  ])(
    `replaces the source reference of %o with %s, keeping its position`,
    (location, id, expected) => {
      expect(withSourceReferenceId(location, id)).toStrictEqual(expected)
    },
  )

  test(`returns the location when the id is its own`, () => {
    const location: SourceLocation = { type: `logical`, name: `Main`, line: 3 }

    expect(withSourceReferenceId(location, `Main`)).toBe(location)
  })

  test.each([undefined, ``])(`returns undefined for the id %j`, id => {
    expect(
      withSourceReferenceId({ type: `logical`, name: `Main` }, id),
    ).toBeUndefined()
  })
})

describe(`commonAncestorDirectoryURL`, () => {
  test(`returns undefined for no URLs`, () => {
    expect(commonAncestorDirectoryURL([])).toBeUndefined()
  })

  test.each([
    [
      `a single URL's containing directory`,
      [`file:///project/src/file.ts`],
      `file:///project/src/`,
    ],
    [
      `identical URLs' containing directory`,
      [`file:///project/src/file.ts`, `file:///project/src/file.ts`],
      `file:///project/src/`,
    ],
    [
      `the deepest shared directory of divergent URLs`,
      [`file:///a/b/x.ts`, `file:///a/c/y.ts`],
      `file:///a/`,
    ],
    [
      `the parent directory when one path is a directory prefix of another`,
      [`file:///a/b/c.js`, `file:///a/b.js`],
      `file:///a/`,
    ],
    [
      `the first-seen top-level directory when file: URLs tie across them`,
      [`file:///a/x.ts`, `file:///b/y.ts`],
      `file:///a/`,
    ],
    [
      `the dominant top-level directory despite a lone outlier`,
      [
        `file:///src/black/src/black/linegen.py`,
        `file:///venv/bin/black`,
        `file:///src/black/src/blib2to3/pytree.py`,
      ],
      `file:///src/black/src/`,
    ],
    [
      `the root when HTTP URLs diverge at the root`,
      [`https://example.com/a/x.js`, `https://example.com/b/y.js`],
      `https://example.com/`,
    ],
    [
      `encoded segments intact`,
      [`file:///my%20project/src/a.ts`, `file:///my%20project/lib/b.ts`],
      `file:///my%20project/`,
    ],
    [
      `same-origin HTTP URLs' deepest shared directory`,
      [`https://example.com/app/src/a.js`, `https://example.com/app/lib/b.js`],
      `https://example.com/app/`,
    ],
    [
      `the first-seen origin's directory when differing protocols tie`,
      [`file:///project/a.ts`, `https://example.com/project/b.ts`],
      `file:///project/`,
    ],
    [
      `the first-seen origin's directory when differing hosts tie`,
      [`https://example.com/a.js`, `https://other.com/b.js`],
      `https://example.com/`,
    ],
    [
      `the dominant host's directory across mixed hosts`,
      [
        `https://cdn.example.net/lib/vendor.js`,
        `https://example.com/app/src/a.js`,
        `https://example.com/app/lib/b.js`,
      ],
      `https://example.com/app/`,
    ],
    [
      `the dominant file: directory despite a lone HTTP URL`,
      [
        `file:///project/src/a.ts`,
        `https://example.com/app.js`,
        `file:///project/lib/b.ts`,
      ],
      `file:///project/`,
    ],
    [
      `the shared directory of a macOS directory and its /private path`,
      [`file:///tmp/project/src/a.ts`, `file:///private/tmp/project/lib/b.ts`],
      `file:///tmp/project/`,
    ],
    [
      `a /private directory spelled as its URLs spell it`,
      [
        `file:///private/var/project/src/a.ts`,
        `file:///private/var/project/lib/b.ts`,
      ],
      `file:///private/var/project/`,
    ],
    [
      `the first-seen top-level directory when Windows URLs tie below a drive`,
      [`file:///C:/a/x.ts`, `file:///C:/b/y.ts`],
      `file:///C:/a/`,
    ],
    [
      `the dominant drive's directory across Windows drives`,
      [
        `file:///D:/tools/x.ts`,
        `file:///C:/project/src/a.ts`,
        `file:///C:/project/lib/b.ts`,
      ],
      `file:///C:/project/`,
    ],
    [
      `the dominant share's directory across UNC shares`,
      [
        `file://server/other/x.ts`,
        `file://server/share/project/a.ts`,
        `file://server/share/project/b.ts`,
      ],
      `file://server/share/project/`,
    ],
  ])(`returns %s`, (_label, urls, expected) => {
    expect(
      commonAncestorDirectoryURL(urls.map(url => new URL(url)))?.url,
    ).toStrictEqual(new URL(expected))
  })
})

test.each<{
  base: SourceLocation | undefined
  current: SourceLocation | undefined
  expected: string
}>([
  {
    base: { type: `relative`, path: `a.js`, line: 10 },
    current: { type: `relative`, path: `a.js`, line: 90 },
    expected: `a.js:10 → 90`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 20, column: 5 },
    current: { type: `relative`, path: `a.js`, line: 20, column: 9 },
    expected: `a.js:20:5 → 20:9`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 20, column: 5 },
    current: { type: `relative`, path: `a.js`, line: 20, column: 5 },
    expected: `a.js:20:5`,
  },
  {
    base: { type: `relative`, path: `a.js` },
    current: { type: `relative`, path: `a.js`, line: 20 },
    expected: `a.js:? → 20`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 20, column: 5 },
    current: { type: `relative`, path: `a.js` },
    expected: `a.js:20:5 → ?`,
  },
  {
    base: { type: `relative`, path: `a.js` },
    current: { type: `relative`, path: `a.js` },
    expected: `a.js`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: Number.NaN },
    current: { type: `relative`, path: `a.js`, line: 20 },
    expected: `a.js:? → 20`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 20, column: Number.NaN },
    current: { type: `relative`, path: `a.js`, line: 20, column: 9 },
    expected: `a.js:20 → 20:9`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 10 },
    current: { type: `relative`, path: `b.js`, line: 10 },
    expected: `a.js:10 → b.js:10`,
  },
  {
    base: { type: `relative`, path: `a.js`, line: 10 },
    current: { type: `logical`, name: `a.js`, line: 20 },
    expected: `a.js:10 → a.js:20`,
  },
  {
    base: undefined,
    current: { type: `relative`, path: `a.js`, line: 10 },
    expected: `<unknown> → a.js:10`,
  },
])(
  `formatSourceLocationDiff of $base and $current`,
  ({ base, current, expected }) => {
    expect(
      formatSourceLocationDiff(
        base,
        current,
        resolveProfileToMdOptions({ baseURL: `/project` }),
      ),
    ).toBe(expected)
  },
)

test(`formatSourceLocationDiff states both sources when a source map maps the sides to different sources`, () => {
  const bundle = `file:///project/dist/bundle.js`
  const options = resolveProfileToMdOptions({
    baseURL: `/project`,
    sourceMaps: {
      [bundle]: {
        version: `3`,
        sources: [`/project/src/a.ts`, `/project/src/b.ts`],
        names: [],
        // Generated line 1 maps to a.ts line 1, and line 2 to b.ts line 1.
        mappings: `AAAA;ACAA`,
      },
    },
  })

  expect(
    formatSourceLocationDiff(
      { type: `absolute`, url: new URL(bundle), line: 1, column: 1 },
      { type: `absolute`, url: new URL(bundle), line: 2, column: 1 },
      options,
    ),
  ).toBe(`./src/a.ts:1:1 → ./src/b.ts:1:1`)
})

test.each([
  [`file:///build/run-111/src/a.ts`, `./a.ts`],
  [`file:///build/run-222/src/b.ts`, `./b.ts`],
])(
  `diff location %s formats relative to the base URL of the side containing it as %s`,
  (url, expected) => {
    const options = {
      ...resolveProfileToMdOptions({ baseURL: `/build/run-222/src` }),
      baseSideBaseURL: new URL(`file:///build/run-111/src/`),
    }

    expect(
      formatSourceLocation({ type: `absolute`, url: new URL(url) }, options),
    ).toBe(expected)
  },
)
