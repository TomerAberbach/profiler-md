# GHC JSON profile

The GHC JSON profile is the report
[GHC](https://downloads.haskell.org/ghc/latest/docs/users_guide/profiling.html)'s
runtime writes for a program compiled with `-prof` and run with `+RTS -pj`.

## Contents

The report is a table of the program's cost centres, each a binding GHC
annotated, and a tree of cost-centre stacks. A node contains the costs of that
stack alone, excluding the stacks extending it: the ticks the profiler sampled,
the bytes the program allocated, and the times it entered the stack.

## Conversion

A file converts to a time profile and an allocation profile, because ticks and
allocation are measured differently.

## Reading the output

A tick is one sample, taken every millisecond by default. The timer runs whether
or not the program is running Haskell, so the time profile measures wall time
and attributes idle ticks to the built-in `IDLE` cost centre.

The runtime counts bytes and entries exactly and independently, so the
allocation profile states no rate.

## Files

Files use the `.prof` extension, named after the program as `<program>.prof`.
