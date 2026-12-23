# pstats

pstats is the file Python's
[`pstats`](https://docs.python.org/3/library/pstats.html) module reads and
Python's own profiler, `cProfile`, writes.

## Contents

A file maps each function's file, line, and name to its call count, its self and
total time, and the time and calls it received from each caller.

## Conversion

A file converts to one call graph with a single second metric. It shows each
function's self and total time, its call count where the profiler counts calls,
and its callers and callees.

## Reading the output

What the numbers mean depends on the profiler. `cProfile` counts and times every
call, and a sampling profiler derives its times from samples. The file states
neither the profiler nor whether it measured wall-clock or CPU time.

## Files

Files have no standard extension. `.pstats`, `.prof`, and `.pstat` are common.
