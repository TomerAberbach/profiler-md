<div align="center">
  <img src="assets/logo.svg" alt="Markdown flame logo" width="250" />
</div>

<h1 align="center">
  profiler-md
</h1>

<div align="center">
  <a href="https://npmjs.org/package/profiler-md">
    <img src="https://badgen.net/npm/v/profiler-md" alt="version" />
  </a>
  <a href="https://github.com/TomerAberbach/profiler-md/actions/workflows/ci.yml">
    <img src="https://github.com/TomerAberbach/profiler-md/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" />
  </a>
  <a href="https://github.com/sponsors/TomerAberbach">
    <img src="https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86" alt="Sponsor" />
  </a>
</div>

<div align="center">
  Converts performance profiles to human and LLM friendly Markdown.
</div>

<div align="center">
  <a href="#demo">Demo</a> •
  <a href="#features">Features</a> •
  <a href="#install">Install</a> •
  <a href="#usage">Usage</a> •
  <a href="#skill">Skill</a> •
  <a href="#languages-and-formats">Languages and formats</a>
</div>

> [!NOTE]
>
> This package is in **beta** and I'm excited for you to try it! Share
> suggestions, bug reports, and feature requests by
> [filing an issue](https://github.com/TomerAberbach/profiler-md/issues/new).

## Demo

<div align="center">
  <img src="assets/demo.gif" alt="Converting and diffing CPU profiles in the terminal" />
</div>

<!-- prettier-ignore-start -->

<!-- EXAMPLE_OUTPUT START -->

````md
# CPU profile

Spent 2.52s over 1,984 samples (1.3ms per sample).

| Category           |     % |    Time | Samples |
| ------------------ | ----: | ------: | ------: |
| Third-party        | 86.0% |   2.17s |   1,707 |
| Garbage collector  |  7.7% | 194.2ms |     153 |
| Standard library   |  4.4% | 111.7ms |      88 |
| Native             |  1.6% |  40.6ms |      32 |
| Regular expression |  0.2% |   3.8ms |       3 |
| Ours               |  0.1% |   1.3ms |       1 |

Paths starting with `./` or `../` are relative to `/private/tmp/nix-shell.K1HXIc/profiler-md-input-generation.EdvtIc/zod/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2.28s (90.7%) (anonymous) at ./cpuprofile-run.mjs
│   └── 2.28s (90.7%) typeCheckProject at ./tsc-workload.mjs:3:33
│       ├── … 1.77s (70.2%) (anonymous) at ./node_modules/typescript/lib/typescript.js:123385:37
│       │   ├── … 1.61s (63.8%) checkSourceFileWorker at ./node_modules/typescript/lib/typescript.js:87270:33
│       │   │   └── 1.61s (63.8%) 3 more callees, led by (32.8%) checkDeferredNodes at 87179:30
│       │   └── … 146.0ms (5.8%, self 1.1%) bind at ./node_modules/typescript/lib/typescript.js:46600:16
│       │       └── 119.3ms (4.7%) 6 more callees, led by (2.8%) bindWorker at ./node_modules/typescript/lib/typescript.js:46663:22
│       ├── 392.2ms (15.6%) createProgram at ./node_modules/typescript/lib/typescript.js:122262:23
│       │   └── 392.2ms (15.6%) 7 more callees, led by (13.0%) forEach at 2365:17
│       └── … 100.3ms (4.0%) (anonymous) at node:internal/modules/cjs/loader:1731:37
│           ├── 87.6ms (3.5%) wrapSafe at 1671:18
│           └── 12.7ms (0.5%) (anonymous) at ./node_modules/typescript/lib/typescript.js:1:1 …
├── 194.2ms (7.7%) (garbage collector)
└── 40.6ms (1.6%) 20 more root frames, led by (0.2%) recursiveTypeRelatedTo at ./node_modules/typescript/lib/typescript.js:67063:36
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |    Time | Samples | Function                     | Location                                               |
| ---: | ------: | ------: | ---------------------------- | ------------------------------------------------------ |
| 7.7% | 194.2ms |     153 | `(garbage collector)`        | `<unknown>`                                            |
| 3.5% |  87.6ms |      69 | `wrapSafe`                   | `node:internal/modules/cjs/loader:1671:18`             |
| 2.8% |  69.8ms |      55 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67063:36` |
| 2.1% |  53.3ms |      42 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 1.5% |  38.1ms |      30 | `checkTypeRelatedTo`         | `./node_modules/typescript/lib/typescript.js:66185:30` |
| 1.3% |  33.0ms |      26 | `isRelatedTo`                | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 1.2% |  29.2ms |      23 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64785:38` |
…
````

<!-- EXAMPLE_OUTPUT END -->

<!-- prettier-ignore-end -->

The output continues with the hottest functions by total time, the hottest call
stacks, and per-line, caller, and callee detail. See the
[full output](examples/output/javascript.node.base.cpuprofile.md), or
[`examples/output/`](examples/output) for heap snapshots and diffs.

## Features

- **Polyglot:**
  [call stack profile, call graph, heap snapshot, and trace formats](#languages-and-formats)
  across many languages
- **Profile analysis:** rates, category breakdowns, and the hottest functions,
  call stacks, lines, callers, and callees
- **Heap analysis:** self and
  [dominator](<https://en.wikipedia.org/wiki/Dominator_(graph_theory)>)-based
  retained sizes, retainer paths, and the largest constructors and strings
- **Trace analysis:** category and thread breakdowns, the longest spans with
  their attributes, nesting, and longest instances, the most frequent instants,
  and gauges such as heap size over time
- **Multi-profile inputs:** one `all` JFR recording becomes CPU, allocation, and
  lock contention profiles
- **Diffing:** ranked regressions and improvements between two profiles, two
  heap snapshots, or two traces, across formats and profilers
- **Source maps:** resolves minified and transpiled locations back to original
  sources
- **Zero config:** auto-detects the format and profiler
- **Configurable:** top N, base URLs, categorization, filtering, and diff
  matching
- **CLI and API:** a command line and a fully-typed API with sync and async
  variants ([API docs](docs/api.md))
- **Self-documenting:** `--help <language>` and `--help <format>` explain how to
  generate and read each format
- **Agent-ready:** ships a [skill](#skill) that guides an agent through
  profiling and optimizing your code

## Install

```sh
# npm
$ npm i -g profiler-md

# Homebrew
$ brew install tomeraberbach/tap/profiler-md
```

<details>
<summary>Shell completions (optional)</summary>

```sh
# Bash (Linux)
$ profiler-md --completion bash > ~/.local/share/bash-completion/completions/profiler-md

# Bash (macOS/Homebrew)
$ profiler-md --completion bash > $(brew --prefix)/etc/bash_completion.d/profiler-md

# Fish
$ profiler-md --completion fish > ~/.config/fish/completions/profiler-md.fish

# Zsh
$ profiler-md --completion zsh > ~/.zfunc/_profiler-md

# PowerShell
$ profiler-md --completion pwsh >> $PROFILE.CurrentUserCurrentHost
```

</details>

## Usage

### CLI

<!-- CLI_EXAMPLES START -->

```sh
# Convert a profile, paged and syntax highlighted
$ profiler-md profile.cpuprofile

# Diff two profiles or two heap snapshots
$ profiler-md base.cpuprofile current.cpuprofile

# Write the Markdown to a file
$ profiler-md profile.pb.gz -o profile.md

# Read a profile from stdin
$ node --cpu-prof app.js && cat *.cpuprofile | profiler-md

# Show how to profile a language
$ profiler-md --help python
```

<!-- CLI_EXAMPLES END -->

<details>
<summary>All flags</summary>

<!-- prettier-ignore-start -->

<!-- CLI_HELP START -->

```sh
$ profiler-md --help
Converts performance profiles to human and LLM friendly Markdown.

Usage: profiler-md [OPTIONS] [FILE]
       profiler-md [OPTIONS] BASE CURRENT
       profiler-md --help [TOPIC]

Examples:
  # Convert a profile, paged and syntax highlighted
  $ profiler-md profile.cpuprofile

  # Diff two profiles or two heap snapshots
  $ profiler-md base.cpuprofile current.cpuprofile

  # Write the Markdown to a file
  $ profiler-md profile.pb.gz -o profile.md

  # Read a profile from stdin
  $ node --cpu-prof app.js && cat *.cpuprofile | profiler-md

  # Show how to profile a language
  $ profiler-md --help python

  FILE                                Profile to convert (default: stdin)
  BASE                                Base profile to diff
  CURRENT                             Current profile to diff against the base

Output:
  -o, --output FILE                   Output file (default: - for stdout)
  --log-level LEVEL                   Verbosity of diagnostics printed to stderr
                                      (default: warn) [env: PROFILER_MD_LOG]
  --no-pager                          Disable stdout paging (default: auto)
  --color, --no-color                 Enable or disable ANSI syntax highlighting
                                      (default: auto)

Input:
  -f, --format FORMAT                 Input profile format (default: auto)
  -r, --origin ORIGIN                 Input profile origin (default: auto)
  --source-maps GLOB                  Source maps (JSON or inline) to apply to 
                                      locations (repeatable)
  --base-url STRING                   Base URL or path to show paths relative 
                                      to, or auto to infer one from the 
                                      program's own code (default: cwd)

Ranking:
  --top-n N                           Entries to show per ranking, including 
                                      category subsections (default: 20)
  --min-category-share FRACTION       Share of the shown entries' self values a 
                                      category needs for its own subsection, 
                                      from 0 to 1 (default: 0.01)

Filtering:
  --category REGEX=CATEGORY           Categorize functions whose name or 
                                      location matches REGEX as CATEGORY, first 
                                      rule winning (repeatable)
  --hide REGEX                        Hide entries whose name or location 
                                      matches REGEX, still counting hidden 
                                      entries in totals (repeatable)
  --show REGEX                        Show only entries whose name or location 
                                      matches REGEX, still counting hidden 
                                      entries in totals (repeatable)
  --hide-category CATEGORY            Hide entries of CATEGORY, still counting 
                                      hidden entries in totals (repeatable)
  --show-category CATEGORY            Show only entries of CATEGORY, still 
                                      counting hidden entries in totals 
                                      (repeatable)

Diffing:
  --match-name REGEX=REPLACEMENT      Rewrite names matching REGEX to 
                                      REPLACEMENT when pairing diffed entries 
                                      (repeatable)
  --match-location REGEX=REPLACEMENT  Rewrite locations (URL, path, or logical 
                                      name) matching REGEX to REPLACEMENT when 
                                      pairing diffed entries (repeatable)

Help:
  -h, --help [TOPIC]                  Show this help message or topic docs
  --version                           Show the version
  --completion SHELL                  Print a completion script for SHELL 
                                      (bash, fish, nu, pwsh, or zsh)

Log levels:
  none, error, warn, info, debug

Formats:
  callgrind, collapsed, dhat, firefox-processed-profile, gcdump, gecko-profile,
  ghc-eventlog, ghc-json-profile, hotspot-gc-log, hprof, jfr, jsc-heap-snapshot,
  massif, memray, nettrace, perf, pprof, pstats, sample, speedscope,
  spidermonkey-heap-snapshot, stackprof, systing, trace-event, v8-cpu-profile,
  v8-heap-profile, v8-heap-snapshot, v8-log, v8-trace-output,
  webkit-timeline-recording, xhprof

Origins:
  async-profiler, bazel, bun, chrome, clang, cmake, cprofile, d8, dart, deno,
  dhat-rs, dotnet-gcdump, dotnet-trace, eflambe, excimer, firefox, ghc, go,
  gperftools, jdk, lean, memprof, memray, native-image, nix, node, node-pprof,
  perf, powershell-profiler, pprof-jl, pprof-rs, profile, profile-jl, py-spy,
  pyinstrument, pytorch, rbspy, rocq, safari, sample, samply, simpleperf,
  stackprof, systing, tachyon, tideways, tsc, unknown, valgrind, vernier,
  viztracer, wasmtime, webpack, xdebug, xhprof, yappi

Function categories:
  ours, third-party, stdlib, native, unknown, garbage-collector, compiler, jit,
  regexp, kernel, idle

Heap snapshot categories:
  object, array, string, concatenated-string, sliced-string, function, code,
  regexp, number, big-number, symbol, native, object-shape, internal, synthetic,
  unknown

Trace event categories:
  script, parsing, compilation, garbage-collection-pause, garbage-collection,
  style, layout, paint, io, other

Languages:
  c/cpp, cmake, csharp/fsharp, dart, elixir/erlang, fortran, go, haskell,
  java/kotlin/groovy, javascript/typescript, julia, lean, nix, php, powershell,
  python, rocq, ruby, rust, starlark, swift, zig

Docs: https://github.com/TomerAberbach/profiler-md
Bugs: https://github.com/TomerAberbach/profiler-md/issues
```

<!-- CLI_HELP END -->

<!-- prettier-ignore-end -->

</details>

### API

```js
import { openAsBlob } from 'node:fs'
import { diffProfilesAsync, profileToMdAsync } from 'profiler-md'

// Convert a profile or heap snapshot. The format and origin are auto-detected
console.log(await profileToMdAsync(await openAsBlob(`example.cpuprofile`)))

// Diff two profiles or two heap snapshots
console.log(
  await diffProfilesAsync(
    await openAsBlob(`base.cpuprofile`),
    await openAsBlob(`current.cpuprofile`),
  ),
)
```

See the [API docs](docs/api.md) for sync variants, explicit formats and origins,
and configuration callbacks.

## Skill

Use the [`profile-optimize` skill](./skills/profile-optimize/SKILL.md) to have
an agent profile and optimize your code. The skill runs the `profiler-md` CLI,
so [install](#install) it first.

Install the skill for any agent with [skills](https://skills.sh/docs):

```sh
$ npx skills add TomerAberbach/profiler-md --skill profile-optimize
```

Or install it natively:

<details>
<summary>Claude Code</summary>

```sh
$ claude plugin marketplace add TomerAberbach/profiler-md --sparse .claude-plugin
$ claude plugin install profiler-md@profiler-md
```

Pass `--sparse .claude-plugin` so Claude Code checks out only the marketplace
file instead of this repository's large example inputs. The plugin installs the
skill from the npm package. Invoke it as `/profiler-md:profile-optimize`.

</details>

<details>
<summary>Codex</summary>

```sh
$ codex plugin marketplace add TomerAberbach/profiler-md --sparse .claude-plugin
```

Then open `/plugins`, select the `profiler-md` marketplace, and install the
`profiler-md` plugin. Pass `--sparse .claude-plugin` so Codex checks out only
the marketplace file instead of this repository's large example inputs.

</details>

<details>
<summary>Pi</summary>

```sh
$ pi install npm:profiler-md
```

</details>

Fun fact: the skill has profiled and optimized `profiler-md` itself!

## Languages and formats

Each language lists only the formats its own tools generate. Third-party tools
convert others. Click a language for how to profile it, and a format for how to
generate and read it.

<!-- prettier-ignore-start -->

<!-- LANGUAGE_MATRIX START -->

<table>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/c.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/c/c-original.svg" alt="C" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/cplusplus/cplusplus-original.svg" alt="C++" width="40" height="40" /><br /><b>C⁠/⁠C++</b></a><br /><sub><a href="docs/formats/callgrind.md">Callgrind</a> · <a href="docs/formats/dhat.md">DHAT</a> · <a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a> · <a href="docs/formats/gecko-profile.md">Gecko&nbsp;profile</a> · <a href="docs/formats/massif.md">Massif</a> · <a href="docs/formats/perf.md">perf.data</a> · <a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/sample.md">macOS&nbsp;sample&nbsp;report</a> · <a href="docs/formats/systing.md">systing</a> · <a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/cmake.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/cmake/cmake-original.svg" alt="CMake" width="40" height="40" /><br /><b>CMake</b></a><br /><sub><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/csharp.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/csharp/csharp-original.svg" alt="C#" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/fsharp/fsharp-original.svg" alt="F#" width="40" height="40" /><br /><b>C#⁠/⁠F#</b></a><br /><sub><a href="docs/formats/gcdump.md">.NET&nbsp;GC&nbsp;dump</a> · <a href="docs/formats/nettrace.md">.NET&nbsp;trace</a> · <a href="docs/formats/speedscope.md">Speedscope</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/dart.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/dart/dart-original.svg" alt="Dart" width="40" height="40" /><br /><b>Dart</b></a><br /><sub><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/elixir.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/elixir/elixir-original.svg" alt="Elixir" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/erlang/erlang-original.svg" alt="Erlang" width="40" height="40" /><br /><b>Elixir⁠/⁠Erlang</b></a><br /><sub><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/fortran.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/fortran/fortran-original.svg" alt="Fortran" width="40" height="40" /><br /><b>Fortran</b></a><br /><sub><a href="docs/formats/pprof.md">pprof</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/go.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/go/go-original.svg" alt="Go" width="40" height="40" /><br /><b>Go</b></a><br /><sub><a href="docs/formats/pprof.md">pprof</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/haskell.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/haskell/haskell-original.svg" alt="Haskell" width="40" height="40" /><br /><b>Haskell</b></a><br /><sub><a href="docs/formats/ghc-eventlog.md">GHC&nbsp;eventlog</a> · <a href="docs/formats/ghc-json-profile.md">GHC&nbsp;JSON&nbsp;profile</a></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/java.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/java/java-original.svg" alt="Java" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/kotlin/kotlin-original.svg" alt="Kotlin" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/groovy/groovy-original.svg" alt="Groovy" width="40" height="40" /><br /><b>Java⁠/⁠Kotlin⁠/⁠Groovy</b></a><br /><sub><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a> · <a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a> · <a href="docs/formats/hprof.md">HPROF</a> · <a href="docs/formats/jfr.md">JFR</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/javascript.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" alt="JavaScript" width="40" height="40" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg" alt="TypeScript" width="40" height="40" /><br /><b>JavaScript⁠/⁠TypeScript</b></a><br /><sub><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a> · <a href="docs/formats/gecko-profile.md">Gecko&nbsp;profile</a> · <a href="docs/formats/jsc-heap-snapshot.md">JSC&nbsp;heap&nbsp;snapshot</a> · <a href="docs/formats/perf.md">perf.data</a> · <a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/spidermonkey-heap-snapshot.md">SpiderMonkey&nbsp;heap&nbsp;snapshot</a> · <a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a> · <a href="docs/formats/v8-cpu-profile.md">V8&nbsp;CPU&nbsp;profile</a> · <a href="docs/formats/v8-heap-profile.md">V8&nbsp;heap&nbsp;profile</a> · <a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a> · <a href="docs/formats/v8-log.md">V8&nbsp;log</a> · <a href="docs/formats/v8-trace-output.md">V8&nbsp;trace&nbsp;output</a> · <a href="docs/formats/webkit-timeline-recording.md">WebKit&nbsp;timeline&nbsp;recording</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/julia.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/julia/julia-original.svg" alt="Julia" width="40" height="40" /><br /><b>Julia</b></a><br /><sub><a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/lean.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/devicon/devicon-original.svg" alt="Lean" width="40" height="40" /><br /><b>Lean</b></a><br /><sub><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/nix.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nixos/nixos-original.svg" alt="Nix" width="40" height="40" /><br /><b>Nix</b></a><br /><sub><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/php.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/php/php-original.svg" alt="PHP" width="40" height="40" /><br /><b>PHP</b></a><br /><sub><a href="docs/formats/callgrind.md">Callgrind</a> · <a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a> · <a href="docs/formats/speedscope.md">Speedscope</a> · <a href="docs/formats/xhprof.md">XHProf</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/powershell.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/powershell/powershell-original.svg" alt="PowerShell" width="40" height="40" /><br /><b>PowerShell</b></a><br /><sub><a href="docs/formats/speedscope.md">Speedscope</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/python.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/python/python-original.svg" alt="Python" width="40" height="40" /><br /><b>Python</b></a><br /><sub><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a> · <a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a> · <a href="docs/formats/memray.md">memray</a> · <a href="docs/formats/pstats.md">pstats</a> · <a href="docs/formats/speedscope.md">Speedscope</a> · <a href="docs/formats/systing.md">systing</a> · <a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/rocq.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/devicon/devicon-original.svg" alt="Rocq" width="40" height="40" /><br /><b>Rocq</b></a><br /><sub><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/ruby.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/ruby/ruby-original.svg" alt="Ruby" width="40" height="40" /><br /><b>Ruby</b></a><br /><sub><a href="docs/formats/callgrind.md">Callgrind</a> · <a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a> · <a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a> · <a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/speedscope.md">Speedscope</a> · <a href="docs/formats/stackprof.md">StackProf</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/rust.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/rust/rust-original.svg" alt="Rust" width="40" height="40" /><br /><b>Rust</b></a><br /><sub><a href="docs/formats/dhat.md">DHAT</a> · <a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a> · <a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/systing.md">systing</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/starlark.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/bazel/bazel-original.svg" alt="Starlark" width="40" height="40" /><br /><b>Starlark</b></a><br /><sub><a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><a href="docs/languages/swift.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/swift/swift-original.svg" alt="Swift" width="40" height="40" /><br /><b>Swift</b></a><br /><sub><a href="docs/formats/pprof.md">pprof</a> · <a href="docs/formats/sample.md">macOS&nbsp;sample&nbsp;report</a></sub><br /><br /></td>
<td align="center" width="25%"><br /><a href="docs/languages/zig.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/zig/zig-original.svg" alt="Zig" width="40" height="40" /><br /><b>Zig</b></a><br /><sub><a href="docs/formats/perf.md">perf.data</a> · <a href="docs/formats/pprof.md">pprof</a></sub><br /><br /></td>
<td width="25%"></td>
<td width="25%"></td>
</tr>
</table>

### Examples

Each example links to the Markdown for a base profile, a current profile, and
the diff between them.

<details>
<summary><b>Browse 216 examples</b></summary>
<br />
<table>
<thead>
<tr><th>Language</th><th>Profile</th><th>Format</th><th>Markdown</th></tr>
</thead>
<tbody>
<tr><td rowspan="24" align="center"><a href="docs/languages/c.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/c/c-original.svg" alt="C" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/cplusplus/cplusplus-original.svg" alt="C++" width="32" height="32" /><br /><sub><b>C⁠/⁠C++</b></sub></a></td><td>C Valgrind</td><td><a href="docs/formats/callgrind.md">Callgrind</a></td><td><a href="examples/output/c.valgrind.base.callgrind.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.current.callgrind.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.diff.callgrind.md">diff</a></td></tr>
<tr><td>C Valgrind memory (xtree)</td><td><a href="docs/formats/callgrind.md">Callgrind</a></td><td><a href="examples/output/c.valgrind.xtree.base.callgrind.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.xtree.current.callgrind.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.xtree.diff.callgrind.md">diff</a></td></tr>
<tr><td>C Valgrind</td><td><a href="docs/formats/dhat.md">DHAT</a></td><td><a href="examples/output/c.valgrind.base.dhat.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.current.dhat.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.diff.dhat.json.md">diff</a></td></tr>
<tr><td>C Valgrind copy</td><td><a href="docs/formats/dhat.md">DHAT</a></td><td><a href="examples/output/c.valgrind.copy.base.dhat.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.copy.current.dhat.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.copy.diff.dhat.json.md">diff</a></td></tr>
<tr><td>C++ Valgrind</td><td><a href="docs/formats/dhat.md">DHAT</a></td><td><a href="examples/output/cpp.valgrind.base.dhat.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.valgrind.current.dhat.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.valgrind.diff.dhat.json.md">diff</a></td></tr>
<tr><td>C samply</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/c.samply.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.samply.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.samply.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>C perf CPU</td><td><a href="docs/formats/gecko-profile.md">Gecko&nbsp;profile</a></td><td><a href="examples/output/c.perf.cpu.base.gecko-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.perf.cpu.current.gecko-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.perf.cpu.diff.gecko-profile.json.md">diff</a></td></tr>
<tr><td>C simpleperf CPU</td><td><a href="docs/formats/gecko-profile.md">Gecko&nbsp;profile</a></td><td><a href="examples/output/c.simpleperf.cpu.base.gecko-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.simpleperf.cpu.current.gecko-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.simpleperf.cpu.diff.gecko-profile.json.md">diff</a></td></tr>
<tr><td>C Valgrind</td><td><a href="docs/formats/massif.md">Massif</a></td><td><a href="examples/output/c.valgrind.base.massif.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.current.massif.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.diff.massif.md">diff</a></td></tr>
<tr><td>C Valgrind pages</td><td><a href="docs/formats/massif.md">Massif</a></td><td><a href="examples/output/c.valgrind.pages.base.massif.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.pages.current.massif.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.pages.diff.massif.md">diff</a></td></tr>
<tr><td>C Valgrind stacks</td><td><a href="docs/formats/massif.md">Massif</a></td><td><a href="examples/output/c.valgrind.stacks.base.massif.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.stacks.current.massif.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.valgrind.stacks.diff.massif.md">diff</a></td></tr>
<tr><td>C++ Valgrind</td><td><a href="docs/formats/massif.md">Massif</a></td><td><a href="examples/output/cpp.valgrind.base.massif.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.valgrind.current.massif.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.valgrind.diff.massif.md">diff</a></td></tr>
<tr><td>C perf CPU</td><td><a href="docs/formats/perf.md">perf.data</a></td><td><a href="examples/output/c.perf.cpu.base.perf.data.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.perf.cpu.current.perf.data.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.perf.cpu.diff.perf.data.md">diff</a></td></tr>
<tr><td>C simpleperf CPU</td><td><a href="docs/formats/perf.md">perf.data</a></td><td><a href="examples/output/c.simpleperf.cpu.base.perf.data.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.simpleperf.cpu.current.perf.data.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.simpleperf.cpu.diff.perf.data.md">diff</a></td></tr>
<tr><td>C++ perf CPU</td><td><a href="docs/formats/perf.md">perf.data</a></td><td><a href="examples/output/cpp.perf.cpu.base.perf.data.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.perf.cpu.current.perf.data.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.perf.cpu.diff.perf.data.md">diff</a></td></tr>
<tr><td>C gperftools CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/c.gperftools.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.gperftools.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.gperftools.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>C gperftools heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/c.gperftools.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.gperftools.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.gperftools.heap.diff.pprof.md">diff</a></td></tr>
<tr><td>C++ gperftools CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/cpp.gperftools.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.gperftools.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.gperftools.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>C++ gperftools heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/cpp.gperftools.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.gperftools.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.gperftools.heap.diff.pprof.md">diff</a></td></tr>
<tr><td>C sample</td><td><a href="docs/formats/sample.md">macOS&nbsp;sample&nbsp;report</a></td><td><a href="examples/output/c.sample.base.sample.txt.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.sample.current.sample.txt.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.sample.diff.sample.txt.md">diff</a></td></tr>
<tr><td>C++ sample</td><td><a href="docs/formats/sample.md">macOS&nbsp;sample&nbsp;report</a></td><td><a href="examples/output/cpp.sample.base.sample.txt.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.sample.current.sample.txt.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.sample.diff.sample.txt.md">diff</a></td></tr>
<tr><td>C systing CPU</td><td><a href="docs/formats/systing.md">systing</a></td><td><a href="examples/output/c.systing.cpu.base.systing.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.systing.cpu.current.systing.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.systing.cpu.diff.systing.md">diff</a></td></tr>
<tr><td>C Clang</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/c.clang.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/c.clang.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/c.clang.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>C++ Clang</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/cpp.clang.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cpp.clang.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cpp.clang.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/cmake.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/cmake/cmake-original.svg" alt="CMake" width="32" height="32" /><br /><sub><b>CMake</b></sub></a></td><td>CMake</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/cmake.cmake.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/cmake.cmake.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/cmake.cmake.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="8" align="center"><a href="docs/languages/csharp.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/csharp/csharp-original.svg" alt="C#" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/fsharp/fsharp-original.svg" alt="F#" width="32" height="32" /><br /><sub><b>C#⁠/⁠F#</b></sub></a></td><td>C# dotnet-gcdump</td><td><a href="docs/formats/gcdump.md">.NET&nbsp;GC&nbsp;dump</a></td><td><a href="examples/output/csharp.dotnet-gcdump.base.gcdump.md">base</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-gcdump.current.gcdump.md">current</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-gcdump.diff.gcdump.md">diff</a></td></tr>
<tr><td>F# dotnet-gcdump</td><td><a href="docs/formats/gcdump.md">.NET&nbsp;GC&nbsp;dump</a></td><td><a href="examples/output/fsharp.dotnet-gcdump.base.gcdump.md">base</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-gcdump.current.gcdump.md">current</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-gcdump.diff.gcdump.md">diff</a></td></tr>
<tr><td>C# dotnet-trace</td><td><a href="docs/formats/nettrace.md">.NET&nbsp;trace</a></td><td><a href="examples/output/csharp.dotnet-trace.base.nettrace.md">base</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.current.nettrace.md">current</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.diff.nettrace.md">diff</a></td></tr>
<tr><td>C# dotnet-trace alloc</td><td><a href="docs/formats/nettrace.md">.NET&nbsp;trace</a></td><td><a href="examples/output/csharp.dotnet-trace.alloc.base.nettrace.md">base</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.alloc.current.nettrace.md">current</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.alloc.diff.nettrace.md">diff</a></td></tr>
<tr><td>C# dotnet-trace CPU (Linux)</td><td><a href="docs/formats/nettrace.md">.NET&nbsp;trace</a></td><td><a href="examples/output/csharp.dotnet-trace.collect-linux.base.nettrace.md">base</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.collect-linux.current.nettrace.md">current</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.collect-linux.diff.nettrace.md">diff</a></td></tr>
<tr><td>F# dotnet-trace</td><td><a href="docs/formats/nettrace.md">.NET&nbsp;trace</a></td><td><a href="examples/output/fsharp.dotnet-trace.base.nettrace.md">base</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-trace.current.nettrace.md">current</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-trace.diff.nettrace.md">diff</a></td></tr>
<tr><td>C# dotnet-trace</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/csharp.dotnet-trace.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/csharp.dotnet-trace.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>F# dotnet-trace</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/fsharp.dotnet-trace.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-trace.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/fsharp.dotnet-trace.diff.speedscope.json.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/dart.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/dart/dart-original.svg" alt="Dart" width="32" height="32" /><br /><sub><b>Dart</b></sub></a></td><td>Dart VM</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/dart.dart.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/dart.dart.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/dart.dart.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="2" align="center"><a href="docs/languages/elixir.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/elixir/elixir-original.svg" alt="Elixir" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/erlang/erlang-original.svg" alt="Erlang" width="32" height="32" /><br /><sub><b>Elixir⁠/⁠Erlang</b></sub></a></td><td>Elixir eflambe wall</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/elixir.eflambe.wall.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/elixir.eflambe.wall.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/elixir.eflambe.wall.diff.collapsed.md">diff</a></td></tr>
<tr><td>Erlang eflambe wall</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/erlang.eflambe.wall.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/erlang.eflambe.wall.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/erlang.eflambe.wall.diff.collapsed.md">diff</a></td></tr>
<tr><td rowspan="2" align="center"><a href="docs/languages/fortran.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/fortran/fortran-original.svg" alt="Fortran" width="32" height="32" /><br /><sub><b>Fortran</b></sub></a></td><td>gperftools CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/fortran.gperftools.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/fortran.gperftools.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/fortran.gperftools.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>gperftools heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/fortran.gperftools.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/fortran.gperftools.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/fortran.gperftools.heap.diff.pprof.md">diff</a></td></tr>
<tr><td rowspan="10" align="center"><a href="docs/languages/go.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/go/go-original.svg" alt="Go" width="32" height="32" /><br /><sub><b>Go</b></sub></a></td><td>pprof block</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.block.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.block.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.block.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof CPU (-trimpath)</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.cpu-trimpath.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.cpu-trimpath.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.cpu-trimpath.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof goroutine</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.goroutine.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.goroutine.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.goroutine.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof goroutine leak</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.goroutineleak.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.goroutineleak.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.goroutineleak.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof heap-alloc</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.heap-alloc.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap-alloc.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap-alloc.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof heap delta</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.heap-delta.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap-delta.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.heap-delta.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof mutex</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.mutex.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.mutex.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.mutex.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof threadcreate</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/go.go.threadcreate.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/go.go.threadcreate.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/go.go.threadcreate.diff.pprof.md">diff</a></td></tr>
<tr><td rowspan="2" align="center"><a href="docs/languages/haskell.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/haskell/haskell-original.svg" alt="Haskell" width="32" height="32" /><br /><sub><b>Haskell</b></sub></a></td><td>GHC</td><td><a href="docs/formats/ghc-eventlog.md">GHC&nbsp;eventlog</a></td><td><a href="examples/output/haskell.ghc.base.eventlog.md">base</a>&nbsp;·&nbsp;<a href="examples/output/haskell.ghc.current.eventlog.md">current</a>&nbsp;·&nbsp;<a href="examples/output/haskell.ghc.diff.eventlog.md">diff</a></td></tr>
<tr><td>GHC</td><td><a href="docs/formats/ghc-json-profile.md">GHC&nbsp;JSON&nbsp;profile</a></td><td><a href="examples/output/haskell.ghc.base.prof.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/haskell.ghc.current.prof.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/haskell.ghc.diff.prof.json.md">diff</a></td></tr>
<tr><td rowspan="66" align="center"><a href="docs/languages/java.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/java/java-original.svg" alt="Java" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/kotlin/kotlin-original.svg" alt="Kotlin" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/groovy/groovy-original.svg" alt="Groovy" width="32" height="32" /><br /><sub><b>Java⁠/⁠Kotlin⁠/⁠Groovy</b></sub></a></td><td>Groovy async-profiler alloc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/groovy.async-profiler.alloc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Groovy async-profiler alloc (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/groovy.async-profiler.alloc-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Groovy async-profiler CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/groovy.async-profiler.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>Groovy async-profiler CPU (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/groovy.async-profiler.cpu-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Groovy async-profiler CPU (threads, ann, sig)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/groovy.async-profiler.cpu-threads-ann-sig.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu-threads-ann-sig.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu-threads-ann-sig.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler alloc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.alloc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler alloc (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.alloc-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler CPU (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler cpu-parallel-gc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-parallel-gc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-parallel-gc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-parallel-gc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler cpu-serial-gc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-serial-gc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-serial-gc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-serial-gc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler cpu-shenandoah-gc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-shenandoah-gc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-shenandoah-gc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-shenandoah-gc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler CPU (threads, ann, sig)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-threads-ann-sig.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-threads-ann-sig.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-threads-ann-sig.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler cpu-z-gc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-z-gc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-z-gc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-z-gc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java async-profiler cpu-z-generational-gc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/java.async-profiler.cpu-z-generational-gc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-z-generational-gc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu-z-generational-gc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler alloc</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/kotlin.async-profiler.alloc.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc.diff.collapsed.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler alloc (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/kotlin.async-profiler.alloc-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/kotlin.async-profiler.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler CPU (dot)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/kotlin.async-profiler.cpu-dot.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu-dot.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu-dot.diff.collapsed.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler CPU (threads, ann, sig)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/kotlin.async-profiler.cpu-threads-ann-sig.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu-threads-ann-sig.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu-threads-ann-sig.diff.collapsed.md">diff</a></td></tr>
<tr><td>Java JDK g1-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.g1-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.g1-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.g1-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK parallel-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.parallel-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.parallel-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.parallel-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK serial-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.serial-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.serial-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.serial-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK shenandoah-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.shenandoah-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.shenandoah-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.shenandoah-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK z-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.z-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.z-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.z-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK z-generational-gc</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.jdk.z-generational-gc.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.z-generational-gc.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.z-generational-gc.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java GraalVM Native Image</td><td><a href="docs/formats/hotspot-gc-log.md">HotSpot&nbsp;GC&nbsp;log</a></td><td><a href="examples/output/java.native-image.base.gc.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.native-image.current.gc.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.native-image.diff.gc.log.md">diff</a></td></tr>
<tr><td>Java JDK</td><td><a href="docs/formats/hprof.md">HPROF</a></td><td><a href="examples/output/java.jdk.base.hprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.current.hprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.diff.hprof.md">diff</a></td></tr>
<tr><td>Groovy async-profiler all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.lock.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler nativemem</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.nativemem.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.nativemem.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.nativemem.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy async-profiler wall</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.async-profiler.wall.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.wall.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.async-profiler.wall.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy JDK all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.jdk.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy JDK alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.jdk.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy JDK CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.jdk.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy JDK live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.jdk.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Groovy JDK lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/groovy.jdk.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/groovy.jdk.lock.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.lock.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler nativemem</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.nativemem.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.nativemem.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.nativemem.diff.jfr.md">diff</a></td></tr>
<tr><td>Java async-profiler wall</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.async-profiler.wall.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.wall.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.async-profiler.wall.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK CPU (stackdepth=64)</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.cpu-stackdepth-64.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu-stackdepth-64.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu-stackdepth-64.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK CPU (XML)</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.cpu-xml.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu-xml.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.cpu-xml.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Java JDK lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/java.jdk.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/java.jdk.lock.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.lock.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler nativemem</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.nativemem.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.nativemem.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.nativemem.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin async-profiler wall</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.async-profiler.wall.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.wall.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.async-profiler.wall.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin JDK all</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.jdk.all.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.all.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.all.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin JDK alloc</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.jdk.alloc.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.alloc.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.alloc.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin JDK CPU</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.jdk.cpu.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.cpu.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.cpu.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin JDK live</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.jdk.live.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.live.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.live.diff.jfr.md">diff</a></td></tr>
<tr><td>Kotlin JDK lock</td><td><a href="docs/formats/jfr.md">JFR</a></td><td><a href="examples/output/kotlin.jdk.lock.base.jfr.md">base</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.lock.current.jfr.md">current</a>&nbsp;·&nbsp;<a href="examples/output/kotlin.jdk.lock.diff.jfr.md">diff</a></td></tr>
<tr><td rowspan="31" align="center"><a href="docs/languages/javascript.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" alt="JavaScript" width="32" height="32" /> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg" alt="TypeScript" width="32" height="32" /><br /><sub><b>JavaScript⁠/⁠TypeScript</b></sub></a></td><td>JavaScript Firefox</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/javascript.firefox.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>JavaScript Firefox allocations</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/javascript.firefox.allocations.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.allocations.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.allocations.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>JavaScript Firefox</td><td><a href="docs/formats/gecko-profile.md">Gecko&nbsp;profile</a></td><td><a href="examples/output/javascript.firefox.base.gecko-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.current.gecko-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.diff.gecko-profile.json.md">diff</a></td></tr>
<tr><td>JavaScript Bun</td><td><a href="docs/formats/jsc-heap-snapshot.md">JSC&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.bun.base.jsc-heap-snapshot.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.current.jsc-heap-snapshot.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.diff.jsc-heap-snapshot.json.md">diff</a></td></tr>
<tr><td>JavaScript Safari</td><td><a href="docs/formats/jsc-heap-snapshot.md">JSC&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.safari.base.jsc-heap-snapshot.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.current.jsc-heap-snapshot.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.diff.jsc-heap-snapshot.json.md">diff</a></td></tr>
<tr><td>JavaScript perf CPU</td><td><a href="docs/formats/perf.md">perf.data</a></td><td><a href="examples/output/javascript.perf.cpu.base.perf.data.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.perf.cpu.current.perf.data.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.perf.cpu.diff.perf.data.md">diff</a></td></tr>
<tr><td>JavaScript node-pprof CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/javascript.node-pprof.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>JavaScript node-pprof CPU (line numbers)</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/javascript.node-pprof.cpu-lines.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.cpu-lines.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.cpu-lines.diff.pprof.md">diff</a></td></tr>
<tr><td>JavaScript node-pprof heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/javascript.node-pprof.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node-pprof.heap.diff.pprof.md">diff</a></td></tr>
<tr><td>JavaScript Firefox</td><td><a href="docs/formats/spidermonkey-heap-snapshot.md">SpiderMonkey&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.firefox.base.fxsnapshot.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.current.fxsnapshot.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.firefox.diff.fxsnapshot.md">diff</a></td></tr>
<tr><td>JavaScript d8</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/javascript.d8.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.d8.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.d8.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>JavaScript Node.js</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/javascript.node.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>JavaScript Node.js killed</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/javascript.node.killed.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.killed.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.killed.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>JavaScript webpack</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/javascript.webpack.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.webpack.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.webpack.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>TypeScript TypeScript compiler</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/typescript.tsc.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/typescript.tsc.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/typescript.tsc.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>JavaScript Bun</td><td><a href="docs/formats/v8-cpu-profile.md">V8&nbsp;CPU&nbsp;profile</a></td><td><a href="examples/output/javascript.bun.base.cpuprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.current.cpuprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.diff.cpuprofile.md">diff</a></td></tr>
<tr><td>JavaScript Chrome</td><td><a href="docs/formats/v8-cpu-profile.md">V8&nbsp;CPU&nbsp;profile</a></td><td><a href="examples/output/javascript.chrome.base.cpuprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.current.cpuprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.diff.cpuprofile.md">diff</a></td></tr>
<tr><td>JavaScript Deno</td><td><a href="docs/formats/v8-cpu-profile.md">V8&nbsp;CPU&nbsp;profile</a></td><td><a href="examples/output/javascript.deno.base.cpuprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.deno.current.cpuprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.deno.diff.cpuprofile.md">diff</a></td></tr>
<tr><td>JavaScript Node.js</td><td><a href="docs/formats/v8-cpu-profile.md">V8&nbsp;CPU&nbsp;profile</a></td><td><a href="examples/output/javascript.node.base.cpuprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.current.cpuprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.diff.cpuprofile.md">diff</a></td></tr>
<tr><td>JavaScript Chrome</td><td><a href="docs/formats/v8-heap-profile.md">V8&nbsp;heap&nbsp;profile</a></td><td><a href="examples/output/javascript.chrome.base.heapprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.current.heapprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.diff.heapprofile.md">diff</a></td></tr>
<tr><td>JavaScript Node.js</td><td><a href="docs/formats/v8-heap-profile.md">V8&nbsp;heap&nbsp;profile</a></td><td><a href="examples/output/javascript.node.base.heapprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.current.heapprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.diff.heapprofile.md">diff</a></td></tr>
<tr><td>JavaScript Node.js all allocations</td><td><a href="docs/formats/v8-heap-profile.md">V8&nbsp;heap&nbsp;profile</a></td><td><a href="examples/output/javascript.node.all-allocations.base.heapprofile.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.all-allocations.current.heapprofile.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.all-allocations.diff.heapprofile.md">diff</a></td></tr>
<tr><td>JavaScript Bun</td><td><a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.bun.base.heapsnapshot.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.current.heapsnapshot.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.bun.diff.heapsnapshot.md">diff</a></td></tr>
<tr><td>JavaScript Chrome</td><td><a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.chrome.base.heapsnapshot.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.current.heapsnapshot.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.chrome.diff.heapsnapshot.md">diff</a></td></tr>
<tr><td>JavaScript Node.js</td><td><a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/javascript.node.base.heapsnapshot.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.current.heapsnapshot.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.diff.heapsnapshot.md">diff</a></td></tr>
<tr><td>JavaScript Node.js events</td><td><a href="docs/formats/v8-log.md">V8&nbsp;log</a></td><td><a href="examples/output/javascript.node.events.base.v8.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.events.current.v8.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.events.diff.v8.log.md">diff</a></td></tr>
<tr><td>JavaScript Node.js ticks and timers</td><td><a href="docs/formats/v8-log.md">V8&nbsp;log</a></td><td><a href="examples/output/javascript.node.prof.base.v8.log.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.prof.current.v8.log.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.prof.diff.v8.log.md">diff</a></td></tr>
<tr><td>JavaScript Node.js</td><td><a href="docs/formats/v8-trace-output.md">V8&nbsp;trace&nbsp;output</a></td><td><a href="examples/output/javascript.node.base.v8-trace.txt.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.current.v8-trace.txt.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.diff.v8-trace.txt.md">diff</a></td></tr>
<tr><td>JavaScript Node.js GC</td><td><a href="docs/formats/v8-trace-output.md">V8&nbsp;trace&nbsp;output</a></td><td><a href="examples/output/javascript.node.gc.base.v8-trace.txt.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.gc.current.v8-trace.txt.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.node.gc.diff.v8-trace.txt.md">diff</a></td></tr>
<tr><td>JavaScript Safari 17</td><td><a href="docs/formats/webkit-timeline-recording.md">WebKit&nbsp;timeline&nbsp;recording</a></td><td><a href="examples/output/javascript.safari.17.base.webkit-timeline-recording.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.17.current.webkit-timeline-recording.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.17.diff.webkit-timeline-recording.json.md">diff</a></td></tr>
<tr><td>JavaScript Safari 26</td><td><a href="docs/formats/webkit-timeline-recording.md">WebKit&nbsp;timeline&nbsp;recording</a></td><td><a href="examples/output/javascript.safari.26.base.webkit-timeline-recording.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.26.current.webkit-timeline-recording.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/javascript.safari.26.diff.webkit-timeline-recording.json.md">diff</a></td></tr>
<tr><td rowspan="4" align="center"><a href="docs/languages/julia.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/julia/julia-original.svg" alt="Julia" width="32" height="32" /><br /><sub><b>Julia</b></sub></a></td><td>pprof-jl alloc</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/julia.pprof-jl.alloc.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.alloc.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.alloc.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof-jl CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/julia.pprof-jl.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>pprof-jl wall</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/julia.pprof-jl.wall.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.wall.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/julia.pprof-jl.wall.diff.pprof.md">diff</a></td></tr>
<tr><td>Profile</td><td><a href="docs/formats/v8-heap-snapshot.md">V8&nbsp;heap&nbsp;snapshot</a></td><td><a href="examples/output/julia.profile-jl.base.heapsnapshot.md">base</a>&nbsp;·&nbsp;<a href="examples/output/julia.profile-jl.current.heapsnapshot.md">current</a>&nbsp;·&nbsp;<a href="examples/output/julia.profile-jl.diff.heapsnapshot.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/lean.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/devicon/devicon-original.svg" alt="Lean" width="32" height="32" /><br /><sub><b>Lean</b></sub></a></td><td>Lean</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/lean.lean.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/lean.lean.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/lean.lean.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/nix.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nixos/nixos-original.svg" alt="Nix" width="32" height="32" /><br /><sub><b>Nix</b></sub></a></td><td>Nix</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/nix.nix.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/nix.nix.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/nix.nix.diff.collapsed.md">diff</a></td></tr>
<tr><td rowspan="10" align="center"><a href="docs/languages/php.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/php/php-original.svg" alt="PHP" width="32" height="32" /><br /><sub><b>PHP</b></sub></a></td><td>memprof</td><td><a href="docs/formats/callgrind.md">Callgrind</a></td><td><a href="examples/output/php.memprof.base.callgrind.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.memprof.current.callgrind.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.memprof.diff.callgrind.md">diff</a></td></tr>
<tr><td>Xdebug</td><td><a href="docs/formats/callgrind.md">Callgrind</a></td><td><a href="examples/output/php.xdebug.base.callgrind.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.xdebug.current.callgrind.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.xdebug.diff.callgrind.md">diff</a></td></tr>
<tr><td>Excimer wall</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/php.excimer.wall.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall.diff.collapsed.md">diff</a></td></tr>
<tr><td>Excimer wall (max depth 16)</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/php.excimer.wall-maxdepth-16.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall-maxdepth-16.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall-maxdepth-16.diff.collapsed.md">diff</a></td></tr>
<tr><td>Excimer wall</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/php.excimer.wall.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>Excimer wall (max depth 16)</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/php.excimer.wall-maxdepth-16.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall-maxdepth-16.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.excimer.wall-maxdepth-16.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>Tideways XHProf</td><td><a href="docs/formats/xhprof.md">XHProf</a></td><td><a href="examples/output/php.tideways.base.xhprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.tideways.current.xhprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.tideways.diff.xhprof.md">diff</a></td></tr>
<tr><td>Tideways XHProf alloc</td><td><a href="docs/formats/xhprof.md">XHProf</a></td><td><a href="examples/output/php.tideways.alloc.base.xhprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.tideways.alloc.current.xhprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.tideways.alloc.diff.xhprof.md">diff</a></td></tr>
<tr><td>XHProf</td><td><a href="docs/formats/xhprof.md">XHProf</a></td><td><a href="examples/output/php.xhprof.base.xhprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.xhprof.current.xhprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.xhprof.diff.xhprof.md">diff</a></td></tr>
<tr><td>XHProf sampled</td><td><a href="docs/formats/xhprof.md">XHProf</a></td><td><a href="examples/output/php.xhprof.sampled.base.xhprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/php.xhprof.sampled.current.xhprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/php.xhprof.sampled.diff.xhprof.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/powershell.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/powershell/powershell-original.svg" alt="PowerShell" width="32" height="32" /><br /><sub><b>PowerShell</b></sub></a></td><td>Profiler</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/powershell.powershell-profiler.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/powershell.powershell-profiler.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/powershell.powershell-profiler.diff.speedscope.json.md">diff</a></td></tr>
<tr><td rowspan="28" align="center"><a href="docs/languages/python.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/python/python-original.svg" alt="Python" width="32" height="32" /><br /><sub><b>Python</b></sub></a></td><td>py-spy CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.py-spy.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>py-spy function</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.py-spy.function.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.function.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.function.diff.collapsed.md">diff</a></td></tr>
<tr><td>py-spy native</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.py-spy.native.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.native.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.native.diff.collapsed.md">diff</a></td></tr>
<tr><td>py-spy wall</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.py-spy.wall.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.wall.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.wall.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon all threads</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.all-threads.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.all-threads.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.all-threads.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon exception</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.exception.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.exception.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.exception.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon GIL</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.gil.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.gil.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.gil.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon native</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.native.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.native.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.native.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon wall</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/python.tachyon.wall.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.wall.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.wall.diff.collapsed.md">diff</a></td></tr>
<tr><td>tachyon</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/python.tachyon.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>memray</td><td><a href="docs/formats/memray.md">memray</a></td><td><a href="examples/output/python.memray.base.memray.bin.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.current.memray.bin.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.diff.memray.bin.md">diff</a></td></tr>
<tr><td>memray aggregated</td><td><a href="docs/formats/memray.md">memray</a></td><td><a href="examples/output/python.memray.aggregated.base.memray.bin.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.aggregated.current.memray.bin.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.aggregated.diff.memray.bin.md">diff</a></td></tr>
<tr><td>memray native</td><td><a href="docs/formats/memray.md">memray</a></td><td><a href="examples/output/python.memray.native.base.memray.bin.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.native.current.memray.bin.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.native.diff.memray.bin.md">diff</a></td></tr>
<tr><td>memray Python 3.10</td><td><a href="docs/formats/memray.md">memray</a></td><td><a href="examples/output/python.memray.py310.base.memray.bin.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.py310.current.memray.bin.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.py310.diff.memray.bin.md">diff</a></td></tr>
<tr><td>memray v13</td><td><a href="docs/formats/memray.md">memray</a></td><td><a href="examples/output/python.memray.v13.base.memray.bin.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.v13.current.memray.bin.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.memray.v13.diff.memray.bin.md">diff</a></td></tr>
<tr><td>cProfile</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.cprofile.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.cprofile.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.cprofile.diff.pstats.md">diff</a></td></tr>
<tr><td>profile</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.profile.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.profile.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.profile.diff.pstats.md">diff</a></td></tr>
<tr><td>pyinstrument</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.pyinstrument.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.pyinstrument.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.pyinstrument.diff.pstats.md">diff</a></td></tr>
<tr><td>tachyon native</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.tachyon.native.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.native.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.native.diff.pstats.md">diff</a></td></tr>
<tr><td>tachyon wall</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.tachyon.wall.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.wall.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.tachyon.wall.diff.pstats.md">diff</a></td></tr>
<tr><td>yappi</td><td><a href="docs/formats/pstats.md">pstats</a></td><td><a href="examples/output/python.yappi.base.pstats.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.yappi.current.pstats.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.yappi.diff.pstats.md">diff</a></td></tr>
<tr><td>py-spy CPU</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/python.py-spy.cpu.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.cpu.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.cpu.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>py-spy function</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/python.py-spy.function.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.function.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.function.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>py-spy native</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/python.py-spy.native.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.native.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.py-spy.native.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>pyinstrument</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/python.pyinstrument.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.pyinstrument.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.pyinstrument.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>PyTorch profiler</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/python.pytorch.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.pytorch.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.pytorch.diff.trace-event.json.md">diff</a></td></tr>
<tr><td>VizTracer</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/python.viztracer.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/python.viztracer.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/python.viztracer.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="1" align="center"><a href="docs/languages/rocq.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/devicon/devicon-original.svg" alt="Rocq" width="32" height="32" /><br /><sub><b>Rocq</b></sub></a></td><td>Rocq</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/rocq.rocq.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rocq.rocq.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rocq.rocq.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="10" align="center"><a href="docs/languages/ruby.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/ruby/ruby-original.svg" alt="Ruby" width="32" height="32" /><br /><sub><b>Ruby</b></sub></a></td><td>rbspy CPU</td><td><a href="docs/formats/callgrind.md">Callgrind</a></td><td><a href="examples/output/ruby.rbspy.cpu.base.callgrind.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.current.callgrind.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.diff.callgrind.md">diff</a></td></tr>
<tr><td>rbspy CPU</td><td><a href="docs/formats/collapsed.md">Collapsed&nbsp;stacks</a></td><td><a href="examples/output/ruby.rbspy.cpu.base.collapsed.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.current.collapsed.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.diff.collapsed.md">diff</a></td></tr>
<tr><td>vernier</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/ruby.vernier.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.vernier.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.vernier.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>vernier retained</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/ruby.vernier.retained.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.vernier.retained.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.vernier.retained.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>rbspy CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/ruby.rbspy.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>rbspy CPU</td><td><a href="docs/formats/speedscope.md">Speedscope</a></td><td><a href="examples/output/ruby.rbspy.cpu.base.speedscope.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.current.speedscope.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.rbspy.cpu.diff.speedscope.json.md">diff</a></td></tr>
<tr><td>StackProf CPU</td><td><a href="docs/formats/stackprof.md">StackProf</a></td><td><a href="examples/output/ruby.stackprof.cpu.base.stackprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.cpu.current.stackprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.cpu.diff.stackprof.md">diff</a></td></tr>
<tr><td>StackProf CPU (combined)</td><td><a href="docs/formats/stackprof.md">StackProf</a></td><td><a href="examples/output/ruby.stackprof.cpu-combined.base.stackprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.cpu-combined.current.stackprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.cpu-combined.diff.stackprof.md">diff</a></td></tr>
<tr><td>StackProf object</td><td><a href="docs/formats/stackprof.md">StackProf</a></td><td><a href="examples/output/ruby.stackprof.object.base.stackprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.object.current.stackprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.object.diff.stackprof.md">diff</a></td></tr>
<tr><td>StackProf wall</td><td><a href="docs/formats/stackprof.md">StackProf</a></td><td><a href="examples/output/ruby.stackprof.wall.base.stackprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.wall.current.stackprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/ruby.stackprof.wall.diff.stackprof.md">diff</a></td></tr>
<tr><td rowspan="5" align="center"><a href="docs/languages/rust.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/rust/rust-original.svg" alt="Rust" width="32" height="32" /><br /><sub><b>Rust</b></sub></a></td><td>dhat-rs ad-hoc</td><td><a href="docs/formats/dhat.md">DHAT</a></td><td><a href="examples/output/rust.dhat-rs.ad-hoc.base.dhat.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rust.dhat-rs.ad-hoc.current.dhat.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rust.dhat-rs.ad-hoc.diff.dhat.json.md">diff</a></td></tr>
<tr><td>dhat-rs heap</td><td><a href="docs/formats/dhat.md">DHAT</a></td><td><a href="examples/output/rust.dhat-rs.heap.base.dhat.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rust.dhat-rs.heap.current.dhat.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rust.dhat-rs.heap.diff.dhat.json.md">diff</a></td></tr>
<tr><td>samply</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/rust.samply.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rust.samply.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rust.samply.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>wasmtime</td><td><a href="docs/formats/firefox-processed-profile.md">Firefox&nbsp;processed&nbsp;profile</a></td><td><a href="examples/output/rust.wasmtime.base.firefox-profile.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rust.wasmtime.current.firefox-profile.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rust.wasmtime.diff.firefox-profile.json.md">diff</a></td></tr>
<tr><td>pprof-rs CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/rust.pprof-rs.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/rust.pprof-rs.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/rust.pprof-rs.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td rowspan="2" align="center"><a href="docs/languages/starlark.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/bazel/bazel-original.svg" alt="Starlark" width="32" height="32" /><br /><sub><b>Starlark</b></sub></a></td><td>Bazel</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/starlark.bazel.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/starlark.bazel.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/starlark.bazel.diff.pprof.md">diff</a></td></tr>
<tr><td>Bazel</td><td><a href="docs/formats/trace-event.md">Trace&nbsp;Event&nbsp;Format</a></td><td><a href="examples/output/starlark.bazel.base.trace-event.json.md">base</a>&nbsp;·&nbsp;<a href="examples/output/starlark.bazel.current.trace-event.json.md">current</a>&nbsp;·&nbsp;<a href="examples/output/starlark.bazel.diff.trace-event.json.md">diff</a></td></tr>
<tr><td rowspan="3" align="center"><a href="docs/languages/swift.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/swift/swift-original.svg" alt="Swift" width="32" height="32" /><br /><sub><b>Swift</b></sub></a></td><td>gperftools CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/swift.gperftools.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/swift.gperftools.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/swift.gperftools.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>gperftools heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/swift.gperftools.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/swift.gperftools.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/swift.gperftools.heap.diff.pprof.md">diff</a></td></tr>
<tr><td>sample</td><td><a href="docs/formats/sample.md">macOS&nbsp;sample&nbsp;report</a></td><td><a href="examples/output/swift.sample.base.sample.txt.md">base</a>&nbsp;·&nbsp;<a href="examples/output/swift.sample.current.sample.txt.md">current</a>&nbsp;·&nbsp;<a href="examples/output/swift.sample.diff.sample.txt.md">diff</a></td></tr>
<tr><td rowspan="3" align="center"><a href="docs/languages/zig.md"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/zig/zig-original.svg" alt="Zig" width="32" height="32" /><br /><sub><b>Zig</b></sub></a></td><td>perf CPU</td><td><a href="docs/formats/perf.md">perf.data</a></td><td><a href="examples/output/zig.perf.cpu.base.perf.data.md">base</a>&nbsp;·&nbsp;<a href="examples/output/zig.perf.cpu.current.perf.data.md">current</a>&nbsp;·&nbsp;<a href="examples/output/zig.perf.cpu.diff.perf.data.md">diff</a></td></tr>
<tr><td>gperftools CPU</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/zig.gperftools.cpu.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/zig.gperftools.cpu.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/zig.gperftools.cpu.diff.pprof.md">diff</a></td></tr>
<tr><td>gperftools heap</td><td><a href="docs/formats/pprof.md">pprof</a></td><td><a href="examples/output/zig.gperftools.heap.base.pprof.md">base</a>&nbsp;·&nbsp;<a href="examples/output/zig.gperftools.heap.current.pprof.md">current</a>&nbsp;·&nbsp;<a href="examples/output/zig.gperftools.heap.diff.pprof.md">diff</a></td></tr>
</tbody>
</table>
</details>

<!-- LANGUAGE_MATRIX END -->

<!-- prettier-ignore-end -->

## Contributing

Stars are always welcome!

For bugs and feature requests,
[create an issue](https://github.com/TomerAberbach/profiler-md/issues/new).

## License

[MIT](https://github.com/TomerAberbach/profiler-md/blob/main/license) ©
[Tomer Aberbach](https://github.com/TomerAberbach)
