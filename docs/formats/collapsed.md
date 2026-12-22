# Collapsed stacks

Collapsed stacks is the plain-text interchange format from Brendan Gregg's
[FlameGraph](https://github.com/brendangregg/FlameGraph) tooling.

## Contents

Each line is one call stack, written root-to-leaf and joined by `;`, followed by
a space and an integer count.

## Conversion

A file converts to one profile, which shows counts and no metrics.

## Reading the output

A count is a number of samples unless the profiler that wrote the file counted
something else. The file states no unit.

## Files

Files have no standard extension. `.collapsed`, `.folded`, and `.txt` are
common.
