# Callgrind

Callgrind is the plain-text call graph format of
[Valgrind](https://valgrind.org)'s
[Callgrind](https://valgrind.org/docs/manual/cl-manual.html) tool, which defines
it in its
[format specification](https://valgrind.org/docs/manual/cl-format.html).

## Contents

A header declares the events the file measures, such as `Ir` for instructions
executed. The body records the cost of each line of each function, and the count
and inclusive cost of each call from one function to another.

## Conversion

A file converts to one call graph, with a metric in any unit per event. It shows
each function's self cost, its call count, its self cost per line, and its
callers and callees with their call counts and inclusive costs.

## Reading the output

A function's total is its self cost plus its outgoing calls' inclusive costs. It
excludes the calls within a recursion cycle, which re-count the same work. Those
calls still appear as callers and callees, so their percentages can exceed 100%.

## Files

Files have no standard extension. `callgrind.out.<pid>`, `cachegrind.out.<pid>`,
and `.callgrind` are common.
