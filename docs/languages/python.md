# Python

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### py-spy

[py-spy](https://github.com/benfred/py-spy) samples a program from another
process.

```sh
# Collapsed format (wrap a script)
py-spy record -f raw --full-filenames -o cpu.collapsed -- python script.py

# Speedscope format (wrap a script)
py-spy record -f speedscope -o cpu.speedscope.json -- python script.py

# Attach to a running process
py-spy record -f raw --full-filenames -o cpu.collapsed --pid <pid>

# Include native Cython or C extensions
py-spy record -f raw --full-filenames -o cpu.collapsed --native -- python script.py
```

### Tachyon

Tachyon ships with Python 3.15 as
[`profiling.sampling`](https://docs.python.org/3.15/library/profiling.sampling.html).
It reads the call stack of another interpreter process through the remote
debugging interface, so it requires no extension and adds no code to the
profiled program. Pass `--mode cpu` because the default mode samples wall-clock
time.

```sh
# Profile a script
python -m profiling.sampling run --mode cpu --collapsed -o cpu.collapsed script.py

# Profile a module, as `python -m` would run it
python -m profiling.sampling run --mode cpu --collapsed -o cpu.collapsed -m black .

# Attach to a running process
python -m profiling.sampling attach --mode cpu --collapsed -o cpu.collapsed <pid>
```

`--gecko` writes a profile for the Firefox Profiler, which this tool also reads.
Prefer `--collapsed`, because `--gecko` shortens each path to its filename,
hiding whether code is the program's own, a package's, or the standard
library's.

## Wall-clock profiling

Samples wall-clock time rather than CPU time, including time threads spend
waiting. Useful for I/O-bound or latency-sensitive code.

### py-spy

```sh
py-spy record -f raw --full-filenames -o wall.collapsed --idle -- python script.py
```

### Tachyon

Wall-clock time is Tachyon's default mode.

Prefer `--collapsed` to `--pstats`, because a pstats file contains no call
stacks. Tachyon's locates each function by the lines it was executing. A sample
in which a function called itself from another of its lines counts twice toward
the function's total.

```sh
# Profile a script
python -m profiling.sampling run --collapsed -o wall.collapsed script.py

# Sample every thread instead of the main thread
python -m profiling.sampling run --collapsed -o wall.collapsed -a script.py

# Mark where the interpreter was running non-Python code with a `<native>` frame
python -m profiling.sampling run --collapsed -o wall.collapsed --native script.py
```

The other modes keep a subset of the wall-clock samples. `--mode gil` keeps the
samples taken while the thread held the GIL, and `--mode exception` keeps those
taken while it had an exception in flight or was running an `except` block.

```sh
python -m profiling.sampling run --mode gil --collapsed -o gil.collapsed script.py
python -m profiling.sampling run --mode exception --collapsed -o exception.collapsed script.py
```

### pyinstrument

[pyinstrument](https://github.com/joerick/pyinstrument) samples the call stack
from inside the interpreter, so it needs no ptrace access. Its speedscope
renderer keeps the call stacks.

```sh
# Profile a script
pyinstrument -r speedscope -o profile.speedscope.json script.py

# Profile a console script, such as the one an installed package provides
pyinstrument -r speedscope -o profile.speedscope.json "$(which black)" file.py

# Keep every frame instead of those above the 1% threshold
pyinstrument --show-all -r speedscope -o profile.speedscope.json script.py
```

Run a console script by its path rather than as `python -m package`. Under `-m`,
pyinstrument trims the leading `runpy` frames by descending into the first child
of each. That child is the import subtree rather than the module body, so the
export covers only the imports. `--show-all` can trim the run the same way.

By default the export keeps the frames above 1% of the total and folds the rest
into the self time of the frame that called them.

Prefer `-r speedscope` to `-r pstats`, because a pstats file contains no call
stacks. pyinstrument's contains times and no counts.

## Call tracing

Times every function call instead of sampling. Useful for exact call counts and
for short programs. Tracing slows a program several times and adds its cost to
each call, so a function called many times looks slower than it is.

### cProfile

[`cProfile`](https://docs.python.org/3/library/profile.html) ships with Python,
and measures wall-clock time. Python 3.15 also names it `profiling.tracing`. A
function's total counts a recursive call once.

Python's `profile` module writes the same format, and measures CPU time. It
counts the calls from each caller without timing them, so callers and callees
rank by calls.

#### CLI

```sh
# Profile a script
python -m cProfile -o profile.pstats script.py

# Profile a module, as `python -m` would run it
python -m cProfile -o profile.pstats -m black file.py
```

#### Programmatic API

```py
import cProfile

with cProfile.Profile() as profiler:
    main()
profiler.dump_stats("profile.pstats")
```

### yappi

[yappi](https://github.com/sumerc/yappi) traces every thread of the program, and
names a method with its class. It measures CPU time unless `-c wall` is set. A
function's total counts a recursive call once.

#### CLI

```sh
# Profile a script, including the C functions it calls
yappi -b -o profile.pstats script.py
```

#### Programmatic API

```py
import yappi

yappi.start(builtins=True)
main()
yappi.stop()
yappi.get_func_stats().save("profile.pstats", type="pstat")
```

Pass `-b` or `builtins=True`, because the time C functions take is otherwise
missing from the program's total.

### VizTracer

[VizTracer](https://github.com/gaogaotiantian/viztracer) measures wall-clock
time.

#### CLI

```sh
# Trace a script
viztracer -o trace.json script.py

# Trace a module, as `python -m` would run it
viztracer -o trace.json -m black file.py
```

#### Programmatic API

```py
from viztracer import VizTracer

with VizTracer(output_file="trace.json", file_info=False):
    main()
```

Trace the part of the program you are interested in, because imports alone can
make hundreds of thousands of calls. VizTracer keeps only the last million calls
unless `--tracer_entries` or `tracer_entries=` raises the limit. Pass
`file_info=False` to leave the source code of every traced file out of the
trace.

## Operator tracing

Records when each tensor operator of a PyTorch program started and ended, and
the operator or training step it ran in. Useful for finding which operators a
model spends its time in.

The [PyTorch profiler](https://docs.pytorch.org/docs/stable/profiler.html) ships
with PyTorch.

### Programmatic API

```py
from torch.profiler import ProfilerActivity, profile, schedule

with profile(
    activities=[ProfilerActivity.CPU],
    schedule=schedule(wait=1, warmup=1, active=5, repeat=1),
    on_trace_ready=lambda profiler: profiler.export_chrome_trace("trace.json"),
) as profiler:
    for batch in batches:
        train(batch)
        profiler.step()
```

Set a `schedule` that records a few steps, because each step can add megabytes
to the trace. Wrap a part of a step in `torch.profiler.record_function("name")`
to record it as a span around the operators it runs.

## Call stack dump

Captures the current call stacks of all threads in a running process. Useful for
diagnosing hangs, deadlocks, or unexpected blocking.

```sh
# Dump call stacks of a running process (text output)
py-spy dump --pid <pid>

# Include local variables in each frame
py-spy dump --pid <pid> --locals
```

## py-spy CLI flags

| Flag                | Default      | Description                                                                                                                                                                             |
| ------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-f` / `--format`   | `flamegraph` | Output format: `flamegraph`, `raw`, `speedscope`, `chrometrace`                                                                                                                         |
| `-o` / `--output`   | —            | Output file path                                                                                                                                                                        |
| `-d` / `--duration` | —            | Duration in seconds (default: until program exits)                                                                                                                                      |
| `-r` / `--rate`     | `100`        | Sampling rate in Hz                                                                                                                                                                     |
| `--idle`            | off          | Include stack traces for idle (sleeping/waiting) threads                                                                                                                                |
| `--native`          | off          | Profile native Cython or C extensions                                                                                                                                                   |
| `--full-filenames`  | off          | Keep each file's whole path in the `raw` format. Pass it, because a shortened path hides whether code is the program's own, a package's, or the standard library's                      |
| `--function`        | off          | Record the first line of each function in place of the executing line. Omit it, because each function's `Lines` section then lists the definition line as if it were the executing line |
| `--nonblocking`     | off          | Sample without pausing the process (less accurate)                                                                                                                                      |
| `--subprocesses`    | off          | Also profile subprocesses of the target                                                                                                                                                 |

## Tachyon CLI flags

| Flag                     | Default | Description                                                                                |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------ |
| `--collapsed`            | off     | Write collapsed stacks instead of the default `pstats` output, which stores no call stacks |
| `-o` / `--output`        | —       | Output file path                                                                           |
| `-r` / `--sampling-rate` | `1khz`  | Samples per second                                                                         |
| `-d` / `--duration`      | —       | Duration in seconds (default: until the program exits)                                     |
| `--mode`                 | `wall`  | What to sample: `wall`, `cpu`, `gil`, or `exception`                                       |
| `-a` / `--all-threads`   | off     | Sample every thread instead of the main thread                                             |
| `--native`               | off     | Include a `<native>` frame where the interpreter runs non-Python code                      |
| `--no-gc`                | off     | Omit the `<GC>` frames garbage collection adds                                             |
| `--subprocesses`         | off     | Also profile subprocesses of the target                                                    |

## pyinstrument CLI flags

| Flag                  | Default   | Description                                                             |
| --------------------- | --------- | ----------------------------------------------------------------------- |
| `-r` / `--renderer`   | see below | Output format. Use `speedscope`, because `pstats` stores no call stacks |
| `-o` / `--outfile`    | —         | Output file path                                                        |
| `-m`                  | —         | Run a library module as a script                                        |
| `-i` / `--interval`   | `0.001`   | Minimum seconds between stack samples                                   |
| `--show-all`          | off       | Keep every frame, including the standard library's                      |
| `--hide`              | —         | Glob matching the file paths whose frames to hide                       |
| `-t` / `--timeline`   | off       | Keep call ordering instead of condensing repeated calls                 |
| `--use-timing-thread` | off       | Time the sampling interval on a separate thread                         |

Without `-r`, pyinstrument picks the renderer from the `-o` filename's
extension, and writes text when there is no `-o`.

## Memory profiling

Traces every allocation with the Python call stack it came from. Useful for
finding where memory was held when the program's memory use was highest, and
what it never freed.

[memray](https://github.com/bloomberg/memray) traces the allocations the
interpreter makes, from inside the process.

### CLI

```sh
# Trace a script's allocations
memray run -o memory.bin script.py

# Trace a module, as `python -m` would run it
memray run -o memory.bin -m black file.py

# Keep per-stack totals only, for a smaller capture of a long run
memray run --aggregate -o memory.bin script.py

# Attach to a running process
memray attach --duration 60 -o memory.bin <pid>
```

Tracing from inside the process makes the program run several times slower, so
profile a workload small enough to finish with tracing on.

#### Flags

| Flag                        | Default                    | Description                                                         |
| --------------------------- | -------------------------- | ------------------------------------------------------------------- |
| `-o` / `--output`           | `<process_name>.<pid>.bin` | Output file path                                                    |
| `-f` / `--force`            | off                        | Overwrite the output file if it exists                              |
| `--aggregate`               | off                        | Record each stack's totals instead of every allocation              |
| `--native`                  | off                        | Also record C/C++ frames                                            |
| `--trace-python-allocators` | off                        | Record pymalloc's own allocations as well as the ones underneath it |
| `--follow-fork`             | off                        | Also trace child processes, each into its own capture               |
| `--no-compress`             | off                        | Write the capture uncompressed rather than LZ4 compressed           |

## System profiling

Samples on-CPU stacks and records a stack each time a thread sleeps. Useful for
costs outside the process: off-CPU waits, syscall time, and contention across
the whole node.

[systing](https://github.com/josefbacik/systing) is a Linux eBPF profiler. With
`--collect-pystacks` it walks CPython interpreter frames and blends them with
the native stack, so profiles show Python functions alongside the C and kernel
frames beneath them. It needs root (BPF) and a kernel with BTF
(`/sys/kernel/btf/vmlinux`).

```sh
# Record a Python program with blended Python + native stacks
sudo systing --duration 30 --collect-pystacks \
  --output profile.systing -- python3 script.py
```
