# V8 heap profile

The V8 heap profile is a JSON format written by
[V8's sampling heap profiler](https://v8.dev/docs/profile), which Chrome
DevTools runs.

## Contents

A profile records a call tree whose nodes each state the bytes allocated at that
call site, and a sequence of sampled allocations referencing those nodes.

## Conversion

A file converts to one profile with a single byte metric, which shows where the
program allocated.

## Reading the output

By default a profile contains only the samples whose objects were still alive
when it was written.

## Files

Files use the `.heapprofile` extension.
