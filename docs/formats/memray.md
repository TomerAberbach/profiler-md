# memray

A memray capture is the file that [memray](https://github.com/bloomberg/memray),
Bloomberg's Python memory profiler, writes for its own reporters to read.

## Contents

A capture is a binary stream of records describing a program's allocations: each
thread's function calls and returns, and every allocation and deallocation with
its address, size, and allocator. A capture written with `--aggregate` states
each stack's peak and leaked totals instead of every allocation.

## Conversion

A file converts to a profile each for peak memory and leaked memory, because the
two count different allocations. Each profile has a single byte metric.

## Reading the output

Peak memory is the allocations live at the moment total memory was highest, and
leaked memory is those still live at the end. `memray flamegraph` and
`memray flamegraph --leaks` report the same measures.

Because memray records every allocation, the output states its rate as bytes per
allocation rather than per sample.

## Files

Files use the `.bin` extension. This tool reads capture versions 12 and 13,
written by memray 1.19 and 1.20.
