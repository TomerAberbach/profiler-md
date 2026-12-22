# V8 trace output

V8 trace output is the text that V8's `--trace-*` flags print to stdout while a
program runs.

## Contents

Each line describes something V8 did, such as a garbage collection, a
compilation, or a deoptimization, and the flags select which. The text can
contain the program's own output too, which the conversion skips.

## Conversion

A file converts to one trace:

- A garbage collection (`--trace-gc`) is a span. With `--trace-gc-nvp`, the
  phases of the collection are spans nested in it (`mark.roots` in `mark`)
- A compilation (`--trace-opt`) is a span named by the compiler (`turbofan`)
- A function that V8 selected to optimize is a `marking for optimization`
  instant
- A deoptimization (`--trace-deopt`) is an instant named by its kind
  (`deopt-eager`)
- Entering optimized code in the middle of a loop, which V8 calls on-stack
  replacement (`--trace-osr`), is an `OSR entry` instant

## Reading the output

`Incremental marking` is the marking V8 did in steps before a collection's
pause, and `background.*` is work summed over V8's helper threads.

A compilation's `prepare`, `execute`, and `finalize` attributes are the time of
each step, of which `execute` can run on another thread.

A deoptimization's `reason` is the assumption that failed, and its function is
the one whose optimized code became unusable, even where the assumption is in a
function inlined into it.

V8 prints the time of only garbage collections. The trace's duration is the time
from when V8 started to the end of the last collection.

## Files

Files use the `.txt` extension.
