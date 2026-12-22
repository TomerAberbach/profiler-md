# StackProf

StackProf is the Ruby hash that the
[StackProf](https://github.com/tmm1/stackprof) sampling profiler returns from
`StackProf.run`. StackProf writes it as a `Marshal.dump`, and its CLI's `--json`
flag prints it as JSON. Both convert to the same Markdown.

## Contents

A dump records the samples of one of StackProf's modes. `wall` samples by
elapsed time, `cpu` by CPU time, and `object` every nth allocated object, or
every one at an interval of 1. `custom` samples wherever the program calls
`StackProf.sample`.

With `raw: true`, a dump contains every sampled call stack, and a `wall` dump
also contains the time between samples. Without it, a dump contains only the
samples of each method, line, and pair of caller and callee.

## Conversion

With `raw: true`, a file converts to one profile, whose counts are named for the
mode. A `wall` dump shows times too. Without it, a file converts to one call
graph, which shows each method's lines, callers, and callees but no call tree.

## Reading the output

Record with `raw: true` to see call stacks, and record both sides of a diff with
the same `raw` option. Without it, a dump counts a pair of caller and callee
each time it occurs in a call stack, so the samples of a recursive method's
callers and callees can exceed the method's own.

Times leave out what StackProf spent recording each sample.

## Files

Files have no standard extension. `stackprof-<mode>-<name>.dump` is common.
