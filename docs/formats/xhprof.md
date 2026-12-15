# XHProf

The XHProf format is the array that PHP's
[XHProf](https://github.com/longxinH/xhprof) extension returns, written with
`serialize()`.
[Tideways' XHProf extension](https://github.com/tideways/php-xhprof-extension)
returns the same array, and XHProf's web reports read it.

Each entry's key is a caller and a callee (`main()==>render`), and its value is
the number of calls (`ct`) and their summed wall-clock time (`wt`), CPU time
(`cpu`), and memory (`mu`, `pmu`). The values include the callee's own callees,
so the output shows a function's self cost as its value minus those of the calls
it made. A function's total counts recursive calls once.

Memory growth is how much more memory PHP had in use after the calls than before
them, so it is negative for a function that freed more than it allocated. Peak
memory growth is how far the calls raised the highest memory use so far, so it
is zero for calls that stayed below an earlier peak.

In XHProf's sampling mode, each entry is one sample's time and its call stack
instead, so the output shows sample counts and a call tree.

It names functions by their class or namespace and records no files, and no
lines but those of closures since PHP 8.4. XHProf names the compilation of a
file `load::` with the end of the file's path.

It supports multiple metrics per profile and a single profile per file.

Files use the `.xhprof` extension.
