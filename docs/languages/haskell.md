# Haskell

## Wall-clock profiling

Periodically samples the cost-centre stack with GHC's built-in
[profiler](https://downloads.haskell.org/ghc/latest/docs/users_guide/profiling.html).
A cost centre is an annotated binding that the runtime attributes time and
allocation to. Useful for finding hot spots, including the time the program
spends blocked, which the runtime attributes to the built-in `IDLE` cost centre.

The JSON report also contains the bytes each cost-centre stack allocated and the
times the program entered it. The eventlog omits them.

GHC inserts cost centres only into modules compiled with `-prof`, so compile
every library with it too:

```sh
# cabal, which rebuilds the dependencies with profiling as well
cabal build --enable-profiling

# stack
stack build --profile

# ghc directly
ghc -O2 -prof -fprof-auto-top -rtsopts Main.hs
```

### Cost centres

Annotating every binding costs time and prevents optimizations, so these flags
select which bindings GHC annotates. Add `{-# SCC "name" #-}` in the source to
annotate an expression by hand.

#### Flags

| Flag                     | Description                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `-fprof-auto`            | A cost centre for every binding, including local ones                               |
| `-fprof-auto-top`        | A cost centre for every top-level binding                                           |
| `-fprof-auto-exported`   | A cost centre for every exported binding                                            |
| `-fprof-auto-calls`      | A cost centre at every call site, required for `-xc` stack traces                   |
| `-fprof-late`            | A cost centre for every top-level binding, inserted after optimization (GHC ≥ 9.4)  |
| `-fprof-late-overloaded` | A cost centre for every overloaded top-level binding, inserted after optimization   |
| `-fno-prof-auto`         | No automatic cost centres, keeping only the `{-# SCC #-}` annotations in the source |

Cabal picks the flag from `--profiling-detail`, which defaults to
`exported-functions` for a library and `toplevel-functions` for an executable.
Pass a GHC flag directly with `--ghc-options=-fprof-late`.

`-fprof-auto` and its variants annotate the program before optimization, so the
optimizer cannot inline or fuse the annotated code. `-fprof-late` annotates the
optimized program, which is closer to a release build, but shows names the
compiler generated (`$wgo1`, `main2`).

### CLI

```sh
# The JSON report, written to Main.prof
cabal run --enable-profiling my-program -- +RTS -pj -RTS

# The JSON report and the eventlog, from one run
./Main +RTS -pj -l-au -RTS
```

Prefer the JSON report, which also contains allocations. Use the eventlog when
the program already records one, or to profile a run in phases marked with
`Debug.Trace.traceEventIO`.

An eventlog contains cost-centre samples only when the time profiler runs, which
`-pj` and `-p` turn on. `-p` writes a text report instead of the JSON report.

#### RTS options

| Option | Default | Description                                                                                                              |
| ------ | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| `-p`   | —       | Write a time and allocation report to `<program>.prof`                                                                   |
| `-P`   | —       | As `-p`, plus per-cost-centre tick and byte counts                                                                       |
| `-pj`  | —       | Write the report as JSON                                                                                                 |
| `-l`   | —       | Write an eventlog to `<program>.eventlog`                                                                                |
| `-ol`  | —       | The eventlog's path                                                                                                      |
| `-V`   | `0.001` | Seconds between samples, and the resolution of every other RTS timer. A build without `-prof` ticks every `0.01` seconds |
| `-xc`  | —       | Print the cost-centre stack on every exception                                                                           |

`-l` takes the event classes to log. `-l-au` leaves out the scheduler and heap
events, and keeps user events.

## Tips

### Garbage collection

The `GC` cost centre is the garbage collector. Read its share first, because a
program that allocates heavily spends much of its time collecting. Reducing the
program's allocation also reduces that share.

### Runtime cost centres

The runtime's own cost centres (`MAIN`, `CAF`, `GC`) have no source location.

### Boot libraries

A library compiled without `-prof` has no cost centres, so its time counts
toward the nearest annotated caller. A default GHC install ships `base` and the
other boot libraries that way. `cabal build --enable-profiling` and
`stack build --profile` rebuild every dependency with cost centres.

### Packages

The report names no package, so a dependency's cost centres are categorized as
the program's own code rather than as `third-party`.

### Overhead

Profiling prevents some optimizations, and can run a program that allocates
heavily several times slower. Time the profiled build against a plain one before
treating its numbers as a release build's.

### Benchmarks

GHC floats a benchmark loop's body out of the loop when it doesn't depend on the
iteration, so the run measures a single iteration. Vary the input per iteration,
or force the result with `Control.DeepSeq.deepseq`.
