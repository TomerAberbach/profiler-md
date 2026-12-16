# Swift

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### gperftools

[gperftools](https://github.com/gperftools/gperftools) profiles a program on
Linux. Build with debug info so frames resolve to source files and lines, and
link `-lprofiler` with `--as-needed` disabled, because the linker would
otherwise drop a library the program references no symbol from:

```sh
# A single file
swiftc -O -g program.swift -o program -Xlinker --no-as-needed -Xlinker -lprofiler

# A SwiftPM package
swift build -c release -Xswiftc -g -Xlinker --no-as-needed -Xlinker -lprofiler
```

#### CLI

```sh
# Generate a CPU profile
CPUPROFILE=cpu.prof ./program

# Convert to pprof protobuf format
pprof --proto ./program cpu.prof > cpu.pprof
```

#### Programmatic API

Declare gperftools' C entry points with `@_silgen_name` and link `-lprofiler`:

```swift
@_silgen_name("ProfilerStart")
func ProfilerStart(_ path: UnsafePointer<CChar>) -> Int32
@_silgen_name("ProfilerStop")
func ProfilerStop()

_ = "cpu.prof".withCString { ProfilerStart($0) }

// Code to profile...

ProfilerStop()
```

### sample

macOS includes `sample`, which records the call stack of every thread of a
running process, whether the thread is running or blocked. It needs no setup in
the program.

Build with debug info and extract it, so the report contains source files and
lines. Stop the linker from merging functions that compile to the same code,
because the report names each such group `<deduplicated_symbol>`:

```sh
# A single file
swiftc -O -g program.swift -o program -Xlinker -no_deduplicate
dsymutil program

# A SwiftPM package
swift build -c release -Xswiftc -g -Xlinker -no_deduplicate
dsymutil .build/release/program
```

```sh
# Sample a running process for 10 seconds
sample <pid> 10 -mayDie -fullPaths -file profile.sample.txt

# Or wait for a program to start
sample program 10 -wait -mayDie -fullPaths -file profile.sample.txt
```

## sample CLI flags

| Flag         | Default | Description                                                             |
| ------------ | ------- | ----------------------------------------------------------------------- |
| `-wait`      | off     | Wait for a process with the given name to start                         |
| `-mayDie`    | off     | Read symbols before sampling, so a process that exits early keeps names |
| `-fullPaths` | off     | Write full source paths instead of file names                           |
| `-file`      | —       | Output path                                                             |

## Memory profiling

Periodically dumps the live heap, capturing allocation stack traces. Useful for
finding memory leaks and allocation hot spots. Requires Linux and gperftools.

Swift allocates class instances and buffers through `malloc`, so tcmalloc
records them. Link `-ltcmalloc` the same way:

```sh
swiftc -O -g program.swift -o program -Xlinker --no-as-needed -Xlinker -ltcmalloc
```

### CLI

```sh
# Generate heap profiles (written as <prefix>.0001.heap, .0002.heap, …)
TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=heap.prof ./program

# Convert a heap profile to pprof protobuf format
pprof --proto ./program heap.prof.0001.heap > heap.pprof
```

#### Environment variables

| Variable                           | Default      | Description                                                                                                                                                                 |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HEAPPROFILE`                      | —            | Output filename prefix that enables heap profiling when set                                                                                                                 |
| `TCMALLOC_STACKTRACE_METHOD`       | —            | Stack unwinder. `libgcc` reads unwind tables, so it walks through libraries built without frame pointers, such as libc, where the frame-pointer walk ends in invalid frames |
| `HEAP_PROFILE_ALLOCATION_INTERVAL` | `1073741824` | Dump a profile after every this many bytes allocated (default 1 GB)                                                                                                         |
| `HEAP_PROFILE_INUSE_INTERVAL`      | `104857600`  | Dump a profile each time the in-use high-water mark grows by this many bytes (default 100 MB)                                                                               |
| `HEAP_PROFILE_TIME_INTERVAL`       | `0`          | Dump a profile every this many seconds (disabled by default)                                                                                                                |
| `HEAPPROFILESIGNAL`                | —            | Signal number to dump a profile on demand                                                                                                                                   |
| `HEAP_PROFILE_MMAP`                | `false`      | Also profile `mmap`/`mremap`/`sbrk` calls                                                                                                                                   |

## gperftools CPU profiling environment variables

| Variable               | Default | Description                                                                      |
| ---------------------- | ------- | -------------------------------------------------------------------------------- |
| `CPUPROFILE`           | —       | Output filename that enables profiling when set                                  |
| `CPUPROFILE_FREQUENCY` | `100`   | Samples per second                                                               |
| `CPUPROFILE_REALTIME`  | —       | Use wall-clock time (`ITIMER_REAL`) instead of CPU time (`ITIMER_PROF`) when set |
| `CPUPROFILESIGNAL`     | —       | Signal number to toggle profiling on/off at runtime                              |

## Tips

### Demangling

gperftools reads names from the binary's symbol table, where Swift names are
mangled (`$s11SwiftParser5LexerO6CursorV7advance2ifS2bs7UnicodeO6ScalarVXE_tF`).
`swift demangle` rewrites the mangled names in any text it reads, so pipe the
Markdown through it:

```sh
profiler-md cpu.pprof | swift demangle
```

`--simplified` drops module names and implicit `self` types, turning the name
above into `Lexer.Cursor.advance(if:)`.

### Preloading

`LD_PRELOAD` activates the profiler in a program that was linked without it:

```sh
CPUPROFILE=cpu.prof LD_PRELOAD=/usr/lib/x86_64-linux-gnu/libprofiler.so ./program
TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=heap.prof LD_PRELOAD=/usr/lib/x86_64-linux-gnu/libtcmalloc.so ./program
```

### Symbols

SwiftPM statically links a package and its dependencies into the executable, so
one binary contains their symbols. The Swift runtime (`libswiftCore.so` and the
rest of `/usr/lib/swift/linux`) stays dynamic. `pprof` needs those libraries
present to symbolize frames inside them.

### Optimization

`-Onone` frames are easy to read, but the timings differ from a release build's.
Profile `-O`, and expect inlining and generic specialization to attribute some
samples to the caller or to a specialized copy of the callee.

### Converting

`pprof --proto` requires the Go `pprof`. gperftools stopped shipping a `pprof`
of its own in 2.17, and the Perl `pprof`/`google-pprof` that earlier releases
and the distro packages built from them install has no protobuf output.
