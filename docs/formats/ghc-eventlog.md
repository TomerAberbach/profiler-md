# GHC eventlog

The GHC eventlog is the binary event stream
[GHC](https://downloads.haskell.org/ghc/latest/docs/users_guide/eventlog-formats.html)'s
runtime writes for a program run with `+RTS -l`.

## Contents

A log records the event classes `-l` selects, such as garbage collections and
thread scheduling, in the order they happened. A program compiled with `-prof`
and run with `+RTS -p` adds one cost-centre sample per tick. `+RTS -l-au`
records those samples without the garbage collection and scheduling events.

## Conversion

The cost-centre samples of a file convert to one time profile.

## Reading the output

The samples are the cost-centre stacks the profiler observed. A log omits the
allocation totals that the JSON report (`profiler-md --help ghc-json-profile`)
contains.

## Files

Files use the `.eventlog` extension.
