# Massif

Massif is the text format that [Valgrind](https://valgrind.org)'s
[Massif](https://valgrind.org/docs/manual/ms-manual.html) tool writes for
`ms_print`.

## Contents

A file is a sequence of snapshots of how much memory a program holds as it runs.
Each snapshot has a total, and some also break the total down by the call stack
that allocated the memory.

## Conversion

A file converts to a profile and a trace. The profile has a single byte metric,
and shows the memory each call stack held at the snapshot Massif marks as the
peak. It is titled retained heap, or mapped pages with `--pages-as-heap=yes`. A
program that never frees memory has no marked peak, so the profile shows its
largest snapshot with call stacks instead.

The trace shows the memory held at every snapshot as gauges:

- `heap` is the bytes the program asked for, or `mapped pages` with
  `--pages-as-heap=yes`
- `extra heap` is the bytes the allocator added to each block for its own use
- `stacks` is the size of the threads' stacks, with `--stacks=yes`

## Reading the output

The peak is of the gauges' sum, and the call stacks cover `heap` or
`mapped pages` alone. The marked peak can be up to 1% below the most memory the
program held, because Massif skips a peak barely above the one before it.

Massif merges call stacks that each hold less than 1% of the memory, so the
output shows their bytes under `truncated`. It sums each call stack's blocks
without counting them, so the output states sizes alone.

Massif times its snapshots in instructions by default, so the output states
times only with `--time-unit=ms`.

## Files

Files have no standard extension. `massif.out.<pid>` is common.
