# C/C++

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### gperftools

Install [gperftools](https://github.com/gperftools/gperftools) and link with
`-lprofiler`:

```sh
gcc -O2 -Wl,--no-as-needed -lprofiler -o program program.c    # C
g++ -O2 -Wl,--no-as-needed -lprofiler -o program program.cpp  # C++
```

#### CLI

```sh
# Generate a CPU profile
CPUPROFILE=cpu.prof ./program

# Convert to pprof protobuf format
pprof --proto ./program cpu.prof > cpu.pprof
```

#### Environment variables

| Variable               | Default | Description                                                                      |
| ---------------------- | ------- | -------------------------------------------------------------------------------- |
| `CPUPROFILE`           | —       | Output filename that enables profiling when set                                  |
| `CPUPROFILE_FREQUENCY` | `100`   | Samples per second                                                               |
| `CPUPROFILE_REALTIME`  | —       | Use wall-clock time (`ITIMER_REAL`) instead of CPU time (`ITIMER_PROF`) when set |
| `CPUPROFILESIGNAL`     | —       | Signal number to toggle profiling on/off at runtime                              |

#### Programmatic API

```c
#include <gperftools/profiler.h>

ProfilerStart("cpu.prof");

// Code to profile...

ProfilerFlush(); // optional: flush buffered samples mid-run
ProfilerStop();
```

### Linux perf

[Linux `perf`](https://perfwiki.github.io/main/) samples any native program
through the kernel's `perf_event` counters, across user and kernel code, and
writes `perf.data`. It needs a Linux kernel and a
`/proc/sys/kernel/perf_event_paranoid` low enough to permit sampling (`1` or
below for kernel stacks).

Build with frame pointers so perf's unwinder can walk the stack:

```sh
gcc -O2 -g -fno-omit-frame-pointer -o program program.c    # C
g++ -O2 -g -fno-omit-frame-pointer -o program program.cpp  # C++
```

```sh
# Sample a command at 999 Hz, recording call chains
perf record -F 999 -g -o perf.data -- ./program args

# Or sample a running process for 30 seconds
perf record -F 999 -g -o perf.data --pid <pid> -- sleep 30
```

To see function names, convert the recording in the working directory to a Gecko
profile. It needs `perf` 6.6 or later, built with Python support:

```sh
perf script report gecko --save-only=profile.gecko-profile.json
```

### samply

[samply](https://github.com/mstange/samply) samples a command on Linux, macOS,
or Windows. Build with frame pointers as for `perf`.

```sh
# Record a command, then open the profile in the Firefox Profiler
samply record ./program args

# Or sample a running process for 30 seconds
samply record --duration 30 --pid <pid>
```

Save the profile from the Firefox Profiler, which names the functions before it
saves. `samply record --save-only -o cpu.json.gz` skips the web app and writes
addresses in place of names.

### sample

macOS includes `sample`, which records the call stack of every thread of a
running process, whether the thread is running or blocked. It needs no setup in
the program.

Build with debug info and extract it, so the report contains source files and
lines. Stop the linker from merging functions that compile to the same code,
because the report names each such group `<deduplicated_symbol>`:

```sh
clang -O2 -g -Wl,-no_deduplicate -o program program.c      # C
clang++ -O2 -g -Wl,-no_deduplicate -o program program.cpp  # C++
dsymutil program
```

```sh
# Sample a running process for 10 seconds
sample <pid> 10 -mayDie -fullPaths -file profile.sample.txt

# Or wait for a program to start
sample program 10 -wait -mayDie -fullPaths -file profile.sample.txt
```

### simpleperf

[simpleperf](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/simpleperf/doc/README.md)
samples a native Android program, or any program on an aarch64 Linux kernel,
through the same `perf_event` counters as `perf` and writes the same `perf.data`
layout. The Android NDK includes it (`simpleperf/bin/android/<abi>/simpleperf`)
as a static executable. Build with frame pointers as for `perf`.

```sh
# On the device, sample a command at 999 Hz, recording call chains
simpleperf record -f 999 --call-graph fp -o perf.data -- ./program args

# Or sample an app by package name for 30 seconds
simpleperf record -f 999 --call-graph fp -o perf.data --app com.example.app --duration 30

# From a host, through adb
app_profiler.py -p com.example.app -r "-f 999 --call-graph fp" -o perf.data
```

To see function names, convert the recording to a Gecko profile with the script
in the NDK's `simpleperf` directory:

```sh
gecko_profile_generator.py -i perf.data > profile.gecko-profile.json
```

`perf` and simpleperf write a `perf.data` that contains addresses rather than
function names. See `profiler-md --help perf` for how frames are named and how
to symbolize them. A caller's offset in a simpleperf recording is already inside
the call instruction, so resolve it without subtracting 1.

## Linux perf CLI flags

| Flag           | Default     | Description                                                          |
| -------------- | ----------- | -------------------------------------------------------------------- |
| `-F`           | `4000`      | Samples per second                                                   |
| `-e`           | `cycles`    | Event to sample (`cpu-clock` where no hardware counter is available) |
| `-g`           | off         | Record call chains                                                   |
| `--call-graph` | `fp`        | How to unwind: `fp` or `lbr`                                         |
| `-o`           | `perf.data` | Output path                                                          |
| `-a`           | off         | Sample every CPU on the system rather than one command               |

## samply CLI flags

| Flag                 | Default        | Description                                         |
| -------------------- | -------------- | --------------------------------------------------- |
| `-r` / `--rate`      | `1000`         | Samples per second                                  |
| `-d` / `--duration`  | —              | Seconds to record (default: until the program ends) |
| `-p` / `--pid`       | —              | PID of a running process to attach to               |
| `-o` / `--output`    | `profile.json` | Output file path                                    |
| `-s` / `--save-only` | off            | Save the profile without opening it                 |

## sample CLI flags

| Flag         | Default | Description                                                             |
| ------------ | ------- | ----------------------------------------------------------------------- |
| `-wait`      | off     | Wait for a process with the given name to start                         |
| `-mayDie`    | off     | Read symbols before sampling, so a process that exits early keeps names |
| `-fullPaths` | off     | Write full source paths instead of file names                           |
| `-file`      | —       | Output path                                                             |

## simpleperf CLI flags

| Flag           | Default      | Description                                                          |
| -------------- | ------------ | -------------------------------------------------------------------- |
| `-f`           | `4000`       | Samples per second                                                   |
| `-e`           | `cpu-cycles` | Event to sample (`cpu-clock` where no hardware counter is available) |
| `-g`           | off          | Record call chains, unwinding with DWARF while recording             |
| `--call-graph` | —            | How to unwind: `fp` or `dwarf`                                       |
| `-o`           | `perf.data`  | Output path                                                          |
| `--app`        | —            | Sample an app by package name                                        |
| `--duration`   | —            | Seconds to record                                                    |

## Memory profiling

Records which call stacks allocate memory and which hold it. Useful for finding
memory leaks and allocation hot spots.

### gperftools

Periodically dumps the live heap.

Install gperftools and link with `-ltcmalloc`:

```sh
gcc -O2 -Wl,--no-as-needed -ltcmalloc -o program program.c    # C
g++ -O2 -Wl,--no-as-needed -ltcmalloc -o program program.cpp  # C++
```

#### CLI

```sh
# Generate heap profiles (written as <prefix>.0001.heap, .0002.heap, …)
TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=heap.prof ./program

# Convert a heap profile to pprof protobuf format
pprof --proto ./program heap.prof.0001.heap > heap.pprof
```

#### Programmatic API

```c
#include <gperftools/heap-profiler.h>

HeapProfilerStart("heap.prof");

// Code to profile...

HeapProfilerDump("checkpoint"); // optional mid-run profile dump
HeapProfilerStop();
```

### DHAT

[DHAT](https://valgrind.org/docs/manual/dh-manual.html) is the
[Valgrind](https://valgrind.org) tool that records every heap block, the blocks
live at the peak, and those never freed. Exact instead of sampled, but runs the
program many times slower. Requires Linux or another Valgrind-supported
platform.

Build with debug info (`-g`) so functions resolve to source files and lines.

```sh
valgrind --tool=dhat --fullpath-after= --num-callers=50 \
  --dhat-out-file=program.dhat.json ./program
```

Pass `--fullpath-after=`, because Valgrind otherwise records only the last part
of each source path. Raise `--num-callers`, because Valgrind drops the callers
past it and a stack then begins below `main`.

### Massif

[Massif](https://valgrind.org/docs/manual/ms-manual.html) is the Valgrind tool
that records how much memory the program holds over time, and which call stacks
hold it at the peak. Runs the program many times slower. Requires Linux or
another Valgrind-supported platform.

Build with debug info (`-g`) so functions resolve to source files and lines.

```sh
valgrind --tool=massif --fullpath-after= --time-unit=ms \
  --massif-out-file=program.massif ./program
```

Pass `--fullpath-after=`, because Valgrind otherwise records only the last part
of each source path, and `--time-unit=ms`, because Massif otherwise times its
snapshots in instructions.

### Memcheck

[Memcheck](https://valgrind.org/docs/manual/mc-manual.html) is the Valgrind tool
that finds memory errors. It can also record how many bytes and blocks each
function allocated and freed, and how many were still allocated at exit. Runs
the program many times slower. Requires Linux or another Valgrind-supported
platform.

Build with debug info (`-g`) so functions resolve to source files and lines.

```sh
valgrind --fullpath-after= --num-callers=50 --xtree-memory=full \
  --xtree-memory-file=program.callgrind ./program
```

Pass `--fullpath-after=`, because Valgrind otherwise records only the last part
of each source path. Raise `--num-callers`, because Valgrind drops the callers
past it.

## DHAT CLI flags

| Flag               | Default       | Description                                                            |
| ------------------ | ------------- | ---------------------------------------------------------------------- |
| `--mode`           | `heap`        | What to record: `heap`, `copy` (calls such as `memcpy`), or `ad-hoc`   |
| `--num-callers`    | `12`          | Most frames to record per call stack                                   |
| `--fullpath-after` | —             | Record source paths after this prefix, or whole paths when it is empty |
| `--dhat-out-file`  | `dhat.out.%p` | Output filename (`%p` expands to the PID)                              |

## Massif CLI flags

| Flag                | Default         | Description                                                                             |
| ------------------- | --------------- | --------------------------------------------------------------------------------------- |
| `--time-unit`       | `i`             | What to time snapshots in: instructions (`i`), `ms`, or bytes allocated and freed (`B`) |
| `--threshold`       | `1.0`           | Merge call stacks that hold less than this percentage of the memory                     |
| `--depth`           | `30`            | Most frames to record per call stack                                                    |
| `--stacks`          | `no`            | Also measure the threads' stacks, which slows the program further                       |
| `--pages-as-heap`   | `no`            | Measure every page the program maps instead of the blocks it allocates                  |
| `--massif-out-file` | `massif.out.%p` | Output filename (`%p` expands to the PID)                                               |

## Memcheck CLI flags

| Flag                  | Default           | Description                                                                  |
| --------------------- | ----------------- | ---------------------------------------------------------------------------- |
| `--xtree-memory`      | `none`            | Memory to record: `none`, `allocs` (only what is still allocated), or `full` |
| `--xtree-memory-file` | `xtmemory.kcg.%p` | Output filename (`%p` expands to the PID)                                    |
| `--num-callers`       | `12`              | Most frames to record per call stack                                         |
| `--fullpath-after`    | —                 | Record source paths after this prefix, or whole paths when it is empty       |

## gperftools memory profiling environment variables

| Variable                           | Default      | Description                                                                                                                                                                 |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HEAPPROFILE`                      | —            | Output filename prefix that enables heap profiling when set                                                                                                                 |
| `TCMALLOC_STACKTRACE_METHOD`       | —            | Stack unwinder. `libgcc` reads unwind tables, so it walks through libraries built without frame pointers, such as libc, where the frame-pointer walk ends in invalid frames |
| `HEAP_PROFILE_ALLOCATION_INTERVAL` | `1073741824` | Dump a profile after every this many bytes allocated (default 1 GB)                                                                                                         |
| `HEAP_PROFILE_INUSE_INTERVAL`      | `104857600`  | Dump a profile each time the in-use high-water mark grows by this many bytes (default 100 MB)                                                                               |
| `HEAP_PROFILE_TIME_INTERVAL`       | `0`          | Dump a profile every this many seconds (disabled by default)                                                                                                                |
| `HEAPPROFILESIGNAL`                | —            | Signal number to dump a profile on demand                                                                                                                                   |
| `HEAP_PROFILE_MMAP`                | `false`      | Also profile `mmap`/`mremap`/`sbrk` calls                                                                                                                                   |
| `HEAP_PROFILE_ONLY_MMAP`           | `false`      | Profile only `mmap`/`mremap`/`sbrk`, skipping `malloc`/`new`                                                                                                                |

## Callgrind profiling

[Callgrind](https://valgrind.org/docs/manual/cl-manual.html) counts every
executed instruction and records the call graph. Exact instead of sampled, but
runs the program ~20–100× slower. Requires Linux or another Valgrind-supported
platform.

Build with debug info so functions resolve to source files and lines:

```sh
gcc -O2 -g -o program program.c    # C
g++ -O2 -g -o program program.cpp  # C++
```

### CLI

```sh
# Profile, writing the callgrind format directly
valgrind --tool=callgrind --callgrind-out-file=program.callgrind ./program

# Optional: also simulate CPU caches and branch prediction
valgrind --tool=callgrind --cache-sim=yes --branch-sim=yes \
  --callgrind-out-file=program.callgrind ./program
```

#### Flags

| Flag                   | Default            | Description                                                             |
| ---------------------- | ------------------ | ----------------------------------------------------------------------- |
| `--callgrind-out-file` | `callgrind.out.%p` | Output filename (`%p` expands to the PID)                               |
| `--cache-sim`          | `no`               | Also count simulated cache hits/misses                                  |
| `--branch-sim`         | `no`               | Also count branch mispredictions                                        |
| `--dump-instr`         | `no`               | Record costs per instruction instead of per line                        |
| `--separate-threads`   | `no`               | Write one profile per thread                                            |
| `--instr-atstart`      | `yes`              | Set to `no` to skip startup, then toggle with `callgrind_control -i on` |

## Heap checking

Compares the heap state before and after a region of code to detect memory
leaks. Useful for confirming a code path frees everything it allocates.

gperftools 2.17 removed the heap leak checker. On 2.17 and later
`HeapLeakChecker` is an empty stub and `HEAPCHECK` does nothing, so use
AddressSanitizer's `LeakSanitizer` (`-fsanitize=address`) instead.

Link with `-ltcmalloc`:

```sh
gcc -O2 -Wl,--no-as-needed -ltcmalloc -o program program.c    # C
g++ -O2 -Wl,--no-as-needed -ltcmalloc -o program program.cpp  # C++
```

### CLI

```sh
# Report leaks at program exit
HEAPCHECK=normal ./program

# Also report still-reachable allocations at exit
HEAPCHECK=strict ./program

# Most aggressive: report all live allocations at exit
HEAPCHECK=draconian ./program
```

#### Environment variables

| Variable    | Default | Description                                                                          |
| ----------- | ------- | ------------------------------------------------------------------------------------ |
| `HEAPCHECK` | —       | Leak-checking mode, enabled when set (`minimal`, `normal`, `strict`, or `draconian`) |

### Programmatic API

```c
#include <gperftools/heap-checker.h>

HeapLeakChecker checker("my_check");

// Code to check...

if (!checker.NoLeaks()) abort(); // fails if any net allocation leaked
```

## System profiling

Samples on-CPU stacks and records a stack each time a thread sleeps, across user
and kernel code. Useful for costs outside the process: off-CPU waits, syscall
time, and contention across the whole node.

[systing](https://github.com/josefbacik/systing) is a Linux eBPF profiler. It
needs root (BPF) and a kernel with BTF (`/sys/kernel/btf/vmlinux`).

Build what you profile with frame pointers so systing's unwinder can walk the
stack, and with symbols for readable frames:

```sh
gcc -O2 -g -fno-omit-frame-pointer -o program program.c
```

### CLI

```sh
# Record a command (and its children) for 30 seconds
sudo systing --duration 30 --output profile.systing -- ./program args

# Or attach to a running process
sudo systing --duration 30 --output profile.systing --pid <pid>

# Or convert an existing trace database
systing-util convert trace.duckdb --output profile.systing
```

#### Flags

| Flag                              | Default    | Description                                                      |
| --------------------------------- | ---------- | ---------------------------------------------------------------- |
| `--duration`                      | —          | Recording duration in seconds                                    |
| `--output`                        | `trace.pb` | Output path, where `.systing` selects the export this tool reads |
| `--sample-freq`                   | `1000`     | CPU stack-sampling rate in Hz                                    |
| `--no-sleep-stack-traces`         | off        | Skip uninterruptible-sleep stacks                                |
| `--no-interruptible-stack-traces` | off        | Skip interruptible-sleep stacks                                  |

## Compilation tracing

Traces [Clang](https://clang.llvm.org) compiling one file: each header it reads,
each template it instantiates, and each optimization pass it runs on each
function. Useful for finding the headers and templates that slow a build.

### CLI

```sh
clang -ftime-trace -c program.c      # C
clang++ -ftime-trace -c program.cpp  # C++
```

#### Flags

| Flag                            | Default   | Description                               |
| ------------------------------- | --------- | ----------------------------------------- |
| `-ftime-trace`                  | —         | Write a trace of the compilation when set |
| `-ftime-trace=<path>`           | see below | File or directory for the trace           |
| `-ftime-trace-granularity=<µs>` | `500`     | Shortest event to record, in microseconds |

Clang writes the trace beside the object file, as `program.json`.

## Tips

### Symbols

gperftools symbolizes addresses from the binary's and its shared libraries'
symbol tables, so build and link what you profile with symbols (`-g`, not
stripped). If the hot code is in a stripped shared library, statically link an
unstripped build instead.

### Linking

Modern toolchains link with `--as-needed` by default, so the linker drops
`-lprofiler`/`-ltcmalloc` when the program references no symbol from them. That
is the case when you enable profiling through environment variables instead of
the programmatic API. Force the link with `-Wl,--no-as-needed`, or preload the
library at runtime with `LD_PRELOAD`. The programmatic API (`ProfilerStart`,
etc.) references the symbols, so plain `-lprofiler`/`-ltcmalloc` works there.

### Converting

`pprof --proto` requires the Go `pprof`. gperftools stopped shipping a `pprof`
of its own in 2.17, and the Perl `pprof`/`google-pprof` that earlier releases
and the distro packages built from them install has no protobuf output.
