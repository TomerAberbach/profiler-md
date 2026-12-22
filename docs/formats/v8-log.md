# V8 log

A V8 log is the comma-separated text file that
[V8's `--prof` and `--log-*` flags](https://v8.dev/docs/profile) write.

## Contents

Each line is a record, and the flags select which kinds of record the file
contains. `--prof` records samples of the call stack, and the `--log-*` flags
record what V8 did to the program's functions.

## Conversion

The samples of a file convert to one call stack profile. The records of
something V8 did convert to one trace, which lists the functions of each event:

- A deoptimization is an instant named by its kind (`deopt-eager`)
- An inline cache miss is an instant named by the cache's type and new state
  (`LoadIC megamorphic`)
- A change to a map, V8's name for an object's hidden class, is an instant named
  by the change (`Transition`)
- Parsing or compiling a function is a span named by the parser's or compiler's
  step (`preparse-resolution`, `interpreter`, `turbofan`)
- A timer is a span (`V8.CompileCode`)

## Reading the output

The profile contains V8's own code as well as the program's, so a function's
self samples exclude the builtins and inline cache handlers it called. A sample
in V8's garbage collector or compiler is attributed to `(garbage collector)` or
`(compiler)`. A sample in other native code is attributed to its library,
because V8 records no symbols.

A deoptimization's `reason` is the assumption that failed, and its function is
the one whose code made the assumption, even where V8 had inlined that function
into another. Where the log doesn't identify the inlined function, the function
is the one it was inlined into, and `inlined position` is the position of the
code.

An inline cache miss's `key` is the property accessed. A cache becomes
`polymorphic` after accesses to objects of a few hidden classes, and
`megamorphic` after more classes than it can store, so every access it makes is
slower.

A compilation can run partly on another thread, so the time of the parsing and
compiling spans can exceed the log's duration.

## Files

Files use the `.log` extension.
