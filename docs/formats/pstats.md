# pstats

pstats is the file Python's
[`pstats`](https://docs.python.org/3/library/pstats.html) module reads. Python's
own profilers, `cProfile` (`profiling.tracing` since Python 3.15), `profile`,
and Tachyon (`profiling.sampling`), write it, and so do
[yappi](https://github.com/sumerc/yappi) and
[pyinstrument](https://github.com/joerick/pyinstrument).

The file is a Python dictionary serialized with
[`marshal`](https://docs.python.org/3/library/marshal.html). It maps each
function's file, line, and name to its call count, its self and total time, and
the time and calls it received from each caller.

It stores a weighted call graph instead of call stacks, so the output shows each
function's self and total time plus its callers and callees.

What the numbers mean depends on the profiler. `cProfile` and yappi count and
time every call, and a function's total counts a recursive call once. `profile`
counts a caller's calls without timing them, so callers and callees rank by
calls. Tachyon counts samples, and locates each function by the lines it was
executing. A sample in which a function called itself from another of its lines
counts twice toward the function's total. pyinstrument counts nothing, and its
times come from samples.

The file states no clock. `cProfile` measures wall-clock time by default, and
`profile` and yappi measure CPU time.

It supports a single second metric per call graph and a single call graph per
file.

Files have no standard extension. `.pstats`, `.prof`, and `.pstat` are common.
