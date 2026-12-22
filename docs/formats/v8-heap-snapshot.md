# V8 heap snapshot

The V8 heap snapshot is a JSON format written by the V8 JavaScript engine's heap
profiler, which Chrome DevTools runs.

## Contents

A heap snapshot records the full live object graph at a single point in time:
its nodes, the edges between them, and the source locations of the functions and
objects the nodes stand for.

## Conversion

A file converts to one heap snapshot, which shows what the heap holds rather
than where allocation happens.

## Files

Files use the `.heapsnapshot` extension.
