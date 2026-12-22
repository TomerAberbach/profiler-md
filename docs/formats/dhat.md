# DHAT

DHAT is the JSON format that [Valgrind](https://valgrind.org)'s
[DHAT](https://valgrind.org/docs/manual/dh-manual.html) tool writes for its
viewer, `dh_view.html`.

## Contents

A file is a table of program points, each a call stack with the totals of the
blocks allocated there. With `--mode=copy`, DHAT instead records each call to a
function such as `memcpy` with the bytes it copied. An ad hoc profile records
events the program marks, in units only the program defines.

## Conversion

A heap profile converts to a profile each for allocated heap, peak memory, and
leaked memory. A copy profile and an ad hoc profile each convert to one profile.
Each profile has a single metric.

## Reading the output

Allocated heap is every block allocated over the run, and counts a `realloc` as
another allocation. Peak memory is the blocks live when the most bytes were live
(`t-gmax` in DHAT's viewer). Leaked memory is the blocks still live when the
program ended (`t-end`), including those it could still reach.

Rates are per block, copy, or event rather than per sample, because DHAT records
every one.

## Files

Files have no standard extension. `dhat.out.<pid>`, `dhat-heap.json`, and
`dhat-ad-hoc.json` are common.
