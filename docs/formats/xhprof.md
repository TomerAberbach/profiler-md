# XHProf

The XHProf format is the array that PHP's
[XHProf](https://github.com/longxinH/xhprof) extension returns, written with
`serialize()`.

## Contents

Each entry's key is a caller and a callee (`main()==>render`), and its value is
the number of calls (`ct`) and their summed wall-clock time (`wt`), CPU time
(`cpu`), and memory (`mu`, `pmu`). In XHProf's sampling mode, each entry is one
sample's time and its call stack instead.

Functions are named by their class or namespace. The array records no files, and
no lines but those of closures since PHP 8.4.

## Conversion

A file converts to one call graph with a metric per recorded value, and shows
each function's call count. A file from the sampling mode converts to one
profile, which shows sample counts and a call tree.

## Reading the output

The recorded values include the callee's own callees, so the output shows a
function's self cost as its value minus those of the calls it made. A function's
total counts recursive calls once.

Memory growth is how much more memory PHP used after the calls than before them.
It is negative for a function that freed more than it allocated. Peak memory
growth is how far the calls raised the highest memory use so far. It is zero for
calls that stayed below an earlier peak.

XHProf names the compilation of a file `load::` with the end of the file's path.

## Files

Files use the `.xhprof` extension.
