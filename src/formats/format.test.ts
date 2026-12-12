import { describe, expect, test } from 'vitest'
import { sourceReferenceId } from '../location.ts'
import { selfSamplesTables } from '../modalities/call-stack-profile/testing.ts'
import { expectLogs, paragraphsUnderTitle } from '../testing.ts'
import { diffProfiles, profileToMd } from './index.ts'
import {
  makeV8CallFrame,
  makeV8CpuProfileRoot,
} from './v8/cpu-profile/testing.ts'

/** A V8 CPU profile with one equally hot function in each of {@link urls}. */
const cpuProfileIn = (...urls: string[]) => ({
  format: `v8-cpu-profile` as const,
  data: JSON.stringify({
    nodes: [
      makeV8CpuProfileRoot(urls.map((_, index) => index + 2)),
      ...urls.map((url, index) => ({
        id: index + 2,
        hitCount: 1,
        callFrame: makeV8CallFrame(`f`, url),
      })),
    ],
    startTime: 0,
    endTime: 100,
  }),
})

const baseURLNotes = (md: string): string[] =>
  paragraphsUnderTitle(md).filter(paragraph =>
    paragraph.startsWith(`Paths starting with`),
  )

describe(`the base URL note`, () => {
  test(`states the base URL the caller passed`, () => {
    const md = profileToMd(cpuProfileIn(`file:///project/a.ts`), {
      baseURL: `/project`,
    })

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/project/\`.`,
    ])
  })

  test(`states the base URL the caller passed once in a diff`, () => {
    const md = diffProfiles(
      cpuProfileIn(`file:///project/a.ts`),
      cpuProfileIn(`file:///project/a.ts`),
      { baseURL: `/project` },
    )

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/project/\`.`,
    ])
  })

  test(`is omitted when there is no base URL`, () => {
    const md = profileToMd(cpuProfileIn(`file:///project/a.ts`), {
      baseURL: null,
    })

    expect(baseURLNotes(md)).toStrictEqual([])
  })
})

describe(`baseURL: 'auto'`, () => {
  test(`infers the common directory of the locations categorized as ours`, () => {
    const profile = cpuProfileIn(
      `file:///project/src/a.ts`,
      `file:///project/src/lib/b.ts`,
      `file:///project/node_modules/dep/index.js`,
      `node:fs`,
    )

    const md = profileToMd({ ...profile, origin: `node` }, { baseURL: `auto` })

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/project/src/\`.`,
    ])
    expectLogs([
      `info: specified format: v8-cpu-profile`,
      `info: specified origin: node`,
      `info: inferred base URL: file:///project/src/`,
      `debug: the base URL is the common directory of 2 of the 2 absolute locations categorized as ours, the most that share a top-level directory`,
    ])
  })

  test(`infers the common directory of HTTP locations`, () => {
    const profile = cpuProfileIn(
      `https://en.wikipedia.org/w/load.php?modules=startup`,
      `https://en.wikipedia.org/w/load.php?modules=mediawiki.cookie`,
    )

    const md = profileToMd(profile, { baseURL: `auto` })

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`https://en.wikipedia.org/w/\`.`,
    ])
  })

  test(`infers the directory of the sources a source map resolves locations to`, () => {
    const bundle = `file:///project/dist/bundle.js`

    const md = profileToMd(cpuProfileIn(bundle), {
      baseURL: `auto`,
      sourceMaps: {
        [bundle]: {
          version: `3`,
          sources: [`/project/src/a.ts`],
          names: [],
          // Maps generated line 1 column 0 to the source's line 1 column 0.
          mappings: `AAAA`,
        },
      },
    })

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/project/src/\`.`,
    ])
  })

  test.each([
    {
      scenario: `no location is an absolute path or a URL in a directory`,
      urls: [`src/app.js`, `node:fs`],
      reason: `no location is an absolute path or a URL in a directory`,
    },
    {
      scenario: `no function categorized as ours has an absolute location`,
      urls: [`file:///project/node_modules/dep/index.js`],
      reason: `no function categorized as ours has an absolute location, so paths stay absolute`,
    },
  ])(`infers nothing and warns when $scenario`, ({ urls, reason }) => {
    const md = profileToMd(
      { ...cpuProfileIn(...urls), origin: `node` },
      { baseURL: `auto` },
    )

    expect(baseURLNotes(md)).toStrictEqual([])
    expectLogs([
      `info: specified format: v8-cpu-profile`,
      `info: specified origin: node`,
      `warn: baseURL "auto" inferred no directory because ${reason}`,
    ])
  })

  test(`infers one common directory across a diff's sides`, () => {
    const md = diffProfiles(
      cpuProfileIn(`file:///project/src/a.ts`),
      cpuProfileIn(`file:///project/lib/a.ts`),
      { baseURL: `auto` },
    )

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/project/\`.`,
    ])
  })

  test(`infers a directory per diff side when they differ only by what matchEntry strips`, () => {
    const md = diffProfiles(
      cpuProfileIn(`file:///build/run-111/src/a.ts`),
      cpuProfileIn(`file:///build/run-222/src/a.ts`),
      {
        baseURL: `auto`,
        matchEntry: ({ location }) =>
          location && {
            location: sourceReferenceId(location).replace(/run-\d+/u, `run`),
          },
      },
    )

    expect(baseURLNotes(md)).toStrictEqual([
      `Paths starting with \`./\` or \`../\` are relative to \`/build/run-111/src/\` on the base side and to \`/build/run-222/src/\` on the current side.`,
    ])
  })
})

test(`a diff states a source once when the origin's matchEntry makes the sides one source`, () => {
  const makeSide = (storeHash: string, count: number) => ({
    data: `/nix/store/${storeHash}-source/lib/a.nix:10:5:f ${count}\n`,
    format: `collapsed` as const,
    origin: `nix` as const,
  })

  const md = diffProfiles(
    makeSide(`a`.repeat(32), 5),
    makeSide(`b`.repeat(32), 10),
    { baseURL: null },
  )

  expect(selfSamplesTables(md)).toStrictEqual([
    [
      {
        Change: `+100.0%`,
        Delta: `+5`,
        '%': `100.0%`,
        Samples: `5 → 10`,
        Function: `f`,
        Location: `/nix/store/${`b`.repeat(32)}-source/lib/a.nix:10:5`,
      },
    ],
  ])
})

describe(`an input with no profiles`, () => {
  const empty = JSON.stringify({
    $schema: `https://www.speedscope.app/file-format-schema.json`,
    shared: { frames: [] },
    profiles: [],
  })

  test(`converts to a statement that none were recorded`, () => {
    expect(profileToMd(empty)).toBe(`No profiles were recorded.\n`)
  })

  test(`diffs to a statement that none were recorded`, () => {
    expect(diffProfiles(empty, empty)).toBe(`No profiles were recorded.\n`)
  })
})
