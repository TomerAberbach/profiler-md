# JavaScript

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### Runtime profilers

The profilers built into Node.js, Deno, and Bun sample the JavaScript thread.
Time that native code spends on other threads, such as an addon's workers, shows
as idle.

#### CLI

```sh
# Node.js
node --cpu-prof script.js

# Deno
deno run --cpu-prof script.ts

# Bun (output was incorrect before v1.3.13)
bun --cpu-prof script.ts
```

#### Programmatic API

Profile a section of code rather than the whole process:

```js
import { writeFileSync } from 'node:fs'
import { Session } from 'node:inspector/promises'

const session = new Session()
session.connect()
await session.post(`Profiler.enable`)
await session.post(`Profiler.setSamplingInterval`, { interval: 100 })
await session.post(`Profiler.start`)

// Code to profile...

const { profile } = await session.post(`Profiler.stop`)
writeFileSync(`cpu.cpuprofile`, JSON.stringify(profile))
```

### V8 log

V8's `--prof` also names the engine's own code a sample was in: a builtin, an
inline cache handler, a regular expression, or a shared library.

```sh
node --prof --no-log-source-code --no-log-source-position script.js
```

Node.js writes a `*-v8.log` file per thread to the working directory. The
`--no-log-source-*` flags leave out the program's source and the positions in
it, which are most of the file's size and which samples don't use.

Code from Node.js's startup snapshot is `(unknown)`, because V8 doesn't log it.

### @datadog/pprof

The [`@datadog/pprof`](https://www.npmjs.com/package/@datadog/pprof) package
profiles a section of Node.js code, and emits a
[pprof](https://github.com/google/pprof) profile. It samples the JavaScript
thread's wall-clock time, so the profile includes time spent waiting.

```js
import { writeFile } from 'node:fs/promises'
import { encode, time } from '@datadog/pprof'

const profile = await time.profile({
  durationMillis: 10_000,
  lineNumbers: true,
})
await writeFile(`cpu.pb.gz`, await encode(profile))
```

Without `lineNumbers: true`, each function's `Lines` section lists its
definition line as its only row. With it, each executing line of an anonymous
function is listed as a function. With either setting, the profile lacks
definition lines, and same-named functions in one file merge into one function.
See
[DataDog/dd-trace-js#10415](https://github.com/DataDog/dd-trace-js/issues/10415).

### Chrome DevTools

[Connect DevTools](#connecting-an-inspector), open the **Performance** panel,
and click **Record**. Stop recording when done.

### Firefox Profiler

[Firefox's profiler](https://profiler.firefox.com/docs/#/./guide-getting-started)
samples the page's JavaScript and Firefox's native code:

1. Open [profiler.firefox.com](https://profiler.firefox.com) in Firefox and
   click **Enable Firefox Profiler Menu Button**.
2. Click the button in the toolbar, then **Start Recording**.
3. Reproduce the scenario to profile.
4. Click the button again, then **Capture**. The profile opens in a tab.
5. Save the profile from the tab.

#### CLI

Firefox can also profile from startup and write the profile when it exits. This
profile contains the addresses of Firefox's native functions rather than their
names, until the web app resolves them:

```sh
MOZ_PROFILER_STARTUP=1 \
MOZ_PROFILER_STARTUP_FEATURES=js,stackwalk,cpu \
MOZ_PROFILER_SHUTDOWN=profile.json \
firefox https://example.com
```

### Linux perf

[Linux `perf`](https://perfwiki.github.io/main/) samples every thread of the
process, so it also records native code. It requires a Linux kernel and a
`/proc/sys/kernel/perf_event_paranoid` low enough to permit sampling (`1` or
below for kernel stacks).

```sh
# Sample a script at 999 Hz, recording call chains
perf record -F 999 -g -o perf.data -- node script.js

# Or sample a running process for 30 seconds
perf record -F 999 -g -o perf.data --pid <pid> -- sleep 30
```

The profile contains addresses rather than function names. See
`profiler-md --help perf` for how to symbolize them. Pass `--perf-basic-prof` to
Node.js so that `perf script` can name JavaScript functions.

## Linux perf CLI flags

| Flag | Default     | Description                                                          |
| ---- | ----------- | -------------------------------------------------------------------- |
| `-F` | `4000`      | Samples per second                                                   |
| `-e` | `cycles`    | Event to sample (`cpu-clock` where no hardware counter is available) |
| `-g` | off         | Record call chains                                                   |
| `-o` | `perf.data` | Output path                                                          |
| `-a` | off         | Sample every CPU on the system rather than one command               |

## Memory profiling

Samples heap allocations by stack trace. Useful for finding allocation hot spots
and reducing GC pressure.

### Runtime profilers

`bun --heap-prof` generates a V8 heap _snapshot_ on exit, not a heap _profile_.
Deno has no equivalent.

The profiler reports only the sampled objects still alive when the profile is
written, so a workload that frees most of what it allocates leaves few samples.
`HeapProfiler.startSampling` takes `includeObjectsCollectedByMajorGC` and
`includeObjectsCollectedByMinorGC`, which keep the objects a major or a minor
garbage collection freed. Set both to profile allocation hot spots, and leave
them off to profile what stays in memory. `--heap-prof` sets neither and has no
flag for them, so use the programmatic API to set them.

#### CLI

```sh
# Node.js
node --heap-prof script.js
```

#### Programmatic API

```js
import { writeFileSync } from 'node:fs'
import { Session } from 'node:inspector/promises'

const session = new Session()
session.connect()
await session.post(`HeapProfiler.enable`)
await session.post(`HeapProfiler.startSampling`, {
  samplingInterval: 524_288,
  includeObjectsCollectedByMajorGC: true,
  includeObjectsCollectedByMinorGC: true,
})

// Code to profile...

const { profile } = await session.post(`HeapProfiler.stopSampling`)
writeFileSync(`heap.heapprofile`, JSON.stringify(profile))
```

### @datadog/pprof

```js
import { writeFile } from 'node:fs/promises'
import { encode, heap } from '@datadog/pprof'

// Sampling interval in bytes, and max stack depth. A deeper stack loses its
// outermost callers
heap.start(512 * 1024, 1024)

// Code to profile...

await writeFile(`heap.pb.gz`, await encode(await heap.profile()))
```

### Chrome DevTools

[Connect DevTools](#connecting-an-inspector), open the **Memory** panel, select
**Allocation sampling**, and click **Start**. Stop when done.

### Firefox Profiler

[Record a CPU profile](#firefox-profiler) with **JavaScript Allocations** or
**Native Allocations** enabled in the recording settings of Firefox Nightly.
Firefox samples the allocations, and the sizes in the profile are of the sampled
ones alone.

## Heap snapshots

Captures a snapshot of all live objects on the heap. Useful for diagnosing
memory leaks.

### Runtime profilers

#### CLI

```sh
# Trigger on OOM
node --heapsnapshot-near-heap-limit=1 script.js

# Trigger on signal
node --heapsnapshot-signal=SIGUSR2 script.js  # then: kill -USR2 <pid>

# Bun (on exit)
bun --heap-prof script.ts
```

#### Programmatic API

`node:v8`'s `writeHeapSnapshot` writes a V8-format snapshot and works in
Node.js, Deno, and Bun:

```js
import { writeHeapSnapshot } from 'node:v8'

// Code to capture...
writeHeapSnapshot(`heap.heapsnapshot`)
```

Bun also offers
[`Bun.generateHeapSnapshot()`](https://bun.com/reference/bun/generateHeapSnapshot),
which emits both heap snapshot formats, selectable by argument:

```js
import { generateHeapSnapshot } from 'bun'

const jsc = generateHeapSnapshot() // Or generateHeapSnapshot(`jsc`)
await Bun.write(`heap.json`, JSON.stringify(jsc))

const v8 = generateHeapSnapshot(`v8`)
await Bun.write(`heap.heapsnapshot`, v8)
```

### Chrome DevTools

[Connect DevTools](#connecting-an-inspector), open the **Memory** panel, select
**Heap snapshot**, and click **Take snapshot**.

### Firefox DevTools

[Open the Memory panel](https://source.firefox.dev/docs/devtools-user/memory/),
click **Take snapshot**, and click **Save** on the snapshot. The snapshot is of
the page alone.

### Safari Web Inspector

[Open the Web Inspector](#connecting-an-inspector), open the **Memory** panel,
select **Heap Snapshot**, and click **Take Snapshot**.

`console.takeHeapSnapshot()` is a non-standard WebKit extension that takes a
heap snapshot from JavaScript and adds it to the **Memory** panel:

```js
console.takeHeapSnapshot()
```

## Runtime profiler CLI flags

### CPU profiling

| Flag                       | Default   | Description                          |
| -------------------------- | --------- | ------------------------------------ |
| `--cpu-prof`               | —         | Write a CPU profile on exit when set |
| `--cpu-prof-interval=<µs>` | `1000`    | Sampling interval in microseconds    |
| `--cpu-prof-dir=<dir>`     | `.`       | Directory for the profile            |
| `--cpu-prof-name=<name>`   | see below | Filename for the profile             |

Node.js names the profile
`CPU.<yyyymmdd>.<hhmmss>.<pid>.<tid>.<seq>.cpuprofile`, and Deno and Bun name it
`CPU.<timestamp>.<pid>.cpuprofile`.

### Memory profiling

| Flag                           | Default   | Description                                 |
| ------------------------------ | --------- | ------------------------------------------- |
| `--heap-prof`                  | —         | Write a heap profile on exit when set       |
| `--heap-prof-interval=<bytes>` | `524288`  | Sampling interval in bytes (default 512 KB) |
| `--heap-prof-dir=<dir>`        | `.`       | Directory for the profile                   |
| `--heap-prof-name=<name>`      | see below | Filename for the profile                    |

Node.js names the profile
`Heap.<yyyymmdd>.<hhmmss>.<pid>.<tid>.<seq>.heapprofile`.

### Node.js heap snapshots

| Flag                                 | Default | Description                                                |
| ------------------------------------ | ------- | ---------------------------------------------------------- |
| `--heapsnapshot-near-heap-limit=<n>` | —       | Write up to n snapshots when the heap approaches its limit |
| `--heapsnapshot-signal=<signal>`     | —       | Signal that triggers a snapshot on demand (e.g. `SIGUSR2`) |

### Bun heap snapshots

| Flag                      | Default | Description                            |
| ------------------------- | ------- | -------------------------------------- |
| `--heap-prof`             | —       | Write a heap snapshot on exit when set |
| `--heap-prof-dir=<dir>`   | `.`     | Directory for the snapshot             |
| `--heap-prof-name=<name>` | —       | Filename for the snapshot              |

## Runtime tracing

Records what the runtime did and when: each garbage collection with the heap's
size before and after it, and the collector's phases on every thread. Useful for
finding how much of a run was spent paused in garbage collection, and why.

### Node.js

Also records synchronous file system calls and the lifetime of each async
resource.

#### CLI

```sh
node --trace-event-categories v8,v8.execute,node.async_hooks,node.fs.sync,devtools.timeline,disabled-by-default-v8.gc script.js
```

#### Programmatic API

Trace a section of code rather than the whole process:

```js
import { createTracing } from 'node:trace_events'

const tracing = createTracing({
  categories: [`v8`, `devtools.timeline`, `disabled-by-default-v8.gc`],
})
tracing.enable()

// Code to trace...

tracing.disable()
```

### d8

V8's shell [traces](https://v8.dev/docs/trace) the engine without a runtime
around it. Use a build of V8 14.8 or earlier, because later builds record few
events.

#### CLI

```sh
# List the categories to record
cat > trace-config.json <<'EOF'
{
  "included_categories": [
    "v8",
    "v8.execute",
    "devtools.timeline",
    "disabled-by-default-v8.compile",
    "disabled-by-default-v8.gc"
  ]
}
EOF

d8 --enable-tracing --trace-config=trace-config.json script.js
```

d8 keeps the last 65,536 events, so leave out the categories you don't need. For
example, `disabled-by-default-v8.runtime` records an event per call of a runtime
function.

### V8 trace output

V8 can print each garbage collection to stdout instead of writing a trace, with
the heap's size before and after it:

```sh
node --trace-gc script.js > v8-trace.txt
```

Pass `--trace-gc-nvp` in place of `--trace-gc` to print the time of each phase
of a collection too.

## Node.js tracing CLI flags

| Flag                                | Default                      | Description                                             |
| ----------------------------------- | ---------------------------- | ------------------------------------------------------- |
| `--trace-event-categories=<list>`   | —                            | Comma-separated categories that enable tracing when set |
| `--trace-event-file-pattern=<path>` | `node_trace.${rotation}.log` | Path for the trace, which may use `${pid}`              |

The `devtools.timeline` category records each garbage collection, and
`disabled-by-default-v8.gc` its phases. The `node.environment` category records
the process's command line, and `node.fs.async` the path of each file opened, so
leave both out of a trace you share.

## d8 tracing CLI flags

| Flag                    | Default         | Description                           |
| ----------------------- | --------------- | ------------------------------------- |
| `--enable-tracing`      | Off             | Record a trace                        |
| `--trace-config=<path>` | `v8` events     | JSON file of the categories to record |
| `--trace-path=<path>`   | `v8_trace.json` | Path for the trace                    |

## Engine optimization tracing

Records what V8 did to each function: when it parsed, compiled, optimized, and
deoptimized it, which of its property accesses missed an inline cache, and which
hidden classes it changed. Useful for finding why a function stays slow.

### V8 log

```sh
node --log-deopt --log-ic --log-maps --no-log-maps-details --log-function-events --no-log-source-position script.js
```

Node.js writes a `*-v8.log` file per thread to the working directory.

### V8 trace output

V8 can print its optimizations to stdout instead. The output is much smaller
than the log and contains no source code, but it leaves out parses, inline
caches, hidden classes, and the line of each function:

```sh
node --trace-opt --trace-deopt --trace-osr --trace-file-names script.js > v8-trace.txt
```

## V8 log CLI flags

| Flag                       | Default                   | Description                                                       |
| -------------------------- | ------------------------- | ----------------------------------------------------------------- |
| `--log-deopt`              | off                       | Record each deoptimization and its reason                         |
| `--log-ic`                 | off                       | Record each inline cache miss and the state it left the cache in  |
| `--log-maps`               | off                       | Record each change of an object's hidden class                    |
| `--log-function-events`    | off                       | Record each parse, compilation, and first execution of a function |
| `--log-timer-events`       | off                       | Record the time spent in each activity, such as executing         |
| `--log-code`               | set by `--log-ic`, others | Record the functions that the other records refer to              |
| `--log-source-code`        | set by `--log-code`       | Record the program's source                                       |
| `--logfile=<path>`         | `v8.log`                  | Path for the log                                                  |
| `--no-logfile-per-isolate` | —                         | Write one log at the path, instead of prefixing it per thread     |

- Pass `--no-logfile-per-isolate` only for a program without worker threads,
  because threads that write to one log overwrite each other's records
- Pass `--log-code` with `--log-deopt` or `--log-function-events` alone, or the
  log cannot name the functions of its deoptimizations
- Pass `--no-log-maps-details`, or the log lists every property of every hidden
  class, which can take hundreds of megabytes
- Keep `--log-source-code` on with `--log-function-events`. The log records a
  function's offset into its script, and only the source converts that to a line
- Pass either `--log-function-events` or `--log-timer-events`, because both time
  the same compilations, and the trace would count that time twice

The log contains the program's source code and the keys of the properties it
accesses, so review it before you share it.

## V8 trace output CLI flags

| Flag                 | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| `--trace-gc`         | Print each garbage collection                                      |
| `--trace-gc-nvp`     | Print each garbage collection with the time of each phase          |
| `--trace-opt`        | Print each compilation by an optimizing compiler                   |
| `--trace-deopt`      | Print each deoptimization and its reason                           |
| `--trace-osr`        | Print each switch to optimized code in the middle of a loop        |
| `--trace-file-names` | Print each function's file, which tells same-named functions apart |

## Type check tracing

Traces the TypeScript compiler building a program: each file it parses, binds,
and checks, and the type comparisons it samples. Useful for finding the files
and types that slow a type check.

### CLI

```sh
tsc --generateTrace trace-directory
```

#### Flags

| Flag                    | Default | Description                                    |
| ----------------------- | ------- | ---------------------------------------------- |
| `--generateTrace <dir>` | —       | Output directory that enables tracing when set |

The compiler writes `trace.json`, which this tool reads, and `types.json` to the
directory. It records a type comparison only when the comparison is running at
one of its 10 ms sampling points, so an event's count excludes the comparisons
that ran between sampling points.

## Bundle tracing

Traces webpack building a bundle: each call webpack makes to a plugin, beside a
CPU profile of the build. Useful for finding the plugins and loaders that slow a
build.

### Programmatic API

Add webpack's
[`ProfilingPlugin`](https://webpack.js.org/plugins/profiling-plugin/) to
`webpack.config.js`, then run a build without `--watch`, because the plugin
writes the CPU profile when the build ends:

```js
const webpack = require(`webpack`)

module.exports = {
  // ...
  plugins: [new webpack.debug.ProfilingPlugin({ outputPath: `events.json` })],
}
```

A loader has no span, so find it in the CPU profile by its package's path. Time
that a minimizer's worker processes spend shows as idle in the CPU profile.

## Timeline recording

Records a timeline that combines CPU sampling, browser activity, and optionally
memory readings and heap allocations, all exported as a single file. Useful for
finding what a page did while it was slow.

[Open the Web Inspector](#connecting-an-inspector) in Safari, then:

1. Click the **Timelines** tab.
2. Enable the instruments: **JavaScript & Events** (always), and optionally
   **Memory** and **JavaScript Allocations**.
3. Click **Start Recording** (or ⌘R).
4. Reproduce the scenario to profile.
5. Click **Stop Recording**.
6. Click the **Export** button (arrow icon) and save as a `.json` file.

With the **Network** instrument enabled, the export embeds every request and
response of the recording as a HAR entry: URLs, request and response headers,
cookies, and request bodies. Those can include session cookies, credentials, and
your location or public IP address, which some sites store in a cookie or echo
in a response header. Disable the Network instrument before recording, or redact
the sensitive headers, cookies, and request bodies before sharing the file.

## Connecting an inspector

### Chrome DevTools

Chrome DevTools can profile JavaScript running in the browser or connected to
Node.js or Deno via `--inspect`. The panels and workflow are identical.

**In the browser:** open DevTools with ⌥⌘I (macOS) or Ctrl+Shift+I
(Windows/Linux).

**Via `--inspect` (Node.js, Deno):** start the process with the inspector
enabled, then open `chrome://inspect` in Chrome and click **Open dedicated
DevTools for Node**.

```sh
# Node.js (default port 9229)
node --inspect script.js

# Deno (default port 9229)
deno run --inspect script.ts
```

#### Flags (all runtimes)

| Flag                           | Description                                                 |
| ------------------------------ | ----------------------------------------------------------- |
| `--inspect[=<host:port>]`      | Start the inspector and run the code immediately            |
| `--inspect-wait[=<host:port>]` | Wait for a debugger to attach before running                |
| `--inspect-brk[=<host:port>]`  | Wait for a debugger to attach, then break on the first line |

### debug.bun.sh

Bun's inspector speaks the WebKit Inspector Protocol rather than V8's, so it
connects through [debug.bun.sh](https://debug.bun.sh) instead of Chrome
DevTools. Start the process with `--inspect` and open the URL printed to stderr.

```sh
# Bun (auto-assigned port)
bun --inspect script.ts
```

### Safari Web Inspector

Open the Web Inspector with **Develop → Show Web Inspector** (or ⌥⌘I).

## Tips

### Startup

A CPU profile of a Node.js run includes the time spent compiling each module the
run loads, and stripping types from each TypeScript module. In a short run, this
time can be a large share of the profile. To exclude it, run the program once
without profiling to fill the
[compile cache](https://nodejs.org/api/module.html#module-compile-cache), then
profile a second run that loads from it:

```sh
export NODE_COMPILE_CACHE=.node-compile-cache
node script.ts
node --cpu-prof script.ts
```

Give the first run the same arguments as the profiled run, so it loads the same
modules.
