# StackProf

StackProf is the Ruby hash that the
[StackProf](https://github.com/tmm1/stackprof) sampling profiler returns from
`StackProf.run`. StackProf writes it as a `Marshal.dump`, and its CLI's `--json`
flag prints it as JSON. Both convert to the same Markdown.

A dump records one of StackProf's modes, which the output's counts are named
for. `wall` samples by elapsed time, `cpu` by CPU time, and `object` every nth
allocated object, or every one at an interval of 1. `custom` samples wherever
the program calls `StackProf.sample`.

With `raw: true`, a dump contains every sampled call stack. A `wall` dump also
contains the time between samples, so its output shows times. The times leave
out what StackProf spent recording each sample.

Without it, a dump contains only the samples of each method, line, and pair of
caller and callee, so the output shows no call tree. A dump counts a pair each
time it occurs in a call stack, so the samples of a recursive method's callers
and callees can exceed the method's own. Record with `raw: true` to see call
stacks, and record both sides of a diff with the same `raw` option.

It supports a single metric per profile and a single profile per file.

Files have no standard extension. `stackprof-<mode>-<name>.dump` is common.
