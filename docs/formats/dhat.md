# DHAT

DHAT is the JSON format that [Valgrind](https://valgrind.org)'s
[DHAT](https://valgrind.org/docs/manual/dh-manual.html) tool writes for its
viewer, `dh_view.html`.

## Contents

A file is a table of program points, each a call stack with the totals of the
blocks allocated there. DHAT can also record two other things by call stack.
`--mode=copy` records each call to a function such as `memcpy` with the bytes it
copied. An ad hoc profile records events the program marks, with a number of
units per event that only the program knows the meaning of.

## Conversion

A heap profile converts to a profile each for allocated heap, peak memory, and
leaked memory. A copy profile and an ad hoc profile each convert to one profile.
Each profile has a single metric.

## Reading the output

Allocated heap is every block allocated over the run, and resizing a block with
`realloc` counts as allocating another. Peak memory is the blocks live at the
moment the most bytes were live, which DHAT's viewer calls `t-gmax`. Leaked
memory is the blocks still live when the program ended, including those it could
still reach, which the viewer calls `t-end`.

DHAT records every block, copy, or event, so the output states a rate per block,
copy, or event rather than per sample.

## Files

Files have no standard extension. `dhat.out.<pid>`, `dhat-heap.json`, and
`dhat-ad-hoc.json` are common.
