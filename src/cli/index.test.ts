import { execFile, spawn } from 'node:child_process'
import { createWriteStream } from 'node:fs'
import {
  chmod,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { promisify, stripVTControlCharacters } from 'node:util'
import { gzip } from 'node:zlib'
import { expect, test, vi } from 'vitest'
import packageJson from '../../package.json' with { type: 'json' }
import { inputPath } from '../formats/testing.ts'
import {
  makeV8CallFrame,
  makeV8CpuProfileRoot,
} from '../formats/v8/cpu-profile/testing.ts'
import { languageExtensionToPrimary } from '../languages.ts'
import {
  categoryRankingTables,
  categorySubsectionTables,
  categoryTables,
  profileTitles,
  rankingTable,
  summaryLines,
} from '../testing.ts'
import {
  cliPath,
  compileCachePath,
  runCli,
  testCliDirectory,
} from './testing.ts'

// Each test spawns the CLI in a subprocess, which can outlast the default 5s.
vi.setConfig({ testTimeout: 125_000 })

const gzipAsync = promisify(gzip)
const execFileAsync = promisify(execFile)

const projectUrl = `file:///home/user/project`
const tscWorkloadUrl = `${projectUrl}/tsc-workload.mjs`
// Most tests spawn a CLI that converts this profile, so it is small.
const cpuProfileContent = Buffer.from(
  JSON.stringify({
    nodes: [
      makeV8CpuProfileRoot([2, 4, 5]),
      {
        id: 2,
        hitCount: 1,
        callFrame: makeV8CallFrame(`typeCheckProject`, tscWorkloadUrl),
        children: [3],
      },
      {
        id: 3,
        hitCount: 5,
        callFrame: makeV8CallFrame(
          `recursiveTypeRelatedTo`,
          `${projectUrl}/node_modules/typescript/lib/typescript.js`,
        ),
      },
      {
        id: 4,
        hitCount: 2,
        callFrame: makeV8CallFrame(
          `wrapSafe`,
          `node:internal/modules/cjs/loader`,
        ),
      },
      {
        id: 5,
        hitCount: 2,
        callFrame: makeV8CallFrame(`(garbage collector)`, ``),
      },
    ],
    startTime: 0,
    endTime: 10_000,
    timeDeltas: [],
  }),
)
const cpuProfilePath = join(testCliDirectory, `profile.cpuprofile`)
await writeFile(cpuProfilePath, cpuProfileContent)

const RUN_MAP = {
  '%': `50.0%`,
  Samples: `5`,
  Function: `run(): Map`,
  Location: `com.app.Task`,
}
const RUN_OBJECT = {
  '%': `30.0%`,
  Samples: `3`,
  Function: `run(): Object`,
  Location: `com.app.Task`,
}
const overloadsPath = join(testCliDirectory, `overloads.collapsed`)
await writeFile(
  overloadsPath,
  [
    `com/app/Task.run()Ljava/util/Map|_[j] 5`,
    `com/app/Task.run()Ljava/lang/Object|_[j] 3`,
    `com/app/Task.close()V_[j] 2`,
  ].join(`\n`),
)
const renamedOverloadsPath = join(testCliDirectory, `renamed.collapsed`)
await writeFile(
  renamedOverloadsPath,
  [
    `com/app/Task.execute()Ljava/util/Map|_[j] 6`,
    `com/app/Task.run()Ljava/lang/Object|_[j] 3`,
    `com/app/Task.close()V_[j] 2`,
  ].join(`\n`),
)
// Exceeds the pipe buffer, so the CLI reads it in several chunks.
const pipedCpuProfileContent = Buffer.concat([
  cpuProfileContent,
  Buffer.alloc(1024 * 1024, ` `),
])
// Maps the `typeCheckProject` frame to the start of /mapped/original.ts.
const typeCheckProjectMappings = `AAAA`
const expectedCpuProfileMarkdown = /^# CPU profile/u

const isWindows = process.platform === `win32`

const escapeRegExp = (string: string): string =>
  string.replaceAll(/[$()*+.?[\\\]^{|}]/gu, String.raw`\$&`)

test.concurrent(
  `--version prints the version to stdout and no logo without a TTY`,
  async () => {
    const { status, stdout, stderr } = await runCli([`--version`])

    expect(status).toBe(0)
    expect(stdout).toBe(`${packageJson.version}\n`)
    expect(stderr).toBe(``)
  },
)

test.concurrent(
  `--help prints the help to stdout, fitting COLUMNS`,
  async () => {
    const { status, stdout, stderr } = await runCli([`--help`], undefined, {
      COLUMNS: `80`,
    })

    expect(status).toBe(0)
    expect(stderr).toBe(``)
    expect(stdout.startsWith(packageJson.description)).toBe(true)
    expect(stdout.split(`\n`).filter(line => line.length > 80)).toStrictEqual(
      [],
    )
  },
)

test.concurrent(
  `the synopsis and a --help pointer follow an invocation error`,
  async () => {
    const { status, stderr } = await runCli([`--unknown-flag`])

    expect(status).toBe(2)
    expect(stderr).toBe(
      `error: unexpected option or argument: "--unknown-flag"\n\nUsage: profiler-md [OPTIONS] [FILE]\n       profiler-md [OPTIONS] BASE CURRENT\n       profiler-md --help [TOPIC]\n\nRun \`profiler-md --help\` for every flag.\n`,
    )
  },
)

test.concurrent(`reads from stdin and auto-detects format`, async () => {
  const { status, stdout } = await runCli([], cpuProfileContent)

  expect(status).toBe(0)
  expect(stdout).toMatch(/^# /u)
})

test.concurrent(
  `--format auto and --origin auto detect the format and origin`,
  async () => {
    const { status, stdout } = await runCli(
      [`--format`, `auto`, `--origin`, `auto`],
      cpuProfileContent,
    )

    expect(status).toBe(0)
    expect(stdout).toMatch(expectedCpuProfileMarkdown)
  },
)

test.concurrent.each([`-`, `/dev/stdin`, `/dev/fd/0`])(
  `reads a piped profile from %s`,
  async path => {
    const { status, stdout } = await runCli([path], pipedCpuProfileContent)

    expect(status).toBe(0)
    expect(stdout).toMatch(expectedCpuProfileMarkdown)
  },
)

// Windows has no `mkfifo`.
test
  .skipIf(isWindows)
  .concurrent(`reads a profile from a named pipe`, async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const pipePath = join(dir, `javascript.node.base.cpuprofile`)
    await execFileAsync(`mkfifo`, [pipePath])

    // Opening the pipe for writing resolves once the CLI opens it for reading,
    // so start the CLI first.
    const cliPromise = runCli([pipePath])
    const writer = createWriteStream(pipePath)
    // A failed CLI run leaves the pipe unread, so the write fails with
    // `EPIPE`. The assertions below report that failure.
    writer.on(`error`, () => {})
    writer.end(pipedCpuProfileContent)
    const { status, stdout } = await cliPromise

    expect(status).toBe(0)
    expect(stdout).toMatch(expectedCpuProfileMarkdown)

    await rm(dir, { recursive: true })
  })

test.concurrent(
  `exits without an error when the reader closes the pipe early`,
  async () => {
    // The Markdown exceeds the pipe buffer, so the CLI's write is still in
    // flight when `head` reads its line and exits.
    const largeInputPath = inputPath(`javascript.node.base.cpuprofile`)
    const reader = spawn(`head`, [`-n`, `1`], {
      stdio: [`pipe`, `pipe`, `inherit`],
    })
    const child = spawn(process.execPath, [cliPath, largeInputPath], {
      stdio: [`ignore`, reader.stdin, `pipe`],
      env: { ...process.env, NODE_COMPILE_CACHE: compileCachePath },
    })
    // Closing the parent's handle before the CLI exits would close the
    // inherited descriptor too, so `head` reaches EOF only once the CLI
    // exits.
    child.on(`close`, () => reader.stdin.end())

    const stderr: Buffer[] = []
    child.stderr.on(`data`, (chunk: Buffer) => stderr.push(chunk))
    const readerStdout: Buffer[] = []
    reader.stdout.on(`data`, (chunk: Buffer) => readerStdout.push(chunk))
    const [status] = await Promise.all([
      new Promise<number | null>((resolve, reject) => {
        child.on(`error`, reject)
        child.on(`close`, resolve)
      }),
      new Promise((resolve, reject) => {
        reader.on(`error`, reject)
        reader.on(`close`, resolve)
      }),
    ])

    expect(Buffer.concat(stderr).toString(`utf8`)).toBe(``)
    expect(status).toBe(0)
    expect(Buffer.concat(readerStdout).toString(`utf8`)).toBe(`# CPU profile\n`)
  },
)

test.concurrent.each([`--output`, `-o`])(
  `writes output to a file with %s`,
  async flag => {
    const tempPath = join(
      await mkdtemp(join(tmpdir(), `profiler-md-`)),
      `out.md`,
    )

    const { status, stdout } = await runCli([cpuProfilePath, flag, tempPath])

    expect(status).toBe(0)
    expect(stdout).toBe(``)
    await expect(readFile(tempPath, `utf8`)).resolves.toMatch(/^# /u)

    await rm(tempPath, { recursive: true })
  },
)

test.concurrent.each([
  {
    scenario: `a path in a nonexistent directory`,
    path: (dir: string) => join(dir, `nonexistent`, `out.md`),
    expectedReason: `no such directory`,
  },
  {
    scenario: `a directory`,
    path: (dir: string) => dir,
    expectedReason: `is a directory`,
  },
])(`errors on --output to $scenario`, async ({ path, expectedReason }) => {
  const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
  const outputPath = path(dir)

  const { status, stdout, stderr } = await runCli([
    cpuProfilePath,
    `--output`,
    outputPath,
  ])

  expect(status).toBe(1)
  expect(stdout).toBe(``)
  expect(stderr).toMatch(
    new RegExp(
      String.raw`^error: cannot write ${escapeRegExp(outputPath)}: ${expectedReason}(?:\n  caused by: E[A-Z]+: .*)?\n$`,
      `u`,
    ),
  )

  await rm(dir, { recursive: true })
})

test.concurrent(
  `checks the --output path before converting the input`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const outputPath = join(dir, `nonexistent`, `out.md`)

    const { status, stdout, stderr } = await runCli(
      [`--output`, outputPath],
      `not a profile`,
    )

    expect(status).toBe(1)
    expect(stdout).toBe(``)
    expect(stderr).toMatch(
      new RegExp(
        String.raw`^error: cannot write ${escapeRegExp(outputPath)}: no such directory\n  caused by: ENOENT: `,
        `u`,
      ),
    )

    await rm(dir, { recursive: true })
  },
)

// Root reads a file regardless of its mode, as does every user on Windows.
test
  .skipIf(isWindows || process.getuid?.() === 0)
  .concurrent(`errors on an unreadable file`, async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const unreadablePath = join(dir, `unreadable.cpuprofile`)
    await writeFile(unreadablePath, cpuProfileContent)
    await chmod(unreadablePath, 0o000)

    const { status, stderr } = await runCli([unreadablePath])

    expect(status).toBe(1)
    expect(stderr).toMatch(
      new RegExp(
        String.raw`^error: cannot read ${escapeRegExp(unreadablePath)}: permission denied\n  caused by: EACCES: `,
        `u`,
      ),
    )

    await rm(dir, { recursive: true, force: true })
  })

test.concurrent(`--top-n limits the number of entries shown`, async () => {
  const { stdout } = await runCli([
    cpuProfilePath,
    `--top-n`,
    `1`,
    // A category subsection repeating the ranking would replace its table.
    `--min-category-share`,
    `1`,
  ])

  expect(rankingTable(stdout, `Self time`)).toStrictEqual([
    {
      '%': `50.0%`,
      Time: `5.0ms`,
      Samples: `5`,
      Function: `recursiveTypeRelatedTo`,
      Location: `/home/user/project/node_modules/typescript/lib/typescript.js:1:1`,
    },
  ])
})

test.concurrent(
  `--min-category-share limits which categories get a subsection`,
  async () => {
    const { stdout } = await runCli([
      cpuProfilePath,
      `--min-category-share`,
      `0.2`,
    ])

    expect(
      Object.keys(categorySubsectionTables(stdout, `Self time`)),
    ).toStrictEqual([`Third-party`, `Standard library`, `Garbage collector`])
  },
)

// Windows resolves a path without a drive against the current drive, and the
// profile's URLs have no drive.
test
  .skipIf(isWindows)
  .concurrent(
    `--base-url makes file paths relative to the given directory`,
    async () => {
      const baseURL = `/home/user`

      const { stdout } = await runCli([cpuProfilePath, `--base-url`, baseURL])

      expect(stdout).not.toContain(`${baseURL}/project`)
      expect(stdout).toContain(`./project`)
    },
  )

test.concurrent(
  `--base-url auto makes file paths relative to their inferred common ancestor`,
  async () => {
    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--base-url`,
      `auto`,
    ])

    expect(status).toBe(0)
    expect(stdout).toMatch(/^# /u)
    expect(stdout).toContain(`./tsc-workload.mjs`)
  },
)

test.concurrent(`--base-url resolves relative paths`, async () => {
  const [{ stdout: absolute }, { stdout: relative }] = await Promise.all([
    runCli([cpuProfilePath, `--base-url`, process.cwd()]),
    runCli([cpuProfilePath, `--base-url`, `.`]),
  ])

  expect(relative).toBe(absolute)
})

test.concurrent(
  `--category assigns matching functions a category, the first matching rule taking precedence`,
  async () => {
    const { stdout } = await runCli([
      cpuProfilePath,
      `--category`,
      `node_modules=native`,
      `--category`,
      `node_modules=ours`,
    ])

    expect(categoryTables(stdout)).toStrictEqual([
      [
        { Category: `Native`, '%': `50.0%`, Time: `5.0ms`, Samples: `5` },
        {
          Category: `Standard library`,
          '%': `20.0%`,
          Time: `2.0ms`,
          Samples: `2`,
        },
        {
          Category: `Garbage collector`,
          '%': `20.0%`,
          Time: `2.0ms`,
          Samples: `2`,
        },
        { Category: `Ours`, '%': `10.0%`, Time: `1.0ms`, Samples: `1` },
      ],
    ])
  },
)

test.concurrent(`--category matches names as well as locations`, async () => {
  const { stdout } = await runCli([
    cpuProfilePath,
    `--category`,
    String.raw`^\(garbage collector\)$=ours`,
  ])

  expect(categoryTables(stdout)).toStrictEqual([
    [
      { Category: `Third-party`, '%': `50.0%`, Time: `5.0ms`, Samples: `5` },
      { Category: `Ours`, '%': `30.0%`, Time: `3.0ms`, Samples: `3` },
      {
        Category: `Standard library`,
        '%': `20.0%`,
        Time: `2.0ms`,
        Samples: `2`,
      },
    ],
  ])
})

test.concurrent(`--hide hides matching entries and keeps totals`, async () => {
  const [{ stdout: unfiltered }, { stdout: filtered }] = await Promise.all([
    runCli([cpuProfilePath]),
    runCli([cpuProfilePath, `--hide`, `recursiveTypeRelatedTo`]),
  ])

  expect(unfiltered).toContain(`recursiveTypeRelatedTo`)
  expect(filtered).not.toContain(`recursiveTypeRelatedTo`)
  expect(summaryLines(filtered)).toStrictEqual(summaryLines(unfiltered))
})

test.concurrent(`--show shows only matching entries`, async () => {
  const { stdout } = await runCli([cpuProfilePath, `--show`, `^wrapSafe$`])

  expect(stdout).toContain(`wrapSafe`)
  expect(stdout).not.toContain(`recursiveTypeRelatedTo`)
})

test.concurrent(`--hide matches a location's URL`, async () => {
  const [{ stdout: unfiltered }, { stdout: filtered }] = await Promise.all([
    runCli([cpuProfilePath]),
    runCli([cpuProfilePath, `--hide`, `^file:///`]),
  ])

  expect(unfiltered).toContain(`typescript.js`)
  expect(filtered).not.toContain(`typescript.js`)
})

test.concurrent(
  `--show matches a method's name without its return type`,
  async () => {
    const { stdout } = await runCli([
      overloadsPath,
      `--origin`,
      `async-profiler`,
      `--show`,
      String.raw`^run\(\)$`,
    ])

    expect(categorySubsectionTables(stdout, `Self samples`)).toStrictEqual({
      Ours: [RUN_MAP, RUN_OBJECT],
    })
  },
)

test.concurrent(
  `--match-name pairs methods by their name without their return type`,
  async () => {
    const { stdout, stderr } = await runCli([
      overloadsPath,
      renamedOverloadsPath,
      `--origin`,
      `async-profiler`,
      `--match-name`,
      String.raw`^run\(\)$=execute()`,
    ])

    expect(stderr).toBe(``)
    expect(
      categoryRankingTables(stdout, `Self samples`, `Regressions`),
    ).toStrictEqual({
      Ours: [
        {
          Change: `+12.5%`,
          Delta: `+1`,
          '%': `80.0% → 81.8%`,
          Samples: `8 → 9`,
          Function: `execute()`,
          Location: `com.app.Task`,
        },
      ],
    })
  },
)

test.concurrent(`--hide overrides --show`, async () => {
  const [{ stdout: both }, { stdout: none }] = await Promise.all([
    runCli([cpuProfilePath, `--show`, `wrapSafe`, `--hide`, `wrapSafe`]),
    // A regex nothing matches, so every entry is hidden.
    runCli([cpuProfilePath, `--show`, `x^`]),
  ])

  expect(both).toBe(none)
})

test.concurrent(`--hide-category hides entries of the category`, async () => {
  const { stdout } = await runCli([
    cpuProfilePath,
    `--hide-category`,
    `garbage-collector`,
  ])

  expect(stdout).not.toContain(`\`(garbage collector)\``)
})

test.concurrent(
  `--show-category shows only entries of the category`,
  async () => {
    const { stdout } = await runCli([
      cpuProfilePath,
      `--show-category`,
      `stdlib`,
    ])

    expect(stdout).toContain(`wrapSafe`)
    expect(stdout).not.toContain(`recursiveTypeRelatedTo`)
  },
)

test.concurrent(
  `--hide-category hides a heap snapshot's functions`,
  async () => {
    const { stdout } = await runCli([
      inputPath(`javascript.node.base.heapsnapshot`),
      `--hide-category`,
      `function`,
    ])

    expect(stdout).toContain(`## Largest constructors`)
    expect(stdout).not.toContain(`## Largest functions`)
  },
)

test.concurrent(`--hide-category applies after --category rules`, async () => {
  const { stdout } = await runCli([
    cpuProfilePath,
    `--category`,
    `node_modules=native`,
    `--hide-category`,
    `native`,
  ])

  expect(stdout).not.toContain(`recursiveTypeRelatedTo`)
})

test.concurrent.each([`--hide`, `--show`])(
  `%s warns about a regex that changes nothing in the output`,
  async flag => {
    const { status, stderr } = await runCli([
      cpuProfilePath,
      flag,
      `wrapSafe`,
      flag,
      `x^`,
    ])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: ${flag} changed nothing in the output, got: x^\n`,
    )
  },
)

test.concurrent(
  `--hide counts a match on an entry --show already hides`,
  async () => {
    const { stderr } = await runCli([
      cpuProfilePath,
      `--show`,
      `wrapSafe`,
      `--hide`,
      `recursiveTypeRelatedTo`,
    ])

    expect(stderr).toBe(``)
  },
)

test.concurrent(
  `--category warns about a rule that changes nothing in the output`,
  async () => {
    const { status, stderr } = await runCli([
      cpuProfilePath,
      `--category`,
      `node_modules=ours`,
      // Shadowed by the first rule
      `--category`,
      `node_modules=native`,
      `--category`,
      `x^=ours`,
    ])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: --category changed nothing in the output, got: node_modules=native\n` +
        `warning: --category changed nothing in the output, got: x^=ours\n`,
    )
  },
)

test.concurrent.each([`--match-name`, `--match-location`])(
  `%s warns about a regex that changes nothing in a diff`,
  async flag => {
    const { status, stderr } = await runCli([
      cpuProfilePath,
      cpuProfilePath,
      flag,
      `.+=x`,
      flag,
      `x^=y`,
    ])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: ${flag} changed nothing in the output, got: x^=y\n`,
    )
  },
)

test.concurrent.each([`--match-name`, `--match-location`])(
  `%s warns about changing nothing in a diff of empty profiles`,
  async flag => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const path = join(dir, `empty.cpuprofile`)
    await writeFile(
      path,
      JSON.stringify({
        nodes: [],
        startTime: 0,
        endTime: 0,
        samples: [],
        timeDeltas: [],
      }),
    )

    const { status, stderr } = await runCli([path, path, flag, `.+=x`])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: ${flag} changed nothing in the output, got: .+=x\n`,
    )

    await rm(dir, { recursive: true })
  },
)

test.concurrent.each([
  { flag: `--hide`, args: [cpuProfilePath, `--hide`, `wrapSafe`] },
  {
    flag: `--show`,
    args: [
      cpuProfilePath,
      `--show`,
      `wrapSafe`,
      `--show`,
      `recursiveTypeRelatedTo`,
    ],
  },
  {
    flag: `--category`,
    args: [cpuProfilePath, `--category`, `node_modules=ours`],
  },
  {
    flag: `--match-name`,
    args: [cpuProfilePath, cpuProfilePath, `--match-name`, `^.=x`],
  },
  {
    flag: `--match-location`,
    args: [cpuProfilePath, cpuProfilePath, `--match-location`, `^.=x`],
  },
])(`$flag converts the same without warnings enabled`, async ({ args }) => {
  const [warned, unwarned] = await Promise.all([
    runCli(args),
    runCli([...args, `--log-level`, `error`]),
  ])

  expect(unwarned.status).toBe(0)
  expect(unwarned.stderr).toBe(``)
  expect(unwarned.stdout).toBe(warned.stdout)
})

test.concurrent.each([`--match-name`, `--match-location`])(
  `%s warns that it is ignored without a diff`,
  async flag => {
    const { status, stderr } = await runCli([cpuProfilePath, flag, `.+=x`])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: ${flag} ignored because it pairs entries only across a diff\n` +
        `  hint: pass a CURRENT profile to diff against\n`,
    )
  },
)

test.concurrent.each(
  [...languageExtensionToPrimary].map(([extension, language]) => ({
    extension,
    language,
  })),
)(
  `--help $extension prints the $language docs`,
  async ({ extension, language }) => {
    const [extensionHelp, languageHelp] = await Promise.all([
      runCli([`--help`, extension]),
      runCli([`--help`, language]),
    ])

    expect(extensionHelp.status).toBe(0)
    expect(extensionHelp.stdout).toBe(languageHelp.stdout)
  },
)

test.concurrent(`auto-decompresses stdin`, async () => {
  const { status, stdout } = await runCli(
    [],
    await gzipAsync(cpuProfileContent),
  )

  expect(status).toBe(0)
  expect(stdout).toMatch(expectedCpuProfileMarkdown)
})

test.concurrent(`converts an uncompressed binary file`, async () => {
  const { status, stdout } = await runCli([
    inputPath(`rust.pprof-rs.cpu.base.pprof`),
  ])

  expect(status).toBe(0)
  expect(stdout).toMatch(/^# CPU profile/u)
})

test.concurrent(
  `--source-maps applies source maps to profile locations`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const sourceMapPath = join(dir, `tsc-workload.mjs.map`)
    await writeFile(
      sourceMapPath,
      JSON.stringify({
        version: 3,
        file: tscWorkloadUrl,
        sources: [`/mapped/original.ts`],
        names: [],
        mappings: typeCheckProjectMappings,
      }),
    )

    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      `${dir}/*.map`,
    ])

    expect(status).toBe(0)
    expect(stdout).toContain(`/mapped/original.ts`)
    expect(stdout).not.toContain(dir)

    await rm(dir, { recursive: true })
  },
)

test.concurrent.each([
  { type: `a source map`, indexed: false },
  { type: `an indexed source map`, indexed: true },
])(
  `--source-maps resolves the relative sources of $type against its directory`,
  async ({ indexed }) => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const sourceMapDir = join(dir, `maps`)
    await mkdir(sourceMapDir)
    const sourceMap = {
      version: 3,
      file: tscWorkloadUrl,
      sources: [`src/original.ts`],
      names: [],
      mappings: typeCheckProjectMappings,
    }
    const section = { offset: { line: 0, column: 0 }, map: sourceMap }
    const indexedSourceMap = {
      version: 3,
      file: tscWorkloadUrl,
      sections: [section],
    }
    await writeFile(
      join(sourceMapDir, `tsc-workload.mjs.map`),
      JSON.stringify(indexed ? indexedSourceMap : sourceMap),
    )

    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      `${sourceMapDir}/*.map`,
    ])

    expect(status).toBe(0)
    expect(stdout).toContain(`maps/src/original.ts`)

    await rm(dir, { recursive: true })
  },
)

test.concurrent(
  `--source-maps resolves a source map's relative source root against its directory`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const sourceMapDir = join(dir, `maps`)
    await mkdir(sourceMapDir)
    await writeFile(
      join(sourceMapDir, `tsc-workload.mjs.map`),
      JSON.stringify({
        version: 3,
        file: tscWorkloadUrl,
        sourceRoot: `../root`,
        sources: [`src/original.ts`],
        names: [],
        mappings: typeCheckProjectMappings,
      }),
    )

    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      `${sourceMapDir}/*.map`,
    ])

    expect(status).toBe(0)
    expect(stdout).toContain(`${basename(dir)}/root/src/original.ts`)

    await rm(dir, { recursive: true })
  },
)

test.concurrent(
  `--source-maps keeps converting when a sourceRoot is an invalid URL`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-test-`))
    const sourceMapPath = join(dir, `unmatched.js.map`)
    await writeFile(
      sourceMapPath,
      JSON.stringify({
        version: 3,
        sourceRoot: `http://`,
        sources: [`original.ts`],
        names: [],
        mappings: ``,
      }),
    )

    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      sourceMapPath,
    ])

    expect(status).toBe(0)
    expect(stdout).toContain(`# CPU profile`)

    await rm(dir, { recursive: true })
  },
)

test.concurrent.each([
  {
    scenario: `a glob does not match a link to a file`,
    pattern: `*.map`,
    applied: false,
  },
  {
    scenario: `a glob does not match a file in a linked directory`,
    pattern: `linked*/*.map`,
    applied: false,
  },
  {
    scenario: `a glob matches a file in a linked directory it names`,
    pattern: `linked-directory/*.map`,
    applied: true,
  },
  {
    scenario: `a glob with a doubled slash does not match a file in a linked directory`,
    pattern: `/{linked-directory,x}/*.map`,
    applied: false,
  },
  {
    scenario: `a glob with a doubled slash matches a file`,
    pattern: `directory//*.map`,
    applied: true,
  },
  {
    scenario: `a glob does not match a link whose name is the glob`,
    pattern: `!(x).map`,
    applied: false,
  },
  {
    scenario: `a recursive glob matches a file but not the directory it names`,
    pattern: `directory/**`,
    applied: true,
  },
  {
    scenario: `a path names a link to a file`,
    pattern: `linked.map`,
    applied: true,
  },
])(`--source-maps: $scenario`, async ({ pattern, applied }) => {
  const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
  const sourceMapPath = join(dir, `directory`, `a.map`)
  await mkdir(join(dir, `directory`))
  await writeFile(
    sourceMapPath,
    JSON.stringify({
      version: 3,
      file: tscWorkloadUrl,
      sources: [`/mapped/original.ts`],
      names: [],
      mappings: typeCheckProjectMappings,
    }),
  )
  await symlink(sourceMapPath, join(dir, `linked.map`))
  await symlink(sourceMapPath, join(dir, `!(x).map`))
  await symlink(join(dir, `directory`), join(dir, `linked-directory`))

  const { status, stdout } = await runCli([
    cpuProfilePath,
    `--source-maps`,
    `${dir}/${pattern}`,
  ])

  expect(status).toBe(0)
  expect(stdout.includes(`/mapped/original.ts`)).toBe(applied)

  await rm(dir, { recursive: true })
})

test.concurrent(
  `--source-maps warns about a glob matching no file`,
  async () => {
    const { status, stderr } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      `/nonexistent/*.map`,
    ])

    expect(status).toBe(0)
    expect(stderr).toBe(
      `warning: --source-maps matched no file, got: /nonexistent/*.map\n`,
    )
  },
)

// Windows forbids a newline in a path.
test
  .skipIf(isWindows)
  .concurrent(
    `keeps a newline in a path out of stderr's line breaks`,
    async () => {
      const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
      const path = join(dir, `x\nerror: y\n  hint: z`)
      await mkdir(path)

      const pattern = await runCli([
        cpuProfilePath,
        `--source-maps`,
        `${path}*q`,
      ])
      const output = await runCli([cpuProfilePath, `-o`, path])

      const shown = join(dir, `x error: y hint: z`)
      expect(pattern.stderr).toBe(
        `warning: --source-maps matched no file, got: ${shown}*q\n`,
      )
      expect(output.stderr).toBe(
        `error: cannot write ${shown}: is a directory\n`,
      )

      await rm(dir, { recursive: true })
    },
  )

test.concurrent.each([
  { flag: `--color`, scenario: `highlights`, highlighted: true },
  { flag: `--no-color`, scenario: `does not highlight`, highlighted: false },
])(`$flag $scenario the Markdown`, async ({ flag, highlighted }) => {
  const { status, stdout } = await runCli([flag, cpuProfilePath], undefined, {
    FORCE_COLOR: undefined,
    NO_COLOR: undefined,
  })

  const markdown = stripVTControlCharacters(stdout)
  expect(status).toBe(0)
  expect(markdown).toMatch(expectedCpuProfileMarkdown)
  expect(stdout !== markdown).toBe(highlighted)
})

test.concurrent(`prints nothing to stderr by default on success`, async () => {
  const { status, stderr } = await runCli([cpuProfilePath])

  expect(status).toBe(0)
  expect(stderr).toBe(``)
})

test.concurrent.each([
  { scenario: `--log-level info`, args: [`--log-level`, `info`], env: {} },
  {
    scenario: `PROFILER_MD_LOG=info`,
    args: [],
    env: { PROFILER_MD_LOG: `info` },
  },
  {
    scenario: `--log-level info over PROFILER_MD_LOG=none`,
    args: [`--log-level`, `info`],
    env: { PROFILER_MD_LOG: `none` },
  },
])(
  `$scenario prints the format and origin to stderr`,
  async ({ args, env }) => {
    const { status, stdout, stderr } = await runCli(
      [cpuProfilePath, ...args],
      undefined,
      env,
    )

    expect(status).toBe(0)
    expect(stdout).toMatch(expectedCpuProfileMarkdown)
    expect(stderr).toMatch(
      /^info: detected format: .+\ninfo: (?:detected|fallback) origin: .+\n$/u,
    )
  },
)

test.concurrent(
  `an unrecognized PROFILER_MD_LOG warns and defaults to warn`,
  async () => {
    const { status, stdout, stderr } = await runCli(
      [cpuProfilePath],
      undefined,
      { PROFILER_MD_LOG: `loud` },
    )

    expect(status).toBe(0)
    expect(stdout).toMatch(expectedCpuProfileMarkdown)
    expect(stderr).toBe(
      `warning: ignoring $PROFILER_MD_LOG, which is not a log level: expected one of none, error, warn, info, debug, got: loud\n`,
    )
  },
)

test.concurrent(`an empty PROFILER_MD_LOG is unset`, async () => {
  const { status, stderr } = await runCli([cpuProfilePath], undefined, {
    PROFILER_MD_LOG: ``,
  })

  expect(status).toBe(0)
  expect(stderr).toBe(``)
})

test.concurrent(
  `--log-level none silences the unrecognized PROFILER_MD_LOG warning`,
  async () => {
    const { status, stderr } = await runCli(
      [cpuProfilePath, `--log-level`, `none`],
      undefined,
      { PROFILER_MD_LOG: `loud` },
    )

    expect(status).toBe(0)
    expect(stderr).toBe(``)
  },
)

test.concurrent(`--log-level none silences errors`, async () => {
  const { status, stderr } = await runCli([
    `/nonexistent.cpuprofile`,
    `--log-level`,
    `none`,
  ])

  expect(status).toBe(1)
  expect(stderr).toBe(``)
})

test.concurrent(
  `--source-maps applies inline source maps from files`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const sourceMap = JSON.stringify({
      version: 3,
      file: tscWorkloadUrl,
      sources: [`/mapped/original.ts`],
      names: [],
      mappings: typeCheckProjectMappings,
    })
    const base64 = Buffer.from(sourceMap).toString(`base64`)
    const jsPath = join(dir, `index.js`)
    await writeFile(
      jsPath,
      `var x = 1;\n//# sourceMappingURL=data:application/json;base64,${base64}\n`,
    )

    const { status, stdout } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      `${dir}/*.js`,
    ])

    expect(status).toBe(0)
    expect(stdout).toContain(`/mapped/original.ts`)

    await rm(dir, { recursive: true })
  },
)

test.concurrent.each([
  {
    flag: `--match-name`,
    renamed: `typeCheckProject`,
    newName: `checkProject`,
  },
  {
    flag: `--match-location`,
    renamed: `tsc-workload.mjs`,
    newName: `workload.mjs`,
  },
])(
  `$flag pairs a renamed entry across a diff`,
  async ({ flag, renamed, newName }) => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const currentPath = join(dir, `current.cpuprofile`)
    await writeFile(
      currentPath,
      cpuProfileContent.toString().replace(renamed, newName),
    )

    const [unmatched, matched] = await Promise.all([
      runCli([cpuProfilePath, currentPath]),
      runCli([cpuProfilePath, currentPath, flag, `${renamed}=${newName}`]),
    ])

    expect(unmatched.stdout).toMatch(/Regressions|Improvements/u)
    expect(matched.status).toBe(0)
    expect(matched.stdout).not.toMatch(/Regressions|Improvements/u)

    await rm(dir, { recursive: true })
  },
)

test.concurrent(
  `diffs two profiles passed as positional arguments`,
  async () => {
    const { status, stdout } = await runCli([cpuProfilePath, cpuProfilePath])

    expect(status).toBe(0)
    expect(profileTitles(stdout)).toStrictEqual([`CPU profile diff`])
  },
)

test.concurrent(
  `errors on a --source-maps file that is not a source map`,
  async () => {
    const dir = await mkdtemp(join(tmpdir(), `profiler-md-`))
    const sourceMapPath = join(dir, `garbage.map`)
    await writeFile(sourceMapPath, `garbage\n`)

    const { status, stderr } = await runCli([
      cpuProfilePath,
      `--source-maps`,
      sourceMapPath,
    ])

    expect(status).toBe(1)
    expect(stderr).toMatch(
      new RegExp(
        String.raw`^error: cannot parse source map ${escapeRegExp(sourceMapPath)}\n  caused by: `,
        `u`,
      ),
    )

    await rm(dir, { recursive: true })
  },
)

test.concurrent.each([
  {
    scenario: `stdin with unrecognizable content`,
    args: [],
    input: `{}`,
    expectedStderr: `could not detect the profile format`,
    expectedStatus: 1,
  },
  {
    scenario: `stdin with invalid JSON under an explicit JSON format`,
    args: [`--format`, `v8-cpu-profile`],
    input: `garbage\n`,
    expectedStderr: `error: stdin: v8-cpu-profile: invalid JSON\n  caused by: `,
    expectedStatus: 1,
  },
  {
    scenario: `a JSON file under --format pprof`,
    args: [`--format`, `pprof`, cpuProfilePath],
    expectedStderr: `error: ${cpuProfilePath}: pprof: invalid protobuf encoding\n  caused by: `,
    expectedStatus: 1,
  },
  {
    scenario: `unknown --format value`,
    args: [`--format`, `unknown-type`],
    expectedStderr: `error: \`-f\`/\`--format\`: expected auto or a format listed by --help, got: "unknown-type"\n\n`,
    expectedStatus: 2,
  },
  {
    scenario: `misspelled --format value`,
    args: [`--format`, `jf`],
    expectedStderr: `got: "jf"\n  hint: did you mean "jfr"?\n`,
    expectedStatus: 2,
  },
  {
    scenario: `misspelled --help topic`,
    args: [`--help`, `javascrpt`],
    expectedStderr: `got: "javascrpt"\n  hint: did you mean "javascript"?\n`,
    expectedStatus: 2,
  },
  {
    scenario: `--help topic near only a file extension alias`,
    args: [`--help`, `hh`],
    expectedStderr: `got: "hh"\n\n`,
    expectedStatus: 2,
  },
  {
    scenario: `unknown --log-level value`,
    args: [`--log-level`, `verbose`],
    expectedStderr: `expected one of none, error, warn, info, debug, got: "verbose"\n\n`,
    expectedStatus: 2,
  },
  {
    scenario: `a value attached to --color`,
    args: [`--color=yes`],
    expectedStderr: `error: \`--color\`: expected no value, got: "yes"\n`,
    expectedStatus: 2,
  },
  {
    scenario: `a value attached to --no-pager`,
    args: [`--no-pager=1`],
    expectedStderr: `error: \`--no-pager\`: expected no value, got: "1"\n`,
    expectedStatus: 2,
  },
  {
    scenario: `--completion without a shell`,
    args: [`--completion`],
    expectedStderr: `error: \`--completion\`: expected a shell\n\n`,
    expectedStatus: 2,
  },
  {
    scenario: `unsupported --completion shell`,
    args: [`--completion`, `zssh`],
    expectedStderr: `error: \`--completion\`: expected one of bash, fish, nu, pwsh, zsh, got: "zssh"\n\n`,
    expectedStatus: 2,
  },
  {
    scenario: `empty --base-url`,
    args: [`--base-url`, ``],
    expectedStderr: `expected a URL or path, got: ""`,
    expectedStatus: 2,
  },
  {
    scenario: `empty --source-maps glob`,
    args: [`--source-maps`, ``],
    expectedStderr: `expected a glob, got: ""`,
    expectedStatus: 2,
  },
  {
    scenario: `empty --output path`,
    args: [`--output`, ``],
    expectedStderr: `expected a file path, got: ""`,
    expectedStatus: 2,
  },
  {
    scenario: `nonexistent file`,
    args: [`nonexistent.cpuprofile`],
    expectedStderr: `cannot read nonexistent.cpuprofile: no such file`,
    expectedStatus: 1,
  },
  {
    scenario: `directory instead of a file`,
    args: [inputPath()],
    expectedStderr: `is a directory`,
    expectedStatus: 1,
  },
  {
    scenario: `a --top-n of 0`,
    args: [cpuProfilePath, `--top-n`, `0`],
    expectedStderr: `expected an integer of at least 1, got: "0"`,
    expectedStatus: 2,
  },
  {
    scenario: `a negative --top-n`,
    args: [cpuProfilePath, `--top-n`, `-1`],
    expectedStderr: `expected an integer of at least 1, got: "-1"`,
    expectedStatus: 2,
  },
  {
    scenario: `a fractional --top-n`,
    args: [cpuProfilePath, `--top-n`, `1.5`],
    expectedStderr: `expected an integer of at least 1, got: "1.5"`,
    expectedStatus: 2,
  },
  {
    scenario: `a --top-n beyond the safe integer range`,
    args: [cpuProfilePath, `--top-n`, `99999999999999999999`],
    expectedStderr: `expected an integer of at least 1, got: "99999999999999999999"`,
    expectedStatus: 2,
  },
  {
    scenario: `a --min-category-share above 1 in exponent notation`,
    args: [cpuProfilePath, `--min-category-share`, `1e1`],
    expectedStderr: `expected a number from 0 to 1, got: "1e1"`,
    expectedStatus: 2,
  },
  {
    scenario: `a --min-category-share above 1`,
    args: [cpuProfilePath, `--min-category-share`, `2`],
    expectedStderr: `expected a number from 0 to 1, got: "2"`,
    expectedStatus: 2,
  },
  {
    scenario: `--match-location without an equals sign`,
    args: [cpuProfilePath, `--match-location`, `no-equals-sign`],
    expectedStderr: `expected REGEX=REPLACEMENT`,
    expectedStatus: 2,
  },
  {
    scenario: `--match-name with an invalid regex`,
    args: [cpuProfilePath, `--match-name`, `[=x`],
    expectedStderr: `expected a valid regex`,
    expectedStatus: 2,
  },
  {
    scenario: `--category without an equals sign`,
    args: [cpuProfilePath, `--category`, `x`],
    expectedStderr: `expected REGEX=CATEGORY`,
    expectedStatus: 2,
  },
  {
    scenario: `--category with an unknown category`,
    args: [cpuProfilePath, `--category`, `x=our`],
    expectedStderr: `expected a function category listed by --help, got: "our"\n  hint: did you mean "ours"?`,
    expectedStatus: 2,
  },
  {
    scenario: `--hide with an invalid regex`,
    args: [cpuProfilePath, `--hide`, `[`],
    expectedStderr: `expected a valid regex`,
    expectedStatus: 2,
  },
  {
    scenario: `--hide-category with an unknown category`,
    args: [cpuProfilePath, `--hide-category`, `nope`],
    expectedStderr: `expected a category listed by --help, got: "nope"`,
    expectedStatus: 2,
  },
  {
    scenario: `more than two positional arguments`,
    args: [cpuProfilePath, cpuProfilePath, cpuProfilePath],
    expectedStderr: `cannot be used together`,
    expectedStatus: 2,
  },
])(
  `errors on $scenario`,
  async ({ args, input, expectedStderr, expectedStatus }) => {
    const { status, stderr } = await runCli(args, input)

    expect(status).toBe(expectedStatus)
    expect(stderr).toContain(expectedStderr)
  },
)
